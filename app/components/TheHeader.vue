<script setup lang="ts">
import { SITE } from '~/data/site'

// The top bar: the wordmark, five places on the site, and the code on GitHub. The
// site's own links are root-relative, so they work from every page. GitHub leaves the
// site: it opens in a new tab and says so. From a tablet up the links sit in a
// row; below, behind a button.
interface Link { to: string, label: string, under?: string | false }

const LINKS = [
  { to: '/', label: 'All projects', under: false },
  { to: '/work', label: 'Work', under: false },
  { to: '/personal', label: 'Personal' },
  { to: '/case-studies', label: 'Case studies', under: '/work/' },
  { to: '/about', label: 'About me' }
] as Link[]

// Without JavaScript the button can do nothing, so a phone gets the links outright.
useHead({
  noscript: [{ innerHTML: '<style>@media (max-width: 839px) { #site-menu { display: block !important } .menu-btn { display: none !important } .site-header { position: static !important } }</style>' }]
})

const route = useRoute()
// a prerendered folder can be served with a trailing slash
const path = computed(() => route.path.replace(/(.)\/$/, '$1'))

/**
 * `page` for the page itself, `true` for the section it belongs to. All projects is the home page and
 * nothing under it. The case studies are listed at /case-studies but live under /work/, and
 * /work itself is another page (the apps written for work): Case studies names that
 * folder as its own, and Work has nothing under it.
 */
function current(l: Link) {
  if (path.value === l.to) return 'page' as const
  if (l.under === false) return undefined
  return path.value.startsWith(l.under ?? `${l.to}/`) ? 'true' as const : undefined
}

// The router does nothing for a link to the page it is already on.
function toTop() {
  if (path.value === '/') window.scrollTo({ top: 0 })
}

const open = ref(false)
const button = ref<HTMLButtonElement | null>(null)

function close(returnFocus = false) {
  open.value = false
  if (returnFocus) button.value?.focus()
}

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape' && open.value) close(true)
}

// Widening past the breakpoint shows the row again, so the folded menu must not
// stay open behind it.
let wide: MediaQueryList | undefined
function onWide(e: MediaQueryListEvent) {
  if (e.matches) close()
}

onMounted(() => {
  window.addEventListener('keydown', onKey)
  wide = window.matchMedia('(min-width: 840px)')
  wide.addEventListener('change', onWide)
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  wide?.removeEventListener('change', onWide)
})
</script>

<template>
  <header class="site-header">
    <div class="wrap bar">
      <NuxtLink to="/" class="wm" @click="toTop">metaincognita</NuxtLink>

      <nav class="row" aria-label="Main">
        <ul>
          <li v-for="l in LINKS" :key="l.to">
            <NuxtLink v-slot="{ href, navigate }" :to="l.to" custom>
              <a :href="href" :aria-current="current(l)" @click="(e) => { if (l.to === '/') toTop(); navigate(e) }">{{ l.label }}</a>
            </NuxtLink>
          </li>
          <li>
            <a :href="SITE.github" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span><span class="sr-only"> — opens in a new tab</span></a>
          </li>
        </ul>
      </nav>

      <button
        ref="button"
        type="button"
        class="menu-btn"
        :aria-expanded="open"
        aria-controls="site-menu"
        @click="open = !open"
      >
        <UIcon :name="open ? 'i-lucide-x' : 'i-lucide-menu'" class="text-[1.25rem]" aria-hidden="true" />
        <span>Menu</span>
      </button>
    </div>

    <nav v-show="open" id="site-menu" class="panel" aria-label="Main">
      <ul class="wrap">
        <li v-for="l in LINKS" :key="l.to">
          <NuxtLink v-slot="{ href, navigate }" :to="l.to" custom>
            <a :href="href" :aria-current="current(l)" @click="(e) => { close(); if (l.to === '/') toTop(); navigate(e) }">{{ l.label }}</a>
          </NuxtLink>
        </li>
        <li>
          <a :href="SITE.github" target="_blank" rel="noopener noreferrer" @click="close()">GitHub <span aria-hidden="true">↗</span><span class="sr-only"> — opens in a new tab</span></a>
        </li>
      </ul>
    </nav>
  </header>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 40;
  background: var(--color-ink);
  border-bottom: 1px solid var(--color-rule);
}

.bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  min-height: 72px;
}

.wm {
  font-size: 20px;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--color-paper);
  padding: 12px 0;
}

/* Where you are: a solid block, so it reads at a glance and not by colour alone. */
.row a[aria-current], .panel a[aria-current] { background: var(--color-signal); color: var(--color-ink); }

/* the row: wide screens only */
.row { display: none; }
.row ul {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 0 4px;
  margin-right: -11px; /* the last link's text still ends on the margin */
  font-size: 15px;
}
.row a {
  display: inline-block;
  padding: 12px 11px;
  color: var(--color-paper);
}
.row a:hover { text-decoration: underline; text-underline-offset: 4px; }

/* the button: narrow screens only */
.menu-btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 44px;
  padding: 0 14px;
  border: 1px solid var(--color-rule);
  background: transparent;
  color: var(--color-paper);
  font: inherit;
  font-size: 15px;
  cursor: pointer;
}
.menu-btn:hover { border-color: var(--color-paper); }

.panel {
  border-top: 1px solid var(--color-rule);
  background: var(--color-ink);
}
.panel ul { padding-block: 8px 24px; }
.panel li + li { border-top: 1px solid var(--color-rule); }
.panel a {
  display: block;
  margin-inline: -12px;
  padding: 14px 12px;
  font-size: 20px;
  font-weight: 700;
  letter-spacing: -0.01em;
  color: var(--color-paper);
}
.panel a:hover { text-decoration: underline; text-underline-offset: 5px; }

@media (min-width: 840px) {
  .row { display: block; }
  .menu-btn { display: none; }
  /* the row is showing; a menu left open must not linger under it */
  .panel { display: none !important; }
}
</style>
