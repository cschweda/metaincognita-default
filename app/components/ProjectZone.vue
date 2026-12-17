<script setup lang="ts">
import type { Origin, Zone } from '~/data/catalog'

/**
 * One numbered section: its sign, its finished cards, then the ones flagged with a
 * status ("In development"). The catalog already keeps flagged cards last (a test holds
 * it to that); here they become a group of their own, set apart by a labelled rule.
 */
const props = defineProps<{
  zone: Zone
  /** Its place on the page, from 1. */
  index: number
  /** Show only the cards of one origin. The zone's printed count stays its whole count. */
  only?: Origin
}>()

const items = computed(() => props.only ? props.zone.items.filter(i => i.origin === props.only) : props.zone.items)
const open = computed(() => items.value.filter(i => !i.status))
const pending = computed(() => items.value.filter(i => i.status))

// Three to a row on a wide screen, two on a tablet, one on a phone. A showcase takes
// the whole row. The tool sections run two to a row from the tablet up. A card left
// alone on its last row keeps its one column: stretched across both, it reads as huge.
const TWO_UP: Zone['id'][] = ['accessibility', 'workshop']
const span = (s: string) => {
  if (s === 'showcase') return 'col-span-12'
  return TWO_UP.includes(props.zone.id) ? 'col-span-12 md:col-span-6' : 'col-span-12 md:col-span-6 lg:col-span-4'
}
</script>

<template>
  <section :id="zone.id" class="zone wrap" :aria-labelledby="`${zone.id}-h`">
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
      <GameCabinet v-for="item in open" :key="item.domain" :class="span(item.span)" :item="item" />
    </div>

    <!-- Not open yet: the same cards, apart from the live ones under a rule of
         their own. The label is the group's name, so it is announced once. -->
    <div v-if="pending.length" class="bench" role="group" :aria-labelledby="`${zone.id}-pending`">
      <p :id="`${zone.id}-pending`" class="bench-label">{{ pending[0]!.status }}</p>
      <div class="g12 floor floor-pending">
        <GameCabinet v-for="item in pending" :key="item.domain" :class="span(item.span)" :item="item" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.zone { margin-top: clamp(96px, 11vw, 160px); }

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
