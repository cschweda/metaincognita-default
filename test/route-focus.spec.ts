import { afterEach, describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import App from '~/app.vue'
import { focusPage } from '~/composables/useRouteFocus'

// A link to another page of the site does not reload it, so a screen reader hears
// nothing unless the page says it changed and focus moves to the new page.
describe('changing page', () => {
  afterEach(() => { document.body.innerHTML = '' })

  it('has an announcer for the new page title', async () => {
    const w = await mountSuspended(App)
    expect(w.find('.nuxt-route-announcer').exists()).toBe(true)
  })

  it('moves focus to the new page’s heading', () => {
    document.body.innerHTML = '<a href="#">old</a><h1>New page</h1>'
    focusPage('')
    expect(document.activeElement?.textContent).toBe('New page')
  })

  it('moves focus to the section, when the link names one', () => {
    document.body.innerHTML = '<h1>Home</h1><section id="projects">Projects</section>'
    focusPage('#projects')
    expect(document.activeElement?.id).toBe('projects')
  })

  it('follows a link from page to page', async () => {
    const w = await mountSuspended(App, { attachTo: document.body, route: '/case-studies' })
    await useRouter().push('/about')
    await expect.poll(() => document.activeElement?.textContent).toBe('Christopher Schweda')
    expect(document.activeElement?.tagName).toBe('H1')
    w.unmount()
  })
})
