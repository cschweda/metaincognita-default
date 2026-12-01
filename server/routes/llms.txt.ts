import { zones } from '~/data/catalog'
import { buildLlmsTxt } from '~/utils/llmsTxt'

// Prerendered to dist/llms.txt (see nitro.prerender in nuxt.config.ts).
export default defineEventHandler((event) => {
  setHeader(event, 'content-type', 'text/plain; charset=utf-8')
  return buildLlmsTxt(zones)
})
