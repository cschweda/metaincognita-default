<script setup lang="ts">
import type { CatalogItem, Origin, Zone } from '~/data/catalog'

/**
 * One numbered section: its sign, its finished cards, then the ones flagged with a
 * status ("In development"). The catalog already keeps flagged cards last (a test holds
 * it to that); here they become one row of their own at the bottom of the section, set
 * apart by a labelled rule.
 *
 * A section whose tools come from both work and my own time (The Workshop) splits its
 * finished cards in two under headings, work first, so nobody has to ask which is which.
 * The flagged cards of both stay together in the one row at the bottom.
 */
const props = defineProps<{
  zone: Zone
  /** Its place on the page, from 1. */
  index: number
}>()

const ORIGINS: { origin: Origin, label: string }[] = [
  { origin: 'work', label: 'For work, at ICJIA' },
  { origin: 'personal', label: 'On my own' }
]

interface Group { key: string, label?: string, items: CatalogItem[] }

const open = computed(() => props.zone.items.filter(i => !i.status))
const pending = computed(() => props.zone.items.filter(i => i.status))

const groups = computed<Group[]>(() => {
  const split = ORIGINS
    .map(o => ({ key: `${props.zone.id}-${o.origin}`, label: o.label, items: open.value.filter(i => i.origin === o.origin) }))
    .filter(g => g.items.length)
  return split.length > 1 ? split : [{ key: props.zone.id, items: open.value }]
})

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

    <!-- A section that is not split is one group with no heading and no wrapper role. -->
    <div
      v-for="g in groups"
      :key="g.key"
      :class="{ group: g.label }"
      :role="g.label ? 'group' : undefined"
      :aria-labelledby="g.label ? g.key : undefined"
    >
      <h3 v-if="g.label" :id="g.key" class="group-title">
        {{ g.label }} <span class="group-count">{{ countLabel(g.items.length, zone.unit) }}</span>
      </h3>

      <div v-if="g.items.length" class="g12 floor">
        <GameCabinet v-for="item in g.items" :key="item.domain" :class="span(item.span)" :item="item" :level="g.label ? 4 : 3" />
      </div>
    </div>

    <!-- Not open yet: the same cards, apart from the live ones under a rule of their
         own, last in the section. The label is the row's name, so it is announced once.
         It belongs to the section, not to a group, so its cards sit a level under the h2. -->
    <div v-if="pending.length" class="bench" role="group" :aria-labelledby="`${zone.id}-pending`">
      <p :id="`${zone.id}-pending`" class="bench-label">
        {{ pending[0]!.status }} <span v-if="groups.length > 1" class="group-count">{{ countLabel(pending.length, zone.unit) }}</span>
      </p>
      <div class="g12 floor floor-pending">
        <GameCabinet v-for="item in pending" :key="item.domain" :class="span(item.span)" :item="item" :level="3" />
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

/* A group's heading: a strong rule over it, its count beside it in the label colour. */
.group {
  margin-top: clamp(72px, 8vw, 104px);
  padding-top: 20px;
  border-top: 1px solid var(--color-paper);
  scroll-margin-top: 88px;
}
.group-title {
  font-size: clamp(24px, 2.4vw, 32px);
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -0.02em;
}
.group-count { margin-left: 8px; font-size: 15px; font-weight: 400; letter-spacing: 0; color: var(--color-mute); white-space: nowrap; }
.group .floor { margin-top: 40px; }

.bench {
  margin-top: 96px;
  padding-top: 16px;
  border-top: 1px solid var(--color-rule);
}
.bench-label { font-size: 15px; font-weight: 700; color: var(--color-mute); }
.floor-pending { margin-top: 32px; }
</style>
