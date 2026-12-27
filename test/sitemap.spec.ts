import { readFileSync } from 'node:fs'
import { describe, it, expect } from 'vitest'
import { buildSitemap, sitePaths } from '~/utils/sitemap'
import { caseStudies } from '~/data/caseStudies'

describe('sitemap.xml', () => {
  const xml = buildSitemap()
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1])

  it('lists every page once, at its canonical address', () => {
    expect(locs).toHaveLength(sitePaths().length)
    expect(new Set(locs).size).toBe(locs.length)
    expect(locs[0]).toBe('https://metaincognita.com/')
    expect(locs).toContain('https://metaincognita.com/about')
    for (const s of caseStudies) expect(locs).toContain(`https://metaincognita.com/work/${s.slug}`)
    // canonicals have no trailing slash, except the home page
    for (const l of locs.slice(1)) expect(l).not.toMatch(/\/$/)
  })

  it('lists exactly the pages that are prerendered', () => {
    const config = readFileSync('nuxt.config.ts', 'utf8')
    const block = config.slice(config.indexOf('prerender:'))
    const routes = [...block.slice(0, block.indexOf(']')).matchAll(/'(\/[^']*)'/g)].map(m => m[1]!)
    const pages = routes.filter(r => !/\.(txt|xml)$/.test(r))
    expect([...sitePaths()].sort()).toEqual(pages.sort())
    expect(routes).toContain('/sitemap.xml')
  })

  // Written as /about/index.html, Netlify sends /about on to /about/, whose canonical is /about: a circle.
  it('is written so that each address opens without a redirect', () => {
    expect(readFileSync('nuxt.config.ts', 'utf8')).toMatch(/autoSubfolderIndex: false/)
  })

  it('is well-formed, and robots.txt points to it', () => {
    expect(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">')).toBe(true)
    expect(xml.trimEnd().endsWith('</urlset>')).toBe(true)
    expect(xml).not.toMatch(/&(?!amp;)/)
    expect(readFileSync('public/robots.txt', 'utf8')).toContain('Sitemap: https://metaincognita.com/sitemap.xml')
  })
})
