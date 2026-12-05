import { projectUrl, type CatalogItem } from '~/data/catalog'
import { SITE_DESCRIPTION } from './siteDescription'

const SITE = 'https://metaincognita.com'

/** When the landing page first went up (the first commit of the Nuxt site). */
const PUBLISHED = '2026-06-14'

/** Structured data: the site, plus every simulation/tool as a free web application (or, for a package, installed software). */
export function buildJsonLd(items: CatalogItem[], modified?: string) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE}/#website`,
        name: 'Metaincognita Workshop',
        url: SITE,
        description: SITE_DESCRIPTION,
        inLanguage: 'en',
        datePublished: PUBLISHED,
        ...(modified ? { dateModified: modified } : {})
      },
      {
        '@type': 'ItemList',
        name: 'Metaincognita Workshop: simulations, tools & games',
        numberOfItems: items.length,
        itemListElement: items.map((item, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: {
            '@type': item.runsOn ? 'SoftwareApplication' : 'WebApplication',
            name: item.title,
            url: projectUrl(item),
            description: item.description,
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
