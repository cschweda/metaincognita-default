<script setup lang="ts">
import { zones, allItems, LEGACY_ANCHORS } from '~/data/catalog'
import { buildJsonLd } from '~/utils/jsonLd'

// The headline and the figures, the sections by number, then the sections themselves,
// 01 to 07 with nothing between them, accessibility first. All of it shows: there is no
// filter. The selected case studies close the page. The Workshop mixes code written for
// work at ICJIA with my own, so it sets the two under headings of their own (ProjectZone).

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

      <SectionIndex />

      <ProjectZone v-for="(zone, i) in zones" :key="zone.id" :zone="zone" :index="i + 1" />

      <SelectedStudies />
    </main>
  </div>
</template>

<style scoped>
.index + .zone { margin-top: 24px; }
</style>
