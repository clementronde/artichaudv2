import { createHash, randomBytes } from 'node:crypto'

// Garde-fous de la route d'analyse : nombre d'analyses par visiteur, par instance, analyses simultanées, anti-robot.
// Compteurs en mémoire de l'instance (Fluid Compute réutilise les instances) : rien n'est écrit nulle part.
// L'IP n'est gardée qu'en empreinte salée, le sel change à chaque démarrage d'instance.

const SALT = randomBytes(16).toString('hex')
const PER_VISITOR = { limit: 5, windowMs: 10 * 60_000 }
const PER_INSTANCE = { limit: 40, windowMs: 10 * 60_000 }
const MAX_CONCURRENT = 6

const visitors = new Map<string, number[]>()
const instanceHits: number[] = []
let running = 0

const fingerprint = (ip: string) => createHash('sha256').update(SALT + ip).digest('hex').slice(0, 32)

function prune(hits: number[], now: number, windowMs: number) {
  while (hits.length && now - hits[0] > windowMs) hits.shift()
}

// Réserve une analyse ; renvoie le délai d'attente en secondes si la limite est atteinte
export function takeSlot(ip: string): { ok: true } | { ok: false; retryAfter: number } {
  const now = Date.now()
  prune(instanceHits, now, PER_INSTANCE.windowMs)
  if (instanceHits.length >= PER_INSTANCE.limit) {
    return { ok: false, retryAfter: Math.ceil((PER_INSTANCE.windowMs - (now - instanceHits[0])) / 1000) }
  }

  const key = fingerprint(ip)
  const hits = visitors.get(key) ?? []
  prune(hits, now, PER_VISITOR.windowMs)
  if (hits.length >= PER_VISITOR.limit) {
    return { ok: false, retryAfter: Math.ceil((PER_VISITOR.windowMs - (now - hits[0])) / 1000) }
  }
  hits.push(now)
  visitors.set(key, hits)
  instanceHits.push(now)

  // Ménage des visiteurs inactifs, pour que la table ne grossisse pas
  if (visitors.size > 5000) {
    for (const [k, v] of visitors) {
      prune(v, now, PER_VISITOR.windowMs)
      if (!v.length) visitors.delete(k)
    }
  }
  return { ok: true }
}

// Analyses en cours sur l'instance : chacune garde une connexion à Google ouverte jusqu'à une minute
export function enter(): boolean {
  if (running >= MAX_CONCURRENT) return false
  running++
  return true
}

export function leave() {
  running = Math.max(0, running - 1)
}

// Cloudflare Turnstile, comme le formulaire de contact. Sans clé secrète : refusé en production, ignoré en local.
export async function verifyTurnstile(token: unknown, ip: string | null): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY
  if (!secret) return process.env.VERCEL_ENV !== 'production'
  if (typeof token !== 'string' || !token || token.length > 4096) return false

  const params = new URLSearchParams({ secret, response: token })
  if (ip) params.set('remoteip', ip)
  try {
    const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: params,
      signal: AbortSignal.timeout(8000),
    })
    const result = (await response.json()) as { success?: boolean }
    return result.success === true
  } catch {
    return false
  }
}
