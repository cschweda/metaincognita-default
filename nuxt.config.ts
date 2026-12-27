import { execFileSync } from 'node:child_process'
import { SITE_DESCRIPTION as DESCRIPTION, SITE_TITLE as TITLE } from './app/utils/siteDescription'

// https://nuxt.com/docs/api/configuration/nuxt-config
const SITE_URL = 'https://metaincognita.com'

// When the page itself last changed, from git: a README edit or a rebuild of the same
// code does not count. Without git history there is no date, rather than a wrong one.
function lastModified() {
  try {
    return execFileSync('git', ['log', '-1', '--format=%cI', '--', 'app', 'public', 'nuxt.config.ts'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore']
    }).trim()
  } catch {
    return ''
  }
}

export default defineNuxtConfig({
  modules: ['@nuxt/ui', '@nuxtjs/plausible'],

  ssr: true,

  // inline critical CSS into the prerendered HTML, dropping the render-blocking stylesheet
  features: { inlineStyles: true },

  devtools: { enabled: true },

  css: ['~/assets/css/main.css'],

  colorMode: {
    preference: 'dark',
    fallback: 'dark'
  },

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      // inline so the first paint is dark even before any stylesheet arrives
      bodyAttrs: { style: 'background-color:#111111' },
      // Fallbacks, for the 404 page. Each real page sets its own title, description,
      // address and social tags through usePageMeta.
      title: TITLE,
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: DESCRIPTION },
        { name: 'theme-color', content: '#111111' },
        { name: 'author', content: 'Christopher Schweda' },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'Metaincognita' },
        { property: 'og:title', content: TITLE },
        { property: 'og:description', content: DESCRIPTION },
        { property: 'og:image', content: `${SITE_URL}/og-image.png` },
        { property: 'og:image:type', content: 'image/png' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:image:alt', content: 'Christopher Schweda, web developer and writer. Built out of curiosity. Given away.' },
        { property: 'og:locale', content: 'en_US' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: TITLE },
        { name: 'twitter:description', content: DESCRIPTION },
        { name: 'twitter:image', content: `${SITE_URL}/og-image.png` },
        { name: 'twitter:image:alt', content: 'Christopher Schweda, web developer and writer. Built out of curiosity. Given away.' }
      ],
      // Inter Tight is self-hosted at build time by @nuxt/fonts (see `fonts` below
      // and app/assets/css/main.css @theme), so there is no external stylesheet to
      // link here and the CSP's font-src 'self' holds.
      link: [
        { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
        { rel: 'icon', href: '/favicon.ico', sizes: '32x32' },
        // full-bleed square — iOS masks its own corners; without this, share
        // sheets and home screens fall back to a page screenshot
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' }
      ]
    }
  },

  // Helvetica Neue leads the font stack; Inter Tight is the fallback for systems
  // without it, downloaded at build time and served from /_fonts.
  fonts: {
    families: [{ name: 'Inter Tight', provider: 'google', weights: [400, 700], styles: ['normal'], global: true }]
  },

  icon: {
    clientBundle: {
      // bundle the icons we use so the static build needs no Iconify API calls
      scan: true
    }
  },

  plausible: {
    // don't record hits while developing
    ignoredHostnames: ['localhost'],
    // The module's automatic pageview fires on every URL that boots the app,
    // including the 404 fallback — so vulnerability scanners probing paths like
    // /mt/mt.cgi showed up as page views. Each real page records its own
    // view instead (see app/composables/usePageMeta.ts).
    autoPageviews: false
  },

  runtimeConfig: {
    public: { dateModified: lastModified() }
  },

  nitro: {
    // emits a fully static site into ./dist for Netlify
    preset: 'netlify_static',
    // Every page by name, so none depends on the crawler finding a link to it.
    // A new case study is added here too (a test checks).
    prerender: {
      // /about is written as about.html, not about/index.html: Netlify would send the
      // address in the sitemap and the canonical, /about, on to /about/.
      autoSubfolderIndex: false,
      routes: [
        '/', '/llms.txt', '/sitemap.xml', '/about', '/startac', '/accessibility', '/work', '/personal', '/case-studies',
        '/work/accessibility-audit', '/work/accessibility-faqs', '/work/voicecap', '/work/fleet-audit', '/work/adult-redeploy',
        '/work/document-search', '/work/squish', '/work/metapeek', '/work/graphql-playground', '/work/a11yblick', '/work/vogeltronics', '/work/w1913', '/work/drafter',
        '/work/textcroft', '/work/fugloy', '/work/pulpframe', '/work/holdem', '/work/video-poker', '/work/frotzsmith', '/work/frotzplay', '/work/frotzlens'
      ]
    }
  },

  compatibilityDate: '2025-01-15'
})
