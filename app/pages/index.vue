<script setup lang="ts">
import { zones, allItems, LEGACY_ANCHORS } from '~/data/catalog'
import { buildJsonLd } from '~/utils/jsonLd'
import type { OriginChoice } from '~/components/OriginFilter.vue'

// A zone's finished cards, then the ones flagged with a status ("In development").
// The catalog already keeps flagged cards last (a test holds it to that); here they
// become a group of their own under the grid, set apart by a labelled rule.
//
// The Workshop mixes code written for work at ICJIA with my own, so the page carries a
// filter, above the sections: All (the default), Work or Personal. Every other zone (VogelTronics, the
// casino, the fiction, the retro games) is personal, so Work hides those zones
// outright and shows only the ICJIA tools; Personal and All show them whole.
// A zone's count stays its whole count. The filter's own counts are for the whole
// page, since that is what it filters: every project, the ICJIA tools, and my own
// (the personal tools in The Workshop plus every other zone).
const FILTERED_ZONE = 'workshop'
const CHOICES: OriginChoice[] = ['all', 'work', 'personal']
// Shared with the top bar (useOrigin). It starts on All; a filter the address asks
// for is applied on mount, below, and leaving the page puts it back on All.
const origin = useOrigin()

const workCount = allItems.filter(i => i.origin === 'work').length
const originCounts: Record<OriginChoice, number> = {
  all: allItems.length,
  work: workCount,
  personal: allItems.length - workCount
}

/** Whether a zone is on the page under the current choice. */
const shows = (zoneId: string) => origin.value !== 'work' || zoneId === FILTERED_ZONE

const floors = computed(() => zones.flatMap((zone, i) => {
  if (!shows(zone.id)) return []
  const filtered = zone.id === FILTERED_ZONE && origin.value !== 'all'
  const items = filtered ? zone.items.filter(item => item.origin === origin.value) : zone.items
  return [{
    zone,
    index: i + 1,
    open: items.filter(item => !item.status),
    pending: items.filter(item => item.status)
  }]
}))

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
watch(origin, (value) => {
  const url = new URL(window.location.href)
  if (value === 'all') url.searchParams.delete('show')
  else url.searchParams.set('show', value)
  history.replaceState(history.state, '', url)
})

// Three to a row on a wide screen, two on a tablet, one on a phone. The showcase
// (an umbrella project with a suite to list) takes the whole row. The Workshop runs
// two to a row from the tablet up. A card left alone on its last row keeps its one
// column and leaves the other empty: stretched across both, it reads as huge.
const span = (zoneId: string, s: string) => {
  if (s === 'showcase') return 'col-span-12'
  return zoneId === 'workshop' ? 'col-span-12 md:col-span-6' : 'col-span-12 md:col-span-6 lg:col-span-4'
}

const { dateModified } = useRuntimeConfig().public
useHead({
  script: jsonLdBlocks(allItems, dateModified).map(innerHTML => ({ type: 'application/ld+json', innerHTML }))
})

// Pageviews are recorded here rather than automatically (autoPageviews is off in
// nuxt.config.ts), so unknown URLs that land on the 404 page are never counted.
const { $plausible } = useNuxtApp()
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
onMounted(() => {
  window.addEventListener('hashchange', onHashChange)
  applyAddress()
  stopWaiting = router.afterEach(() => {
    stopWaiting?.()
    applyAddress()
  })
  $plausible?.trackPageview()
})
onBeforeUnmount(() => {
  origin.value = 'all'
  stopWaiting?.()
  window.removeEventListener('hashchange', onHashChange)
})
</script>

<template>
  <div>
    <main>
      <TheHero />

      <!-- Above the sections, not inside the first one: it filters the whole page. -->
      <div id="show" class="wrap page-filter">
        <OriginFilter
          v-model="origin"
          name="origin"
          :counts="originCounts"
          unit="project"
        />
      </div>

      <section
        v-for="{ zone, index, open, pending } in floors"
        :id="zone.id"
        :key="zone.id"
        class="zone wrap"
        :aria-labelledby="`${zone.id}-h`"
      >
        <ZoneSign
          :heading-id="`${zone.id}-h`"
          :index="index"
          :sign="zone.sign"
          :title="zone.title"
          :title-accent="zone.titleAccent"
          :sub="zone.sub"
          :count="zone.items.length"
          :unit="zone.unit"
        />

        <div v-if="open.length" class="g12 floor">
          <GameCabinet
            v-for="item in open"
            :key="item.domain"
            :class="span(zone.id, item.span)"
            :item="item"
          />
        </div>

        <!-- Not open yet: the same cards, apart from the live ones under a rule of
             their own. The label is the group's name, so it is announced once. -->
        <div
          v-if="pending.length"
          class="bench"
          role="group"
          :aria-labelledby="`${zone.id}-pending`"
        >
          <p :id="`${zone.id}-pending`" class="bench-label">{{ pending[0]!.status }}</p>
          <div class="g12 floor floor-pending">
            <GameCabinet
              v-for="item in pending"
              :key="item.domain"
              :class="span(zone.id, item.span)"
              :item="item"
            />
          </div>
        </div>
      </section>
    </main>

    <TheFooter />
  </div>
</template>

<style scoped>
.zone { margin-top: clamp(96px, 11vw, 160px); }

/* The filter sits between the opening and the first section, nearer the section's
   rule than the opening, so it reads as the control for everything below it. */
.page-filter { margin-top: clamp(72px, 8vw, 120px); }
.page-filter :deep(.filter) { margin-top: 0; }
.page-filter + .zone { margin-top: 40px; }

.floor {
  margin-top: 72px;
  row-gap: 64px;
}

.bench {
  margin-top: 96px;
  padding-top: 16px;
  border-top: 1px solid var(--color-rule);
}
.bench-label { font-size: 15px; font-weight: 700; color: var(--color-mute); }
.floor-pending { margin-top: 32px; }
</style>
