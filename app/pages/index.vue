<script setup lang="ts">
import { zones, allItems, LEGACY_ANCHORS, type Zone } from '~/data/catalog'
import { buildJsonLd } from '~/utils/jsonLd'

// The accessibility tools come first. Everything after them is the catalog, and all of
// it shows: there is no filter. The Workshop mixes code written for work at ICJIA with
// my own, so it sets the two under headings of their own (ProjectZone).
const [accessibility, ...rest] = zones as [Zone, ...Zone[]]

const { dateModified } = useRuntimeConfig().public
useHead({
  script: jsonLdBlocks(allItems, dateModified).map(innerHTML => ({ type: 'application/ld+json', innerHTML }))
})

usePageMeta({ path: '/', title: SITE_TITLE, description: SITE_DESCRIPTION })
const router = useRouter()

// An old anchor (#pit, #machines, #fiction, #arcade) from a link given out before the
// sections were renamed: swap in the new one, without adding a history entry, and go there.
function applyAddress() {
  const renamed = LEGACY_ANCHORS[window.location.hash.slice(1)]
  if (!renamed) return
  history.replaceState(history.state, '', `#${renamed}`)
  nextTick(() => document.getElementById(renamed)?.scrollIntoView())
}

// On a prerendered page Nuxt strips the hash from the address until it has hydrated,
// then restores it with a router navigation. So the address is read on mount and once
// more after the first navigation that follows.
let stopWaiting: (() => void) | undefined
onMounted(() => {
  applyAddress()
  stopWaiting = router.afterEach(() => {
    stopWaiting?.()
    applyAddress()
  })
})
onBeforeUnmount(() => stopWaiting?.())
</script>

<template>
  <div>
    <main>
      <TheHero />

      <ProjectZone :zone="accessibility" :index="1" class="first" />
      <SelectedStudies />
      <CatalogIntro />

      <SectionIndex />

      <ProjectZone v-for="(zone, i) in rest" :key="zone.id" :zone="zone" :index="i + 2" />
    </main>
  </div>
</template>

<style scoped>
.first { margin-top: clamp(64px, 8vw, 112px); }
.index + .zone { margin-top: 24px; }
</style>
