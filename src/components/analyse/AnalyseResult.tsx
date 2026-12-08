'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import type { Formule } from '@/components/landing/metiers'
import type { AnalyseError, AnalyseReport, Band, Check, CheckStatus, DesignReview, OfferChoice, PillarId } from '@/lib/analyse/types'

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
const PILLAR_HINT: Record<PillarId, string> = {
  design: 'Apparence, liens, finition',
  speed: 'Score Lighthouse sur mobile',
  seo: 'Titre, textes, images, indexation',
  mobile: 'Affichage, contrastes, boutons',
  contact: 'Bouton, numéro, formulaire',
}

const Pill = ({ onClick, children, variant = 'dark' }: { onClick: () => void; children: React.ReactNode; variant?: 'dark' | 'light' | 'pink' }) => (
  <button
    type="button"
    onClick={onClick}
    className={`inline-flex items-center gap-2 rounded-full px-[28px] py-[16px] font-[family-name:var(--font-dm-sans)] text-[16px] leading-[1.44] transition-colors duration-300 ${
      variant === 'pink' ? 'bg-[#f70046] text-white hover:bg-[#d4003c]'
        : variant === 'light' ? 'border border-[#30041b] bg-white text-[#30041b] hover:border-[#f70046] hover:text-[#f70046]'
          : 'bg-[#30041b] text-white hover:bg-[#f70046]'
    }`}
  >
    {children}
  </button>
)

function Gauge({ score, band }: { score: number | null; band: Band | null }) {
  const radius = 52
  const circumference = 2 * Math.PI * radius
  const color = band ? BAND_COLOR[band] : '#30041b'
  return (
    <div className="relative size-[150px] shrink-0" role="img" aria-label={score === null ? 'Note non calculée' : `Note globale : ${score} sur 100`}>
      <svg viewBox="0 0 120 120" className="size-full -rotate-90" aria-hidden>
        <circle cx="60" cy="60" r={radius} fill="none" stroke="#f2f2f2" strokeWidth="10" />
        {score !== null && (
          <circle
            cx="60" cy="60" r={radius} fill="none" stroke={color} strokeWidth="10" strokeLinecap="round"
            strokeDasharray={circumference} strokeDashoffset={circumference * (1 - score / 100)}
            className="transition-[stroke-dashoffset] duration-1000 ease-out"
          />
        )}
      </svg>
      <div aria-hidden className="absolute inset-0 flex flex-col items-center justify-center leading-none">
        <span className="text-[48px] font-medium" style={{ color }}>{score ?? '–'}</span>
        <span className="mt-1 text-[14px] text-[#30041b]/60">/ 100</span>
      </div>
    </div>
  )
}

const BandChip = ({ band }: { band: Band | null }) =>
  band ? (
    <span className="inline-flex items-center gap-2 text-[14px] font-medium" style={{ color: BAND_COLOR[band] }}>
      <span aria-hidden className="size-[10px] rounded-full" style={{ background: BAND_COLOR[band] }} />
      {BAND_LABEL[band]}
    </span>
  ) : (
    <span className="text-[14px] text-[#30041b]/60">Non mesuré</span>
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
        <span className="break-words text-[15px] leading-[1.4] text-[#30041b]/70">{check.detail}</span>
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
        <h2 className="break-words text-[28px] leading-[1.2] md:text-[40px]">{url}</h2>
      </div>
      <div className="h-[4px] w-full overflow-hidden bg-white">
        <div className="h-full w-1/3 animate-[analyse-progress_1.6s_ease-in-out_infinite] bg-[#f70046]" />
      </div>
      <ol className="flex flex-col gap-3 text-[17px]">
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
      <p className="max-w-[620px] font-[family-name:var(--font-dm-sans)] text-[15px] leading-[1.4] text-[#30041b]/70">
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
        <h2 className="break-words text-[28px] leading-[1.2] md:text-[40px]">{url}</h2>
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

// --- DESIGN ---

const SEVERITY_LABEL = { 1: 'Gênant', 2: 'À revoir', 3: 'Détail' } as const
const SEVERITY_CLASS = { 1: 'bg-[#d4003c] text-white', 2: 'bg-[#30041b] text-white', 3: 'border border-[#30041b]/40' } as const
const criterionBand = (score: number): Band => (score >= 9 ? 'good' : score >= 5 ? 'average' : 'poor')

function DesignPanel({ design, host, desktopScreenshot }: { design: DesignReview; host: string; desktopScreenshot: string | null }) {
  return (
    <div className="grid grid-cols-1 gap-10 bg-[#f2f2f2] px-[22px] py-[32px] md:grid-cols-12 md:gap-8 md:px-[38px] md:py-[48px]">
      <div className="flex flex-col gap-8 md:col-span-7">
        <div className="flex flex-col gap-3">
          <p className="text-[16px]">L’avis sur le design</p>
          <h2 className="text-[26px] leading-[1.25] md:text-[32px]">{design.firstImpression}</h2>
        </div>
        <ul className="flex flex-col">
          {design.criteria.map((criterion) => {
            const color = BAND_COLOR[criterionBand(criterion.score)]
            return (
              <li key={criterion.id} className="flex flex-col gap-2 border-b border-[#30041b]/10 py-3 last:border-b-0">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[16px] font-medium">{criterion.label}</span>
                  <span className="shrink-0 text-[18px] font-medium" style={{ color }}>{criterion.score}<span className="text-[14px] text-[#30041b]/50"> / 10</span></span>
                </div>
                <div className="h-[4px] w-full bg-white" aria-hidden>
                  <div className="h-full" style={{ width: `${criterion.score * 10}%`, background: color }} />
                </div>
                <p className="text-[15px] leading-[1.4] text-[#30041b]/70">{criterion.comment}</p>
              </li>
            )
          })}
        </ul>
      </div>
      <div className="flex flex-col gap-8 md:col-span-5">
        {desktopScreenshot && (
          <figure className="flex flex-col gap-3">
            <div className="relative aspect-[1350/940] w-full overflow-hidden rounded-[10px] border-[6px] border-[#30041b] bg-white shadow-[0_8px_20px_rgba(0,0,0,0.15)]">
              <Image src={desktopScreenshot} alt={`Page d’accueil de ${host} vue sur ordinateur par Google`} fill unoptimized sizes="(min-width: 768px) 40vw, 90vw" className="object-cover object-top" />
            </div>
            <figcaption className="text-[14px] text-[#30041b]/60">Votre page sur ordinateur, vue par Google</figcaption>
          </figure>
        )}
        {design.problems.length > 0 && (
          <div className="flex flex-col gap-3">
            <h3 className="text-[20px] font-medium">Ce qui peut faire partir un client</h3>
            <ul className="flex flex-col gap-4">
              {design.problems.map((problem, i) => (
                <li key={i} className="flex flex-col gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`rounded-full px-3 py-[2px] text-[13px] ${SEVERITY_CLASS[problem.severity]}`}>{SEVERITY_LABEL[problem.severity]}</span>
                    <span className="text-[16px] font-medium">{problem.title}</span>
                  </div>
                  <p className="text-[15px] leading-[1.4] text-[#30041b]/70">{problem.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
        {design.strengths.length > 0 && (
          <div className="flex flex-col gap-3">
            <h3 className="text-[20px] font-medium">Ce qui fonctionne</h3>
            <ul className="flex flex-col gap-2 text-[15px] leading-[1.4] text-[#30041b]/70">
              {design.strengths.map((strength, i) => <li key={i}>✓ {strength}</li>)}
            </ul>
          </div>
        )}
        <p className="font-[family-name:var(--font-dm-sans)] text-[14px] leading-[1.5] text-[#30041b]/60">
          Avis donné par une IA (Claude, d’Anthropic) à partir des captures du premier écran, sur téléphone et sur ordinateur :
          un regard extérieur, pas une mesure. On en parle volontiers de vive voix.
        </p>
      </div>
    </div>
  )
}

// --- BILAN ---

function Report({ report, formules, onChooseOffer, onCallback }: { report: AnalyseReport; formules: Formule[]; onChooseOffer: (id: OfferChoice) => void; onCallback: () => void }) {
  const [showAll, setShowAll] = useState(false)
  const formuleOf = (id: OfferChoice) => formules.find((f) => f.offerId === id)
  const advised = formuleOf(report.offerId)
  const recos = showAll ? report.recommendations : report.recommendations.slice(0, 5)
  const date = new Date(report.analysedAt).toLocaleString('fr-FR', { dateStyle: 'long', timeStyle: 'short' })

  return (
    <div className="flex flex-col gap-[5px]">
      {/* VERDICT */}
      <div className="grid grid-cols-1 gap-10 bg-[#f2f2f2] px-[22px] py-[32px] md:grid-cols-12 md:gap-5 md:px-[38px] md:py-[48px]">
        <div className="flex flex-col gap-8 md:col-span-8">
          <div className="flex flex-col gap-2">
            <p className="text-[16px]">Bilan de {report.host}</p>
            <p className="text-[14px] text-[#30041b]/60">Analysé le {date}{report.cms ? ` · Site repéré : ${report.cms}` : ''}</p>
          </div>
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            <Gauge score={report.score} band={report.band} />
            <div className="flex flex-col gap-3">
              <p className="text-[16px]">Votre site vous sert-il ?</p>
              <h2 className="text-[30px] leading-[1.2] md:text-[40px]">{report.verdict.answer}</h2>
            </div>
          </div>
          <p className="max-w-[640px] text-[18px] leading-[1.4] md:text-[22px]">{report.verdict.text}</p>
          <div className="flex flex-wrap gap-[10px]">
            <Pill variant="pink" onClick={onCallback}>→ Être rappelé pour en parler</Pill>
            {advised && (
              <Pill variant="light" onClick={() => onChooseOffer(advised.offerId as OfferChoice)}>
                Formule conseillée : {advised.name} · {advised.price}
              </Pill>
            )}
          </div>
        </div>
        {report.screenshot && (
          <figure className="flex flex-col items-center gap-3 md:col-span-4">
            <div className="relative aspect-[9/18] w-[220px] overflow-hidden rounded-[28px] border-[6px] border-[#30041b] bg-white shadow-[0_8px_20px_rgba(0,0,0,0.15)]">
              <Image src={report.screenshot} alt={`Page d’accueil de ${report.host} vue sur mobile par Google`} fill unoptimized sizes="220px" className="object-cover object-top" />
            </div>
            <figcaption className="text-center text-[14px] text-[#30041b]/60">Votre page sur mobile, vue par Google</figcaption>
          </figure>
        )}
      </div>

      {/* PILIERS */}
      <div className="grid grid-cols-2 gap-[5px] md:grid-cols-3 lg:grid-cols-5">
        {report.pillars.map((pillar) => (
          <div key={pillar.id} className="flex flex-col justify-between gap-6 bg-[#f2f2f2] px-[22px] py-[26px] first:col-span-2 md:px-[26px] md:first:col-span-1">
            <div className="flex flex-col gap-1">
              <h3 className="text-[18px] font-medium md:text-[22px]">{pillar.label}</h3>
              <p className="text-[14px] text-[#30041b]/60">{PILLAR_HINT[pillar.id]}</p>
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-[44px] leading-none md:text-[56px]" style={{ color: pillar.band ? BAND_COLOR[pillar.band] : undefined }}>
                {pillar.score ?? '–'}<span className="text-[16px] text-[#30041b]/50"> / 100</span>
              </p>
              <BandChip band={pillar.band} />
            </div>
          </div>
        ))}
      </div>

      {report.notes.length > 0 && (
        <ul className="flex flex-col gap-2 border-l-[3px] border-[#f70046] bg-white px-[22px] py-4 text-[15px] leading-[1.4] md:px-[30px]">
          {report.notes.map((note) => <li key={note}>{note}</li>)}
        </ul>
      )}

      {report.design && <DesignPanel design={report.design} host={report.host} desktopScreenshot={report.desktopScreenshot} />}

      {/* PRIORITÉS */}
      <div className="flex flex-col gap-8 bg-[#30041b] px-[22px] py-[32px] text-white md:px-[38px] md:py-[48px]">
        <div className="flex flex-col gap-2">
          <p className="text-[16px] text-white/60">Vos priorités</p>
          <h2 className="text-[28px] leading-[1.2] md:text-[40px]">
            {report.recommendations.length ? 'Ce qu’on corrigerait, dans l’ordre' : 'Rien d’urgent à corriger'}
          </h2>
        </div>
        {report.recommendations.length === 0 ? (
          <p className="max-w-[640px] text-[18px] leading-[1.4]">
            Votre page passe toutes nos vérifications. Pour qu’elle le reste, le suivi mensuel garde votre site à jour et travaille votre visibilité locale.
          </p>
        ) : (
          <ol className="flex flex-col gap-[10px]">
            {recos.map((reco, i) => {
              const formule = formuleOf(reco.offerId)
              return (
                <li key={reco.id} className="flex flex-col gap-5 border border-white/30 px-[22px] py-[24px] md:flex-row md:items-start md:justify-between md:gap-10 md:px-[34px]">
                  <div className="flex max-w-[640px] flex-col gap-3">
                    <div className="flex items-center gap-3">
                      <span className="text-[28px] leading-none text-white/30">{String(i + 1).padStart(2, '0')}</span>
                      <span className={`rounded-full px-3 py-[3px] text-[13px] ${PRIORITY_CLASS[reco.priority]}`}>{PRIORITY_LABEL[reco.priority]}</span>
                    </div>
                    <h3 className="text-[22px] font-medium">{reco.title}</h3>
                    <p className="text-[16px] leading-[1.5] text-white/75">{reco.text}</p>
                  </div>
                  {formule && (
                    <div className="flex shrink-0 flex-col gap-3 md:w-[260px]">
                      <p className="text-[14px] text-white/60">Ce qui le règle</p>
                      <p className="text-[18px]">{formule.name} <span className="text-[#f70046]">· {formule.price}</span></p>
                      <button
                        type="button"
                        onClick={() => onChooseOffer(formule.offerId as OfferChoice)}
                        className="group inline-flex items-center gap-2 self-start rounded-full border border-white px-[20px] py-[12px] font-[family-name:var(--font-dm-sans)] text-[15px] transition-colors duration-300 hover:border-[#f70046] hover:bg-[#f70046]"
                      >
                        Choisir cette formule
                        <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                      </button>
                    </div>
                  )}
                </li>
              )
            })}
          </ol>
        )}
        {report.recommendations.length > 5 && (
          <button type="button" onClick={() => setShowAll((value) => !value)} className="self-start text-[16px] underline underline-offset-4 decoration-white/40 hover:decoration-white">
            {showAll ? 'Voir moins' : `Voir les ${report.recommendations.length - 5} autres points`}
          </button>
        )}
      </div>

      {/* VITESSE */}
      {(report.field || report.lab.length > 0) && (
        <div className="grid grid-cols-1 gap-[5px] md:grid-cols-2">
          <div className="flex flex-col gap-5 bg-[#f2f2f2] px-[22px] py-[32px] md:px-[38px]">
            <div className="flex flex-col gap-1">
              <h3 className="text-[22px] font-medium">Ce que vivent vos visiteurs</h3>
              <p className="text-[15px] leading-[1.4] text-[#30041b]/70">
                {report.field
                  ? report.field.scope === 'page'
                    ? 'Mesures réelles des visiteurs qui utilisent Chrome, sur cette page (Core Web Vitals).'
                    : 'Mesures réelles des visiteurs qui utilisent Chrome, sur l’ensemble de votre site : cette page seule a trop peu de visites.'
                  : 'Pas assez de visites pour que Google publie des mesures réelles : le bilan s’appuie sur son test.'}
              </p>
            </div>
            {report.field && (
              <ul>
                {report.field.metrics.map((metric) => (
                  <li key={metric.id} className="flex items-center justify-between gap-4 border-b border-[#30041b]/10 py-3 last:border-b-0">
                    <span className="text-[16px]">{metric.label}</span>
                    <span className="flex shrink-0 items-center gap-3">
                      <span className="text-[18px] font-medium">{metric.value}</span>
                      <BandChip band={metric.band} />
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
          {report.lab.length > 0 && (
            <div className="flex flex-col gap-5 bg-[#f2f2f2] px-[22px] py-[32px] md:px-[38px]">
              <div className="flex flex-col gap-1">
                <h3 className="text-[22px] font-medium">Le test de Google sur mobile</h3>
                <p className="text-[15px] leading-[1.4] text-[#30041b]/70">Lighthouse, sur un téléphone et une connexion simulés.</p>
              </div>
              <ul>
                {report.lab.map((metric) => (
                  <li key={metric.id} className="flex items-center justify-between gap-4 border-b border-[#30041b]/10 py-3 last:border-b-0">
                    <span className="text-[16px]">{metric.label}</span>
                    <span className="flex shrink-0 items-center gap-3">
                      <span className="text-[18px] font-medium">{metric.value}</span>
                      <BandChip band={metric.band} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* DÉTAIL */}
      <div className="grid grid-cols-1 gap-[5px] md:grid-cols-2">
        {(['design', 'seo', 'mobile', 'contact'] as PillarId[]).map((pillarId) => {
          const checks = report.checks.filter((check) => check.pillar === pillarId)
          if (!checks.length) return null
          return (
            <div key={pillarId} className="flex flex-col gap-3 bg-[#f2f2f2] px-[22px] py-[28px] md:px-[30px]">
              <h3 className="text-[20px] font-medium">{report.pillars.find((p) => p.id === pillarId)?.label}</h3>
              <ul>
                {checks.map((check) => <CheckRow key={check.id} check={check} />)}
              </ul>
            </div>
          )
        })}
      </div>

      {report.technical.length > 0 && (
        <details className="group bg-[#f2f2f2] px-[22px] py-[24px] md:px-[38px] [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[18px]">
            Pistes techniques de Google, pour votre prestataire
            <span aria-hidden className="text-[26px] leading-none transition-transform duration-300 group-open:rotate-45">+</span>
          </summary>
          <ul className="mt-4 flex flex-col gap-3">
            {report.technical.map((item) => (
              <li key={item.label} className="flex flex-col gap-[2px] border-b border-[#30041b]/10 pb-3 last:border-b-0">
                <span className="text-[16px] font-medium">{item.label}</span>
                <span className="text-[14px] text-[#30041b]/60">{item.detail}</span>
              </li>
            ))}
          </ul>
        </details>
      )}

      <p className="bg-white px-[22px] pt-4 font-[family-name:var(--font-dm-sans)] text-[14px] leading-[1.5] text-[#30041b]/60 md:px-[38px]">
        Mesures automatiques, sur cette page seulement et au moment de l’analyse : elles peuvent varier d’une analyse à l’autre.
        Vitesse et tests mobiles : Google PageSpeed Insights (Lighthouse). Avis sur le design : une IA (Claude, d’Anthropic), à partir des captures.
        Rien n’est conservé : ce bilan disparaît quand vous quittez la page.
      </p>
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
