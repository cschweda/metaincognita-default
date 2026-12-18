import { readFileSync } from 'node:fs'
import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import Accessibility from '~/pages/accessibility.vue'
import { zones } from '~/data/catalog'
import { buildLlmsTxt } from '~/utils/llmsTxt'

const open = () => mountSuspended(Accessibility, { route: '/accessibility' })
const tools = zones.find(z => z.id === 'accessibility')!.items

// The page to hand out: every accessibility tool, live ones first, from the same catalog
// as the home page.
describe('/accessibility', () => {
  it('has one h1, then the live tools, the ones in development, and the case studies', async () => {
    const w = await open()
    expect(w.findAll('h1').map(h => h.text())).toEqual(['Accessibility tools'])
    expect(w.findAll('h2').map(h => h.text().replace(/\s+/g, ' '))).toEqual(['Live 8 tools', 'In development 1 tool', 'Case studies'])
    const levels = w.findAll('h1, h2, h3, h4').map(h => Number(h.element.tagName[1]))
    levels.forEach((l, i) => { if (i) expect(l - levels[i - 1]!).toBeLessThanOrEqual(1) })
  })

  it('shows every tool once, each under the right heading', async () => {
    const w = await open()
    expect(w.findAll('#live .cab-title').map(t => t.text())).toEqual(tools.filter(i => !i.status).map(i => i.title))
    expect(w.findAll('#in-development .cab-title').map(t => t.text())).toEqual(['a11yblick'])
    expect(w.findAll('article.cab')).toHaveLength(tools.length)
    expect(w.findAll('.cab-title').every(t => t.element.tagName === 'H3')).toBe(true)
  })

  it('counts the tools from the catalog, and says they are free', async () => {
    const text = (await open()).find('.lede').text().replace(/\s+/g, ' ')
    expect(text).toContain('8 are live, and 1 is in development.')
    expect(text).toContain('free and open source')
    expect(text).toContain('Illinois Criminal Justice Information Authority (ICJIA)')
  })

  it('links the case study behind each tool that has one, and a way to write', async () => {
    const w = await open()
    expect(w.findAll('#case-studies h3 a').map(a => a.attributes('href'))).toEqual([
      '/work/accessibility-audit', '/work/accessibility-faqs', '/work/fleet-audit', '/work/voicecap', '/work/a11yblick'
    ])
    expect(w.find('#case-studies a[href^="mailto:"]').exists()).toBe(true)
    expect(w.findAll('.jump a').map(a => a.attributes('href'))).toEqual(['#live', '#in-development', '#case-studies'])
  })

  it('is prerendered by name, and listed in llms.txt', () => {
    expect(readFileSync('nuxt.config.ts', 'utf8')).toContain('\'/accessibility\'')
    expect(buildLlmsTxt(zones)).toContain('](https://metaincognita.com/accessibility): ')
  })
})
