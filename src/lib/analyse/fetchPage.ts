import http from 'node:http'
import https from 'node:https'
import zlib from 'node:zlib'
import type { IncomingMessage } from 'node:http'
import { assertAllowedUrl, safeLookup, AnalyseUrlError } from './ssrf'

// Lecture du HTML de la page analysée, à travers les verrous de ./ssrf : délais, taille maximale, redirections revérifiées.

const MAX_REDIRECTS = 5
// HTML décompressé lu au plus : au-delà, on analyse le début de la page
const MAX_BYTES = 1_500_000
// Délai total (redirections comprises) et délai d'inactivité d'une connexion
const TOTAL_TIMEOUT_MS = 12_000
const SOCKET_TIMEOUT_MS = 8_000

const USER_AGENT = 'Mozilla/5.0 (compatible; ArtichaudAnalyse/1.0; +https://artichaud-studio.fr/analyse-site-internet-gratuite)'

export type FetchErrorCode = 'DNS' | 'BLOCKED' | 'TIMEOUT' | 'UNREACHABLE' | 'TLS' | 'TOO_MANY_REDIRECTS' | 'UNREADABLE'

export class FetchPageError extends Error {
  constructor(public code: FetchErrorCode, message?: string) {
    super(message ?? code)
  }
}

export type FetchedPage = {
  finalUrl: string
  status: number
  // Redirections suivies (de http vers https, vers www…)
  redirects: string[]
  contentType: string
  isHtml: boolean
  html: string
  truncated: boolean
  robotsHeader: string
}

function requestOnce(url: URL, signal: AbortSignal, method: 'GET' | 'HEAD' = 'GET'): Promise<IncomingMessage> {
  return new Promise((resolve, reject) => {
    const client = url.protocol === 'https:' ? https : http
    const request = client.request(
      url,
      {
        method,
        headers: {
          'User-Agent': USER_AGENT,
          Accept: method === 'GET' ? 'text/html,application/xhtml+xml;q=0.9,*/*;q=0.1' : '*/*',
          'Accept-Language': 'fr-FR,fr;q=0.9,en;q=0.5',
          'Accept-Encoding': 'gzip, deflate, br',
        },
        // Chaque connexion, redirections comprises, passe par la résolution vérifiée
        lookup: safeLookup,
        // Pas de connexion partagée : chaque requête refait sa résolution
        agent: false,
        timeout: SOCKET_TIMEOUT_MS,
        signal,
      },
      resolve,
    )
    request.on('timeout', () => request.destroy(new FetchPageError('TIMEOUT')))
    request.on('error', reject)
    request.end()
  })
}

// Corps de la réponse, décompressé, coupé à MAX_BYTES (la taille compte après décompression : pas de bombe gzip)
function readBody(response: IncomingMessage): Promise<{ buffer: Buffer; truncated: boolean }> {
  return new Promise((resolve, reject) => {
    const encoding = String(response.headers['content-encoding'] ?? '').trim().toLowerCase()
    let stream: NodeJS.ReadableStream = response
    if (encoding === 'gzip' || encoding === 'x-gzip') stream = response.pipe(zlib.createGunzip())
    else if (encoding === 'deflate') stream = response.pipe(zlib.createInflate())
    else if (encoding === 'br') stream = response.pipe(zlib.createBrotliDecompress())

    const chunks: Buffer[] = []
    let size = 0
    let settled = false
    const finish = (truncated: boolean) => {
      if (settled) return
      settled = true
      response.destroy()
      resolve({ buffer: Buffer.concat(chunks), truncated })
    }
    const fail = (error: Error) => {
      if (settled) return
      settled = true
      response.destroy()
      reject(error)
    }

    stream.on('data', (chunk: Buffer) => {
      if (settled) return
      const room = MAX_BYTES - size
      if (chunk.length >= room) {
        chunks.push(chunk.subarray(0, room))
        size = MAX_BYTES
        finish(true)
        return
      }
      chunks.push(chunk)
      size += chunk.length
    })
    stream.on('end', () => finish(false))
    stream.on('error', fail)
    response.on('error', fail)
    response.on('aborted', () => fail(new FetchPageError('TIMEOUT')))
  })
}

// Encodage : en-tête HTTP, sinon balise <meta charset> du début du document, sinon UTF-8
function decode(buffer: Buffer, contentType: string): string {
  const fromHeader = /charset=["']?([\w-]+)/i.exec(contentType)?.[1]
  const head = buffer.subarray(0, 2048).toString('latin1')
  const fromMeta = /<meta[^>]+charset=["']?([\w-]+)/i.exec(head)?.[1]
  const label = (fromHeader || fromMeta || 'utf-8').toLowerCase()
  try {
    return new TextDecoder(label).decode(buffer)
  } catch {
    return new TextDecoder('utf-8').decode(buffer)
  }
}

const TLS_CODES = /^(CERT_|ERR_TLS_|UNABLE_TO_|DEPTH_ZERO_|SELF_SIGNED_|ERR_SSL_|EPROTO$)/

function toFetchError(error: unknown, signal: AbortSignal): Error {
  if (error instanceof FetchPageError || error instanceof AnalyseUrlError) return error
  if (signal.aborted) return new FetchPageError('TIMEOUT')
  const code = (error as NodeJS.ErrnoException)?.code ?? ''
  if (code === 'EBLOCKED') return new FetchPageError('BLOCKED')
  if (code === 'ENOTFOUND' || code === 'EAI_AGAIN' || code === 'ENODATA') return new FetchPageError('DNS')
  if (code === 'ABORT_ERR') return new FetchPageError('TIMEOUT')
  if (TLS_CODES.test(code)) return new FetchPageError('TLS', code)
  if (code.startsWith('Z_') || code.startsWith('ERR_BROTLI') || code.startsWith('ERR__ERROR_FORMAT')) return new FetchPageError('UNREADABLE')
  return new FetchPageError('UNREACHABLE', code || undefined)
}

const REDIRECT_STATUSES = new Set([301, 302, 303, 307, 308])

export async function fetchPage(start: URL): Promise<FetchedPage> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TOTAL_TIMEOUT_MS)
  const redirects: string[] = []
  let current = start
  try {
    for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
      const response = await requestOnce(current, controller.signal)
      const status = response.statusCode ?? 0
      const location = response.headers.location

      if (REDIRECT_STATUSES.has(status) && location) {
        response.resume()
        response.destroy()
        // La cible de la redirection repasse tous les contrôles (protocole, port, nom ; l'IP au moment de la connexion)
        const next = new URL(location, current)
        next.hash = ''
        assertAllowedUrl(next)
        redirects.push(current.href)
        current = next
        continue
      }

      const contentType = String(response.headers['content-type'] ?? '')
      const isHtml = !contentType || /text\/html|application\/xhtml\+xml/i.test(contentType)
      const robotsHeader = String(response.headers['x-robots-tag'] ?? '')
      if (!isHtml) {
        response.destroy()
        return { finalUrl: current.href, status, redirects, contentType, isHtml, html: '', truncated: false, robotsHeader }
      }
      const { buffer, truncated } = await readBody(response)
      return { finalUrl: current.href, status, redirects, contentType, isHtml, html: decode(buffer, contentType), truncated, robotsHeader }
    }
    throw new FetchPageError('TOO_MANY_REDIRECTS')
  } catch (error) {
    throw toFetchError(error, controller.signal)
  } finally {
    clearTimeout(timer)
  }
}

export type ProbeResult = { status: number } | { error: FetchErrorCode }

const PROBE_TIMEOUT_MS = 6_000

// Vérifie qu'un lien mène quelque part, sans lire la page : en-têtes seulement (HEAD, ou GET coupé dès la réponse).
// Mêmes verrous que fetchPage : adresse vérifiée à chaque connexion, redirections revérifiées.
export async function probeUrl(start: URL): Promise<ProbeResult> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), PROBE_TIMEOUT_MS)
  let current = start
  let method: 'HEAD' | 'GET' = 'HEAD'
  try {
    assertAllowedUrl(current)
    for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
      const response = await requestOnce(current, controller.signal, method)
      const status = response.statusCode ?? 0
      const location = response.headers.location
      response.destroy()
      if (REDIRECT_STATUSES.has(status) && location) {
        const next = new URL(location, current)
        next.hash = ''
        assertAllowedUrl(next)
        current = next
        continue
      }
      // Des serveurs répondent mal à HEAD : une erreur est confirmée en GET avant d'être retenue
      if (method === 'HEAD' && status >= 400) {
        method = 'GET'
        hop--
        continue
      }
      return { status }
    }
    return { error: 'TOO_MANY_REDIRECTS' }
  } catch (error) {
    const failure = toFetchError(error, controller.signal)
    return { error: failure instanceof FetchPageError ? failure.code : 'BLOCKED' }
  } finally {
    clearTimeout(timer)
  }
}
