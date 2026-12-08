import { probeUrl } from './fetchPage'

// Vérification des liens de la page : un lien interne qui mène à une erreur, un site partenaire disparu.
// Échantillon borné (25 liens internes, 10 externes), 6 à la fois, dans un temps limité : l'analyse n'attend pas.

const MAX_INTERNAL = 25
const MAX_EXTERNAL = 10
const CONCURRENCY = 6
// Plus aucun lien n'est lancé passé ce délai (PageSpeed, en parallèle, prend plus longtemps de toute façon)
const BUDGET_MS = 20_000

export type BrokenLink = { url: string; external: boolean; reason: string }
export type LinkReport = { checked: number; broken: BrokenLink[] }

// Liens internes variés d'abord : un lien par chemin, sans les doublons de paramètres
function pick(urls: string[], max: number): string[] {
  const seen = new Set<string>()
  const picked: string[] = []
  for (const href of urls) {
    const url = new URL(href)
    const key = `${url.hostname.replace(/^www\./, '')}${url.pathname.replace(/\/$/, '')}`
    if (seen.has(key)) continue
    seen.add(key)
    picked.push(href)
    if (picked.length >= max) break
  }
  return picked
}

export async function checkLinks(links: { internal: string[]; external: string[] }): Promise<LinkReport> {
  const queue = [
    ...pick(links.internal, MAX_INTERNAL).map((url) => ({ url, external: false })),
    ...pick(links.external, MAX_EXTERNAL).map((url) => ({ url, external: true })),
  ]
  const deadline = Date.now() + BUDGET_MS
  const broken: BrokenLink[] = []
  let checked = 0

  const worker = async () => {
    for (let item = queue.shift(); item && Date.now() < deadline; item = queue.shift()) {
      const result = await probeUrl(new URL(item.url))
      if ('error' in result) {
        // Adresse refusée par nos verrous ou délai dépassé : ni bon ni cassé, on ne compte pas
        if (result.error === 'BLOCKED' || result.error === 'TIMEOUT') continue
        checked++
        // Domaine qui n'existe plus : le site lié a disparu
        if (result.error === 'DNS') broken.push({ ...item, reason: 'site introuvable' })
        continue
      }
      checked++
      const { status } = result
      // 401, 403, 429 : le site refuse les robots, ce n'est pas un lien cassé
      if (status === 404 || status === 410) broken.push({ ...item, reason: 'page introuvable' })
      else if (status >= 500 && !item.external) broken.push({ ...item, reason: 'erreur du serveur' })
    }
  }
  await Promise.all(Array.from({ length: CONCURRENCY }, worker))
  return { checked, broken }
}
