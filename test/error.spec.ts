import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import ErrorPage from '~/error.vue'
import TheHeader from '~/components/TheHeader.vue'

describe('the page for an address that is not here', () => {
  it('says so in the site’s own page, with ways on', async () => {
    const w = await mountSuspended(ErrorPage, { props: { error: { statusCode: 404 } as any } })
    expect(w.findAll('h1').map(h => h.text())).toEqual(['That page isn’t here.'])
    await expect.poll(() => document.title).toBe('That page isn’t here. | Christopher Schweda')
    expect(w.find('header.site-header').exists()).toBe(true)
    expect(w.findAll('main').length).toBe(1)
    expect(w.findAll('main a').map(a => a.attributes('href'))).toEqual(['/', '/case-studies', '/#projects', '/about'])
  })

  it('does not call another kind of error a missing page', async () => {
    const w = await mountSuspended(ErrorPage, { props: { error: { statusCode: 500 } as any } })
    expect(w.find('h1').text()).toBe('Something went wrong.')
  })
})

describe('the phone menu without JavaScript', () => {
  it('shows its links and drops the button', async () => {
    await mountSuspended(TheHeader)
    await expect.poll(() => document.head.querySelector('noscript')?.innerHTML ?? '').toMatch(/site-menu/)
  })
})
