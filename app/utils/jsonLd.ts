import type { CatalogItem } from '~/data/catalog'
import { SITE_DESCRIPTION } from './siteDescription'

const SITE = 'https://metaincognita.com'

/** Structured data: the site, plus every simulation/tool as a free web application (or, for a package, installed software). */
export function buildJsonLd(items: CatalogItem[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE}/#website`,
        name: 'Metaincognita Workshop',
        url: SITE,
        description: SITE_DESCRIPTION,
        inLanguage: 'en'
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
            url: `https://${item.domain}`,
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
