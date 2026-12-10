'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useLenis } from '@studio-freight/react-lenis'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import MetierLanding from '@/components/landing/MetierLanding'
import { analyse } from '@/components/landing/metiers'
import { offers, type OfferId } from '@/data/offers'
import { trackEvent } from '@/lib/tracking'
import type { AnalyseError, AnalyseReport, OfferChoice } from '@/lib/analyse/types'
import AnalyseForm from './AnalyseForm'
import AnalyseResult, { type AnalyseState } from './AnalyseResult'

// Landing de l'outil d'analyse : gabarit MetierLanding, champ d'analyse dans le hero, bilan juste dessous,
// formulaire de rappel pré-rempli avec l'adresse analysée. Le bilan ne vit que dans cette page : rien n'est envoyé
// ailleurs tant que le visiteur ne remplit pas lui-même le formulaire.

const FORM_ANCHOR = '#commander'
// Hauteur du menu flottant de la landing, au-dessus du bilan (le formulaire a déjà sa marge en haut)
const RESULT_OFFSET = -110

const withScheme = (url: string) => (/^https?:\/\//i.test(url) ? url : `https://${url}`)

export default function AnalyseLanding({ children }: { children?: React.ReactNode }) {
  const [state, setState] = useState<AnalyseState>({ status: 'idle' })
  const [formuleId, setFormuleId] = useState<OfferId | null>(null)
  const resultRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const lenis = useLenis()

  const scrollTo = useCallback((target: HTMLElement | string | number, offset = 0) => {
    if (lenis) return lenis.scrollTo(target, { offset, duration: 1.2 })
    if (typeof target === 'number') return window.scrollTo({ top: target, behavior: 'smooth' })
    const element = typeof target === 'string' ? document.querySelector(target) : target
    element?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [lenis])

  const run = async (url: string, turnstileToken: string) => {
    setState({ status: 'loading', url, startedAt: Date.now() })
    // Mesure d'usage sans l'adresse ni le résultat
    trackEvent('analyse_site', { step: 'start' })
    try {
      const response = await fetch('/api/analyse-site', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url, turnstileToken }),
      })
      const data = (await response.json().catch(() => null)) as AnalyseReport | AnalyseError | null
      if (!response.ok || !data || 'error' in data) {
        const error: AnalyseError = data && 'error' in data ? data : { error: 'L’analyse n’a pas abouti. Réessayez dans un instant.', code: 'SERVER' }
        setState({ status: 'error', url, error })
        trackEvent('analyse_site', { step: 'error', code: error.code })
        return
      }
      setState({ status: 'done', report: data })
      trackEvent('analyse_site', { step: 'done' })
    } catch {
      setState({ status: 'error', url, error: { error: 'Connexion perdue pendant l’analyse. Vérifiez votre réseau et réessayez.', code: 'NETWORK' } })
    }
  }

  // Le bilan s'ouvre sous le hero : on y descend dès le lancement
  const loading = state.status === 'loading'
  useEffect(() => {
    if (loading && resultRef.current) scrollTo(resultRef.current, RESULT_OFFSET)
  }, [loading, scrollTo])

  // Le bilan change de hauteur (chargement, résultat, détails dépliés) : les animations au scroll de la suite de la page
  // recalculent leurs positions, sinon le constat et les cartes s'animent au mauvais moment
  const shown = state.status !== 'idle'
  useEffect(() => {
    const element = resultRef.current
    if (!shown || !element) return
    let timer: number | undefined
    const observer = new ResizeObserver(() => {
      window.clearTimeout(timer)
      timer = window.setTimeout(() => ScrollTrigger.refresh(), 150)
    })
    observer.observe(element)
    return () => {
      observer.disconnect()
      window.clearTimeout(timer)
    }
  }, [shown])

  const chooseOffer = (id: OfferChoice) => {
    setFormuleId(id)
    trackEvent('select_formule', { offer: id, source: 'bilan', value: offers[id].value, currency: 'EUR', page_path: window.location.pathname })
    scrollTo(FORM_ANCHOR)
  }

  const editUrl = useCallback(() => {
    scrollTo(0)
    window.setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 600)
  }, [scrollTo])

  // Les boutons « Analyser mon site » plus bas dans la page (liens #analyser des blocs de contenu) remontent au champ
  // d'analyse et y placent le curseur. Aucun élément ne porte cet id : la gestion des ancres de Lenis n'y fait rien
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element) || !event.target.closest('a[href="#analyser"]')) return
      event.preventDefault()
      editUrl()
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [editUrl])

  // Formulaire de rappel : l'adresse analysée et un message qui situe la demande, modifiables par le visiteur
  const prefill = useMemo(() => {
    if (state.status === 'done') {
      const { report } = state
      const notes = report.scores
        .filter((score) => score.score !== null)
        .map((score) => `${score.label.toLowerCase()} ${score.score}/100`)
        .join(', ')
      return {
        second: report.url,
        message: `Bonjour, je viens d’analyser mon site ${report.url} avec votre outil${notes ? ` (${notes})` : ''}. J’aimerais être rappelé pour en parler.`,
      }
    }
    if (state.status === 'error' && state.error.code === 'SITE_UNREACHABLE') {
      return {
        second: withScheme(state.url),
        message: `Bonjour, mon site ${withScheme(state.url)} ne s’ouvre pas avec votre outil d’analyse. J’aimerais être rappelé pour en parler.`,
      }
    }
    return undefined
  }, [state])

  return (
    <MetierLanding
      content={analyse}
      heroAction={<AnalyseForm busy={loading} onSubmit={run} inputRef={inputRef} />}
      afterHero={
        state.status === 'idle' ? null : (
          <div ref={resultRef}>
            <AnalyseResult
              state={state}
              formules={analyse.formules.items}
              onChooseOffer={chooseOffer}
              onCallback={() => scrollTo(FORM_ANCHOR)}
              onEditUrl={editUrl}
            />
          </div>
        )
      }
      formPrefill={prefill}
      formuleId={formuleId}
      onFormuleChange={setFormuleId}
    >
      {children}
    </MetierLanding>
  )
}
