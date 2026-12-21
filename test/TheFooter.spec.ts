import { describe, it, expect, afterEach } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import TheFooter from '~/components/TheFooter.vue'
import { SITE } from '~/data/site'

const email = SITE.email
afterEach(() => { SITE.email = email })

describe('TheFooter', () => {
  it('says who made the site, and links to the About page', async () => {
    const w = await mountSuspended(TheFooter)
    const by = w.find('.made')
    expect(by.text()).toBe('Made by Christopher Schweda, web developer and writer')
    expect(by.find('a').attributes('href')).toBe('/about')
  })

  // No address yet means no link, never an empty mailto.
  it('links the email address only when there is one', async () => {
    SITE.email = ''
    expect((await mountSuspended(TheFooter)).find('a[href^="mailto:"]').exists()).toBe(false)
    SITE.email = 'someone@example.com'
    const a = (await mountSuspended(TheFooter)).find('a[href^="mailto:"]')
    expect(a.attributes('href')).toBe('mailto:someone@example.com')
    expect(a.text()).toBe('someone@example.com')
  })

  it('links the two pages to hand out', async () => {
    const w = await mountSuspended(TheFooter)
    expect(w.findAll('.actions a').slice(0, 2).map(a => [a.text(), a.attributes('href')]))
      .toEqual([['Work apps', '/work'], ['Personal projects', '/personal']])
  })

  it('keeps the plain statement that VogelTronics is invented', async () => {
    expect((await mountSuspended(TheFooter)).text()).toContain('original invention')
  })
})
