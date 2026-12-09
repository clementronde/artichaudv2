'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import type { Formule } from '@/components/landing/metiers'
import type { AnalyseError, AnalyseReport, Band, Check, CheckStatus, DesignReview, Metric, OfferChoice, Pillar, PillarId, Recommendation } from '@/lib/analyse/types'

// Bilan de l'outil d'analyse, affiché sous le hero : chargement, erreur ou résultat.
// Même palette et mêmes cartes que MetierLanding (bordeaux #30041b, rose #f70046, gris #f2f2f2).

export type AnalyseState =
  | { status: 'idle' }
  | { status: 'loading'; url: string; startedAt: number }
  | { status: 'done'; report: AnalyseReport }
  | { status: 'error'; url: string; error: AnalyseError }

type Props = {
  state: AnalyseState
  formules: Formule[]
  onChooseOffer: (id: OfferChoice) => void
  onCallback: () => void
  onEditUrl: () => void
}

// Couleurs des bandes Lighthouse, foncées pour rester lisibles sur fond clair (contraste ≥ 4,5:1)
const BAND_COLOR: Record<Band, string> = { good: '#0a7d34', average: '#a85400', poor: '#d4003c' }
const BAND_LABEL: Record<Band, string> = { good: 'Bon', average: 'À améliorer', poor: 'Faible' }
const PRIORITY_LABEL = { 1: 'Urgent', 2: 'Important', 3: 'Bonus' } as const
// Pastilles posées sur le fond bordeaux des priorités
const PRIORITY_CLASS = { 1: 'bg-[#f70046] text-white', 2: 'bg-white text-[#30041b]', 3: 'border border-white/40 text-white' } as const
const Pill = ({ onClick, children, variant = 'dark' }: { onClick: () => void; children: React.ReactNode; variant?: 'dark' | 'light' | 'pink' }) => (
  <button
    type="button"
    onClick={onClick}
    className={`inline-flex items-center gap-2 rounded-full px-[28px] py-[16px] font-[family-name:var(--font-dm-sans)] text-[16px] leading-[1.44] md:text-[18px] transition-colors duration-300 ${
      variant === 'pink' ? 'bg-[#f70046] text-white hover:bg-[#d4003c]'
        : variant === 'light' ? 'border border-[#30041b] bg-white text-[#30041b] hover:border-[#f70046] hover:text-[#f70046]'
          : 'bg-[#30041b] text-white hover:bg-[#f70046]'
    }`}
  >
    {children}
  </button>
)

const BandChip = ({ band, labels = BAND_LABEL }: { band: Band | null; labels?: Record<Band, string> }) =>
  band ? (
    <span className="inline-flex shrink-0 items-center gap-2 text-[14px] font-medium" style={{ color: BAND_COLOR[band] }}>
      <span aria-hidden className="size-[10px] rounded-full" style={{ background: BAND_COLOR[band] }} />
      {labels[band]}
    </span>
  ) : (
    <span className="shrink-0 text-[14px] text-[#30041b]/60">Non mesuré</span>
  )

const STATUS_ICON: Record<CheckStatus, { symbol: string; color: string; label: string }> = {
  ok: { symbol: '✓', color: BAND_COLOR.good, label: 'Bon' },
  warn: { symbol: '!', color: BAND_COLOR.average, label: 'À améliorer' },
  ko: { symbol: '✕', color: BAND_COLOR.poor, label: 'À corriger' },
}

const CheckRow = ({ check }: { check: Check }) => {
  const icon = STATUS_ICON[check.status]
  return (
    <li className="flex gap-3 border-b border-[#30041b]/10 py-3 last:border-b-0">
      <span
        className="mt-[2px] flex size-[22px] shrink-0 items-center justify-center rounded-full text-[13px] font-bold text-white"
        style={{ background: icon.color }}
        aria-label={icon.label}
      >
        {icon.symbol}
      </span>
      <div className="flex min-w-0 flex-col gap-[2px]">
        <span className="text-[16px] font-medium">{check.label}</span>
        <span className="break-words text-[16px] leading-[1.5] text-[#30041b]/70">{check.detail}</span>
      </div>
    </li>
  )
}

// --- CHARGEMENT ---

const STEPS = [
  { at: 0, label: 'Ouverture de votre page' },
  { at: 3, label: 'Lecture des titres, des textes, des images et des boutons' },
  { at: 6, label: 'Google teste la page sur téléphone et sur ordinateur ; vérification des liens' },
  { at: 40, label: 'Regard sur le design, à partir des captures' },
  { at: 65, label: 'Calcul du bilan' },
]

function Loading({ url, startedAt }: { url: string; startedAt: number }) {
  const [elapsed, setElapsed] = useState(0)
  useEffect(() => {
    const timer = setInterval(() => setElapsed(Math.floor((Date.now() - startedAt) / 1000)), 1000)
    return () => clearInterval(timer)
  }, [startedAt])
  const current = STEPS.reduce((index, step, i) => (elapsed >= step.at ? i : index), 0)

  return (
    <div className="flex flex-col gap-8 bg-[#f2f2f2] px-[22px] py-[32px] md:px-[38px] md:py-[48px]" role="status" aria-live="polite">
      <div className="flex flex-col gap-2">
        <p className="text-[16px]">Analyse en cours · {elapsed} s</p>
        <h2 className="break-words text-[32px] leading-[1.2] md:text-[40px]">{url}</h2>
      </div>
      <div className="h-[4px] w-full overflow-hidden bg-white">
        <div className="h-full w-1/3 animate-[analyse-progress_1.6s_ease-in-out_infinite] bg-[#f70046]" />
      </div>
      <ol className="flex flex-col gap-3 text-[16px] md:text-[18px]">
        {STEPS.map((step, i) => (
          <li key={step.label} className={`flex items-center gap-3 transition-opacity duration-500 ${i > current ? 'opacity-40' : ''}`}>
            <span
              aria-hidden
              className={`flex size-[22px] items-center justify-center rounded-full text-[12px] ${i < current ? 'bg-[#30041b] text-white' : i === current ? 'border-2 border-[#f70046]' : 'border border-[#30041b]/40'}`}
            >
              {i < current ? '✓' : ''}
            </span>
            {step.label}
          </li>
        ))}
      </ol>
      <p className="max-w-[620px] font-[family-name:var(--font-dm-sans)] text-[16px] leading-[1.5] text-[#30041b]/70">
        Comptez une à deux minutes : Google charge vraiment votre page sur un téléphone et un ordinateur simulés, puis une IA regarde le résultat.
      </p>
      <style>{`@keyframes analyse-progress { 0% { transform: translateX(-100%) } 100% { transform: translateX(300%) } }`}</style>
    </div>
  )
}

// --- ERREUR ---

function ErrorPanel({ url, error, onCallback, onEditUrl }: { url: string; error: AnalyseError; onCallback: () => void; onEditUrl: () => void }) {
  const unreachable = error.code === 'SITE_UNREACHABLE'
  return (
    <div className={`flex flex-col gap-6 px-[22px] py-[32px] md:px-[38px] md:py-[48px] ${unreachable ? 'bg-[#30041b] text-white' : 'bg-[#f2f2f2]'}`} role="alert">
      <div className="flex flex-col gap-2">
        <p className="text-[16px]">{unreachable ? 'Votre site ne s’ouvre pas' : 'Analyse impossible'}</p>
        <h2 className="break-words text-[32px] leading-[1.2] md:text-[40px]">{url}</h2>
      </div>
      <p className="max-w-[720px] text-[18px] leading-[1.4] md:text-[22px]">{error.error}</p>
      <div className="flex flex-wrap gap-[10px]">
        {unreachable ? (
          <>
            <Pill variant="pink" onClick={onCallback}>→ Être rappelé pour en parler</Pill>
            <Pill variant="light" onClick={onEditUrl}>Vérifier l’adresse</Pill>
          </>
        ) : (
          <Pill onClick={onEditUrl}>Modifier l’adresse</Pill>
        )}
      </div>
    </div>
  )
}

// --- BILAN ---
// Échelle des textes, celle des pages de Charlotte (MetierLanding, LandingSeo) :
// chiffres 64 → 100 · énoncé 32 → 45 · titre de section 32 → 40 · titre de ligne dépliable 18 → 22 ·
// titre de carte 22 (medium) · texte d'accroche 18 → 22 · texte courant 16 · légende 14 · étiquette 13.
// Même langage que les sections de MetierLanding : titre à gauche sur quatre colonnes, contenu à droite,
// lignes dépliables comme la FAQ, cartes grises, bloc bordeaux pour les priorités.
// Deux chiffres visibles d'emblée, la note de design et la note technique : le détail des mesures se déplie à la demande.

const DM = 'font-[family-name:var(--font-dm-sans)]'

// Les cinq piliers, posés comme les questions de la page (« Cinq questions sur votre site »)
const PILLAR_QUESTION: Record<PillarId, string> = {
  design: 'Donne-t-il envie ?',
  speed: 'Est-il rapide sur téléphone ?',
  seo: 'Google le comprend-il ?',
  contact: 'Peut-on vous contacter facilement ?',
  mobile: 'Se lit-il bien sur mobile ?',
}

const SPEED_SUMMARY: Record<Band, string> = {
  good: 'Votre page s’affiche vite sur téléphone.',
  average: 'Votre page met un peu de temps à s’afficher sur téléphone.',
  poor: 'Votre page est lente à s’afficher sur téléphone : des visiteurs partent avant de la voir.',
}

// Une phrase par pilier : le problème le plus important, tel quel, plutôt qu'un score
function pillarSummary(pillar: Pillar, checks: Check[]): string {
  if (pillar.id === 'speed') return pillar.band ? SPEED_SUMMARY[pillar.band] : 'La vitesse n’a pas pu être mesurée cette fois-ci.'
  if (pillar.score === null) return 'Ce point n’a pas pu être vérifié cette fois-ci.'
  const issues = [...checks.filter((check) => check.status === 'ko'), ...checks.filter((check) => check.status === 'warn')]
  if (!issues.length) return 'Rien à redire sur ce point.'
  const others = issues.length - 1
  return others ? `${issues[0].detail} Et ${others === 1 ? 'un autre point' : `${others} autres points`} à revoir.` : issues[0].detail
}

const Plus = ({ group }: { group: 'row' | 'more' }) => (
  <span
    aria-hidden
    className={`text-[28px] leading-none transition-transform duration-300 ${group === 'row' ? 'group-open/row:rotate-45' : 'group-open/more:rotate-45'}`}
  >
    +
  </span>
)

const SectionTitle = ({ label, title, text, dark = false }: { label: string; title: string; text?: string; dark?: boolean }) => (
  <div className="flex flex-col gap-[14px]">
    <p className={`text-[16px] ${dark ? 'text-white/60' : ''}`}>{label}</p>
    <h2 className="text-[32px] leading-[1.2] md:text-[40px]">{title}</h2>
    {text && <p className={`${DM} max-w-[380px] text-[16px] leading-[1.5] ${dark ? 'text-white/60' : 'text-[#30041b]/60'}`}>{text}</p>}
  </div>
)

// Captures de Google : l'écran d'ordinateur, et le téléphone posé devant son coin
function Screens({ host, mobile, desktop }: { host: string; mobile: string | null; desktop: string | null }) {
  if (!mobile && !desktop) return null
  const both = Boolean(mobile && desktop)
  return (
    <figure className="flex flex-col gap-4">
      <div className={`relative ${both ? 'pb-[14%] pr-[9%]' : ''}`}>
        {desktop && (
          <div className="overflow-hidden rounded-[10px] bg-white shadow-[0_8px_20px_rgba(0,0,0,0.12)]">
            <div aria-hidden className="flex h-[22px] items-center gap-[6px] bg-[#30041b] px-3">
              {[0, 1, 2].map((dot) => <span key={dot} className="size-[7px] rounded-full bg-white/40" />)}
            </div>
            <div className="relative aspect-[1350/940] w-full">
              <Image src={desktop} alt={`Page d’accueil de ${host} sur ordinateur`} fill unoptimized sizes="(min-width: 768px) 42vw, 90vw" className="object-cover object-top" />
            </div>
          </div>
        )}
        {mobile && (
          <div className={both ? 'absolute bottom-0 right-0 w-[27%]' : 'mx-auto w-[220px]'}>
            <div className="relative aspect-[412/823] overflow-hidden rounded-[12px] border-[3px] border-[#30041b] bg-white shadow-[0_8px_20px_rgba(0,0,0,0.2)] md:rounded-[22px] md:border-[6px]">
              <Image src={mobile} alt={`Page d’accueil de ${host} sur téléphone`} fill unoptimized sizes="220px" className="object-cover object-top" />
            </div>
          </div>
        )}
      </div>
      <figcaption className="text-[14px] text-[#30041b]/60">
        Votre page, telle que Google l’a vue{both ? ' sur ordinateur et sur téléphone' : desktop ? ' sur ordinateur' : ' sur téléphone'}
      </figcaption>
    </figure>
  )
}

const MetricList = ({ metrics }: { metrics: Metric[] }) => (
  <ul>
    {metrics.map((metric) => (
      <li key={metric.id} className="flex items-center justify-between gap-4 border-b border-[#30041b]/10 py-3 last:border-b-0">
        <span className="text-[16px]">{metric.label}</span>
        <span className="flex shrink-0 items-center gap-3">
          <span className="text-[16px] font-medium">{metric.value}</span>
          <BandChip band={metric.band} />
        </span>
      </li>
    ))}
  </ul>
)

function SpeedDetail({ report }: { report: AnalyseReport }) {
  const intro = report.field
    ? report.field.scope === 'page'
      ? 'Mesures réelles des visiteurs qui utilisent Chrome, sur cette page.'
      : 'Mesures réelles des visiteurs qui utilisent Chrome, sur l’ensemble de votre site : cette page seule a trop peu de visites.'
    : 'Test de Google sur un téléphone et une connexion simulés : votre site a trop peu de visites pour des mesures réelles.'
  const metrics = report.field?.metrics ?? report.lab
  return (
    <div className="flex flex-col gap-2">
      <p className={`${DM} text-[14px] leading-[1.5] text-[#30041b]/60`}>{intro}</p>
      {metrics.length > 0 && <MetricList metrics={metrics} />}
    </div>
  )
}

function PillarRow({ pillar, checks, report }: { pillar: Pillar; checks: Check[]; report: AnalyseReport }) {
  const isSpeed = pillar.id === 'speed'
  const hasDetail = isSpeed ? Boolean(report.field || report.lab.length) : checks.length > 0
  const head = (
    <div className="flex min-w-0 flex-1 flex-col gap-2">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <h3 className="text-[18px] md:text-[22px]">{PILLAR_QUESTION[pillar.id]}</h3>
        <BandChip band={pillar.band} />
      </div>
      <p className={`${DM} text-[16px] leading-[1.5] text-[#30041b]/70`}>{pillarSummary(pillar, checks)}</p>
    </div>
  )
  if (!hasDetail) {
    return <div className="flex items-start gap-6 border-b border-[#30041b]/20 py-6 pr-[38px]">{head}</div>
  }
  return (
    <details data-fold className="group/row border-b border-[#30041b]/20 py-6 [&_summary::-webkit-details-marker]:hidden">
      <summary className="flex cursor-pointer list-none items-start gap-6">
        {head}
        <Plus group="row" />
      </summary>
      <div className="pt-4 md:pr-[50px]">
        {isSpeed ? <SpeedDetail report={report} /> : <ul>{checks.map((check) => <CheckRow key={check.id} check={check} />)}</ul>}
      </div>
    </details>
  )
}

const SEVERITY_LABEL = { 1: 'Gênant', 2: 'À revoir', 3: 'Détail' } as const
const SEVERITY_CLASS = { 1: 'bg-[#d4003c] text-white', 2: 'bg-[#30041b] text-white', 3: 'border border-[#30041b]/40' } as const
// Critères notés de 0 à 10 : affichés en mots, avec la même échelle que la consigne donnée à l'IA
const criterionBand = (score: number): Band => (score >= 7 ? 'good' : score >= 5 ? 'average' : 'poor')
const CRITERION_LABEL: Record<Band, string> = { good: 'Bon', average: 'Moyen', poor: 'À revoir' }

function DesignSection({ design }: { design: DesignReview }) {
  return (
    <section className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-5">
      <div className="md:col-span-4">
        <SectionTitle
          label="L’avis sur le design"
          title="Ce que voit un visiteur en arrivant"
          text="Avis donné par une IA (Claude, d’Anthropic) à partir des captures du premier écran : un regard extérieur, pas une mesure."
        />
      </div>
      <div className="flex flex-col gap-12 md:col-span-7 md:col-start-6">
        <p className="text-[18px] leading-[1.4] md:text-[22px]">« {design.firstImpression} »</p>
        {design.problems.length > 0 && (
          <div className="flex flex-col gap-4">
            <h3 className="text-[16px]">Ce qui peut faire partir un client</h3>
            <ul className="grid grid-cols-1 gap-[5px] sm:grid-cols-2">
              {design.problems.map((problem, i) => (
                <li key={i} className="flex flex-col gap-3 bg-[#f2f2f2] px-[26px] py-[24px]">
                  <span className={`self-start rounded-full px-3 py-[2px] text-[13px] ${SEVERITY_CLASS[problem.severity]}`}>{SEVERITY_LABEL[problem.severity]}</span>
                  <h4 className="text-[22px] font-medium leading-[1.25]">{problem.title}</h4>
                  <p className={`${DM} text-[16px] leading-[1.5] text-[#30041b]/70`}>{problem.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
        {design.strengths.length > 0 && (
          <div className="flex flex-col gap-3">
            <h3 className="text-[16px]">Ce qui fonctionne</h3>
            <ul className="flex flex-col gap-2">
              {design.strengths.map((strength, i) => (
                <li key={i} className="flex gap-3 text-[16px] leading-[1.5]">
                  <span aria-hidden style={{ color: BAND_COLOR.good }}>✓</span>
                  {strength}
                </li>
              ))}
            </ul>
          </div>
        )}
        {design.criteria.length > 0 && (
          <details data-fold className="group/more border-y border-[#30041b]/20 py-5 [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[18px] md:text-[22px]">
              Le détail, critère par critère
              <Plus group="more" />
            </summary>
            <ul className="mt-3">
              {design.criteria.map((criterion) => (
                <li key={criterion.id} className="flex flex-col gap-1 border-b border-[#30041b]/10 py-3 last:border-b-0">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[16px] font-medium">{criterion.label}</span>
                    <BandChip band={criterionBand(criterion.score)} labels={CRITERION_LABEL} />
                  </div>
                  <p className={`${DM} text-[16px] leading-[1.5] text-[#30041b]/70`}>{criterion.comment}</p>
                </li>
              ))}
            </ul>
          </details>
        )}
      </div>
    </section>
  )
}

function Priorities({ recommendations, formuleOf, onChooseOffer }: {
  recommendations: Recommendation[]
  formuleOf: (id: OfferChoice) => Formule | undefined
  onChooseOffer: (id: OfferChoice) => void
}) {
  const [showAll, setShowAll] = useState(false)
  const visible = showAll ? recommendations : recommendations.slice(0, 3)
  return (
    <section className="grid grid-cols-1 gap-10 bg-[#30041b] px-[22px] py-[40px] text-white md:grid-cols-12 md:gap-5 md:px-[38px] md:py-[64px]">
      <div className="md:col-span-4">
        <SectionTitle
          dark
          label="Vos priorités"
          title={recommendations.length ? 'Ce qu’on corrigerait, dans l’ordre' : 'Rien d’urgent à corriger'}
          text={recommendations.length ? 'Chaque point renvoie à la formule qui le règle.' : undefined}
        />
      </div>
      <div className="flex flex-col gap-[10px] md:col-span-8 md:col-start-5">
        {recommendations.length === 0 ? (
          <p className="max-w-[620px] text-[18px] leading-[1.4] md:text-[22px]">
            Votre page passe toutes nos vérifications. Pour qu’elle le reste, le suivi mensuel garde votre site à jour et travaille votre visibilité locale.
          </p>
        ) : (
          <ol className="flex flex-col gap-[10px]">
            {visible.map((reco, i) => {
              const formule = formuleOf(reco.offerId)
              return (
                <li key={reco.id} className="relative flex flex-col gap-6 border border-white/40 px-[24px] py-[28px] md:px-[34px]">
                  <span aria-hidden className="absolute right-[24px] top-[22px] text-[40px] leading-none text-white/20 md:right-[34px]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className={`self-start rounded-full px-3 py-[3px] text-[13px] ${PRIORITY_CLASS[reco.priority]}`}>{PRIORITY_LABEL[reco.priority]}</span>
                  <div className="flex max-w-[600px] flex-col gap-2 pr-10">
                    <h3 className="text-[22px] font-medium">{reco.title}</h3>
                    <p className={`${DM} text-[16px] leading-[1.5] text-white/75`}>{reco.text}</p>
                  </div>
                  {formule && (
                    <div className="flex flex-col gap-4 border-t border-white/20 pt-5 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-[16px] text-white/70">
                        Ce qui le règle : <span className="text-white">{formule.name}</span> <span className="text-[#f70046]">· {formule.price}</span>
                      </p>
                      <button
                        type="button"
                        onClick={() => onChooseOffer(formule.offerId as OfferChoice)}
                        className={`group/btn inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-white px-[20px] py-[12px] ${DM} text-[16px] transition-colors duration-300 hover:border-[#f70046] hover:bg-[#f70046]`}
                      >
                        Choisir cette formule
                        <span aria-hidden className="transition-transform duration-300 group-hover/btn:translate-x-1">→</span>
                      </button>
                    </div>
                  )}
                </li>
              )
            })}
          </ol>
        )}
        {recommendations.length > 3 && (
          <button
            type="button"
            onClick={() => setShowAll((value) => !value)}
            className="mt-2 self-start text-[16px] underline decoration-white/40 underline-offset-4 hover:decoration-white"
          >
            {showAll ? 'Voir moins' : `Voir les ${recommendations.length - 3} autres points`}
          </button>
        )}
      </div>
    </section>
  )
}

function Report({ report, formules, onChooseOffer, onCallback }: { report: AnalyseReport; formules: Formule[]; onChooseOffer: (id: OfferChoice) => void; onCallback: () => void }) {
  const formuleOf = (id: OfferChoice) => formules.find((f) => f.offerId === id)
  const advised = formuleOf(report.offerId)
  const date = new Date(report.analysedAt).toLocaleString('fr-FR', { dateStyle: 'long', timeStyle: 'short' })

  return (
    <div className="flex flex-col gap-20 md:gap-[110px]">
      {/* VERDICT : les deux notes, la réponse, les captures */}
      <div className="flex flex-col gap-[5px]">
        <div className="flex flex-col gap-10 bg-[#f2f2f2] px-[22px] py-[32px] md:gap-12 md:px-[38px] md:py-[56px]">
          <div className="flex flex-col gap-1">
            <p className="text-[16px]">Le bilan de {report.host}</p>
            <p className={`${DM} text-[14px] text-[#30041b]/60`}>Analysé le {date}{report.cms ? ` · Site fait avec ${report.cms}` : ''}</p>
          </div>
          {/* Les deux notes, en grand comme les chiffres du constat, sur toute la largeur */}
          <ul className="grid grid-cols-1 gap-[5px] sm:grid-cols-2">
            {report.scores.map((score) => (
              <li
                key={score.id}
                className="flex flex-col gap-4 bg-white px-[22px] py-[24px] md:px-[34px] md:py-[30px]"
                aria-label={score.score === null ? `${score.label} : non noté` : `${score.label} : ${score.score} sur 100`}
              >
                <div aria-hidden className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                  <p className="text-[22px] font-medium">{score.label}</p>
                  <BandChip band={score.band} />
                </div>
                <p aria-hidden className="flex items-baseline gap-2 leading-none">
                  <span className="text-[64px] md:text-[100px]" style={{ color: score.band ? BAND_COLOR[score.band] : undefined }}>{score.score ?? '–'}</span>
                  <span className="text-[16px] text-[#30041b]/50 md:text-[22px]">/ 100</span>
                </p>
                <p aria-hidden className={`${DM} text-[14px] leading-[1.5] text-[#30041b]/60`}>{score.hint}</p>
              </li>
            ))}
          </ul>
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-5">
            <div className="flex flex-col gap-10 md:col-span-6">
              <div className="flex flex-col gap-4">
                <h2 className="text-[32px] leading-[1.2] md:text-[45px]">{report.verdict.answer}</h2>
                <p className="max-w-[600px] text-[18px] leading-[1.4] md:text-[22px]">{report.verdict.text}</p>
              </div>
              <div className="flex flex-wrap gap-[10px]">
                <Pill variant="pink" onClick={onCallback}>→ Être rappelé pour en parler</Pill>
                {advised && (
                  <Pill variant="light" onClick={() => onChooseOffer(advised.offerId as OfferChoice)}>
                    Formule conseillée : {advised.name} · {advised.price}
                  </Pill>
                )}
              </div>
            </div>
            <div className="self-center md:col-span-5 md:col-start-8">
              <Screens host={report.host} mobile={report.screenshot} desktop={report.desktopScreenshot} />
            </div>
          </div>
        </div>
        {report.notes.length > 0 && (
          <ul className={`${DM} flex flex-col gap-2 border-l-[3px] border-[#f70046] bg-white px-[22px] py-4 text-[16px] leading-[1.5] md:px-[30px]`}>
            {report.notes.map((note) => <li key={note}>{note}</li>)}
          </ul>
        )}
      </div>

      {/* EN BREF : une ligne par question, le détail des vérifications se déplie */}
      <section className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-5">
        <div className="md:col-span-4">
          <SectionTitle label="En bref" title="Cinq questions sur votre site" text="Ouvrez une ligne pour voir ce que l’outil a vérifié." />
        </div>
        <div className="flex flex-col border-t border-[#30041b]/20 md:col-span-7 md:col-start-6">
          {report.pillars.map((pillar) => (
            <PillarRow key={pillar.id} pillar={pillar} checks={report.checks.filter((check) => check.pillar === pillar.id)} report={report} />
          ))}
        </div>
      </section>

      {report.design && <DesignSection design={report.design} />}

      <Priorities recommendations={report.recommendations} formuleOf={formuleOf} onChooseOffer={onChooseOffer} />

      <div className="flex flex-col gap-6">
        {report.technical.length > 0 && (
          <details data-fold className="group/more border-y border-[#30041b]/20 py-6 [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[18px] md:text-[22px]">
              Pistes techniques de Google, pour votre prestataire
              <Plus group="more" />
            </summary>
            <ul className="mt-4 flex flex-col gap-3 md:max-w-[900px]">
              {report.technical.map((item) => (
                <li key={item.label} className="flex flex-col gap-[2px] border-b border-[#30041b]/10 pb-3 last:border-b-0">
                  <span className="text-[16px] font-medium">{item.label}</span>
                  <span className={`${DM} text-[14px] text-[#30041b]/60`}>{item.detail}</span>
                </li>
              ))}
            </ul>
          </details>
        )}
        <p className={`${DM} max-w-[900px] text-[14px] leading-[1.5] text-[#30041b]/60`}>
          Mesures automatiques, sur cette page seulement et au moment de l’analyse : elles peuvent varier d’une analyse à l’autre.
          Vitesse et tests mobiles : Google PageSpeed Insights (Lighthouse). Avis sur le design : une IA (Claude, d’Anthropic), à partir des captures.
          Rien n’est conservé : ce bilan disparaît quand vous quittez la page.
        </p>
      </div>
    </div>
  )
}

export default function AnalyseResult({ state, formules, onChooseOffer, onCallback, onEditUrl }: Props) {
  if (state.status === 'idle') return null
  return (
    <section aria-label="Bilan de votre site" className="px-6 text-[#30041b] md:px-10">
      {state.status === 'loading' && <Loading url={state.url} startedAt={state.startedAt} />}
      {state.status === 'error' && <ErrorPanel url={state.url} error={state.error} onCallback={onCallback} onEditUrl={onEditUrl} />}
      {state.status === 'done' && <Report report={state.report} formules={formules} onChooseOffer={onChooseOffer} onCallback={onCallback} />}
    </section>
  )
}
