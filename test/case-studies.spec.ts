import { describe, it, expect, afterEach } from 'vitest'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { caseStudies, nextStudy, type CaseStudy as Study } from '~/data/caseStudies'
import { allItems } from '~/data/catalog'
import CaseStudy from '~/components/CaseStudy.vue'
import GameCabinet from '~/components/GameCabinet.vue'
import WorkIndex from '~/pages/case-studies.vue'

const SLUGS = ['accessibility-audit', 'accessibility-faqs', 'voicecap', 'fleet-audit', 'adult-redeploy', 'document-search', 'squish', 'metapeek', 'graphql-playground', 'a11yblick', 'vogeltronics', 'w1913', 'drafter', 'textcroft', 'fugloy', 'pulpframe', 'holdem', 'video-poker', 'frotzsmith', 'frotzplay', 'frotzlens']
const pages = import.meta.glob('../app/pages/work/*.vue')
const open = async (slug: string) => {
  const mod = await pages[`../app/pages/work/${slug}.vue`]!() as { default: Parameters<typeof mountSuspended>[0] }
  return mountSuspended(mod.default, { route: `/work/${slug}` })
}

describe('the case study list', () => {
  it('has twenty-one, in reading order, each with a page', () => {
    expect(caseStudies.map(s => s.slug)).toEqual(SLUGS)
    for (const slug of SLUGS) expect(pages[`../app/pages/work/${slug}.vue`], slug).toBeTruthy()
  })

  it('leads each to the next, and the last to none', () => {
    expect(nextStudy('squish')!.slug).toBe('metapeek')
    expect(nextStudy('metapeek')!.slug).toBe('graphql-playground')
    expect(nextStudy('graphql-playground')!.slug).toBe('a11yblick')
    expect(nextStudy('a11yblick')!.slug).toBe('vogeltronics')
    expect(nextStudy('w1913')!.slug).toBe('drafter')
    expect(nextStudy('frotzlens')).toBeUndefined()
  })

  it('has local WebP pictures with alt text and a size', () => {
    for (const study of caseStudies) for (const image of [study.image, ...(study.more ?? [])]) {
      const slug = study.slug
      if (!image) continue
      expect(image.src, slug).toMatch(/^\/work\/[a-z0-9-]+\.webp$/)
      expect(existsSync(resolve(__dirname, '../public', image.src.slice(1))), slug).toBe(true)
      expect(image.alt.length, slug).toBeGreaterThan(40)
      expect(image.width * image.height, slug).toBeGreaterThan(0)
    }
    // every study has at least one screenshot
    expect(caseStudies.filter(s => !s.image).map(s => s.slug)).toEqual([])
  })
})

describe.each(SLUGS)('/work/%s', (slug) => {
  it('lets each picture be enlarged', async () => {
    const w = await open(slug)
    const buttons = w.findAll('figure button.enlarge')
    expect(buttons.length).toBeGreaterThan(0)
    expect(buttons.length).toBe(w.findAll('dialog.viewer').length)
    for (const b of buttons) expect(b.attributes('aria-haspopup')).toBe('dialog')
  })

  it('has one h1, ordered headings, its facts, its picture and a way on', async () => {
    const w = await open(slug)
    const study = caseStudies.find(s => s.slug === slug)!
    expect(w.findAll('h1').map(h => h.text())).toEqual([study.title])
    expect(w.findAll('h2, h3, h4').every(h => h.element.tagName === 'H2')).toBe(true)
    expect(w.find('.facts').text()).toContain(study.role)
    expect(w.find('.facts').text()).toContain('Last commit')
    expect(w.find('.facts').text()).not.toContain('Figures as of')
    expect(w.find('.facts a[href="#under-the-hood"]').exists()).toBe(true)
    expect(w.find('h2#under-the-hood').text()).toBe('Under the hood')
    expect(w.findAll('figure img').map(i => i.attributes('src'))).toEqual([study.image!.src, ...(study.more ?? []).map(m => m.src)])
    const next = nextStudy(slug)
    expect(w.find('.next a').attributes('href')).toBe(next ? `/work/${next.slug}` : '/case-studies')
    // nothing of the Markdown left behind
    expect(w.text()).not.toMatch(/\*\*|\]\(|\[EMAIL\]/)
  })
})

describe('CaseStudy', () => {
  const added: Study[] = []
  afterEach(() => { for (const s of added.splice(0)) caseStudies.splice(caseStudies.indexOf(s), 1) })

  // An ICJIA address may go away one day: the page must read well without it.
  it('shows no empty row or dead link when there is no live address', async () => {
    const { live: _live, ...rest } = caseStudies[0]!
    const study = { ...rest, slug: 'gone', see: [] }
    caseStudies.push(study)
    added.push(study)
    const w = await mountSuspended(CaseStudy, { props: { slug: 'gone' } })
    expect(w.findAll('.facts dt').map(d => d.text())).not.toContain('Live')
    expect(w.findAll('.facts dd').every(d => d.text().length > 0)).toBe(true)
    expect(w.text()).not.toContain('See it')
    expect(w.findAll('a').every(a => Boolean(a.attributes('href')))).toBe(true)
  })

  it('lets the keyboard reach and scroll a block of code', async () => {
    const pre = (await open('w1913')).find('pre')
    expect(pre.attributes('tabindex')).toBe('0')
    expect(pre.attributes('role')).toBe('region')
    expect(pre.attributes('aria-label')).toBeTruthy()
    expect(pre.text()).toBe('for (let w = 0; w < W; w++) h += POP[bits[o++]! ^ qb[w]!]!;')
  })

  it('keeps the line breaks in Textcroft\'s sample file', async () => {
    expect((await open('textcroft')).find('pre').element.textContent).toContain('\n\n::pull-quote\n---\nattribution:')
  })

  it('keeps the line breaks in Drafter\'s sample script', async () => {
    expect((await open('drafter')).find('pre').element.textContent).toContain('INT. KITCHEN - NIGHT\n\nMARGARET sits')
  })

  it('says how the document checker runs at an agency', async () => {
    expect((await open('accessibility-audit')).text()).toContain('It takes up to 25 files at a time, has an API so other programs can use it')
  })
})

// A tagline says what the thing is and what sets it apart, in one line that fits a card.
describe('the taglines', () => {
  it('are one sentence each, short, and no two alike', () => {
    for (const { slug, summary } of caseStudies) {
      expect(summary.length, slug).toBeLessThanOrEqual(100)
      expect(summary.length, slug).toBeGreaterThan(40)
      expect(summary, slug).toMatch(/^[A-Z](?:[^.!?]|\.\d)*\.$/) // one sentence; a decimal such as 2.1 is allowed
    }
    expect(new Set(caseStudies.map(s => s.summary)).size).toBe(caseStudies.length)
  })
})

describe('/case-studies', () => {
  it('lists all twenty-one in two groups, in reading order', async () => {
    const w = await mountSuspended(WorkIndex, { route: '/case-studies' })
    expect(w.findAll('h1').map(h => h.text())).toEqual(['Case studies'])
    expect(w.findAll('h2').map(h => h.text())).toEqual(['For work', 'For the love of it'])
    expect(w.findAll('.entry a').map(a => a.attributes('href'))).toEqual(SLUGS.map(s => `/work/${s}`))
    expect(w.find('.lede').text()).toContain('Twenty-one projects: ten I made at the Illinois Criminal Justice Information Authority, and eleven I made')
  })

  // The frotz, Inc. tools are one suite: a labelled box of their own inside the
  // personal group, its name a heading and its studies a level under it.
  it('sets the frotz, Inc. studies apart as a group of their own', async () => {
    const w = await mountSuspended(WorkIndex, { route: '/case-studies' })
    const families = w.findAll('.family')
    expect(families).toHaveLength(1)
    const family = families[0]!
    expect(family.element.closest('section.group')!.getAttribute('aria-labelledby')).toBe('for-love')
    expect(family.attributes('aria-labelledby')).toBe('frotz-inc')
    expect(family.find('h3#frotz-inc').text().replace(/\s+/g, ' ')).toBe('frotz, Inc. 3 case studies')
    expect(family.findAll('h4 a').map(a => a.attributes('href'))).toEqual(['/work/frotzsmith', '/work/frotzplay', '/work/frotzlens'])
    expect(family.find('.family-note a').attributes('href')).toBe('https://frotzinc.com')
    // everything outside the box is a level up, and none of it is a frotz study
    expect(w.findAll('.entry h3 a').map(a => a.attributes('href'))).toEqual(SLUGS.slice(0, 18).map(s => `/work/${s}`))
    expect(caseStudies.filter(s => s.family).map(s => s.slug)).toEqual(['frotzsmith', 'frotzplay', 'frotzlens'])
  })
})

describe('the catalog\'s case study links', () => {
  it('are on exactly sixteen cards, and each names a real study', () => {
    expect(allItems.filter(i => i.caseStudy).map(i => [i.domain, i.caseStudy])).toEqual([
      ['audit.icjia.app', 'accessibility-audit'],
      ['a11yblick.com', 'a11yblick'],
      ['accessibility.icjia.app', 'accessibility-faqs'],
      ['fleet.icjia.app', 'fleet-audit'],
      ['voicecap.icjia.app', 'voicecap'],
      ['drafter.dev', 'drafter'],
      ['playground.icjia.app', 'graphql-playground'],
      ['metapeek.icjia.app', 'metapeek'],
      ['squish.icjia.app', 'squish'],
      ['w1913.com', 'w1913'],
      ['textcroft.com', 'textcroft'],
      ['vogeltronics.com', 'vogeltronics'],
      ['holdem.metaincognita.com', 'holdem'],
      ['videopoker.metaincognita.com', 'video-poker'],
      ['fugloy.dev', 'fugloy'],
      ['pulpframe.com', 'pulpframe']
    ])
    for (const i of allItems) if (i.caseStudy) expect(SLUGS).toContain(i.caseStudy)
  })

  it('are on each live frotz, Inc. tool, inside the suite\'s card', async () => {
    const frotz = allItems.find(i => i.title === 'frotz, Inc.')!
    expect(frotz.suite!.map(t => [t.name, t.caseStudy])).toEqual([
      ['frotzsmith', 'frotzsmith'], ['frotzplay', 'frotzplay'], ['frotzlens', 'frotzlens']
    ])
    const w = await mountSuspended(GameCabinet, { props: { item: frotz } })
    expect(w.findAll('.suite a.study').map(a => [a.attributes('href'), a.text()])).toEqual([
      ['/work/frotzsmith', 'Case study: frotzsmith'], ['/work/frotzplay', 'Case study: frotzplay'], ['/work/frotzlens', 'Case study: frotzlens']
    ])
  })
})
