import dns from 'node:dns'
import net from 'node:net'

// Protection SSRF de l'outil d'analyse : l'adresse vient d'un visiteur, le serveur ne doit joindre que des sites publics.
// Trois verrous : l'URL (http/https, ports standard, pas d'identifiants), le nom (pas de nom interne),
// et chaque adresse IP résolue, vérifiée au moment même de la connexion (y compris après une redirection).

export type UrlErrorCode = 'INVALID_URL' | 'BLOCKED_URL'

export class AnalyseUrlError extends Error {
  constructor(public code: UrlErrorCode, message: string) {
    super(message)
  }
}

// Plages non publiques : réseau local, loopback, link-local (dont 169.254.169.254, l'adresse des métadonnées cloud),
// CGNAT, documentation, multicast, réservées. IPv6 : ULA, link-local, et toutes les formes qui embarquent une IPv4
// (mappée, NAT64, 6to4, Teredo), refusées en bloc plutôt que décodées.
const BLOCKED_V4: [string, number][] = [
  ['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10], ['127.0.0.0', 8], ['169.254.0.0', 16],
  ['172.16.0.0', 12], ['192.0.0.0', 24], ['192.0.2.0', 24], ['192.88.99.0', 24], ['192.168.0.0', 16],
  ['198.18.0.0', 15], ['198.51.100.0', 24], ['203.0.113.0', 24], ['224.0.0.0', 4], ['240.0.0.0', 4],
]
const BLOCKED_V6: [string, number][] = [
  ['::', 96], ['::ffff:0:0', 96], ['64:ff9b::', 96], ['64:ff9b:1::', 48], ['100::', 64], ['2001::', 23],
  ['2001:db8::', 32], ['2002::', 16], ['fc00::', 7], ['fe80::', 10], ['fec0::', 10], ['ff00::', 8],
]

// Une liste par famille : dans une liste commune, Node compare aussi chaque IPv4 aux règles IPv6 « mappées »
// (::ffff:0:0/96), et toutes les IPv4 seraient refusées
const blockedV4 = new net.BlockList()
for (const [address, prefix] of BLOCKED_V4) blockedV4.addSubnet(address, prefix, 'ipv4')
const blockedV6 = new net.BlockList()
for (const [address, prefix] of BLOCKED_V6) blockedV6.addSubnet(address, prefix, 'ipv6')

export function isPublicIp(address: string): boolean {
  const family = net.isIP(address)
  if (family === 4) return !blockedV4.check(address, 'ipv4')
  // Une IPv6 écrite avec une IPv4 dedans (::ffff:10.0.0.1…) est refusée quelle que soit sa plage
  if (family === 6) return !address.includes('.') && !blockedV6.check(address, 'ipv6')
  return false
}

// Suffixes de noms qui ne désignent jamais un site public
const INTERNAL_SUFFIXES = ['.localhost', '.local', '.internal', '.intranet', '.lan', '.home', '.home.arpa', '.corp', '.test', '.invalid', '.example']

const MAX_URL_LENGTH = 2048

// Vérifie une URL (saisie ou cible d'une redirection) sans réseau
export function assertAllowedUrl(url: URL): void {
  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    throw new AnalyseUrlError('INVALID_URL', 'Seules les adresses http et https sont acceptées.')
  }
  if (url.username || url.password) {
    throw new AnalyseUrlError('INVALID_URL', 'L’adresse ne doit pas contenir d’identifiants.')
  }
  // Ports standard seulement : pas de sondage de services sur d'autres ports
  if (url.port && url.port !== '80' && url.port !== '443') {
    throw new AnalyseUrlError('BLOCKED_URL', 'Seuls les sites sur les ports standard (80 et 443) peuvent être analysés.')
  }
  const host = url.hostname.toLowerCase().replace(/\.$/, '')
  // IPv6 littérale : refusée (un site public a un nom de domaine)
  if (host.startsWith('[') || net.isIP(host) === 6) {
    throw new AnalyseUrlError('BLOCKED_URL', 'Indiquez le nom de domaine du site plutôt qu’une adresse IP.')
  }
  if (net.isIP(host) === 4) {
    if (!isPublicIp(host)) throw new AnalyseUrlError('BLOCKED_URL', 'Cette adresse n’est pas un site public.')
    return
  }
  if (host === 'localhost' || !host.includes('.') || INTERNAL_SUFFIXES.some((suffix) => host.endsWith(suffix))) {
    throw new AnalyseUrlError('BLOCKED_URL', 'Cette adresse n’est pas un site public.')
  }
}

// Saisie du visiteur → URL absolue : « monsite.fr » devient « https://monsite.fr/ »
export function normalizeUrl(input: unknown): URL {
  if (typeof input !== 'string') throw new AnalyseUrlError('INVALID_URL', 'Indiquez l’adresse de votre site.')
  const raw = input.trim()
  if (!raw) throw new AnalyseUrlError('INVALID_URL', 'Indiquez l’adresse de votre site.')
  if (raw.length > MAX_URL_LENGTH) throw new AnalyseUrlError('INVALID_URL', 'Cette adresse est trop longue.')
  const withScheme = /^[a-z][a-z\d+.-]*:\/\//i.test(raw) ? raw : `https://${raw}`
  let url: URL
  try {
    url = new URL(withScheme)
  } catch {
    throw new AnalyseUrlError('INVALID_URL', 'Cette adresse ne ressemble pas à un site internet (exemple : monsite.fr).')
  }
  url.hash = ''
  assertAllowedUrl(url)
  return url
}

// Erreur de résolution refusée, reconnue par le code EBLOCKED
function blockedError(hostname: string): NodeJS.ErrnoException {
  const error: NodeJS.ErrnoException = new Error(`Adresse non publique pour ${hostname}`)
  error.code = 'EBLOCKED'
  return error
}

// Résolution DNS utilisée par chaque connexion sortante (option `lookup` de http.request) : toutes les adresses
// du nom doivent être publiques, et la connexion se fait sur l'une d'elles. Le contrôle et la connexion portent sur
// la même résolution : un nom qui change d'adresse entre deux requêtes (DNS rebinding) ne passe pas.
export const safeLookup: net.LookupFunction = (hostname, options, callback) => {
  dns.lookup(hostname, { all: true, family: options.family }, (error, addresses) => {
    if (error) return callback(error, '')
    if (addresses.length === 0 || addresses.some((entry) => !isPublicIp(entry.address))) {
      return callback(blockedError(hostname), '')
    }
    if (options.all) return callback(null, addresses)
    const chosen = addresses[0]
    callback(null, chosen.address, chosen.family)
  })
}

// Contrôle préalable, avant d'envoyer l'adresse à Google : message clair si le domaine n'existe pas ou est interne
export async function assertPublicHost(url: URL): Promise<void> {
  const host = url.hostname.replace(/\.$/, '')
  if (net.isIP(host)) return // IPv4 déjà vérifiée par assertAllowedUrl
  let addresses: dns.LookupAddress[]
  try {
    addresses = await dns.promises.lookup(host, { all: true })
  } catch {
    throw new AnalyseUrlError('INVALID_URL', 'Ce nom de domaine est introuvable. Vérifiez l’orthographe de l’adresse.')
  }
  if (addresses.length === 0 || addresses.some((entry) => !isPublicIp(entry.address))) {
    throw new AnalyseUrlError('BLOCKED_URL', 'Cette adresse n’est pas un site public.')
  }
}
