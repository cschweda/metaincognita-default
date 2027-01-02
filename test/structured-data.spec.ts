import pkg from '../package.json'
import { describe, it, expect } from 'vitest'
import { allItems, zones } from '~/data/catalog'
import { caseStudies } from '~/data/caseStudies'
import { SITE } from '~/data/site'
import { articleJsonLd, buildJsonLd, personJsonLd } from '~/utils/jsonLd'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

describe('structured data (JSON-LD)', () => {
  const jsonLd = buildJsonLd(allItems)

  it('has a @graph with WebSite and ItemList nodes', () => {
    expect(jsonLd).toHaveProperty('@context', 'https://schema.org')
    expect(jsonLd).toHaveProperty('@graph')
    expect(Array.isArray(jsonLd['@graph'])).toBe(true)
    expect(jsonLd['@graph']).toHaveLength(2)

    const types = jsonLd['@graph'].map((node: any) => node['@type'])
    expect(types).toContain('WebSite')
    expect(types).toContain('ItemList')
  })

  it('has a WebSite node with required properties', () => {
    const webSite = jsonLd['@graph'].find((node: any) => node['@type'] === 'WebSite')
    expect(webSite).toBeDefined()
    expect(webSite).toHaveProperty('@id', 'https://metaincognita.com/#website')
    expect(webSite).toHaveProperty('name', 'Metaincognita')
    expect(webSite).toHaveProperty('url', 'https://metaincognita.com')
    expect(webSite).toHaveProperty('inLanguage', 'en')
    expect(webSite).toHaveProperty('description')
    expect(webSite.description).toBeTruthy()
  })

  it('has an ItemList with numberOfItems matching catalog length', () => {
    const itemList = jsonLd['@graph'].find((node: any) => node['@type'] === 'ItemList')
    expect(itemList).toBeDefined()
    expect(itemList).toHaveProperty('numberOfItems', allItems.length)
    expect(itemList.numberOfItems).toBe(47)
  })

  it('has itemListElement with one entry per app', () => {
    expect(allItems.length).toBeGreaterThan(0)
    const itemList = jsonLd['@graph'].find((node: any) => node['@type'] === 'ItemList')
    expect(itemList.itemListElement).toBeDefined()
    expect(Array.isArray(itemList.itemListElement)).toBe(true)
    expect(itemList.itemListElement).toHaveLength(allItems.length)
  })

  it('ensures every WebApplication has all seven required fields', () => {
    const itemList = jsonLd['@graph'].find((node: any) => node['@type'] === 'ItemList')
    const requiredFields = [
      'name',
      'url',
      'description',
      'applicationCategory',
      'operatingSystem',
      'isAccessibleForFree',
      'offers'
    ]

    for (const listItem of itemList.itemListElement) {
      expect(listItem.item).toBeDefined()
      const app = listItem.item

      for (const field of requiredFields) {
        expect(app).toHaveProperty(field)
        expect(app[field]).toBeTruthy()
      }
    }
  })

  it('ensures every offers object has correct structure', () => {
    const itemList = jsonLd['@graph'].find((node: any) => node['@type'] === 'ItemList')

    for (const listItem of itemList.itemListElement) {
      const offers = listItem.item.offers
      expect(offers['@type']).toBe('Offer')
      expect(offers.price).toBe('0')
      expect(offers.priceCurrency).toBe('USD')
    }
  })

  it('ensures every url is the catalog domain with https prefix, or the repo while the site is not live', () => {
    const itemList = jsonLd['@graph'].find((node: any) => node['@type'] === 'ItemList')

    for (let i = 0; i < itemList.itemListElement.length; i++) {
      const listItem = itemList.itemListElement[i]
      const catalogItem = allItems[i]
      expect(listItem.item.url).toBe(catalogItem.notLive ? catalogItem.repo : `https://${catalogItem.domain}`)
    }
  })

  it('ensures position is 1-based and sequential', () => {
    const itemList = jsonLd['@graph'].find((node: any) => node['@type'] === 'ItemList')

    for (let i = 0; i < itemList.itemListElement.length; i++) {
      const listItem = itemList.itemListElement[i]
      expect(listItem.position).toBe(i + 1)
    }
  })

  it('ensures every WebApplication name matches catalog title', () => {
    const itemList = jsonLd['@graph'].find((node: any) => node['@type'] === 'ItemList')

    for (let i = 0; i < itemList.itemListElement.length; i++) {
      const listItem = itemList.itemListElement[i]
      const catalogItem = allItems[i]
      expect(listItem.item.name).toBe(catalogItem.title)
    }
  })

  it('carries each app’s repository as sameAs exactly when it has one', () => {
    const itemList = jsonLd['@graph'].find((node: any) => node['@type'] === 'ItemList')

    for (let i = 0; i < itemList.itemListElement.length; i++) {
      const app = itemList.itemListElement[i].item
      const catalogItem = allItems[i]!
      if (catalogItem.repo) {
        expect(app.sameAs, catalogItem.domain).toEqual([catalogItem.repo])
      } else {
        // the private repo gets no phantom URL in the structured data either
        expect(app.sameAs, catalogItem.domain).toBeUndefined()
      }
    }
  })

  it('ensures every WebApplication description matches catalog description', () => {
    const itemList = jsonLd['@graph'].find((node: any) => node['@type'] === 'ItemList')

    for (let i = 0; i < itemList.itemListElement.length; i++) {
      const listItem = itemList.itemListElement[i]
      const catalogItem = allItems[i]
      expect(listItem.item.description.endsWith(catalogItem.description)).toBe(true)
    }
  })

  it('ensures all apps have consistent application category and operating system', () => {
    const itemList = jsonLd['@graph'].find((node: any) => node['@type'] === 'ItemList')

    for (let i = 0; i < itemList.itemListElement.length; i++) {
      const listItem = itemList.itemListElement[i]
      // games default to GameApplication; a workshop tool names its own category
      expect(listItem.item.applicationCategory).toBe(allItems[i]!.category ?? 'GameApplication')
      expect(listItem.item.applicationCategory).toMatch(/Application$/)
      // an installed package is not a web app; everything else runs in the browser
      const { runsOn } = allItems[i]!
      expect(listItem.item['@type']).toBe(runsOn ? 'SoftwareApplication' : 'WebApplication')
      expect(listItem.item.operatingSystem).toBe(runsOn ?? 'Web')
      expect(listItem.item.isAccessibleForFree).toBe(true)
    }
  })

  it('describes exactly the npm packages as installed software', () => {
    const itemList = jsonLd['@graph'].find((node: any) => node['@type'] === 'ItemList')
    const installed = itemList.itemListElement.map((l: any) => l.item).filter((a: any) => a['@type'] === 'SoftwareApplication')
    expect(installed.map((a: any) => [a.name, a.operatingSystem])).toEqual([
      ['axecap', 'macOS, Linux'],
      ['contrastcap', 'macOS, Linux'],
      ['lightcap', 'macOS, Linux'],
      ['viewcap', 'macOS, Linux'],
      ['plausible-mcp', 'macOS, Windows, Linux']
    ])
    expect(allItems.every(i => Boolean(i.runsOn) === i.domain.startsWith('npmjs.com/'))).toBe(true)
  })

  it('describes the site in the same words as package.json', () => {
    const webSite = jsonLd['@graph'].find((node: any) => node['@type'] === 'WebSite')
    expect(webSite.description).toBe(pkg.description)
  })

  it('catches missing apps by verifying ItemList length equals catalog length', () => {
    const itemList = jsonLd['@graph'].find((node: any) => node['@type'] === 'ItemList')
    // This will fail if someone adds an app to catalog.ts without adding to itemListElement
    expect(itemList.itemListElement.length).toBe(allItems.length)
  })
})

describe('the person and the case studies', () => {
  it('describes the About page as a profile of a person, without publishing an empty address', () => {
    const page = personJsonLd()
    expect(page['@type']).toBe('ProfilePage')
    expect(page.url).toBe('https://metaincognita.com/about')
    expect(page.mainEntity).toMatchObject({
      '@type': 'Person', '@id': 'https://metaincognita.com/about#person', name: 'Christopher Schweda',
      sameAs: [SITE.github, SITE.linkedin]
    })
    expect(JSON.stringify(page)).not.toMatch(/Motorola|DynaTAC|""/)
  })

  it('describes each case study as an article by that person', () => {
    for (const s of caseStudies) {
      expect(articleJsonLd(s)).toMatchObject({
        '@type': 'Article', headline: s.title, url: `https://metaincognita.com/work/${s.slug}`,
        author: { '@type': 'Person', name: 'Christopher Schweda', url: 'https://metaincognita.com/about' }
      })
    }
  })

  it('says VogelTronics is fiction, and passes off none of it as fact', () => {
    const json = JSON.stringify(articleJsonLd(caseStudies.find(s => s.slug === 'vogeltronics')!))
    expect(json).toContain('"genre":"Fiction"')
    expect(json).not.toMatch(/Walter|1961|1984|Whirlwind|Larry|Oracle|Organization/)
  })

  it('says so in the catalog too, for every VogelTronics item and nothing else', () => {
    const list = buildJsonLd(allItems)['@graph'].find((n: any) => n['@type'] === 'ItemList') as any
    const fiction = list.itemListElement.map((l: any) => l.item).filter((i: any) => i.genre === 'Fiction')
    expect(fiction.map((i: any) => i.name)).toEqual(zones.find(z => z.id === 'vogeltronics')!.items.map(i => i.title))
    for (const i of fiction) expect(i.description).toMatch(/^From a fictional toy company: /)
  })

  it('prerenders every page', () => {
    const config = readFileSync(resolve(__dirname, '../nuxt.config.ts'), 'utf8')
    for (const route of ['/about', '/accessibility', '/work', '/personal', '/case-studies', ...caseStudies.map(s => `/work/${s.slug}`)]) expect(config, route).toContain(`'${route}'`)
  })
})
