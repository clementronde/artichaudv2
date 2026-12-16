import type { RelatedLink } from '@/components/seo/relatedLinksData';
import type { Offre } from '@/components/mdx/OffreArtichaud';

// Maillage du blog (stratégie éditoriale du 08/12/2026, section 9).
// Chaque article appartient à un sujet. Le sujet fixe la page vers laquelle l'article envoie
// (bandeau de fin et bloc du bas) et les articles qu'il recommande.
// Un nouvel article s'ajoute à `articles`, à `topicBySlug` et, s'il doit être recommandé, à la liste de son sujet.

type Topic = 'site' | 'artisan' | 'restaurant' | 'refonte' | 'seo' | 'branding';

// Bandeau de fin de chaque article : toujours une prise de contact (devis, offre pré-remplie quand elle existe) ;
// le numéro de téléphone est ajouté par la page article (STUDIO_PHONE).
type EndCta = { title: string; text: string; cta: string; href: string };

const articles: Record<string, Omit<RelatedLink, 'href'>> = {
  'creer-site-internet-entreprise': {
    label: 'Créer le site de son entreprise',
    description: 'Les étapes dans l’ordre, avec les budgets et les délais réalistes.',
  },
  'prix-site-vitrine-iledefrance-2025': {
    label: 'Le prix d’un site vitrine',
    description: 'Ce que coûte un site vitrine en 2026, et ce qui fait varier le budget.',
  },
  'delai-creation-site-internet': {
    label: 'Le délai de création d’un site',
    description: 'Combien de temps prévoir, phase par phase, pour un site vitrine.',
  },
  'cahier-des-charges-site-internet': {
    label: 'Rédiger son cahier des charges',
    description: 'Le guide et le modèle pour cadrer un projet de site.',
  },
  'site-vitrine-ou-ecommerce-quelle-difference': {
    label: 'Site vitrine ou e-commerce ?',
    description: 'Comprendre la différence pour choisir le bon format de site.',
  },
  'webflow-avantages-inconvenients-pme': {
    label: 'Webflow pour une PME',
    description: 'Ses avantages et ses limites face à WordPress.',
  },
  'choisir-nom-de-domaine': {
    label: 'Choisir son nom de domaine',
    description: 'Les critères pour un nom clair, et l’extension qui convient.',
  },
  'agence-web-boulogne-billancourt-comment-choisir': {
    label: 'Bien choisir son agence web',
    description: 'Les critères essentiels pour choisir la bonne agence web.',
  },
  'notre-stack-technique': {
    label: 'Notre stack technique',
    description: 'Pourquoi et quand nous choisissons Next.js pour un site.',
  },
  'bienvenue-chez-artichaud': {
    label: 'Notre méthode',
    description: 'Comment nous créons un site utile, distinctif et durable.',
  },
  'creation-site-internet-paris-erreur': {
    label: '5 erreurs qui freinent la conversion',
    description: 'Ce qui fait fuir les visiteurs d’un site, et comment le corriger.',
  },
  'erreurs-site-vitrine-professionnel': {
    label: '10 erreurs à éviter sur un site vitrine',
    description: 'Les défauts qui font perdre des contacts, et comment les corriger.',
  },
  'impact-ui-confiance': {
    label: 'Design et confiance',
    description: '8 façons de rassurer les visiteurs de votre site.',
  },
  'refonte-site-internet-quand-et-comment': {
    label: 'Refondre son site : quand et comment',
    description: 'Savoir quand refaire son site, et le refaire sans perdre son référencement.',
  },
  'site-internet-artisan-guide-complet': {
    label: 'Site internet pour artisans',
    description: 'Le guide complet pour un site qui génère des demandes de devis.',
  },
  'site-internet-restaurant-guide': {
    label: 'Site internet pour restaurant',
    description: 'Menu, photos, réservation : le guide pour le site de votre restaurant.',
  },
  'piliers-seo-2026': {
    label: 'Les fondamentaux du SEO',
    description: '7 fondamentaux pour améliorer durablement sa visibilité sur Google.',
  },
  'guide-rebranding-2025': {
    label: 'Réussir son rebranding',
    description: 'Studio créatif ou grande agence : comment choisir pour sa marque.',
  },
  'mode-ia-google': {
    label: 'Le Mode IA de Google',
    description: 'Comment il fonctionne, et ce qu’il change pour être trouvé par vos clients.',
  },
};

const simulateur: RelatedLink = {
  href: '/simulateur',
  label: 'Estimer le prix de mon site',
  description: 'Le simulateur donne une fourchette de prix en quelques questions.',
};

const analyse: RelatedLink = {
  href: '/analyse-site-internet-gratuite',
  label: 'Analyser mon site gratuitement',
  description: 'Vitesse sur mobile, visibilité sur Google, prise de contact : un bilan clair.',
};

// `articles` : le pilier en premier, puis les articles à recommander
const topics: Record<Topic, { landing: RelatedLink; tool?: RelatedLink; endCta: EndCta; articles: string[] }> = {
  site: {
    landing: {
      href: '/creation-site-internet-7-jours',
      label: 'Site internet en 7 jours',
      description: 'Un site vitrine sur mesure, entre 1 000 et 2 000 €, formules et étapes détaillées.',
    },
    tool: simulateur,
    endCta: {
      title: 'Un projet de site internet ?',
      text: 'Décrivez-nous votre activité : on vous répond sous 24 h avec un devis clair, sans engagement. Vous préférez en parler de vive voix ? Appelez-nous.',
      cta: 'Demander mon devis gratuit',
      href: '/contact',
    },
    articles: [
      'creer-site-internet-entreprise',
      'prix-site-vitrine-iledefrance-2025',
      'delai-creation-site-internet',
      'cahier-des-charges-site-internet',
      'site-vitrine-ou-ecommerce-quelle-difference',
      'agence-web-boulogne-billancourt-comment-choisir',
      'webflow-avantages-inconvenients-pme',
      'choisir-nom-de-domaine',
      'creation-site-internet-paris-erreur',
      'notre-stack-technique',
      'bienvenue-chez-artichaud',
    ],
  },
  artisan: {
    landing: {
      href: '/creation-site-internet-artisan',
      label: 'Site internet pour artisan',
      description: 'Galerie de réalisations, demande de devis en ligne et visibilité locale.',
    },
    tool: simulateur,
    endCta: {
      title: 'Un site pour votre entreprise artisanale ?',
      text: 'Galerie de réalisations, demande de devis en ligne, visibilité sur Google : décrivez-nous votre activité, on vous répond sous 24 h avec un devis clair, sans engagement.',
      cta: 'Demander mon devis gratuit',
      href: '/contact?offre=artisan',
    },
    articles: ['site-internet-artisan-guide-complet', 'prix-site-vitrine-iledefrance-2025', 'cahier-des-charges-site-internet'],
  },
  restaurant: {
    landing: {
      href: '/creation-site-internet-restaurant',
      label: 'Site internet pour restaurant',
      description: 'Menu, réservation et visibilité sur Google, pensé pour le mobile.',
    },
    tool: simulateur,
    endCta: {
      title: 'Un site pour votre restaurant ?',
      text: 'Menu, réservation, photos qui donnent faim et visibilité sur Google : parlez-nous de votre restaurant, on vous répond sous 24 h avec un devis clair, sans engagement.',
      cta: 'Demander mon devis gratuit',
      href: '/contact?offre=resto',
    },
    articles: ['site-internet-restaurant-guide', 'prix-site-vitrine-iledefrance-2025', 'delai-creation-site-internet'],
  },
  refonte: {
    landing: {
      href: '/refonte-site-internet',
      label: 'Refonte de site internet',
      description: 'Votre site remis à neuf, en conservant votre référencement.',
    },
    tool: analyse,
    endCta: {
      title: 'Votre site a besoin d’une refonte ?',
      text: 'Envoyez-nous l’adresse de votre site : on vous répond sous 24 h avec un devis clair pour le remettre à neuf, en conservant votre référencement. Sans engagement.',
      cta: 'Demander mon devis gratuit',
      href: '/contact?offre=refonte',
    },
    articles: [
      'refonte-site-internet-quand-et-comment',
      'erreurs-site-vitrine-professionnel',
      'creation-site-internet-paris-erreur',
      'impact-ui-confiance',
    ],
  },
  seo: {
    landing: {
      href: '/offre/presence-en-ligne',
      label: 'On s’occupe de votre visibilité',
      description: 'Fiche Google, référencement local et suivi chaque mois.',
    },
    tool: analyse,
    endCta: {
      title: 'Envie d’être mieux trouvé sur Google ?',
      text: 'Parlez-nous de votre activité : on regarde votre site et votre fiche Google, puis on vous dit ce qui freine votre visibilité. Premier échange gratuit, sans engagement.',
      cta: 'Parler de ma visibilité',
      href: '/contact?offre=presence',
    },
    articles: ['piliers-seo-2026', 'mode-ia-google', 'refonte-site-internet-quand-et-comment', 'erreurs-site-vitrine-professionnel'],
  },
  branding: {
    landing: {
      href: '/services/branding-identite-visuelle',
      label: 'Identité visuelle',
      description: 'Logo, couleurs, typographies et guide de marque.',
    },
    endCta: {
      title: 'Votre marque mérite une identité à sa hauteur',
      text: 'Logo, couleurs, typographies, guide de marque : on construit avec vous une identité cohérente sur tous vos supports. Premier échange gratuit de 30 minutes, sans engagement.',
      cta: 'Parler de mon identité',
      href: '/contact',
    },
    articles: ['guide-rebranding-2025', 'impact-ui-confiance', 'choisir-nom-de-domaine'],
  },
};

// Encadré Artichaud de chaque sujet (<OffreArtichaud /> dans l'article). Prix et délais : ceux des formules des landings
// (src/components/landing/metiers.ts) et de l'offre visibilité (src/data/offerPages.ts), rien de plus.
// Branding : pas de prix, la page service et les landings n'annoncent pas les mêmes.
const prixFixe = 'L’offre Artichaud · Prix fixe';
const offres: Record<Topic, Omit<Offre, 'href'>> = {
  site: {
    eyebrow: prixFixe,
    title: 'Votre site vitrine sur mesure, en ligne en 7 jours ouvrés',
    facts: [
      'Site web : 1 500 €',
      'Pack complet avec logo et mini-charte : 2 000 €',
      'Optimisé mobile et Google, modifiable sans coder',
    ],
    cta: 'Voir l’offre',
  },
  artisan: {
    eyebrow: prixFixe,
    title: 'Le site de votre entreprise artisanale, en ligne en 7 jours ouvrés',
    facts: [
      'Site web : 1 500 €',
      'Pack complet avec logo et mini-charte : 2 000 €',
      'Galerie de réalisations et demande de devis en ligne',
    ],
    cta: 'Voir l’offre pour artisans',
  },
  restaurant: {
    eyebrow: prixFixe,
    title: 'Le site de votre restaurant, en ligne en 7 jours ouvrés',
    facts: [
      'Site web : 1 500 €',
      'Pack complet avec logo et mini-charte : 2 000 €',
      'Menu, réservation et visibilité sur Google',
    ],
    cta: 'Voir l’offre pour restaurants',
  },
  refonte: {
    eyebrow: prixFixe,
    title: 'La refonte de votre site, en ligne en 7 jours ouvrés',
    facts: [
      'Refonte du site : 1 500 €',
      'Anciens liens redirigés pour garder votre référencement',
      'Ou un suivi mensuel à 350 €/mois, si votre site tient encore la route',
    ],
    cta: 'Voir l’offre de refonte',
  },
  seo: {
    eyebrow: 'L’offre Artichaud · Sans engagement',
    title: 'On s’occupe de votre visibilité sur Google',
    facts: [
      'Fiche Google Business Profile optimisée',
      'Suivi du référencement local chaque mois',
      '350 €/mois, sans engagement',
    ],
    cta: 'Voir l’offre visibilité',
  },
  branding: {
    eyebrow: 'L’offre Artichaud',
    title: 'Une identité visuelle à la hauteur de votre marque',
    facts: [
      'Logo, couleurs, typographies et guide de marque',
      'Une identité cohérente sur tous vos supports',
      'Premier échange gratuit de 30 minutes',
    ],
    cta: 'Voir notre approche',
  },
};

// Un article absent de cette liste est rattaché au sujet « site »
const topicBySlug: Record<string, Topic> = {
  'site-internet-artisan-guide-complet': 'artisan',
  'site-internet-restaurant-guide': 'restaurant',
  'refonte-site-internet-quand-et-comment': 'refonte',
  'erreurs-site-vitrine-professionnel': 'refonte',
  'impact-ui-confiance': 'refonte',
  'piliers-seo-2026': 'seo',
  'mode-ia-google': 'seo',
  'guide-rebranding-2025': 'branding',
};

// Articles locaux : la landing de la ville remplace celle du sujet (encadré Artichaud et liens du bas)
const localLanding: Record<string, RelatedLink> = {
  'agence-web-boulogne-billancourt-comment-choisir': {
    href: '/creation-site-internet-boulogne-billancourt',
    label: 'Site internet à Boulogne-Billancourt',
    description: 'Un site vitrine sur mesure à Boulogne-Billancourt, entre 1 000 et 2 000 €.',
  },
  'creation-site-internet-paris-erreur': {
    href: '/creation-site-internet-paris',
    label: 'Site internet à Paris',
    description: 'Un site vitrine sur mesure, entre 1 000 et 2 000 €, formules et étapes détaillées.',
  },
};

const articleLink = (slug: string): RelatedLink => ({ href: `/blog/${slug}`, ...articles[slug] });

export function getBlogLinks(slug: string) {
  const topic = topics[topicBySlug[slug] ?? 'site'];
  const list = topic.articles;
  const i = list.indexOf(slug);
  // Le pilier, puis l'article qui suit celui-ci dans la liste : chaque article du sujet reçoit ainsi un lien
  const picks = i > 0 ? [list[0], list[i + 1] ?? list[1]] : list.filter((s) => s !== slug).slice(0, 2);
  const landing = localLanding[slug];
  const endCta = topic.endCta;

  const offre: Offre = { ...offres[topicBySlug[slug] ?? 'site'], href: (landing ?? topic.landing).href };

  return {
    endCta,
    offre,
    related: [
      ...picks.filter((s) => s !== slug && articles[s]).map(articleLink),
      landing ?? topic.landing,
      ...(topic.tool ? [topic.tool] : []),
    ],
  };
}

// Sens retour : chaque landing renvoie à son guide pilier et aux articles qui lèvent les objections (prix, délai).
// Rendu par le bloc « links » de LandingSeo.
const guidesByLanding: Record<string, { title: string; slugs: string[] }> = {
  '/creation-site-internet-artisan': {
    title: 'Tout savoir sur le site d’un artisan',
    slugs: ['site-internet-artisan-guide-complet', 'prix-site-vitrine-iledefrance-2025', 'cahier-des-charges-site-internet'],
  },
  '/creation-site-internet-restaurant': {
    title: 'Tout savoir sur le site d’un restaurant',
    slugs: ['site-internet-restaurant-guide', 'prix-site-vitrine-iledefrance-2025', 'delai-creation-site-internet'],
  },
  '/creation-site-internet-7-jours': {
    title: 'Préparer votre projet de site',
    slugs: ['creer-site-internet-entreprise', 'delai-creation-site-internet', 'prix-site-vitrine-iledefrance-2025'],
  },
  '/refonte-site-internet': {
    title: 'Préparer votre refonte',
    slugs: ['refonte-site-internet-quand-et-comment', 'erreurs-site-vitrine-professionnel', 'impact-ui-confiance'],
  },
  '/creation-site-internet-boulogne-billancourt': {
    title: 'Préparer votre projet de site',
    slugs: ['agence-web-boulogne-billancourt-comment-choisir', 'creer-site-internet-entreprise', 'prix-site-vitrine-iledefrance-2025', 'erreurs-site-vitrine-professionnel'],
  },
  '/creation-site-internet-paris': {
    title: 'Préparer votre projet de site',
    slugs: ['creation-site-internet-paris-erreur', 'prix-site-vitrine-iledefrance-2025', 'creer-site-internet-entreprise'],
  },
};

export function landingGuides(path: string) {
  const { title, slugs } = guidesByLanding[path];
  return { type: 'links' as const, label: 'Nos guides', title, items: slugs.map(articleLink) };
}
