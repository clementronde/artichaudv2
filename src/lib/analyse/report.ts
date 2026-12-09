import type { HtmlSignals } from './html'
import type { LinkReport } from './links'
import type { FieldCategory, LabMetric, PageSpeedData } from './pagespeed'
import type { AnalyseReport, Band, Check, CheckStatus, DesignReview, Metric, OfferChoice, Pillar, PillarId, Recommendation, Score } from './types'

// Calcul du bilan : cinq piliers notés sur 100, une note globale, un verdict et des recommandations reliées aux
// formules. Règles détaillées dans docs/analyse-site-scores.md : toute modification ici doit y être reportée.

export type ReportInput = {
  url: string
  redirectedFromHttp: boolean
  tlsError: boolean
  html: HtmlSignals | null
  robotsHeader: string
  psi: PageSpeedData | null
  // Capture du premier écran sur ordinateur (PageSpeed en mode ordinateur), regardée pour le design
  desktopScreenshot: string | null
  design: DesignReview | null
  links: LinkReport | null
  notes: string[]
}

// Ordre d'affichage des piliers
const PILLAR_ORDER: PillarId[] = ['design', 'speed', 'seo', 'contact', 'mobile']
// Poids des piliers dans la note technique ; le pilier design fait à lui seul la note de design
const TECH_WEIGHTS: Record<Exclude<PillarId, 'design'>, number> = { speed: 30, seo: 25, contact: 25, mobile: 20 }
const PILLAR_LABELS: Record<PillarId, string> = {
  design: 'Design et finition',
  speed: 'Rapidité',
  seo: 'Visibilité sur Google',
  contact: 'Prise de contact',
  mobile: 'Confort sur mobile',
}
// Part du score Lighthouse de la catégorie dans le pilier, le reste venant de nos vérifications
const LIGHTHOUSE_SHARE: Partial<Record<PillarId, number>> = { seo: 0.3, mobile: 0.3, design: 0.3 }
// Part de l'avis de Claude dans le pilier design, le reste venant des vérifications de finition
const DESIGN_REVIEW_SHARE = 0.6

const POINTS: Record<CheckStatus, number> = { ok: 1, warn: 0.5, ko: 0 }

export const bandOf = (score: number | null): Band | null =>
  score === null ? null : score >= 90 ? 'good' : score >= 50 ? 'average' : 'poor'

const FIELD_BANDS: Record<FieldCategory, Band> = { FAST: 'good', AVERAGE: 'average', SLOW: 'poor' }

const fr = (value: number, digits = 1) => value.toLocaleString('fr-FR', { maximumFractionDigits: digits })
const seconds = (ms: number) => `${fr(ms / 1000)} s`
const plural = (n: number, one: string, many: string) => `${n} ${n > 1 ? many : one}`
const quote = (text: string, max = 90) => `« ${text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text} »`

type WeightedCheck = Check & { weight: number }

function auditStatus(psi: PageSpeedData | null, id: string): CheckStatus | null {
  const score = psi?.audits[id]?.score
  return typeof score === 'number' ? (score >= 0.9 ? 'ok' : 'ko') : null
}

function buildChecks(input: ReportInput): WeightedCheck[] {
  const { html, psi } = input
  const checks: WeightedCheck[] = []
  const add = (pillar: PillarId, id: string, label: string, weight: number, status: CheckStatus | null, detail: string) => {
    if (status) checks.push({ id, pillar, label, weight, status, detail })
  }

  // --- Visibilité sur Google ---
  const noindex = html ? html.noindex || /noindex|none/i.test(input.robotsHeader) : auditStatus(psi, 'is-crawlable') === 'ko'
  const indexKnown = html !== null || auditStatus(psi, 'is-crawlable') !== null
  if (indexKnown) {
    add('seo', 'indexable', 'Page autorisée dans Google', 20, noindex ? 'ko' : 'ok',
      noindex ? 'Consigne « noindex » trouvée : la page demande à Google de ne pas l’afficher.' : 'Aucune consigne ne demande à Google d’ignorer la page.')
  }

  const https = input.url.startsWith('https:')
  add('seo', 'https', 'Connexion sécurisée (HTTPS)', 15, https && !input.tlsError ? 'ok' : 'ko',
    input.tlsError ? 'Le certificat de sécurité n’a pas pu être vérifié.'
      : https ? `La page s’ouvre en HTTPS${input.redirectedFromHttp ? ', et l’adresse en http y renvoie bien' : ''}.`
        : 'La page s’ouvre sans HTTPS.')

  if (html) {
    const title = html.title ?? ''
    const titleStatus: CheckStatus = !title ? 'ko' : title.length < 10 || title.length > 65 ? 'warn' : 'ok'
    add('seo', 'title', 'Titre de la page', 15, titleStatus,
      title ? `${quote(title)} (${title.length} caractères${titleStatus === 'warn' ? (title.length < 10 ? ', trop court' : ', trop long') : ''}).` : 'Aucun titre.')

    const description = html.metaDescription ?? ''
    const descriptionStatus: CheckStatus = !description ? 'ko' : description.length < 50 || description.length > 160 ? 'warn' : 'ok'
    add('seo', 'description', 'Description pour Google', 10, descriptionStatus,
      description ? `${quote(description, 110)} (${description.length} caractères${descriptionStatus === 'warn' ? (description.length < 50 ? ', trop courte' : ', trop longue') : ''}).` : 'Aucune description.')

    add('seo', 'h1', 'Titre principal (H1)', 10, html.h1.length ? 'ok' : 'ko',
      html.h1.length ? `${quote(html.h1[0], 80)}${html.h1.length > 1 ? `, et ${plural(html.h1.length - 1, 'autre', 'autres')}` : ''}.` : 'Aucun titre H1 sur la page.')

    const words = html.wordCount
    add('seo', 'text', 'Volume de texte', 15, words >= 300 ? 'ok' : words >= 100 ? 'warn' : 'ko', `Environ ${plural(words, 'mot', 'mots')} de texte sur la page.`)

    const missingAlt = html.imagesWithoutAlt
    const altRatio = html.images ? missingAlt / html.images : 0
    add('seo', 'alt', 'Description des images', 5, missingAlt === 0 ? 'ok' : altRatio <= 0.25 ? 'warn' : 'ko',
      html.images === 0 ? 'Aucune image sur la page.'
        : missingAlt === 0 ? `${plural(html.images, 'image, décrite', 'images, toutes décrites')}.`
          : `${missingAlt} sur ${plural(html.images, 'image', 'images')} sans description (attribut alt).`)

    const types = html.structuredData.filter((type) => !type.startsWith('('))
    const hasStructured = types.length > 0 || html.hasMicrodata
    add('seo', 'structured', 'Données structurées', 5, hasStructured ? 'ok' : 'ko',
      hasStructured ? (types.length ? `${types.slice(0, 5).join(', ')}.` : 'Microdonnées schema.org présentes.') : 'Aucune donnée structurée.')
  } else {
    // Page illisible par notre outil : les audits Lighthouse équivalents prennent le relais
    add('seo', 'title', 'Titre de la page', 15, auditStatus(psi, 'document-title'), 'Test Lighthouse.')
    add('seo', 'description', 'Description pour Google', 10, auditStatus(psi, 'meta-description'), 'Test Lighthouse.')
    add('seo', 'alt', 'Description des images', 5, auditStatus(psi, 'image-alt'), 'Test Lighthouse.')
  }

  // --- Confort sur mobile ---
  const viewportOk = html ? Boolean(html.viewport && /width\s*=\s*device-width/i.test(html.viewport)) : auditStatus(psi, 'viewport') === 'ok'
  if (html || auditStatus(psi, 'viewport')) {
    add('mobile', 'viewport', 'Affichage adapté au mobile', 35, viewportOk ? 'ok' : 'ko',
      viewportOk ? 'La page se règle sur la largeur de l’écran (balise viewport).' : 'Pas de réglage pour les petits écrans : la page s’affiche en version ordinateur.')
  }
  const zoomStatus: CheckStatus | null = html ? (html.zoomBlocked ? 'ko' : 'ok') : auditStatus(psi, 'meta-viewport')
  add('mobile', 'zoom', 'Zoom autorisé', 10, zoomStatus, zoomStatus === 'ko' ? 'Le zoom est bloqué ou limité.' : 'Le visiteur peut agrandir la page.')
  const contrast = auditStatus(psi, 'color-contrast')
  add('mobile', 'contrast', 'Contraste des textes', 25, contrast,
    contrast === 'ok' ? 'Les textes se détachent bien de leur fond (test Lighthouse).' : 'Certains textes manquent de contraste avec leur fond (test Lighthouse).')
  const targets = auditStatus(psi, 'target-size') ?? auditStatus(psi, 'tap-targets')
  add('mobile', 'targets', 'Taille des boutons et des liens', 20, targets,
    targets === 'ok' ? 'Boutons et liens assez grands et espacés pour le doigt (test Lighthouse).' : 'Des boutons ou des liens sont trop petits ou trop serrés (test Lighthouse).')
  const fontSize = auditStatus(psi, 'font-size')
  add('mobile', 'font-size', 'Taille du texte', 10, fontSize,
    fontSize === 'ok' ? 'Texte assez grand pour être lu sans zoomer (test Lighthouse).' : 'Une partie du texte est trop petite pour être lue sans zoomer (test Lighthouse).')

  // --- Prise de contact (lu dans le HTML seulement) ---
  if (html) {
    add('contact', 'cta', 'Bouton d’action', 40, html.ctas.length ? 'ok' : 'ko',
      html.ctas.length ? `Repéré : ${html.ctas.slice(0, 3).map((label) => quote(label, 40)).join(', ')}.` : 'Aucun bouton « devis », « contact », « réserver »… repéré.')
    add('contact', 'phone', 'Numéro cliquable', 30, html.telLinks ? 'ok' : 'ko',
      html.telLinks ? `${plural(html.telLinks, 'lien', 'liens')} d’appel direct (tel:).` : 'Aucun numéro cliquable : sur mobile, il faut le recopier.')
    const hasForm = html.forms > 0 || html.bookingEmbeds > 0
    add('contact', 'form', 'Formulaire ou réservation', 30, hasForm ? 'ok' : html.contactPageLink ? 'warn' : 'ko',
      html.forms ? `${plural(html.forms, 'formulaire', 'formulaires')} sur la page.`
        : html.bookingEmbeds ? 'Module de réservation ou de formulaire intégré.'
          : html.contactPageLink ? 'Pas de formulaire sur cette page, mais un lien vers une page de contact.'
            : 'Aucun formulaire ni module de réservation.')
  }

  // --- Design et finition : signes d'un site laissé à l'abandon, mesurables ---
  const year = new Date().getFullYear()
  if (html?.copyrightYear) {
    const age = year - html.copyrightYear
    add('design', 'updated', 'Site tenu à jour', 20, age <= 1 ? 'ok' : age <= 3 ? 'warn' : 'ko',
      age <= 1 ? `Bas de page à jour (« © ${html.copyrightYear} »).`
        : `Le bas de page affiche « © ${html.copyrightYear} » : ${age <= 3 ? 'pensez à le tenir à jour' : 'le site semble ne plus être suivi depuis'}.`)
  }
  if (html) {
    const dated = html.datedTech
    add('design', 'tech', 'Technique à jour', 15, dated.length === 0 ? 'ok' : dated.length === 1 && !dated.includes('Flash') ? 'warn' : 'ko',
      dated.length ? `Briques d’une autre époque : ${dated.slice(0, 4).join(', ')}.` : 'Aucune brique technique ancienne repérée.')
    add('design', 'legal', 'Mentions légales', 20, html.legalNotice ? 'ok' : 'ko',
      html.legalNotice ? 'Lien ou texte « mentions légales » présent.' : 'Aucun lien vers des mentions légales sur cette page.')
  }
  if (input.links && input.links.checked > 0) {
    const internal = input.links.broken.filter((link) => !link.external)
    const external = input.links.broken.filter((link) => link.external)
    const show = (link: LinkReport['broken'][number]) => {
      const url = new URL(link.url)
      return `${link.external ? url.hostname : url.pathname || '/'} (${link.reason})`
    }
    add('design', 'links', 'Liens qui fonctionnent', 25, internal.length ? 'ko' : external.length ? 'warn' : 'ok',
      input.links.broken.length
        ? `${plural(input.links.broken.length, 'lien mène', 'liens mènent')} à une erreur, sur ${input.links.checked} vérifiés : ${input.links.broken.slice(0, 3).map(show).join(', ')}.`
        : `${plural(input.links.checked, 'lien vérifié', 'liens vérifiés')}, aucun ne mène à une erreur.`)
  }
  const imagesBlurry = auditStatus(psi, 'image-size-responsive')
  const imagesStretched = auditStatus(psi, 'image-aspect-ratio')
  if (imagesBlurry || imagesStretched) {
    const issues = [imagesBlurry === 'ko' && 'floues', imagesStretched === 'ko' && 'déformées'].filter(Boolean)
    add('design', 'images', 'Images nettes et bien proportionnées', 10, issues.length ? 'ko' : 'ok',
      issues.length ? `Des images s’affichent ${issues.join(' et ')} (test Lighthouse).` : 'Images nettes et bien proportionnées (test Lighthouse).')
  }
  const consoleErrors = auditStatus(psi, 'errors-in-console')
  add('design', 'errors', 'Page sans erreur technique', 10, consoleErrors,
    consoleErrors === 'ok' ? 'Aucune erreur pendant le chargement (test Lighthouse).'
      : 'Des erreurs surviennent pendant le chargement : fichier introuvable ou script en échec (test Lighthouse).')
  return checks
}

function pillarScore(checks: WeightedCheck[], lighthouse: number | null, share: number): number | null {
  const total = checks.reduce((sum, check) => sum + check.weight, 0)
  const checklist = total ? (checks.reduce((sum, check) => sum + check.weight * POINTS[check.status], 0) / total) * 100 : null
  if (checklist === null) return lighthouse
  if (lighthouse === null) return Math.round(checklist)
  return Math.round((1 - share) * checklist + share * lighthouse)
}

function labMetric(id: string, label: string, metric: LabMetric | undefined): Metric | null {
  if (!metric) return null
  return { id, label, value: metric.display || fr(metric.value), band: metric.score === null ? null : metric.score >= 0.9 ? 'good' : metric.score >= 0.5 ? 'average' : 'poor' }
}

// Pistes de vitesse de Lighthouse, traduites en mots simples (identifiants anciens et « insights » récents)
const PLAIN_OPPORTUNITIES: [RegExp, string][] = [
  [/render-blocking/, 'Des fichiers bloquent l’affichage de la page'],
  [/image|offscreen|animated-content/, 'Des images trop lourdes ou trop grandes'],
  [/javascript|bootup|mainthread|third-part|duplicated/, 'Trop de JavaScript à charger'],
  [/css/, 'Du code de mise en forme inutile'],
  [/server-response|document-latency|redirects/, 'La page met du temps à arriver'],
  [/cache/, 'Des fichiers rechargés à chaque visite'],
  [/font/, 'Les polices retardent l’affichage du texte'],
  [/byte-weight|payload/, 'Une page trop lourde'],
  [/dom-size/, 'Une page trop complexe'],
  [/lcp|largest-contentful/, 'L’élément principal s’affiche tard'],
  [/layout-shift|cls|unsized/, 'La page bouge pendant le chargement'],
  [/compression/, 'Des fichiers envoyés sans compression'],
]

function buildRecommendations(input: ReportInput, checks: WeightedCheck[], speed: number | null): Recommendation[] {
  const { html, psi } = input
  const status = (id: string) => checks.find((check) => check.id === id)?.status
  const recos: Recommendation[] = []
  const add = (id: string, priority: 1 | 2 | 3, offerId: OfferChoice, title: string, text: string) => recos.push({ id, priority, offerId, title, text })

  // Bloquants
  if (status('indexable') === 'ko') {
    add('indexable', 1, 'presence', 'Laisser Google afficher votre page',
      'Votre page contient une consigne « noindex » : elle demande à Google de ne pas la montrer dans ses résultats. Si ce n’est pas voulu, c’est la première chose à corriger.')
  }
  if (status('https') === 'ko') {
    add('https', 1, 'presence', input.tlsError ? 'Réparer la connexion sécurisée (HTTPS)' : 'Passer votre site en HTTPS',
      input.tlsError
        ? 'Le certificat de sécurité de votre site n’a pas pu être vérifié. Selon leur navigateur, vos visiteurs peuvent voir une alerte à la place de votre page.'
        : 'Votre site s’ouvre sans connexion sécurisée : les navigateurs l’affichent comme « non sécurisé », de quoi faire partir un visiteur avant la première ligne.')
  }

  // Rapidité
  const lcp = psi?.lab.lcp
  const fieldSlow = psi?.field?.overall === 'SLOW'
  if ((speed !== null && speed < 50) || fieldSlow) {
    add('speed', 1, 'refonte', 'Rendre votre site plus rapide sur mobile',
      `${lcp ? `Sur un téléphone, le contenu principal de votre page s’affiche en ${seconds(lcp.value)}.` : 'Votre page est lente à s’afficher sur téléphone.'}`
      + ' Google a mesuré que 53 % des visites sur mobile risquent d’être abandonnées quand une page met plus de 3 secondes à charger.'
      + (fieldSlow ? ' Les mesures de vos vrais visiteurs le confirment.' : ''))
  } else if (speed !== null && speed < 90) {
    add('speed', 2, 'presence', 'Gagner encore en vitesse',
      'Votre page s’affiche correctement, mais elle peut être plus légère : images, fichiers inutiles. Ces réglages ciblés se font sans refaire le site et peuvent entrer dans l’heure de modifications mensuelle du suivi.')
  }

  // Prise de contact
  if (status('cta') === 'ko') {
    add('cta', 1, 'refonte', 'Inviter clairement à vous contacter',
      'Aucun bouton n’invite à demander un devis, réserver ou vous appeler. Un visiteur intéressé doit chercher comment vous joindre, et risque d’abandonner en chemin.')
  }
  if (status('phone') === 'ko') {
    add('phone', 2, 'presence', 'Rendre votre numéro cliquable',
      'Sur mobile, un numéro cliquable lance l’appel en un geste. Sans lui, il faut recopier le numéro, ou renoncer.')
  }
  if (status('form') === 'ko') {
    add('form', 2, 'refonte', 'Ajouter un formulaire de demande',
      'Aucun formulaire sur cette page : un visiteur qui préfère écrire, ou qui vous découvre le soir, n’a pas de moyen simple de vous laisser sa demande.')
  } else if (status('form') === 'warn') {
    add('form', 3, 'presence', 'Mettre un formulaire court sur la page',
      'Votre formulaire est sur une autre page. Un formulaire court sur celle-ci évite un clic à ceux qui sont prêts à vous écrire.')
  }

  // Confort sur mobile
  if (status('viewport') === 'ko') {
    add('viewport', 1, 'refonte', 'Adapter votre site aux téléphones',
      'Votre page n’est pas prévue pour les petits écrans : sur un téléphone, elle s’affiche comme sur un ordinateur, en tout petit, et il faut zoomer pour lire.')
  }
  if (status('contrast') === 'ko') {
    add('contrast', 2, 'refonte', 'Rendre vos textes plus lisibles',
      'Certains textes manquent de contraste avec leur fond. Ils fatiguent les yeux, surtout sur un téléphone en plein jour.')
  }
  if (status('targets') === 'ko') {
    add('targets', 2, 'refonte', 'Agrandir les boutons et les liens',
      'Des boutons ou des liens sont trop petits ou trop serrés : sur téléphone, on appuie à côté.')
  }
  if (status('font-size') === 'ko') {
    add('font-size', 2, 'refonte', 'Agrandir le texte sur mobile', 'Une partie du texte est trop petite pour être lue sur téléphone sans zoomer.')
  }
  if (status('zoom') === 'ko') {
    add('zoom', 3, 'presence', 'Laisser vos visiteurs zoomer',
      'Votre site empêche d’agrandir la page sur téléphone : les personnes qui voient mal ne peuvent pas lire vos textes.')
  }

  // Design et finition
  const design = input.design
  if (design && design.score < 50) {
    add('design', 1, 'refonte', 'Moderniser l’apparence de votre site',
      `${design.firstImpression} C’est la première chose que voit un client : un site qui paraît ${design.looksDated ? 'daté' : 'peu soigné'} peut le faire douter avant même qu’il lise vos textes.`)
  } else if (design && design.score < 70) {
    add('design', 2, 'refonte', 'Rafraîchir l’apparence de votre site',
      `${design.firstImpression} Les détails de cet avis sont plus bas dans le bilan.`)
  }
  if (status('links') === 'ko') {
    add('links', 1, 'presence', 'Réparer les liens cassés',
      'Des liens de votre page mènent à une page d’erreur. Un visiteur qui clique et tombe sur une erreur a toutes les raisons de partir. La liste est dans le détail du bilan.')
  } else if (status('links') === 'warn') {
    add('links', 3, 'presence', 'Mettre à jour les liens vers d’autres sites',
      'Un lien de votre page mène vers un site qui n’existe plus. Rien de grave, mais c’est un signe de site peu suivi.')
  }
  if (status('legal') === 'ko') {
    add('legal', 2, 'presence', 'Ajouter vos mentions légales',
      'Aucun lien vers des mentions légales sur cette page. Le site d’une entreprise doit les afficher (nom, adresse, contact, numéro d’immatriculation…) : l’amende peut atteindre 75 000 € pour une entreprise individuelle et 375 000 € pour une société. Elles rassurent aussi vos visiteurs.')
  }
  if (status('updated') === 'ko' && html?.copyrightYear) {
    add('updated', 2, 'presence', 'Montrer que votre site est suivi',
      `Votre bas de page affiche « © ${html.copyrightYear} ». Un visiteur en déduit que le site n’est plus suivi, et peut se demander si l’entreprise l’est encore. Une année à jour et des informations récentes le rassurent.`)
  } else if (status('updated') === 'warn' && html?.copyrightYear) {
    add('updated', 3, 'presence', 'Mettre à jour l’année du bas de page',
      `Votre bas de page affiche encore « © ${html.copyrightYear} ». Un détail, mais c’est l’un des premiers signes qu’un visiteur remarque.`)
  }
  if (status('tech') === 'ko' || status('tech') === 'warn') {
    add('tech', status('tech') === 'ko' ? 2 : 3, 'refonte', 'Remettre la technique de votre site à niveau',
      `Votre site repose sur des briques d’une autre époque (${html?.datedTech.slice(0, 2).join(', ')}). Elles alourdissent la page, ne sont plus mises à jour et peuvent poser des problèmes de sécurité.`)
  }
  if (status('images') === 'ko') {
    add('images', 3, 'presence', 'Remplacer les images floues ou déformées',
      'Certaines images s’affichent floues ou étirées. Sur un écran récent, cela donne une impression de site bricolé.')
  }
  if (status('errors') === 'ko') {
    add('errors', 3, 'presence', 'Corriger les erreurs techniques de la page',
      'Des fichiers manquent ou des scripts échouent pendant le chargement. Le visiteur ne le voit pas toujours, mais une partie de la page peut ne pas marcher.')
  }

  // Visibilité sur Google
  const title = html?.title ?? ''
  if (status('title') === 'ko') {
    add('title', 1, 'presence', 'Donner un titre à votre page',
      'C’est la ligne cliquable qui s’affiche dans Google. Sans titre clair, Google en choisit un lui-même et votre page donne moins envie de cliquer.')
  } else if (status('title') === 'warn' && title) {
    add('title', 2, 'presence', 'Revoir le titre de votre page',
      `Votre titre fait ${title.length} caractères : ${title.length < 10 ? 'trop court pour dire ce que vous faites et où' : 'trop long, Google risque de le couper'}. C’est la ligne cliquable de votre page dans Google.`)
  }
  if (status('description') === 'ko') {
    add('description', 2, 'presence', 'Écrire une description pour Google',
      'C’est le petit texte sous le titre dans les résultats. Sans elle, Google prend un extrait de la page, qui ne donne pas toujours envie de cliquer.')
  } else if (status('description') === 'warn') {
    add('description', 3, 'presence', 'Ajuster la description pour Google',
      'Votre description est trop courte ou trop longue : visez une ou deux phrases qui disent ce que vous faites, où, et pourquoi vous choisir.')
  }
  if (status('h1') === 'ko') {
    add('h1', 2, 'presence', 'Ajouter un titre principal (H1)',
      'Votre page n’a pas de titre principal lisible par Google. C’est lui qui annonce le sujet de la page : votre métier et votre ville, par exemple.')
  }
  if (status('text') === 'ko' && html) {
    add('text', 2, 'refonte', 'Présenter vos services avec de vrais textes',
      `Votre page ne contient qu’environ ${plural(html.wordCount, 'mot', 'mots')}. Google et vos visiteurs ont besoin de texte pour comprendre ce que vous faites, pour qui et où.`)
  } else if (status('text') === 'warn' && html) {
    add('text', 3, 'presence', 'Étoffer le texte de la page',
      `Environ ${plural(html.wordCount, 'mot', 'mots')} : quelques paragraphes de plus sur vos services et votre zone aideraient Google à vous proposer sur plus de recherches.`)
  }
  if (status('alt') === 'ko' || status('alt') === 'warn') {
    add('alt', 3, 'presence', 'Décrire vos images',
      `${html ? `${html.imagesWithoutAlt} image${html.imagesWithoutAlt > 1 ? 's' : ''} sans description. ` : ''}Google ne voit pas vos photos : il lit leur description (attribut alt), comme les lecteurs d’écran des personnes malvoyantes.`)
  }
  if (status('structured') === 'ko') {
    add('structured', 3, 'presence', 'Ajouter des données structurées',
      'Ces informations invisibles disent à Google qui vous êtes : nom, activité, coordonnées, horaires. Elles l’aident à bien vous présenter dans ses résultats.')
  }

  return recos.sort((a, b) => a.priority - b.priority)
}

const VERDICT_ANSWERS = {
  1: 'Oui, il fait bien son travail',
  2: 'En partie : il vous fait perdre des contacts',
  3: 'Pas assez : il freine votre activité',
  4: 'Pas vraiment : en l’état, il joue contre vous',
} as const

// Texte du verdict selon le côté qui pèche : l'apparence, la technique, ou les deux
const VERDICT_GOOD = 'Il donne envie, il est rapide, lisible sur mobile et invite vos visiteurs à vous contacter. Les points ci-dessous sont des réglages, pas des urgences.'
const VERDICT_TEXTS = {
  1: { both: VERDICT_GOOD, design: VERDICT_GOOD, technique: VERDICT_GOOD },
  2: {
    both: 'Les bases sont là, mais certains points freinent vos visiteurs ou Google. Commencez par les priorités ci-dessous.',
    design: 'La technique tient la route, mais l’apparence de votre site ne met pas votre travail en valeur : des visiteurs partent avant de vous contacter.',
    technique: 'Votre site présente bien, mais des points techniques freinent vos visiteurs ou Google. Commencez par les priorités ci-dessous.',
  },
  3: {
    both: 'Apparence et technique : plusieurs points font partir des visiteurs avant qu’ils vous contactent. Votre site a besoin d’une vraie remise à niveau.',
    design: 'Son apparence joue contre vous : c’est la première chose que voit un client, et elle peut le faire douter avant même qu’il lise vos textes. Une refonte lui rendrait une image à la hauteur de votre travail.',
    technique: 'Plusieurs points techniques font partir des visiteurs avant qu’ils vous contactent. Votre site a besoin d’une vraie remise à niveau.',
  },
  4: {
    both: 'Apparence, lenteur, affichage sur mobile ou prise de contact : trop de points bloquent vos visiteurs. Une refonte en réglera la plupart d’un coup.',
    design: 'Son apparence donne l’image d’un site laissé de côté, et les visiteurs partent avant de lire vos textes, même si la technique suit. Une refonte réglera ce point et les autres d’un coup.',
    technique: 'Lenteur, affichage sur mobile ou prise de contact : trop de points bloquent vos visiteurs. Une refonte en réglera la plupart d’un coup.',
  },
} as const

const levelOf = (score: number): 1 | 2 | 3 | 4 => (score >= 80 ? 1 : score >= 60 ? 2 : score >= 40 ? 3 : 4)

function buildVerdict(design: number | null, technique: number | null, blocked: boolean, poorDesign: boolean): AnalyseReport['verdict'] {
  // Le verdict suit la plus faible des deux notes : un site rapide mais daté fait fuir autant qu'un beau site trop lent
  const measured = [design, technique].filter((score): score is number => score !== null)
  let level: 1 | 2 | 3 | 4 = measured.length ? levelOf(Math.min(...measured)) : 3
  // Un bloquant (Google exclu, pas de HTTPS, pas d'affichage mobile, aucun moyen de contact) interdit le meilleur verdict
  if (blocked && level === 1) level = 2
  // Un design jugé très daté ou peu soigné par l'IA fait fuir avant tout le reste : au mieux « Pas assez »
  if (poorDesign && level < 3) level = 3
  // Le côté qui pèche : celui dont la note est la plus basse, s'il a au moins 15 points de retard sur l'autre
  const weak = design === null || technique === null || Math.abs(design - technique) < 15 ? 'both'
    : design < technique ? 'design' : 'technique'
  return { level, answer: VERDICT_ANSWERS[level], text: VERDICT_TEXTS[level][poorDesign && weak === 'technique' ? 'both' : weak] }
}

export function buildReport(input: ReportInput): AnalyseReport {
  const { psi, html } = input
  const checks = buildChecks(input)
  const byPillar = (id: PillarId) => checks.filter((check) => check.pillar === id)

  // Design : l'avis de Claude, complété par les vérifications de finition (et le score Bonnes pratiques de Lighthouse)
  const finish = pillarScore(byPillar('design'), psi?.scores.bestPractices ?? null, LIGHTHOUSE_SHARE.design ?? 0)
  const designScore = input.design
    ? finish === null ? input.design.score : Math.round(DESIGN_REVIEW_SHARE * input.design.score + (1 - DESIGN_REVIEW_SHARE) * finish)
    : finish
  const scores: Record<PillarId, number | null> = {
    design: designScore,
    speed: psi?.scores.performance ?? null,
    seo: pillarScore(byPillar('seo'), psi?.scores.seo ?? null, LIGHTHOUSE_SHARE.seo ?? 0),
    contact: pillarScore(byPillar('contact'), null, 0),
    mobile: pillarScore(byPillar('mobile'), psi?.scores.accessibility ?? null, LIGHTHOUSE_SHARE.mobile ?? 0),
  }
  const pillars: Pillar[] = PILLAR_ORDER.map((id) => ({
    id, label: PILLAR_LABELS[id], score: scores[id], band: bandOf(scores[id]),
  }))

  // Note technique : moyenne pondérée des piliers techniques mesurés (poids renormalisés s'il en manque)
  const techPillars = (Object.keys(TECH_WEIGHTS) as (keyof typeof TECH_WEIGHTS)[]).filter((id) => scores[id] !== null)
  const techWeight = techPillars.reduce((sum, id) => sum + TECH_WEIGHTS[id], 0)
  const techScore = techWeight ? Math.round(techPillars.reduce((sum, id) => sum + (scores[id] as number) * TECH_WEIGHTS[id], 0) / techWeight) : null
  const reportScores: Score[] = [
    { id: 'design', label: 'Design', hint: 'Ce que voit un visiteur : apparence, finition, liens', score: designScore, band: bandOf(designScore) },
    { id: 'technique', label: 'Technique', hint: 'Ce que mesure Google : rapidité, référencement, mobile, contact', score: techScore, band: bandOf(techScore) },
  ]

  const status = (id: string) => checks.find((check) => check.id === id)?.status
  const blocked = status('indexable') === 'ko' || status('https') === 'ko' || status('viewport') === 'ko'
    || (scores.contact !== null && scores.contact < 40)
  const verdict = buildVerdict(designScore, techScore, blocked, input.design !== null && input.design.score < 40)
  const recommendations = buildRecommendations(input, checks, scores.speed)

  // Formule conseillée : le suivi mensuel quand le site tient la route, la refonte sinon
  const urgentRefonte = recommendations.some((reco) => reco.priority === 1 && reco.offerId === 'refonte')
  const offerId: OfferChoice = verdict.level === 1 || (verdict.level === 2 && !urgentRefonte) ? 'presence' : 'refonte'

  const field = psi?.field
  const fieldMetrics: Metric[] = []
  if (field?.lcp) fieldMetrics.push({ id: 'lcp', label: 'Affichage du contenu principal (LCP)', value: seconds(field.lcp.percentile), band: FIELD_BANDS[field.lcp.category] })
  if (field?.inp) fieldMetrics.push({ id: 'inp', label: 'Réaction aux clics (INP)', value: `${fr(field.inp.percentile, 0)} ms`, band: FIELD_BANDS[field.inp.category] })
  if (field?.cls) fieldMetrics.push({ id: 'cls', label: 'Stabilité de la page (CLS)', value: fr(field.cls.percentile / 100, 2), band: FIELD_BANDS[field.cls.category] })

  const lab = [
    labMetric('fcp', 'Premier affichage', psi?.lab.fcp),
    labMetric('lcp', 'Affichage du contenu principal', psi?.lab.lcp),
    labMetric('tbt', 'Temps où la page ne répond pas', psi?.lab.tbt),
    labMetric('cls', 'Stabilité de la page', psi?.lab.cls),
    labMetric('si', 'Indice de vitesse', psi?.lab.si),
  ].filter((metric): metric is Metric => metric !== null)

  const seen = new Set<string>()
  const technical: AnalyseReport['technical'] = []
  for (const item of psi?.opportunities ?? []) {
    const label = PLAIN_OPPORTUNITIES.find(([pattern]) => pattern.test(item.id))?.[1] ?? item.title
    if (seen.has(label)) continue
    seen.add(label)
    technical.push({ label, detail: `${item.title}${item.display ? ` (${item.display})` : ''}` })
  }

  let host = input.url
  try {
    host = new URL(input.url).hostname.replace(/^www\./, '')
  } catch {}

  return {
    url: input.url,
    host,
    analysedAt: new Date().toISOString(),
    scores: reportScores,
    verdict,
    offerId,
    pillars,
    checks: checks.map(({ id, pillar, label, status, detail }) => ({ id, pillar, label, status, detail })),
    recommendations,
    field: fieldMetrics.length && field ? { scope: field.scope, metrics: fieldMetrics } : null,
    lab,
    screenshot: psi?.screenshot ?? null,
    desktopScreenshot: input.desktopScreenshot,
    design: input.design,
    technical,
    cms: html?.cms ?? null,
    notes: input.notes,
  }
}
