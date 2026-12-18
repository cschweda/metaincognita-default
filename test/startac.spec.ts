import { readFileSync } from 'node:fs'
import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import StarTac from '~/pages/startac.vue'
import { buildLlmsTxt } from '~/utils/llmsTxt'
import { zones } from '~/data/catalog'

const open = () => mountSuspended(StarTac, { route: '/startac' })

describe('/startac', () => {
  it('has one h1, and leads with the page that carries the line', async () => {
    const w = await open()
    expect(w.findAll('h1').map(h => h.text())).toEqual(['The StarTAC manual'])
    expect(w.findAll('h2').map(h => h.text())).toEqual(['The overview page', 'The pages around it', 'The whole manual'])
    expect(w.findAll('figure img').map(i => i.attributes('src'))).toEqual(['/startac/page-2.webp', '/startac/page-1.webp', '/startac/page-3.webp'])
    expect(w.find('blockquote').text()).toBe('Okay, you’ve got a brand new phone with a bunch of nifty features. Now what?')
  })

  // A picture of a page of text says nothing to a screen reader: each one has a
  // description, its size (no layout shift), a file behind it, and its words beside it.
  it('gives every page picture a description, a size, a file and its text', async () => {
    const w = await open()
    const pages = w.findAll('.page')
    expect(pages).toHaveLength(3)
    for (const page of pages) {
      const img = page.find('img')
      expect(img.attributes('alt')).toMatch(/^Page \d of the StarTAC 3000 User’s Guide.+text follows\.$/)
      expect([img.attributes('width'), img.attributes('height')]).toEqual(['850', '1200'])
      expect(readFileSync(`public${img.attributes('src')}`).subarray(0, 4).toString()).toBe('RIFF')
      expect(page.find('.words').text().length).toBeGreaterThan(200)
    }
    expect(pages[0]!.find('.words').text()).toContain('Afraid you’ll press the wrong key?')
    expect(pages[1]!.find('.words').text()).toContain('They cooked it, steamed it, shook it, shocked it, dusted it, and dropped it')
    expect(pages[2]!.find('.words').text()).toContain('So relax! Let us show you what your StarTAC 3000 phone can do!')
  })

  it('links the whole manual, says what the link opens, and links back to About', async () => {
    const w = await open()
    expect(w.find('a[href="/startac.pdf"]').text()).toMatch(/PDF, 96 pages, 3\.6 MB/)
    expect(w.text()).toContain('isn’t tagged for screen readers')
    expect(w.find('a[href="/about"]').exists()).toBe(true)
  })

  // Facts an employer could check: Clift wrote for Motorola; I did not work there.
  it('claims nothing it should not', async () => {
    const text = (await open()).text()
    expect(text).toContain('Clift Communications')
    expect(text).not.toMatch(/DynaTAC|at Motorola,|worked (for|at) Motorola|enterprise-grade/i)
  })

  it('is prerendered by name, and listed in llms.txt', () => {
    expect(readFileSync('nuxt.config.ts', 'utf8')).toContain('\'/startac\'')
    expect(buildLlmsTxt(zones)).toContain('](https://metaincognita.com/startac): ')
  })
})
