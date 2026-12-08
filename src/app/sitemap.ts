import { MetadataRoute } from 'next'
import { projects } from '@/data/project'
import { getAllPosts } from '@/lib/mdx';
import { villes } from '@/data/villes';
import { SITE_URL as baseUrl } from '@/lib/seo';

export const dynamic = 'force-dynamic'

// Google n'utilise <lastmod> que s'il est fiable, et ignore <priority> et <changefreq> :
// on ne date que les articles (date de mise à jour réelle) et l'index du blog, pas les pages fixes.
export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts().filter((post) => post.meta.noindex !== true)
  const postUpdatedAt = (post: (typeof posts)[number]) => new Date(post.meta.modifiedDate ?? post.meta.date)
  const lastPostUpdate = posts.reduce<Date | undefined>(
    (latest, post) => (!latest || postUpdatedAt(post) > latest ? postUpdatedAt(post) : latest),
    undefined
  )

  const routes = [
    // Pages principales
    '',
    '/services',
    '/tarifs',
    '/works',
    '/contact',
    // Pages services détaillées
    '/services/creation-site-internet',
    '/services/branding-identite-visuelle',
    '/services/seo-referencement-naturel',
    // Pages secondaires
    '/about',
    '/faq',
    '/works/all',
    '/mentions-legales',
    '/simulateur',
    '/artichaud-studio-orthographe',
    // Pages offre et métier
    '/creation-site-internet-paris',
    '/creation-site-vitrine-wordpress-webflow-wix',
    '/refonte-site-internet',
    '/creation-site-internet-restaurant',
    '/creation-site-internet-artisan',
    '/creation-site-internet-7-jours',
    // Outil gratuit d'analyse de site (landing de conversion)
    '/analyse-site-internet-gratuite',
    // Boulogne-Billancourt : ancienne adresse du studio, page reformulée en studio à distance (déc. 2026)
    '/creation-site-internet-boulogne-billancourt',
    // Hub et landings locales Loire-Atlantique (src/data/villes.ts)
    '/creation-site-internet',
    ...villes.map((v) => `/creation-site-internet/${v.slug}`),
    // Projets du portfolio
    ...projects.map((project) => (project.slug.startsWith('/') ? project.slug : `/works/${project.slug}`)),
  ]

  return [
    ...routes.map((route) => ({ url: `${baseUrl}${route}` })),
    { url: `${baseUrl}/blog`, lastModified: lastPostUpdate },
    ...posts.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: postUpdatedAt(post),
    })),
  ]
}
