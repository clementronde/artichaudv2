// Bilan renvoyé par /api/analyse-site et affiché par la landing. Types seuls : importables côté navigateur.

// Bandes de couleur de Lighthouse : 90 à 100 bon, 50 à 89 à améliorer, 0 à 49 faible
export type Band = 'good' | 'average' | 'poor'
export type PillarId = 'speed' | 'seo' | 'mobile' | 'contact' | 'design'
export type CheckStatus = 'ok' | 'warn' | 'ko'
// Formules de la landing qui règlent les problèmes repérés (ids de src/data/offers.ts)
export type OfferChoice = 'presence' | 'refonte' | 'express-pack'

export type Check = { id: string; pillar: PillarId; label: string; status: CheckStatus; detail: string }
export type Pillar = { id: PillarId; label: string; score: number | null; band: Band | null }
export type Recommendation = { id: string; priority: 1 | 2 | 3; title: string; text: string; offerId: OfferChoice }
export type Metric = { id: string; label: string; value: string; band: Band | null }
// Deux notes séparées : ce que voit le visiteur (design) et ce que mesure Google (technique)
export type ScoreId = 'design' | 'technique'
export type Score = { id: ScoreId; label: string; hint: string; score: number | null; band: Band | null }

// Avis de Claude sur le premier écran (mobile et ordinateur), notes de 0 à 10 par critère, note sur 100
export type DesignReview = {
  score: number
  looksDated: boolean
  firstImpression: string
  criteria: { id: string; label: string; score: number; comment: string }[]
  problems: { title: string; detail: string; severity: 1 | 2 | 3 }[]
  strengths: string[]
}

export type AnalyseReport = {
  url: string
  host: string
  analysedAt: string
  // Note de design et note technique, sur 100 ; le verdict suit la plus faible
  scores: Score[]
  verdict: { level: 1 | 2 | 3 | 4; answer: string; text: string }
  offerId: OfferChoice
  pillars: Pillar[]
  checks: Check[]
  recommendations: Recommendation[]
  // Mesures des vrais visiteurs (Chrome), pour la page ou pour tout le site ; null si trop peu de trafic
  field: { scope: 'page' | 'origin'; metrics: Metric[] } | null
  // Mesures du test Lighthouse (mobile simulé)
  lab: Metric[]
  screenshot: string | null
  desktopScreenshot: string | null
  // Avis sur le design ; null si l'avis n'a pas pu être donné (voir notes)
  design: DesignReview | null
  technical: { label: string; detail: string }[]
  cms: string | null
  // Limites du bilan (mesure indisponible, page lue en partie…)
  notes: string[]
}

export type AnalyseError = { error: string; code: string; retryAfter?: number }
