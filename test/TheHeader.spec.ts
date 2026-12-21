import { describe, it, expect, afterEach } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import TheHeader from '~/components/TheHeader.vue'

const at = (route: string) => mountSuspended(TheHeader, { route })
type Wrapper = Awaited<ReturnType<typeof at>>
const current = (w: Wrapper) => w.findAll('nav.row a[aria-current]').map(a => [a.text(), a.attributes('aria-current')])

afterEach(async () => { await useRouter().replace('/') })

describe('TheHeader', () => {
  // Root-relative, never bare hashes: a bare #projects goes nowhere from /about.
  it.each(['/', '/about', '/work', '/case-studies', '/work/squish'])('links the same five places, then GitHub, from %s', async (route) => {
    const w = await at(route)
    for (const nav of ['nav.row', '#site-menu']) {
      expect(w.findAll(`${nav} a`).map(a => [a.text().replace(/\s+/g, ' '), a.attributes('href')])).toEqual([
        ['Work', '/work'], ['Personal', '/personal'], ['Case studies', '/case-studies'], ['Projects', '/#projects'], ['About', '/about'],
        ['GitHub ↗ — opens in a new tab', 'https://github.com/cschweda']
      ])
    }
    expect(w.find('a.wm').attributes('href')).toBe('/')
  })

  // The one link that leaves the site: a new tab, said aloud, and never "current".
  it('opens GitHub in a new tab, and says so', async () => {
    const w = await at('/')
    for (const a of w.findAll('a[href="https://github.com/cschweda"]')) {
      expect(a.attributes('target')).toBe('_blank')
      expect(a.attributes('rel')).toBe('noopener noreferrer')
      expect(a.find('.sr-only').text()).toBe('— opens in a new tab')
      expect(a.attributes('aria-current')).toBeUndefined()
    }
    expect(w.findAll('a[href="https://github.com/cschweda"]')).toHaveLength(2)
  })

  it('marks the page you are on, and the section a case study belongs to', async () => {
    expect(current(await at('/'))).toEqual([])
    expect(current(await at('/about'))).toEqual([['About', 'page']])
    expect(current(await at('/case-studies'))).toEqual([['Case studies', 'page']])
    // /work is the work apps, not the case studies, though the studies live under it
    expect(current(await at('/work'))).toEqual([['Work', 'page']])
    expect(current(await at('/personal'))).toEqual([['Personal', 'page']])
    expect(current(await at('/work/squish'))).toEqual([['Case studies', 'true']])
    // Netlify can add a trailing slash to a prerendered folder
    expect(current(await at('/about/'))).toEqual([['About', 'page']])
  })

  it('folds the links behind a real button that says whether it is open', async () => {
    const w = await at('/')
    const btn = w.find('button.menu-btn')
    expect(btn.text()).toContain('Menu')
    expect(btn.attributes('aria-controls')).toBe('site-menu')
    expect(btn.attributes('aria-expanded')).toBe('false')
    expect(w.find('#site-menu').attributes('style')).toContain('display: none')

    await btn.trigger('click')
    expect(btn.attributes('aria-expanded')).toBe('true')
    expect(w.find('#site-menu').attributes('style') ?? '').not.toContain('display: none')
  })

  it('closes when a link in the menu is followed', async () => {
    const w = await at('/')
    await w.find('button.menu-btn').trigger('click')
    await w.find('#site-menu a').trigger('click')
    expect(w.find('button.menu-btn').attributes('aria-expanded')).toBe('false')
  })

  it('closes on Escape', async () => {
    const w = await mountSuspended(TheHeader, { attachTo: document.body, route: '/' })
    await w.find('button.menu-btn').trigger('click')
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    await w.vm.$nextTick()
    expect(w.find('button.menu-btn').attributes('aria-expanded')).toBe('false')
    w.unmount()
  })
})
