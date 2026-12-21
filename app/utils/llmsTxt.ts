import { projectUrl, type CatalogItem, type Zone } from '~/data/catalog'
import { caseStudies } from '~/data/caseStudies'
import { SITE } from '~/data/site'
import { SITE_DESCRIPTION } from './siteDescription'

function entry(item: CatalogItem) {
  const line = [
    `- [${item.title}](${projectUrl(item)}): ${item.description}`,
    item.origin === 'work' ? 'Written for work at ICJIA.' : '',
    item.status ? `${item.status}.` : '',
    item.notLive ? `Its site, ${item.domain}, is ${item.notLiveNote ?? 'not live yet'}.` : '',
    item.repo ? `Source: ${item.repo}` : ''
  ].filter(Boolean).join(' ')
  const members = (item.suite ?? []).map(({ name, note, repo }) =>
    `  - ${name}: ${note.replace(/\.$/, '')}.${repo ? ` Source: ${repo}` : ''}`)
  return [line, ...members].join('\n')
}

/** /llms.txt (llmstxt.org): the site and its catalog as Markdown, for language models to read. */
export function buildLlmsTxt(zones: Zone[]) {
  return [
    '# Metaincognita',
    `> ${SITE_DESCRIPTION}`,
    'Everything listed here is free and open source, with no sign-ups. The casino games are simulations: no real money, nothing to win or lose. VogelTronics is a fictional toy company. ICJIA is the Illinois Criminal Justice Information Authority.',
    '## About',
    `- [${SITE.name}](${SITE.url}/about): Web developer and writer. Background, the people who taught me, and how to get in touch.`,
    `- [The StarTAC manual](${SITE.url}/startac): The opening pages of the 1997 Motorola StarTAC 3000 User’s Guide, written at Clift Communications, as pictures and as text, with the whole manual as a PDF.`,
    `- [Accessibility tools](${SITE.url}/accessibility): Every accessibility tool on one page, with their case studies.`,
    `- [Work apps](${SITE.url}/work): Everything built for work at ICJIA on one page: the accessibility tools and the everyday tools, with their case studies.`,
    `- [Personal projects](${SITE.url}/personal): Everything built on my own time on one page, with its case studies.`,
    `- [Case studies](${SITE.url}/case-studies): All the case studies, for work and personal.`,
    '## Case studies',
    caseStudies.map(s => `- [${s.title}](${SITE.url}/work/${s.slug}): ${s.description}`).join('\n'),
    ...zones.flatMap(zone => [`## ${zone.sign}`, zone.items.map(entry).join('\n')])
  ].join('\n\n') + '\n'
}
