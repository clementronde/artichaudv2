'use client'

import { useEffect, useRef, useState, type RefObject } from 'react'
import Script from 'next/script'
import { OFFER_PHONE } from '@/data/offerPages'

// Champ d'analyse du hero de /analyse-site-internet-gratuite.
// Anti-robot Turnstile en mode discret : il ne s'affiche que si Cloudflare a un doute ; un jeton par analyse.

type Props = {
  busy: boolean
  onSubmit: (url: string, turnstileToken: string) => void
  inputRef: RefObject<HTMLInputElement | null>
}

// Le type global de window.turnstile (src/app/contact/page.tsx) ne liste que les options de base :
// les options d'affichage passent par une variable, sans changer ce type partagé
type TurnstileOptions = {
  sitekey: string
  callback: (token: string) => void
  'expired-callback': () => void
  'error-callback': () => void
  appearance: 'interaction-only'
  theme: 'dark'
  size: 'flexible'
  action: string
}

const TOKEN_WAIT_MS = 15_000

export default function AnalyseForm({ busy, onSubmit, inputRef }: Props) {
  const sitekey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY
  const [url, setUrl] = useState('')
  const [hint, setHint] = useState<string | null>(null)
  const [ready, setReady] = useState(false)
  const [token, setToken] = useState('')
  const [pending, setPending] = useState<string | null>(null)
  const [turnstileFailed, setTurnstileFailed] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const widgetId = useRef<string | null>(null)

  useEffect(() => {
    if (!sitekey || !ready || widgetId.current || !containerRef.current || !window.turnstile) return
    const options: TurnstileOptions = {
      sitekey,
      callback: (value) => {
        setToken(value)
        setTurnstileFailed(false)
      },
      'expired-callback': () => setToken(''),
      'error-callback': () => setTurnstileFailed(true),
      appearance: 'interaction-only',
      theme: 'dark',
      size: 'flexible',
      action: 'analyse',
    }
    widgetId.current = window.turnstile.render(containerRef.current, options)
  }, [sitekey, ready])

  const launch = (target: string, value: string) => {
    onSubmit(target, value)
    // Un jeton ne sert qu'une fois : Turnstile en prépare un autre pour l'analyse suivante
    setToken('')
    if (widgetId.current && window.turnstile) window.turnstile.reset(widgetId.current)
  }

  // Analyse demandée avant que le jeton soit prêt : elle part dès qu'il arrive
  useEffect(() => {
    if (!pending || !token) return
    setPending(null)
    launch(pending, token)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pending, token])

  useEffect(() => {
    if (!pending) return
    const timer = setTimeout(() => setTurnstileFailed(true), TOKEN_WAIT_MS)
    return () => clearTimeout(timer)
  }, [pending])

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    const value = url.trim()
    if (!value) return setHint('Indiquez l’adresse de votre site.')
    if (!/\.[a-z]{2,}/i.test(value) || /\s/.test(value)) return setHint('Cette adresse ne ressemble pas à un site internet (exemple : monsite.fr).')
    setHint(null)
    if (!sitekey) return launch(value, '')
    if (token) return launch(value, token)
    setPending(value)
  }

  const waiting = Boolean(pending) && !turnstileFailed

  return (
    <form onSubmit={handleSubmit} noValidate className="flex w-full max-w-[640px] flex-col gap-4" aria-label="Analyser mon site">
      {sitekey && (
        <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="afterInteractive" onReady={() => setReady(true)} />
      )}
      <p className="max-w-[560px] font-[family-name:var(--font-dm-sans)] text-[18px] leading-[1.4] text-white/80">
        Vitesse sur mobile, visibilité sur Google, confort de lecture et prise de contact : découvrez si votre site vous sert vraiment, et comment l’améliorer.
      </p>
      <div className="flex flex-col gap-2 rounded-[28px] bg-white p-2 shadow-[0_8px_20px_rgba(0,0,0,0.2)] sm:flex-row sm:items-center sm:rounded-full">
        <label htmlFor="analyse-url" className="sr-only">Adresse de votre site</label>
        <input
          ref={inputRef}
          id="analyse-url"
          name="url"
          type="text"
          inputMode="url"
          autoComplete="url"
          autoCapitalize="none"
          spellCheck={false}
          placeholder="monsite.fr"
          value={url}
          onChange={(event) => {
            setUrl(event.target.value)
            if (hint) setHint(null)
          }}
          aria-invalid={Boolean(hint)}
          aria-describedby={hint ? 'analyse-url-hint' : 'analyse-url-note'}
          className="min-h-[52px] w-full flex-1 rounded-full bg-transparent px-5 font-[family-name:var(--font-dm-sans)] text-[18px] text-[#30041b] placeholder:text-[#30041b]/40 focus:outline-none"
        />
        <button
          type="submit"
          disabled={busy || waiting}
          className="inline-flex min-h-[52px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#f70046] px-7 font-[family-name:var(--font-dm-sans)] text-[18px] text-white transition-colors duration-300 hover:bg-[#d4003c] disabled:cursor-wait disabled:opacity-70"
        >
          <span aria-hidden>→</span>
          {busy ? 'Analyse en cours…' : waiting ? 'Vérification…' : 'Analyser mon site'}
        </button>
      </div>
      {hint && (
        <p id="analyse-url-hint" role="alert" className="text-[16px] text-white">
          {hint}
        </p>
      )}
      {turnstileFailed && pending && (
        <p role="alert" className="text-[16px] text-white">
          La vérification anti-robot n’aboutit pas. Rechargez la page, ou appelez-nous au{' '}
          <a href={OFFER_PHONE.href} className="underline underline-offset-4">{OFFER_PHONE.label}</a>.
        </p>
      )}
      <div ref={containerRef} />
      <p id="analyse-url-note" className="max-w-[560px] font-[family-name:var(--font-dm-sans)] text-[14px] leading-[1.4] text-white/60">
        Gratuit et sans inscription. On ne garde ni l’adresse ni le bilan. L’adresse est transmise à Google PageSpeed Insights, qui mesure la vitesse, et les captures de votre page à Anthropic, dont l’IA Claude donne l’avis sur le design.
      </p>
    </form>
  )
}
