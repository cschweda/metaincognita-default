import { caseStudies } from '~/data/caseStudies'
import { SITE } from '~/data/site'

/** Every page of the site, as its canonical path: the same list nuxt.config.ts prerenders (a test checks). */
export function sitePaths(): string[] {
  return ['/', '/about', '/startac', '/accessibility', '/work', '/personal', '/case-studies', ...caseStudies.map(s => `/work/${s.slug}`)]
}

/** sitemap.xml: one <url> per page, with the address each page gives as its canonical. */
export function buildSitemap(paths = sitePaths()): string {
  const urls = paths.map(p => `  <url><loc>${p === '/' ? SITE.url + '/' : SITE.url + p}</loc></url>`)
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    ''
  ].join('\n')
}
