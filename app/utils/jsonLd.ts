import { projectUrl, zones, type CatalogItem } from '~/data/catalog'
import type { CaseStudy } from '~/data/caseStudies'
import { SITE as ME } from '~/data/site'
import { SITE_DESCRIPTION } from './siteDescription'

const SITE = ME.url

/** When the landing page first went up (the first commit of the Nuxt site). */
const PUBLISHED = '2026-06-14'

/** The VogelTronics exhibits: real software, from a company that never existed. */
const isFiction = (item: CatalogItem) => zones.some(z => z.id === 'vogeltronics' && z.items.includes(item))

/** Structured data: the site, plus every simulation/tool as a free web application (or, for a package, installed software). */
export function buildJsonLd(items: CatalogItem[], modified?: string) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE}/#website`,
        name: 'Metaincognita',
        url: SITE,
        description: SITE_DESCRIPTION,
        inLanguage: 'en',
        datePublished: PUBLISHED,
        ...(modified ? { dateModified: modified } : {})
      },
      {
        '@type': 'ItemList',
        name: 'Metaincognita: simulations, tools & games',
        numberOfItems: items.length,
        itemListElement: items.map((item, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: {
            '@type': item.runsOn ? 'SoftwareApplication' : 'WebApplication',
            name: item.title,
            url: projectUrl(item),
            // these read as company history; a reader of this data sees no section title
            description: isFiction(item) ? `From a fictional toy company: ${item.description}` : item.description,
            ...(isFiction(item) ? { genre: 'Fiction' } : {}),
            applicationCategory: item.category ?? 'GameApplication',
            operatingSystem: item.runsOn ?? 'Web',
            isAccessibleForFree: true,
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
            // every app is open source; the repository is the same work, elsewhere
            ...(item.repo ? { sameAs: [item.repo] } : {})
          }
        }))
      }
    ]
  }
}

/**
 * The same data as one JSON string per node, each for a script tag of its own. Some
 * readers (MetaPeek among them) look for dates only at the top level of a block, not
 * inside a @graph.
 */
export function jsonLdBlocks(items: CatalogItem[], modified?: string) {
  const { '@context': context, '@graph': nodes } = buildJsonLd(items, modified)
  return nodes.map(node => JSON.stringify({ '@context': context, ...node }))
}

/** The About page: a profile of one person. Only what the page itself says. */
export function personJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: `${SITE}/about`,
    name: `About ${ME.name}`,
    inLanguage: 'en',
    mainEntity: {
      '@type': 'Person',
      '@id': `${SITE}/about#person`,
      name: ME.name,
      description: 'Web developer and writer',
      url: `${SITE}/about`,
      sameAs: [ME.github, ME.linkedin],
      knowsAbout: ['Web accessibility', 'WCAG 2.1', 'Web development', 'Technical writing', 'Fiction']
    }
  }
}

/** A case study: an article about a project. VogelTronics is named as the fiction it is. */
export function articleJsonLd(study: CaseStudy) {
  const url = `${SITE}/work/${study.slug}`
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: study.title,
    description: study.description,
    url,
    mainEntityOfPage: url,
    inLanguage: 'en',
    author: { '@type': 'Person', '@id': `${SITE}/about#person`, name: ME.name, url: `${SITE}/about` },
    ...(study.image ? { image: SITE + study.image.src } : {}),
    about: { '@type': 'CreativeWork', name: study.project, ...(study.slug === 'vogeltronics' ? { genre: 'Fiction' } : {}) }
  }
}
