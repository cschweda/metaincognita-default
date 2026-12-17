import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import TheHeader from '~/components/TheHeader.vue'
import { zones } from '~/data/catalog'

describe('TheHeader', () => {
  it('links every zone, numbered in floor order, by its nav label', async () => {
    const w = await mountSuspended(TheHeader)
    const links = w.findAll('nav.row a')
    expect(links.map(a => a.attributes('href'))).toEqual(zones.map(z => `#${z.id}`))
    expect(links.map(a => a.text())).toEqual([
      '01 Accessibility',
      '02 Workshop',
      '03 VogelTronics',
      '04 Casino Table Games',
      '05 Casino Machines',
      '06 Interactive Fiction',
      '07 Retro & Simulations'
    ])
  })

  // The Workshop filter on Work hides every personal section, and their links with them.
  it('links only The Workshop while the Workshop filter is on Work', async () => {
    const w = await mountSuspended(TheHeader)
    const origin = useOrigin()
    try {
      origin.value = 'work'
      await w.vm.$nextTick()
      expect(w.findAll('nav.row a').map(a => a.text())).toEqual(['01 Accessibility', '02 Workshop'])
      expect(w.findAll('#site-menu a').map(a => a.text())).toEqual(['01 Accessibility', '02 Workshop'])
      origin.value = 'personal'
      await w.vm.$nextTick()
      expect(w.findAll('nav.row a')).toHaveLength(zones.length)
    } finally {
      origin.value = 'all'
    }
  })

  it('folds the links behind a real button that says whether it is open', async () => {
    const w = await mountSuspended(TheHeader)
    const btn = w.find('button.menu-btn')
    expect(btn.text()).toContain('Menu')
    expect(btn.attributes('aria-controls')).toBe('site-menu')
    expect(btn.attributes('aria-expanded')).toBe('false')
    expect(w.find('#site-menu').attributes('style')).toContain('display: none')

    await btn.trigger('click')
    expect(btn.attributes('aria-expanded')).toBe('true')
    expect(w.find('#site-menu').attributes('style') ?? '').not.toContain('display: none')
    expect(w.findAll('#site-menu a')).toHaveLength(zones.length)
  })

  it('closes when a link in the menu is followed', async () => {
    const w = await mountSuspended(TheHeader)
    await w.find('button.menu-btn').trigger('click')
    await w.find('#site-menu a').trigger('click')
    expect(w.find('button.menu-btn').attributes('aria-expanded')).toBe('false')
  })

  it('closes on Escape', async () => {
    const w = await mountSuspended(TheHeader, { attachTo: document.body })
    await w.find('button.menu-btn').trigger('click')
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    await w.vm.$nextTick()
    expect(w.find('button.menu-btn').attributes('aria-expanded')).toBe('false')
    w.unmount()
  })
})
