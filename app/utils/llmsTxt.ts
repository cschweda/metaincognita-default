import { projectUrl, type CatalogItem, type Zone } from '~/data/catalog'
import { SITE_DESCRIPTION } from './siteDescription'

function entry(item: CatalogItem) {
  const line = [
    `- [${item.title}](${projectUrl(item)}): ${item.description}`,
    item.origin === 'work' ? 'Written for work at ICJIA.' : '',
    item.status ? `${item.status}.` : '',
    item.notLive ? `Its site, ${item.domain}, is not live yet.` : '',
    item.repo ? `Source: ${item.repo}` : ''
  ].filter(Boolean).join(' ')
  const members = (item.suite ?? []).map(({ name, note, repo }) =>
    `  - ${name}: ${note.replace(/\.$/, '')}.${repo ? ` Source: ${repo}` : ''}`)
  return [line, ...members].join('\n')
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
