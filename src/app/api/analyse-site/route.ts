import { NextRequest, NextResponse } from 'next/server'
import { AnalyseUrlError, assertPublicHost, normalizeUrl } from '@/lib/analyse/ssrf'
import { fetchPage, FetchPageError, type FetchedPage } from '@/lib/analyse/fetchPage'
import { parseHtml, type HtmlSignals } from '@/lib/analyse/html'
import { runPageSpeed, PageSpeedError, type PageSpeedData } from '@/lib/analyse/pagespeed'
import { checkLinks, type LinkReport } from '@/lib/analyse/links'
import { reviewDesign } from '@/lib/analyse/design'
import { buildReport } from '@/lib/analyse/report'
import { enter, leave, takeSlot, verifyTurnstile } from '@/lib/analyse/guard'

// Analyse gratuite d'un site (landing /analyse-site-internet-gratuite).
// Rien n'est conservé : ni l'adresse analysée, ni le bilan, ni l'IP (seulement une empreinte en mémoire, pour la limite).
// Aucune trace de l'adresse dans les journaux non plus. L'adresse part chez Google (PageSpeed), les captures chez Anthropic (avis design).

// Lecture de la page (12 s au plus, 24 s avec le repli en http), puis mesures Google mobile et ordinateur en parallèle
// avec la vérification des liens (50 s au plus), puis avis sur le design (45 s au plus, une nouvelle tentative)
export const maxDuration = 180

const MAX_BODY = 4096

const json = (body: unknown, status = 200, headers: Record<string, string> = {}) =>
  NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store', ...headers } })

const fail = (status: number, code: string, error: string, extra: Record<string, unknown> = {}) =>
  json({ error, code, ...extra }, status, extra.retryAfter ? { 'Retry-After': String(extra.retryAfter) } : {})

// Messages quand la page n'a pas pu être lue
const FETCH_NOTES: Record<string, string> = {
  TIMEOUT: 'Votre site a mis trop de temps à répondre à notre outil.',
  UNREACHABLE: 'Votre site n’a pas répondu à notre outil.',
  TLS: 'Notre outil n’a pas pu vérifier la connexion sécurisée (HTTPS) de votre site.',
  TOO_MANY_REDIRECTS: 'Votre page redirige trop de fois de suite.',
  UNREADABLE: 'Votre site a renvoyé une page illisible.',
}

const DESIGN_NOTES: Record<string, string> = {
  NO_SCREENSHOT: 'Google n’a pas fourni de capture de votre page : le design n’a pas pu être regardé, la note Design repose sur les vérifications de finition.',
  UNAVAILABLE: 'L’avis sur le design n’est pas disponible pour le moment : la note Design repose sur les vérifications de finition.',
}

const PSI_NOTES: Record<string, string> = {
  QUOTA: 'Google limite le nombre de mesures de vitesse et la limite est atteinte : la rapidité n’est pas notée. Relancez l’analyse dans quelques minutes pour l’avoir.',
  TIMEOUT: 'La mesure de vitesse de Google n’a pas répondu à temps : la rapidité n’est pas notée.',
  UNREACHABLE: 'Les serveurs de Google n’ont pas réussi à ouvrir votre page : la rapidité n’est pas notée.',
  FAILED: 'La mesure de vitesse de Google a échoué : la rapidité n’est pas notée.',
}

function clientIp(request: NextRequest): string {
  return request.headers.get('x-real-ip') || request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'inconnue'
}

// Repli en http seulement si le visiteur n'a pas tapé de protocole et que le site refuse https
async function readPage(url: URL, typedScheme: boolean): Promise<FetchedPage> {
  try {
    return await fetchPage(url)
  } catch (error) {
    if (typedScheme || url.protocol !== 'https:' || !(error instanceof FetchPageError) || !['UNREACHABLE', 'TLS'].includes(error.code)) throw error
    const http = new URL(url.href)
    http.protocol = 'http:'
    return fetchPage(http)
  }
}

export async function POST(request: NextRequest) {
  // Appels depuis le site uniquement (le navigateur envoie toujours l'origine d'un POST)
  const origin = request.headers.get('origin')
  if (origin) {
    let sameOrigin = false
    try {
      sameOrigin = new URL(origin).host === request.headers.get('host')
    } catch {}
    if (!sameOrigin) return fail(403, 'FORBIDDEN', 'Requête refusée.')
  }

  if (Number(request.headers.get('content-length') ?? 0) > MAX_BODY) return fail(413, 'TOO_LARGE', 'Requête trop longue.')
  const raw = await request.text()
  if (raw.length > MAX_BODY) return fail(413, 'TOO_LARGE', 'Requête trop longue.')
  let body: { url?: unknown; turnstileToken?: unknown }
  try {
    body = JSON.parse(raw)
  } catch {
    return fail(400, 'BAD_REQUEST', 'Requête invalide.')
  }

  let url: URL
  try {
    url = normalizeUrl(body.url)
  } catch (error) {
    if (error instanceof AnalyseUrlError) return fail(400, error.code, error.message)
    return fail(400, 'INVALID_URL', 'Adresse invalide.')
  }
  const typedScheme = typeof body.url === 'string' && /^\s*https?:\/\//i.test(body.url)

  const ip = clientIp(request)
  const slot = takeSlot(ip)
  if (!slot.ok) {
    return fail(429, 'RATE_LIMITED', 'Vous avez lancé beaucoup d’analyses d’affilée. Réessayez dans quelques minutes.', { retryAfter: slot.retryAfter })
  }
  if (!(await verifyTurnstile(body.turnstileToken, ip === 'inconnue' ? null : ip))) {
    return fail(400, 'TURNSTILE', 'La vérification anti-robot n’a pas abouti. Rechargez la page et réessayez.')
  }

  // Domaine inexistant ou interne : refusé avant toute connexion, et avant d'envoyer l'adresse à Google
  try {
    await assertPublicHost(url)
  } catch (error) {
    if (error instanceof AnalyseUrlError) return fail(400, error.code, error.message)
    throw error
  }

  if (!enter()) return fail(503, 'BUSY', 'Beaucoup d’analyses sont en cours. Réessayez dans une minute.', { retryAfter: 60 })
  try {
    const notes: string[] = []
    let page: FetchedPage | null = null
    let html: HtmlSignals | null = null
    let fetchCode: string | null = null

    try {
      page = await readPage(url, typedScheme)
    } catch (error) {
      // Redirection ou résolution vers une adresse non publique : on s'arrête là, Google compris
      if (error instanceof AnalyseUrlError || (error instanceof FetchPageError && error.code === 'BLOCKED')) {
        return fail(400, 'BLOCKED_URL', 'Cette adresse mène à un site non public : elle ne peut pas être analysée.')
      }
      if (error instanceof FetchPageError && error.code === 'DNS') {
        return fail(400, 'INVALID_URL', 'Ce nom de domaine est introuvable. Vérifiez l’orthographe de l’adresse.')
      }
      fetchCode = error instanceof FetchPageError ? error.code : 'UNREACHABLE'
    }

    if (page) {
      if (page.status >= 400) notes.push(`Votre site a répondu à notre outil par une erreur ${page.status} : le contenu et la prise de contact n’ont pas pu être lus.`)
      else if (!page.isHtml) notes.push('Cette adresse ne renvoie pas une page web : le contenu et la prise de contact n’ont pas pu être lus.')
      else {
        html = parseHtml(page.html, page.finalUrl)
        if (page.truncated) notes.push('Votre page est très lourde : notre outil n’en a lu que le début.')
      }
    } else if (fetchCode) {
      notes.push(`${FETCH_NOTES[fetchCode] ?? FETCH_NOTES.UNREACHABLE} Le contenu et la prise de contact n’ont pas pu être lus.`)
    }

    // Google mesure l'adresse finale (après redirections) quand on la connaît
    const target = page && page.status < 400 ? page.finalUrl : url.href
    let psi: PageSpeedData | null = null
    let psiCode: string | null = null
    // Mobile pour le bilan, ordinateur pour la capture du design, liens de la page : les trois en même temps
    const [mobile, desktop, linkCheck] = await Promise.allSettled([
      runPageSpeed(target),
      runPageSpeed(target, 'DESKTOP'),
      html ? checkLinks(html.links) : Promise.resolve(null),
    ])
    if (mobile.status === 'fulfilled') psi = mobile.value
    else {
      psiCode = mobile.reason instanceof PageSpeedError ? mobile.reason.code : 'FAILED'
      notes.push(PSI_NOTES[psiCode] ?? PSI_NOTES.FAILED)
    }
    const desktopScreenshot = desktop.status === 'fulfilled' ? desktop.value.screenshot : null
    const links: LinkReport | null = linkCheck.status === 'fulfilled' ? linkCheck.value : null

    if (!html && !psi) {
      // Ni notre outil ni Google n'ont pu ouvrir la page : c'est en soi le constat
      return fail(422, 'SITE_UNREACHABLE', psiCode === 'QUOTA'
        ? 'Votre site n’a pas répondu à notre outil, et la mesure de Google est momentanément indisponible. Réessayez dans quelques minutes.'
        : `${(fetchCode && FETCH_NOTES[fetchCode]) || 'Votre site n’a pas pu être ouvert.'} Google n’a pas réussi à l’ouvrir non plus : vos visiteurs risquent de tomber sur une page d’erreur.`)
    }

    const finalUrl = page?.finalUrl ?? psi?.finalUrl ?? url.href
    const host = new URL(finalUrl).hostname.replace(/^www\./, '')
    const designResult = await reviewDesign(host, psi?.screenshot ?? null, desktopScreenshot)
    const design = 'review' in designResult ? designResult.review : null
    if ('error' in designResult) notes.push(DESIGN_NOTES[designResult.error === 'NO_SCREENSHOT' ? 'NO_SCREENSHOT' : 'UNAVAILABLE'])
    // Certificat refusé par notre outil mais page ouverte en HTTPS par le Chrome de Google : pas d'alerte pour le visiteur
    const tlsError = fetchCode === 'TLS' && !psi?.finalUrl?.startsWith('https:')
    const report = buildReport({
      url: finalUrl,
      redirectedFromHttp: url.protocol === 'http:' && finalUrl.startsWith('https:'),
      tlsError,
      html,
      robotsHeader: page?.robotsHeader ?? '',
      psi,
      desktopScreenshot,
      design,
      links,
      notes,
    })
    return json(report)
  } finally {
    leave()
  }
}
