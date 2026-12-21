import { describe, it, expect } from 'vitest'
import { zones, allItems, projectUrl } from '~/data/catalog'
import { caseStudies } from '~/data/caseStudies'
import { SITE_DESCRIPTION } from '~/utils/siteDescription'
import { buildJsonLd, jsonLdBlocks } from '~/utils/jsonLd'
import { buildLlmsTxt } from '~/utils/llmsTxt'

describe('the site description', () => {
  it('fits in a search result (50 to 160 characters)', () => {
    expect(SITE_DESCRIPTION.length).toBeGreaterThanOrEqual(50)
    expect(SITE_DESCRIPTION.length).toBeLessThanOrEqual(160)
  })
})

describe('dates in the structured data', () => {
  const site = (modified?: string) => buildJsonLd(allItems, modified)['@graph'][0] as Record<string, unknown>

  it('says when the site was published and last modified', () => {
    expect(site('2026-12-01T10:00:00-06:00')).toMatchObject({
      datePublished: '2026-06-14',
      dateModified: '2026-12-01T10:00:00-06:00'
    })
  })

  it('claims no modified date when none is known', () => {
    expect(site('')).not.toHaveProperty('dateModified')
    expect(site()).not.toHaveProperty('dateModified')
  })

  it('splits the graph into one block per node, so dates are at the top level', () => {
    const blocks = jsonLdBlocks(allItems, '2026-12-01').map(b => JSON.parse(b))
    expect(blocks.map(b => b['@type'])).toEqual(['WebSite', 'ItemList'])
    expect(blocks.every(b => b['@context'] === 'https://schema.org')).toBe(true)
    expect(blocks[0].dateModified).toBe('2026-12-01')
  })
})

describe('llms.txt', () => {
  const lines = buildLlmsTxt(zones).split('\n')

  it('opens with the title and summary the format asks for', () => {
    expect(lines[0]).toBe('# Metaincognita')
    expect(lines[2]).toBe(`> ${SITE_DESCRIPTION}`)
  })

  it('has a heading per section, in page order', () => {
    expect(lines.filter(l => l.startsWith('## ')).map(l => l.slice(3))).toEqual([
      'About', 'Case studies',
      'Accessibility', 'The Workshop', 'VogelTronics', 'Casino Table Games', 'Casino Machines',
      'Interactive Fiction', 'Retro Games, Tools and Simulations'
    ])
  })

  it('links the About page, the accessibility page and every case study', () => {
    expect(lines.filter(l => l.includes('](https://metaincognita.com/')).map(l => l.match(/\]\((.+?)\)/)![1])).toEqual([
      'https://metaincognita.com/about', 'https://metaincognita.com/startac', 'https://metaincognita.com/accessibility',
      'https://metaincognita.com/work', 'https://metaincognita.com/personal', 'https://metaincognita.com/case-studies', ...caseStudies.map(s => `https://metaincognita.com/work/${s.slug}`)
    ])
  })

  it('links every project once', () => {
    const links = lines.filter(l => l.startsWith('- [') && !l.includes('](https://metaincognita.com/'))
    expect(links).toHaveLength(41)
    for (const item of allItems) {
      expect(links.filter(l => l.startsWith(`- [${item.title}](${projectUrl(item)}): `)), item.title).toHaveLength(1)
    }
  })

  it('notes source, origin and status only where a project has them', () => {
    const [full, bare] = buildLlmsTxt([{ ...zones[0]!, items: [
      { ...allItems[0]!, title: 'A', domain: 'a.com', description: 'Does A.', repo: 'https://g.com/a', origin: 'work', status: 'In development' },
      { ...allItems[0]!, title: 'B', domain: 'b.com', description: 'Does B.', repo: undefined, origin: undefined, status: undefined }
    ] }]).split('\n').filter(l => l.startsWith('- [') && !l.includes('](https://metaincognita.com/'))
    expect(full).toBe('- [A](https://a.com): Does A. Written for work at ICJIA. In development. Source: https://g.com/a')
    expect(bare).toBe('- [B](https://b.com): Does B.')
  })

  it('links a project whose site is not live yet to its source, and says so', () => {
    const [line] = buildLlmsTxt([{ ...zones[0]!, items: [
      { ...allItems[0]!, title: 'C', domain: 'c.com', description: 'Does C.', repo: 'https://g.com/c', origin: undefined, status: undefined, notLive: true }
    ] }]).split('\n').filter(l => l.startsWith('- [') && !l.includes('](https://metaincognita.com/'))
    expect(line).toBe('- [C](https://g.com/c): Does C. Its site, c.com, is not live yet. Source: https://g.com/c')
  })

  it('lists an umbrella project’s member tools under it', () => {
    const out = buildLlmsTxt([{ ...zones[0]!, items: [
      { ...allItems[0]!, title: 'A', domain: 'a.com', description: 'Does A.', repo: undefined, origin: undefined, suite: [
        { name: 'one', note: 'the first', repo: 'https://g.com/one' },
        { name: 'two', note: 'the second' }
      ] }
    ] }])
    expect(out).toContain('- [A](https://a.com): Does A.\n  - one: the first. Source: https://g.com/one\n  - two: the second.\n')
  })
})
