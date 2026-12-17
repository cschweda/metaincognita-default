import { SITE } from '~/data/site'

export interface PageMeta {
  /** Root-relative, no trailing slash: `/about`. */
  path: string
  title: string
  description: string
  type?: 'website' | 'article' | 'profile'
}

/** The head tags that differ from page to page. The shared ones are in nuxt.config.ts. */
export function pageHead({ path, title, description, type = 'website' }: PageMeta) {
  const url = path === '/' ? SITE.url : SITE.url + path
  return {
    title,
    meta: [
      { name: 'description', content: description },
      { property: 'og:type', content: type },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: url },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description }
    ],
    link: [{ key: 'canonical', rel: 'canonical', href: url }]
  }
}

/**
 * A page's own title, description, canonical and social tags, and its pageview.
 * Pageviews are recorded here rather than automatically (autoPageviews is off in
 * nuxt.config.ts), so unknown URLs that land on the 404 page are never counted.
 */
export function usePageMeta(meta: PageMeta) {
  useHead(pageHead(meta))
  const { $plausible } = useNuxtApp()
  onMounted(() => $plausible?.trackPageview())
}
