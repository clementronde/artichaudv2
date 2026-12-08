// Google PageSpeed Insights API v5 : scores Lighthouse, Core Web Vitals réels (CrUX) et capture d'écran.
// Le bilan repose sur la version mobile ; la version ordinateur ne sert qu'à la capture regardée pour le design.
// La clé vient de PAGESPEED_API_KEY ; sans clé l'API répond quand même, avec un quota partagé bien plus bas.

const ENDPOINT = 'https://www.googleapis.com/pagespeedonline/v5/runPagespeed'
const TIMEOUT_MS = 50_000

export type LabMetric = { value: number; display: string; score: number | null }
export type FieldCategory = 'FAST' | 'AVERAGE' | 'SLOW'
export type FieldMetric = { percentile: number; category: FieldCategory }

export type PageSpeedData = {
  scores: { performance: number | null; accessibility: number | null; bestPractices: number | null; seo: number | null }
  lab: Partial<Record<'lcp' | 'cls' | 'tbt' | 'fcp' | 'si', LabMetric>>
  // Mesures des vrais visiteurs Chrome, pour la page ou à défaut pour le site entier ; absentes si trop peu de trafic
  field: { scope: 'page' | 'origin'; overall: FieldCategory | null; lcp?: FieldMetric; inp?: FieldMetric; cls?: FieldMetric } | null
  // Audits utiles au bilan (score 0 à 1, null quand l'audit ne s'applique pas)
  audits: Record<string, { score: number | null; title: string; display?: string }>
  // Pistes de vitesse de Lighthouse qui échouent, les plus coûteuses d'abord
  opportunities: { id: string; title: string; display?: string }[]
  screenshot: string | null
  finalUrl: string | null
}

export type PageSpeedErrorCode = 'QUOTA' | 'TIMEOUT' | 'UNREACHABLE' | 'FAILED'

export class PageSpeedError extends Error {
  constructor(public code: PageSpeedErrorCode, message?: string) {
    super(message ?? code)
  }
}

const AUDIT_IDS = [
  'color-contrast', 'target-size', 'tap-targets', 'font-size', 'viewport', 'meta-viewport', 'image-alt',
  'document-title', 'meta-description', 'is-crawlable', 'is-on-https', 'link-text', 'html-has-lang', 'http-status-code',
  'image-size-responsive', 'image-aspect-ratio', 'errors-in-console',
]

type RawAudit = {
  id?: string
  title?: string
  score?: number | null
  scoreDisplayMode?: string
  displayValue?: string
  numericValue?: number
  details?: { type?: string; data?: string; overallSavingsMs?: number }
  metricSavings?: Record<string, number>
}

type RawField = {
  metrics?: Record<string, { percentile?: number; category?: string }>
  overall_category?: string
  origin_fallback?: boolean
}

type RawResponse = {
  loadingExperience?: RawField
  originLoadingExperience?: RawField
  lighthouseResult?: {
    finalDisplayedUrl?: string
    finalUrl?: string
    runtimeError?: { code?: string; message?: string }
    categories?: Record<string, { score?: number | null; auditRefs?: { id: string; weight?: number }[] }>
    audits?: Record<string, RawAudit>
  }
  error?: { code?: number; message?: string; errors?: { reason?: string }[] }
}

const toScore = (score: number | null | undefined) => (typeof score === 'number' ? Math.round(score * 100) : null)
const isCategory = (value: unknown): value is FieldCategory => value === 'FAST' || value === 'AVERAGE' || value === 'SLOW'

function readField(raw: RawField | undefined, scope: 'page' | 'origin'): PageSpeedData['field'] {
  const metrics = raw?.metrics
  if (!metrics) return null
  const pick = (key: string): FieldMetric | undefined => {
    const metric = metrics[key]
    return metric && typeof metric.percentile === 'number' && isCategory(metric.category)
      ? { percentile: metric.percentile, category: metric.category }
      : undefined
  }
  const field = {
    scope: raw.origin_fallback ? 'origin' as const : scope,
    overall: isCategory(raw.overall_category) ? raw.overall_category : null,
    lcp: pick('LARGEST_CONTENTFUL_PAINT_MS'),
    inp: pick('INTERACTION_TO_NEXT_PAINT'),
    // L'API donne le CLS multiplié par 100
    cls: pick('CUMULATIVE_LAYOUT_SHIFT_SCORE'),
  }
  return field.lcp || field.inp || field.cls ? field : null
}

function readLab(audit: RawAudit | undefined): LabMetric | undefined {
  if (!audit || typeof audit.numericValue !== 'number') return undefined
  return { value: audit.numericValue, display: audit.displayValue ?? '', score: typeof audit.score === 'number' ? audit.score : null }
}

export async function runPageSpeed(url: string, strategy: 'MOBILE' | 'DESKTOP' = 'MOBILE'): Promise<PageSpeedData> {
  const params = new URLSearchParams({ url, strategy, locale: 'fr' })
  const requested = strategy === 'MOBILE' ? ['PERFORMANCE', 'ACCESSIBILITY', 'BEST_PRACTICES', 'SEO'] : ['PERFORMANCE']
  for (const category of requested) params.append('category', category)
  const key = process.env.PAGESPEED_API_KEY
  if (key) params.set('key', key)

  let response: Response
  try {
    response = await fetch(`${ENDPOINT}?${params}`, { cache: 'no-store', signal: AbortSignal.timeout(TIMEOUT_MS) })
  } catch (error) {
    const name = (error as Error)?.name
    throw new PageSpeedError(name === 'TimeoutError' || name === 'AbortError' ? 'TIMEOUT' : 'FAILED')
  }

  const data = (await response.json().catch(() => null)) as RawResponse | null
  if (!response.ok || !data) {
    const message = data?.error?.message ?? ''
    if (response.status === 429 || data?.error?.errors?.some((e) => e.reason === 'rateLimitExceeded')) throw new PageSpeedError('QUOTA')
    // Google n'a pas pu ouvrir la page (erreur, page vide, domaine inconnu)
    if (/FAILED_DOCUMENT_REQUEST|ERRORED_DOCUMENT_REQUEST|DNS_FAILURE|NO_FCP|NOT_HTML|INSECURE_DOCUMENT_REQUEST/.test(message)) {
      throw new PageSpeedError('UNREACHABLE', message.slice(0, 200))
    }
    throw new PageSpeedError('FAILED', `HTTP ${response.status}`)
  }

  const lighthouse = data.lighthouseResult
  if (!lighthouse || (lighthouse.runtimeError?.code && lighthouse.runtimeError.code !== 'NO_ERROR')) {
    throw new PageSpeedError('UNREACHABLE', lighthouse?.runtimeError?.code)
  }
  const categories = lighthouse.categories ?? {}
  const audits = lighthouse.audits ?? {}

  const selected: PageSpeedData['audits'] = {}
  for (const id of AUDIT_IDS) {
    const audit = audits[id]
    if (!audit || audit.scoreDisplayMode === 'notApplicable' || audit.scoreDisplayMode === 'manual') continue
    selected[id] = { score: typeof audit.score === 'number' ? audit.score : null, title: audit.title ?? id, display: audit.displayValue }
  }

  // Pistes : audits de performance hors métriques (poids nul) qui échouent, classés par gain estimé
  const opportunities = (categories.performance?.auditRefs ?? [])
    .filter((ref) => !ref.weight)
    .map((ref) => ({ ref, audit: audits[ref.id] }))
    .filter(({ audit }) => audit && typeof audit.score === 'number' && audit.score < 0.9
      && ['metricSavings', 'numeric', 'binary'].includes(audit.scoreDisplayMode ?? ''))
    .map(({ ref, audit }) => ({
      id: ref.id,
      title: audit.title ?? ref.id,
      display: audit.displayValue,
      savings: audit.details?.overallSavingsMs ?? audit.metricSavings?.LCP ?? audit.metricSavings?.FCP ?? 0,
    }))
    .sort((a, b) => b.savings - a.savings)
    .slice(0, 8)
    .map(({ id, title, display }) => ({ id, title, display }))

  const screenshot = audits['final-screenshot']?.details?.data
  return {
    scores: {
      performance: toScore(categories.performance?.score),
      accessibility: toScore(categories.accessibility?.score),
      bestPractices: toScore(categories['best-practices']?.score),
      seo: toScore(categories.seo?.score),
    },
    lab: {
      lcp: readLab(audits['largest-contentful-paint']),
      cls: readLab(audits['cumulative-layout-shift']),
      tbt: readLab(audits['total-blocking-time']),
      fcp: readLab(audits['first-contentful-paint']),
      si: readLab(audits['speed-index']),
    },
    field: readField(data.loadingExperience, 'page') ?? readField(data.originLoadingExperience, 'origin'),
    audits: selected,
    opportunities,
    // Seule une image encodée (data:image/…) est renvoyée au navigateur
    screenshot: typeof screenshot === 'string' && /^data:image\/(jpeg|webp|png);base64,/.test(screenshot) ? screenshot : null,
    finalUrl: lighthouse.finalDisplayedUrl ?? lighthouse.finalUrl ?? null,
  }
}
