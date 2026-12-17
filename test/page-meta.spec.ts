import { describe, it, expect, vi } from 'vitest'
import { defineComponent, h } from 'vue'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { pageHead, usePageMeta } from '~/composables/usePageMeta'
import { SITE_DESCRIPTION, SITE_TITLE } from '~/utils/siteDescription'
import { allItems } from '~/data/catalog'

const meta = { path: '/about', title: 'About', description: 'Who.' }

describe('page metadata', () => {
  it('gives a page one canonical, and the same words in every title and description tag', () => {
    const head = pageHead({ ...meta, type: 'profile' })
    expect(head.title).toBe('About')
    expect(head.link).toEqual([{ key: 'canonical', rel: 'canonical', href: 'https://metaincognita.com/about' }])
    const value = (k: string) => head.meta.find(m => ('property' in m ? m.property : m.name) === k)?.content
    expect(value('og:url')).toBe('https://metaincognita.com/about')
    expect(value('og:type')).toBe('profile')
    for (const k of ['og:title', 'twitter:title']) expect(value(k)).toBe('About')
    for (const k of ['description', 'og:description', 'twitter:description']) expect(value(k)).toBe('Who.')
  })

  it('gives the home page the bare address, as a website', () => {
    const head = pageHead({ ...meta, path: '/' })
    expect(head.link[0]!.href).toBe('https://metaincognita.com')
    expect(head.meta).toContainEqual({ property: 'og:type', content: 'website' })
  })

  it('records one pageview per visit', async () => {
    const plausible = useNuxtApp().$plausible as { trackPageview: () => void }
    const spy = vi.spyOn(plausible, 'trackPageview').mockImplementation(() => {})
    const Page = defineComponent({ setup() { usePageMeta(meta); return () => h('p') } })
    await mountSuspended(Page)
    expect(spy).toHaveBeenCalledTimes(1)
    spy.mockRestore()
  })

  // The config's head is on every page, the 404 included: nothing page-specific there.
  it('leaves the canonical and og:url out of the shared head', () => {
    const config = readFileSync(resolve(__dirname, '../nuxt.config.ts'), 'utf8')
    expect(config).not.toMatch(/canonical/)
    expect(config).not.toMatch(/og:url/)
    expect(config).toContain("{ name: 'author', content: 'Christopher Schweda' }")
    expect(config).not.toContain('Metaincognita Workshop')
  })

  it('counts the catalog correctly in the site description', () => {
    expect(SITE_TITLE).toBe('Christopher Schweda: web developer and writer')
    expect(SITE_DESCRIPTION).toContain(`${allItems.length} free, open-source projects`)
  })
})
