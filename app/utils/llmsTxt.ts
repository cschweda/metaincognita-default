import type { CatalogItem, Zone } from '~/data/catalog'
import { SITE_DESCRIPTION } from './siteDescription'

function entry(item: CatalogItem) {
  return [
    `- [${item.title}](https://${item.domain}): ${item.description}`,
    item.origin === 'work' ? 'Written for work at ICJIA.' : '',
    item.status ? `${item.status}.` : '',
    item.repo ? `Source: ${item.repo}` : ''
  ].filter(Boolean).join(' ')
}

/** /llms.txt (llmstxt.org): the catalog as Markdown, for language models to read. */
export function buildLlmsTxt(zones: Zone[]) {
  return [
    '# Metaincognita Workshop',
    `> ${SITE_DESCRIPTION}`,
    'Everything listed here is free and open source, with no sign-ups. The casino games are simulations: no real money, nothing to win or lose. VogelTronics is a fictional toy company. ICJIA is the Illinois Criminal Justice Information Authority.',
    ...zones.flatMap(zone => [`## ${zone.sign}`, zone.items.map(entry).join('\n')])
  ].join('\n\n') + '\n'
}
