// Lecture du HTML source de la page : ce que Google et un visiteur trouvent en arrivant.
// Pas de dépendance : un parcours linéaire des balises (pas d'expression régulière qui pourrait s'emballer sur une page piégée).

export type HtmlSignals = {
  lang: string | null
  title: string | null
  metaDescription: string | null
  viewport: string | null
  zoomBlocked: boolean
  noindex: boolean
  h1: string[]
  wordCount: number
  images: number
  imagesWithoutAlt: number
  structuredData: string[]
  hasMicrodata: boolean
  telLinks: number
  mailtoLinks: number
  whatsappLinks: number
  contactPageLink: boolean
  forms: number
  bookingEmbeds: number
  ctas: string[]
  cms: string | null
  // Année la plus récente d'une mention « © 2015 » / « copyright 2015-2019 », s'il y en a une
  copyrightYear: number | null
  // Briques techniques d'une autre époque repérées dans le code (libellés prêts à afficher)
  datedTech: string[]
  // Lien ou texte « mentions légales »
  legalNotice: boolean
  // Liens de la page, en adresses complètes (sans ancre), pour vérifier qu'ils mènent quelque part
  links: { internal: string[]; external: string[] }
}

type Tag = { name: string; attrs: Record<string, string>; start: number; end: number }

const NAMED_ENTITIES: Record<string, string> = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', eacute: 'é', egrave: 'è', ecirc: 'ê', euml: 'ë',
  agrave: 'à', acirc: 'â', auml: 'ä', ccedil: 'ç', icirc: 'î', iuml: 'ï', ocirc: 'ô', ouml: 'ö', ugrave: 'ù',
  ucirc: 'û', uuml: 'ü', Eacute: 'É', Egrave: 'È', Agrave: 'À', Ccedil: 'Ç', oelig: 'œ', rsquo: '’', lsquo: '‘',
  ldquo: '“', rdquo: '”', laquo: '«', raquo: '»', hellip: '…', ndash: '–', mdash: '—', copy: '©', reg: '®', euro: '€',
}

function decodeEntities(text: string): string {
  return text.replace(/&(#x[\da-f]{1,6}|#\d{1,7}|[a-z]{2,8});/gi, (match, entity: string) => {
    if (entity[0] === '#') {
      const code = entity[1] === 'x' || entity[1] === 'X' ? parseInt(entity.slice(2), 16) : parseInt(entity.slice(1), 10)
      return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : match
    }
    return NAMED_ENTITIES[entity] ?? match
  })
}

// Retire les balises en un seul passage (une page piégée remplie de « < » ne fait pas exploser le temps de calcul)
function stripTags(html: string): string {
  let out = ''
  let cursor = 0
  for (;;) {
    const open = html.indexOf('<', cursor)
    if (open === -1) return out + html.slice(cursor)
    out += html.slice(cursor, open) + ' '
    const close = html.indexOf('>', open)
    if (close === -1) return out
    cursor = close + 1
  }
}

// Retire les commentaires HTML, en un seul passage
function stripComments(html: string): string {
  let out = ''
  let cursor = 0
  for (;;) {
    const open = html.indexOf('<!--', cursor)
    if (open === -1) return out + html.slice(cursor)
    out += html.slice(cursor, open) + ' '
    const close = html.indexOf('-->', open + 4)
    if (close === -1) return out
    cursor = close + 3
  }
}

const clean = (text: string) => decodeEntities(text).replace(/\s+/g, ' ').trim()

// Retire les blocs dont le contenu n'est pas du texte de page, en gardant leur longueur hors calcul
function removeBlocks(html: string, names: string[]): string {
  let out = html
  for (const name of names) {
    const lower = out.toLowerCase()
    let result = ''
    let cursor = 0
    for (;;) {
      const open = lower.indexOf(`<${name}`, cursor)
      if (open === -1) break
      const next = lower[open + name.length + 1]
      // <scripts> ou <stylesheet> ne sont pas <script> / <style>
      if (next && /[a-z0-9-]/.test(next)) {
        result += out.slice(cursor, open + 1)
        cursor = open + 1
        continue
      }
      const close = lower.indexOf(`</${name}`, open)
      result += out.slice(cursor, open) + ' '
      if (close === -1) {
        cursor = out.length
        break
      }
      const closeEnd = lower.indexOf('>', close)
      cursor = closeEnd === -1 ? out.length : closeEnd + 1
    }
    out = result + out.slice(cursor)
  }
  return out
}

function parseAttrs(source: string): Record<string, string> {
  const attrs: Record<string, string> = {}
  const pattern = /([^\s"'=<>\/]+)(?:\s*=\s*(?:"([^"]{0,1000})"|'([^']{0,1000})'|([^\s"'>]+)))?/g
  let match: RegExpExecArray | null
  while ((match = pattern.exec(source))) {
    const name = match[1].toLowerCase()
    if (!(name in attrs)) attrs[name] = decodeEntities(match[2] ?? match[3] ?? match[4] ?? '')
  }
  return attrs
}

const MAX_TAG_LENGTH = 4000

// Balises ouvrantes, dans l'ordre. Un guillemet n'ouvre une valeur que juste après « = », comme dans le HTML.
function* scanTags(html: string): Generator<Tag> {
  let index = 0
  while ((index = html.indexOf('<', index)) !== -1) {
    const nameMatch = /^<([a-zA-Z][\w:-]{0,40})/.exec(html.slice(index, index + 48))
    if (!nameMatch) {
      index++
      continue
    }
    let cursor = index + nameMatch[0].length
    let quote = ''
    let lastNonSpace = ''
    // Une balise de plus de 4 000 caractères (guillemet jamais fermé) s'arrête au premier « > »
    const limit = Math.min(html.length, index + MAX_TAG_LENGTH)
    for (; cursor < limit; cursor++) {
      const char = html[cursor]
      if (quote) {
        if (char === quote) quote = ''
        continue
      }
      if ((char === '"' || char === "'") && lastNonSpace === '=') quote = char
      else if (char === '>') break
      if (!/\s/.test(char)) lastNonSpace = char
    }
    if (cursor >= limit) {
      const close = html.indexOf('>', index)
      cursor = close === -1 ? html.length : close
    }
    const attrSource = html.slice(index + nameMatch[0].length, Math.min(cursor, index + MAX_TAG_LENGTH))
    yield { name: nameMatch[1].toLowerCase(), attrs: parseAttrs(attrSource), start: index, end: cursor + 1 }
    index = cursor + 1
  }
}

// Texte entre une balise ouvrante et sa fermante (sans imbrication du même nom), limité en longueur
// La fermante est cherchée dans une fenêtre bornée : des milliers de balises jamais fermées restent rapides à lire
function innerText(html: string, lower: string, tag: Tag, max = 2000): string {
  const close = lower.slice(tag.end, tag.end + max).indexOf(`</${tag.name}`)
  return clean(stripTags(html.slice(tag.end, tag.end + (close === -1 ? max : close))))
}

// Libellés d'appel à l'action : contacter, réserver, demander un devis, acheter…
const CTA_STEMS = [
  'contact', 'devis', 'rendez-vous', 'rendez vous', 'rdv', 'réserv', 'reserv', 'appel', 'rappel', 'command', 'achet',
  'panier', 'essai', 'inscri', 'demand', 'écrivez', 'ecrivez', 'écrire', 'parlons', 'discutons', 'démarr', 'commenc',
  'obten', 'estimat', 'estimer', 'book', 'buy', 'order', 'quote', 'get started', 'sign up', 'call',
]
const isCta = (label: string) => {
  const text = label.toLowerCase()
  return text.length > 1 && text.length <= 60 && CTA_STEMS.some((stem) => text.includes(stem))
}

// Formulaires et prises de rendez-vous intégrés depuis un service tiers
const EMBED_PATTERN = /typeform\.com|tally\.so|jotform|docs\.google\.com\/forms|forms\.gle|calendly\.com|hsforms|hubspot\.com\/.*form|cal\.com|zcal\.co|tidycal|planity|zenchef|thefork|lafourchette|doctolib|resengo|guestonline|sumup|setmore|simplybook|acuityscheduling/i

function collectTypes(value: unknown, types: Set<string>, depth = 0): void {
  if (depth > 6 || !value || typeof value !== 'object') return
  if (Array.isArray(value)) {
    for (const item of value.slice(0, 50)) collectTypes(item, types, depth + 1)
    return
  }
  const record = value as Record<string, unknown>
  const type = record['@type']
  if (typeof type === 'string') types.add(type)
  else if (Array.isArray(type)) for (const t of type) if (typeof t === 'string') types.add(t)
  if (record['@graph']) collectTypes(record['@graph'], types, depth + 1)
}

// Briques d'une autre époque : bibliothèques et modules que plus aucun site récent n'embarque.
// Lu dans le code source avec ses commentaires (les commentaires conditionnels pour Internet Explorer en sont).
const DATED_MARKERS: [RegExp, string][] = [
  [/revslider|themepunch\.revolution/, 'Revolution Slider (carrousel animé)'],
  [/layerslider/, 'LayerSlider (carrousel animé)'],
  [/\.swf["'?]|swfobject|application\/x-shockwave-flash/, 'Flash'],
  [/<!--\[if (lt |lte )?ie|html5shiv|respond\.min\.js/, 'Code prévu pour Internet Explorer'],
  [/cufon/, 'Cufón (polices remplacées par des images)'],
  [/mootools|prototype\.js|scriptaculous/, 'MooTools ou Prototype'],
  [/<(marquee|blink|frameset|center)[\s>]|<font\s/, 'Balises HTML abandonnées (<font>, <center>…)'],
]

const version = (match: RegExpExecArray) => match.slice(1, 4).filter(Boolean).map(Number)
const isOlder = (a: number[], b: number[]) => {
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    if ((a[i] ?? 0) !== (b[i] ?? 0)) return (a[i] ?? 0) < (b[i] ?? 0)
  }
  return false
}

// Version la plus récente trouvée pour un motif (plusieurs copies d'une bibliothèque peuvent coexister)
function newestVersion(source: string, patterns: RegExp[]): number[] | null {
  let newest: number[] | null = null
  for (const pattern of patterns) {
    const global = new RegExp(pattern.source, 'g')
    let match: RegExpExecArray | null
    let seen = 0
    while ((match = global.exec(source)) && seen++ < 50) {
      const found = version(match)
      if (!newest || isOlder(newest, found)) newest = found
    }
  }
  return newest
}

function detectDatedTech(raw: string, generator: string | null): string[] {
  const source = raw.slice(0, 600_000).toLowerCase()
  const found: string[] = []

  const jquery = newestVersion(source, [
    /jquery[.-](\d)\.(\d{1,2})(?:\.(\d{1,2}))?(?:\.min|\.slim)*\.js/,
    /jquery(?:\.min)?\.js\?ver=(\d)\.(\d{1,2})(?:\.(\d{1,2}))?/,
    /libs\/jquery\/(\d)\.(\d{1,2})(?:\.(\d{1,2}))?\//,
  ])
  if (jquery && jquery[0] < 3) found.push(`jQuery ${jquery.join('.')} (bibliothèque JavaScript ancienne)`)

  const bootstrap = newestVersion(source, [
    /bootstrap(?:\.min)?\.(?:css|js)\?ver=(\d)\.(\d{1,2})(?:\.(\d{1,2}))?/,
    /bootstrap\/(\d)\.(\d{1,2})\.(\d{1,2})\//,
  ])
  if (bootstrap && bootstrap[0] < 4) found.push(`Bootstrap ${bootstrap.join('.')}`)

  // Version de WordPress : balise generator, sinon le numéro accroché aux fichiers du cœur (hors jQuery)
  if (source.includes('/wp-includes/') || (generator ?? '').toLowerCase().startsWith('wordpress')) {
    const fromGenerator = /wordpress\s+(\d)\.(\d{1,2})(?:\.(\d{1,2}))?/i.exec(generator ?? '')
    const wordpress = fromGenerator ? version(fromGenerator)
      : newestVersion(source, [/\/wp-includes\/(?:css|js\/(?!jquery))[^"'\s?]{1,120}\?ver=(\d)\.(\d{1,2})(?:\.(\d{1,2}))?/])
    if (wordpress && wordpress[0] < 6) found.push(`WordPress ${wordpress.join('.')}`)
  }

  for (const [pattern, label] of DATED_MARKERS) if (pattern.test(source)) found.push(label)
  return found
}

// « © 2015 », « &copy; 2012-2019 », « Copyright 2018 » : l'année la plus récente, entre 1995 et l'an prochain
function findCopyrightYear(text: string): number | null {
  const pattern = /(?:©|\(c\)|copyright)[^\d<]{0,40}?((?:19|20)\d{2})(?:\s{0,3}[-–—\/à]\s{0,3}((?:19|20)\d{2}))?/gi
  const maxYear = new Date().getFullYear() + 1
  let newest: number | null = null
  let match: RegExpExecArray | null
  let seen = 0
  while ((match = pattern.exec(text)) && seen++ < 20) {
    for (const value of [match[1], match[2]]) {
      const year = value ? Number(value) : NaN
      if (year >= 1995 && year <= maxYear && (newest === null || year > newest)) newest = year
    }
  }
  return newest
}

const LEGAL_PATTERN = /mentions?[\s_-]*l[ée]gales?|informations?[\s_-]*l[ée]gales?|legal[\s_-]*notice|impressum/i

// Outil qui a construit le site : marqueurs propres à chacun (un simple mot « WordPress » dans un texte ne suffit pas)
function detectCms(html: string, generator: string | null): string | null {
  const gen = (generator ?? '').toLowerCase()
  const source = html.slice(0, 400_000).toLowerCase()
  if (gen.startsWith('wordpress') || source.includes('/wp-content/') || source.includes('/wp-includes/')) return 'WordPress'
  if (gen.startsWith('wix') || source.includes('static.wixstatic.com')) return 'Wix'
  if (gen.startsWith('webflow') || source.includes('data-wf-page') || source.includes('data-wf-site')) return 'Webflow'
  if (source.includes('cdn.shopify.com') || source.includes('shopify.theme')) return 'Shopify'
  if (gen.startsWith('squarespace') || source.includes('static1.squarespace.com')) return 'Squarespace'
  if (gen.includes('jimdo') || source.includes('jimdocdn.com')) return 'Jimdo'
  if (gen.startsWith('joomla')) return 'Joomla'
  if (gen.startsWith('drupal') || source.includes('drupal-settings-json')) return 'Drupal'
  if (gen.startsWith('prestashop')) return 'PrestaShop'
  if (source.includes('/_next/static/')) return 'Next.js'
  return generator ? generator.split(/[\s;]/)[0].slice(0, 30) : null
}

export function parseHtml(raw: string, pageUrl?: string): HtmlSignals {
  const withoutComments = stripComments(raw)
  const lowerRaw = withoutComments.toLowerCase()

  // Données structurées JSON-LD et intégrations tierces (formulaire, réservation), lues avant de retirer les scripts
  const structured = new Set<string>()
  let jsonLdBlocks = 0
  let bookingEmbeds = 0
  for (const tag of scanTags(withoutComments)) {
    if (tag.name !== 'script' && tag.name !== 'iframe') continue
    if (tag.attrs.src && EMBED_PATTERN.test(tag.attrs.src)) bookingEmbeds++
    if (tag.name !== 'script' || !/application\/ld\+json/i.test(tag.attrs.type ?? '') || jsonLdBlocks >= 30) continue
    jsonLdBlocks++
    const close = lowerRaw.indexOf('</script', tag.end)
    try {
      collectTypes(JSON.parse(withoutComments.slice(tag.end, close === -1 ? undefined : close).trim()), structured)
    } catch {
      structured.add('(JSON-LD illisible)')
    }
  }

  // Scripts, styles et SVG (leurs <title> ne sont pas celui de la page) retirés
  const html = removeBlocks(withoutComments, ['script', 'style', 'svg', 'template', 'noscript', 'iframe'])
  const lower = html.toLowerCase()

  const signals: HtmlSignals = {
    lang: null, title: null, metaDescription: null, viewport: null, zoomBlocked: false, noindex: false, h1: [],
    wordCount: 0, images: 0, imagesWithoutAlt: 0, structuredData: [], hasMicrodata: false, telLinks: 0,
    mailtoLinks: 0, whatsappLinks: 0, contactPageLink: false, forms: 0, bookingEmbeds: 0, ctas: [], cms: null,
    copyrightYear: null, datedTech: [], legalNotice: false, links: { internal: [], external: [] },
  }
  let base: URL | null = null
  try {
    base = pageUrl ? new URL(pageUrl) : null
  } catch {}
  const host = base?.hostname.replace(/^www\./, '')
  const internalLinks = new Set<string>()
  const externalLinks = new Set<string>()
  // Lien http(s) de la page, rangé selon qu'il reste sur le site ou non
  const addLink = (href: string) => {
    if (!base || !href || /^(#|javascript:|mailto:|tel:|data:|sms:)/i.test(href)) return
    let url: URL
    try {
      url = new URL(href, base)
    } catch {
      return
    }
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return
    url.hash = ''
    const internal = url.hostname.replace(/^www\./, '') === host
    const bucket = internal ? internalLinks : externalLinks
    if (bucket.size < (internal ? 60 : 30) && url.href !== base.href) bucket.add(url.href)
  }
  let generator: string | null = null
  const ctas = new Set<string>()
  // Libellés lus sur les 3 000 premiers liens et boutons au plus : une page piégée de liens sans fin reste rapide
  let labelsRead = 0
  const addCta = (readLabel: () => string) => {
    if (ctas.size >= 6 || labelsRead >= 3000) return
    labelsRead++
    const label = readLabel()
    // Flèches et symboles autour du libellé retirés (« → Prendre contact »)
    const text = label.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '')
    if (isCta(text) && ![...ctas].some((cta) => cta.toLowerCase() === text.toLowerCase())) ctas.add(text.charAt(0).toUpperCase() + text.slice(1))
  }

  signals.bookingEmbeds = bookingEmbeds

  for (const tag of scanTags(html)) {
    const { name, attrs } = tag
    if (attrs.itemtype && /schema\.org/i.test(attrs.itemtype)) signals.hasMicrodata = true

    switch (name) {
      case 'html':
        signals.lang ??= attrs.lang || null
        break
      case 'title':
        signals.title ??= innerText(html, lower, tag, 1000) || null
        break
      case 'meta': {
        const key = (attrs.name || attrs.property || attrs['http-equiv'] || '').toLowerCase()
        const content = clean(attrs.content ?? '')
        if (key === 'description' && signals.metaDescription === null) signals.metaDescription = content
        else if (key === 'viewport' && signals.viewport === null) {
          signals.viewport = content
          const lowerContent = content.toLowerCase().replace(/\s/g, '')
          const maxScale = /maximum-scale=([\d.]+)/.exec(lowerContent)?.[1]
          // Même règle que l'audit Lighthouse « meta-viewport » : zoom interdit, ou limité sous ×5
          signals.zoomBlocked = /user-scalable=(no|0)(?![\d.])/.test(lowerContent) || (maxScale !== undefined && parseFloat(maxScale) < 5)
        } else if ((key === 'robots' || key === 'googlebot') && /noindex|none/i.test(content)) signals.noindex = true
        else if (key === 'generator') generator ??= content
        break
      }
      case 'h1': {
        // Titre animé mot à mot : le libellé accessible donne la phrase entière
        const text = attrs['aria-label'] ? clean(attrs['aria-label']) : innerText(html, lower, tag, 4000).slice(0, 300)
        if (signals.h1.length < 5) signals.h1.push(text || '(titre vide ou en image)')
        break
      }
      case 'img': {
        signals.images++
        const hidden = attrs['aria-hidden'] === 'true' || attrs.role === 'presentation' || attrs.role === 'none'
        const pixel = attrs.width === '1' && attrs.height === '1'
        if (!('alt' in attrs) && !hidden && !pixel) signals.imagesWithoutAlt++
        break
      }
      case 'a': {
        const href = (attrs.href ?? '').trim().toLowerCase()
        if (href.startsWith('tel:')) signals.telLinks++
        else if (href.startsWith('mailto:')) signals.mailtoLinks++
        else if (/wa\.me\/|api\.whatsapp\.com|whatsapp:\/\//.test(href)) signals.whatsappLinks++
        if (/contact|devis|rendez-vous|reserv/.test(href)) signals.contactPageLink = true
        if (LEGAL_PATTERN.test(href)) signals.legalNotice = true
        addLink((attrs.href ?? '').trim())
        addCta(() => innerText(html, lower, tag, 300) || attrs['aria-label'] || attrs.title || '')
        break
      }
      case 'button':
        addCta(() => innerText(html, lower, tag, 300) || attrs['aria-label'] || '')
        break
      case 'input':
        if (['submit', 'button'].includes((attrs.type ?? '').toLowerCase())) addCta(() => attrs.value ?? '')
        break
      case 'form': {
        const formArea = lower.slice(tag.end, tag.end + 20_000)
        const close = formArea.indexOf('</form')
        const inner = close === -1 ? formArea : formArea.slice(0, close)
        const isSearch = attrs.role === 'search' || /type=["']?search/.test(inner)
        const asksContact = inner.includes('<textarea') || /type=["']?(email|tel)/.test(inner)
        if (asksContact && !isSearch) signals.forms++
        break
      }
    }
  }

  // Volume de texte visible : le corps de la page, sans le <head>
  const bodyStart = lower.indexOf('<body')
  const body = bodyStart === -1 ? html : html.slice(bodyStart)
  const text = decodeEntities(stripTags(body))
  signals.wordCount = text.split(/\s+/).filter((word) => /\p{L}/u.test(word)).length
  const shortText = text.slice(0, 300_000)
  if (!signals.legalNotice && LEGAL_PATTERN.test(shortText)) signals.legalNotice = true
  signals.copyrightYear = findCopyrightYear(shortText)
  signals.datedTech = detectDatedTech(raw, generator)
  signals.links = { internal: [...internalLinks], external: [...externalLinks] }

  signals.structuredData = [...structured].slice(0, 8)
  signals.ctas = [...ctas]
  signals.cms = detectCms(withoutComments, generator)
  return signals
}
