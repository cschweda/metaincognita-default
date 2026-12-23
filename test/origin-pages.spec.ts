import { readFileSync } from 'node:fs'
import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import Work from '~/pages/work/index.vue'
import Personal from '~/pages/personal.vue'
import { zones, allItems } from '~/data/catalog'
import { caseStudies } from '~/data/caseStudies'
import { buildLlmsTxt } from '~/utils/llmsTxt'

const titles = (w: { findAll: (s: string) => { text: () => string }[] }) => w.findAll('.cab-title').map(t => t.text())
const isWork = (i: (typeof allItems)[number]) => i.origin === 'work'

// The two pages to hand out. Between them they show every card on the home page once.
describe('/work and /personal', () => {
  it('/work shows every work app, the accessibility tools first, and nothing else', async () => {
    const w = await mountSuspended(Work, { route: '/work' })
    expect(w.findAll('h1')).toHaveLength(1)
    expect(w.find('h1').text().replace(/\s+/g, ' ')).toBe('Built for work. Open source.')
    expect(w.findAll('h2').map(h => h.text())).toEqual(['Accessibility tools, built to be checked.', 'Tools for the everyday work.', 'How they were built.'])
    expect([...titles(w)].sort()).toEqual(allItems.filter(isWork).map(i => i.title).sort())
    expect(titles(w).slice(0, 9)).toEqual(zones[0]!.items.map(i => i.title))
    expect(w.find('.facts').text()).toContain('17 apps in 2 sections')
    expect(w.find('.facts').text()).toContain('10 case studies')
    expect(w.find('.lede').text()).toContain('Illinois Criminal Justice Information Authority (ICJIA)')
  })

  it('/personal shows everything else', async () => {
    const w = await mountSuspended(Personal, { route: '/personal' })
    expect(w.findAll('h1')).toHaveLength(1)
    expect(w.find('h1').text().replace(/\s+/g, ' ')).toBe('Built for the love of it. Given away.')
    expect(w.findAll('h2')).toHaveLength(zones.length)
    expect([...titles(w)].sort()).toEqual(allItems.filter(i => !isWork(i)).map(i => i.title).sort())
    expect(w.find('.facts').text()).toContain(`${allItems.length - 17} projects in 6 sections`)
    expect(w.find('.facts').text()).toContain('11 case studies')
    // one origin on the page, so the Workshop is not split under headings
    expect(w.find('.group-title').exists()).toBe(false)
  })

  it.each([
    ['/work', Work, 'work', '/personal'],
    ['/personal', Personal, 'personal', '/work']
  ] as const)('%s numbers its sections, lists its case studies and ends at the home page', async (route, page, group, other) => {
    const w = await mountSuspended(page, { route })
    const jumps = w.findAll('nav.index a').map(a => a.attributes('href')!)
    expect(jumps.at(-1)).toBe('#case-studies')
    for (const j of jumps) expect(w.find(j).exists(), j).toBe(true)
    expect(w.findAll('#case-studies h3 a').map(a => a.attributes('href')))
      .toEqual(caseStudies.filter(s => s.group === group).map(s => `/work/${s.slug}`))
    const levels = w.findAll('h1, h2, h3, h4').map(h => Number(h.element.tagName[1]))
    levels.forEach((l, i) => { if (i) expect(l - levels[i - 1]!).toBeLessThanOrEqual(1) })
    const end = w.findAll('nav.on a')
    expect([end[0]!.attributes('href'), end[0]!.text()]).toEqual(['/', '← Back to the Metaincognita workshop'])
    expect(end[1]!.attributes('href')).toBe(other)
  })

  it.each([['/work', Work, 'Work 17 apps'], ['/personal', Personal, 'Personal 26 projects']] as const)('%s fills its own part of the switch', async (route, page, text) => {
    const w = await mountSuspended(page, { route })
    expect(w.findAll('nav.switch a').map(a => a.attributes('href'))).toEqual(['/', '/work', '/personal'])
    const here = w.findAll('nav.switch a[aria-current="page"]')
    expect(here.map(a => a.text().replace(/\s+/g, ' '))).toEqual([text])
    expect(here[0]!.attributes('href')).toBe(route)
  })

  it('are prerendered by name, and listed in llms.txt', () => {
    const config = readFileSync('nuxt.config.ts', 'utf8')
    const llms = buildLlmsTxt(zones)
    for (const p of ['/work', '/personal', '/case-studies']) {
      expect(config).toContain(`'${p}'`)
      expect(llms).toContain(`](https://metaincognita.com${p}): `)
    }
  })
})
