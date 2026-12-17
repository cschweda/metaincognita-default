<script setup lang="ts">
import { zones, allItems, filterableItems, LEGACY_ANCHORS, type Zone } from '~/data/catalog'
import { buildJsonLd } from '~/utils/jsonLd'
import type { OriginChoice } from '~/components/OriginFilter.vue'

// The accessibility tools come first and always show. Everything after them is under a
// filter: All (the default), Work or Personal. The Workshop mixes code written for work
// at ICJIA with my own; every zone after it is personal, so Work hides those zones
// outright and shows only the Workshop's ICJIA tools. A zone's count stays its whole
// count. The filter's own counts are for everything it covers, not the whole page.
const [accessibility, ...rest] = zones as [Zone, ...Zone[]]
const CHOICES: OriginChoice[] = ['all', 'work', 'personal']
// Shared with the section links (useOrigin). It starts on All; a filter the address asks
// for is applied on mount, below, and leaving the page puts it back on All.
const origin = useOrigin()

const workCount = filterableItems.filter(i => i.origin === 'work').length
const originCounts: Record<OriginChoice, number> = {
  all: filterableItems.length,
  work: workCount,
  personal: filterableItems.length - workCount
}

/** Whether a zone is on the page under the current choice. */
const shows = (zoneId: string) => origin.value !== 'work' || zoneId === 'workshop' || zoneId === accessibility.id

const floors = computed(() => rest
  .map((zone, i) => ({
    zone,
    index: i + 2,
    only: zone.id === 'workshop' && origin.value !== 'all' ? origin.value : undefined
  }))
  .filter(({ zone }) => shows(zone.id)))

// A section asked for by the address (a link in the top bar, an old anchor) that Work
// has hidden: show everything again, so the link lands on its section, and go there.
function revealSection(id: string) {
  if (!zones.some(z => z.id === id) || shows(id)) return
  origin.value = 'all'
  nextTick(() => document.getElementById(id)?.scrollIntoView())
}
const onHashChange = () => revealSection(window.location.hash.slice(1))

// The choice lives in the address (?show=work), so a filtered view can be linked to:
// an auditor can be sent straight to the ICJIA code. "All" is the bare address. It is
// written with replaceState: a filter change is not a page to go back to.
function writeAddress(value: OriginChoice) {
  const url = new URL(window.location.href)
  if (value === 'all') url.searchParams.delete('show')
  else url.searchParams.set('show', value)
  history.replaceState(history.state, '', url)
}
watch(origin, writeAddress)

const { dateModified } = useRuntimeConfig().public
useHead({
  script: jsonLdBlocks(allItems, dateModified).map(innerHTML => ({ type: 'application/ld+json', innerHTML }))
})

usePageMeta({ path: '/', title: SITE_TITLE, description: SITE_DESCRIPTION })
const router = useRouter()

// Act on what a link asks for: an old anchor, or a filter.
function applyAddress() {
  // The page is prerendered showing everything; a linked filter is applied once it
  // is in the browser, so the server's HTML and the first client render agree.
  const shown = new URLSearchParams(window.location.search).get('show') as OriginChoice | null
  if (shown && CHOICES.includes(shown)) origin.value = shown

  // An old anchor (#pit, #machines, #fiction, #arcade) from a link given out before the
  // sections were renamed: swap in the new one, without adding a history entry, and go there.
  const hash = window.location.hash.slice(1)
  const renamed = LEGACY_ANCHORS[hash]
  if (renamed) {
    history.replaceState(history.state, '', `#${renamed}`)
    // after the filter has been drawn: it changes how far down the section is
    nextTick(() => document.getElementById(renamed)?.scrollIntoView())
  }
  revealSection(renamed ?? hash)
}

// On a prerendered page Nuxt strips the query and the hash from the address until it
// has hydrated, then restores them with a router navigation. So the address is read
// on mount and once more after the first navigation that follows.
let stopWaiting: (() => void) | undefined
let stopKeeping: (() => void) | undefined
onMounted(() => {
  window.addEventListener('hashchange', onHashChange)
  applyAddress()
  stopWaiting = router.afterEach(() => {
    stopWaiting?.()
    applyAddress()
  })
  // A link to this page (/#projects, in the top bar) carries no ?show=: put it back.
  stopKeeping = router.afterEach((to) => {
    if (to.path === '/' && origin.value !== 'all') writeAddress(origin.value)
  })
})
onBeforeUnmount(() => {
  origin.value = 'all'
  stopWaiting?.()
  stopKeeping?.()
  window.removeEventListener('hashchange', onHashChange)
})
</script>

<template>
  <div>
    <main>
      <TheHero />

      <ProjectZone :zone="accessibility" :index="1" class="first" />
      <SelectedStudies />
      <CatalogIntro />

      <!-- Above the sections it covers, inside none of them. -->
      <div id="show" class="wrap page-filter">
        <OriginFilter
          v-model="origin"
          name="origin"
          :counts="originCounts"
          :above="accessibility.items.length"
          unit="project"
        />
      </div>
      <SectionIndex />

      <ProjectZone
        v-for="{ zone, index, only } in floors"
        :key="zone.id"
        :zone="zone"
        :index="index"
        :only="only"
      />
    </main>
  </div>
</template>

<style scoped>
/* The filter sits nearer the first section it covers than the section before it. */
.first { margin-top: clamp(64px, 8vw, 112px); }
.page-filter { margin-top: clamp(48px, 6vw, 80px); }
.page-filter :deep(.filter) { margin-top: 0; }
.index + .zone { margin-top: 24px; }
</style>
