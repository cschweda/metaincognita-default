import { buildSitemap } from '~/utils/sitemap'

// Prerendered to dist/sitemap.xml (see nitro.prerender in nuxt.config.ts). robots.txt points to it.
export default defineEventHandler((event) => {
  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return buildSitemap()
})
