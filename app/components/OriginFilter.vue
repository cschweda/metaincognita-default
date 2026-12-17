<script setup lang="ts">
import type { Origin } from '~/data/catalog'

/** What the filter shows: everything, or the tools of one origin. */
export type OriginChoice = 'all' | Origin

const props = defineProps<{
  /** Names the radio group, and prefixes its ids, so two filters never collide. */
  name: string
  /** How many projects each choice shows, printed beside its label. */
  counts: Record<OriginChoice, number>
  /** How many accessibility tools sit above the filter, always shown: work too. */
  above: number
  /** Singular noun for the status line ("project"). */
  unit: string
}>()

const choice = defineModel<OriginChoice>({ required: true })

const options: { value: OriginChoice, label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'work', label: 'Work' },
  { value: 'personal', label: 'Personal' }
]

// One sentence under the control: how many cards are showing, and what the choice
// means. It is a status region, so a screen reader hears it when the choice changes.
const status = computed(() => {
  const all = countLabel(props.counts.all, props.unit)
  if (choice.value === 'work') return `Showing ${props.counts.work} of ${all}: written for work at ICJIA, along with the ${props.above} accessibility tools above. The personal sections are hidden.`
  if (choice.value === 'personal') return `Showing ${props.counts.personal} of ${all}: my own projects, written out of curiosity.`
  return `Showing all ${all}: work and personal.`
})
</script>

<template>
  <div class="filter">
    <!-- Three radio buttons, drawn as one segmented control. Native inputs, so the
         arrow keys move between the choices and a screen reader says "1 of 3". -->
    <fieldset class="set">
      <legend class="legend">Show</legend>
      <div class="segments">
        <label v-for="o in options" :key="o.value" class="segment">
          <input
            v-model="choice"
            class="radio"
            type="radio"
            :name="name"
            :value="o.value"
          >
          <!-- one line, so the space between the two survives and the name reads "Work 9" -->
          <span class="segment-label">{{ o.label }}</span> <span class="segment-count">{{ counts[o.value] }}</span>
        </label>
      </div>
    </fieldset>
    <p class="status" role="status">{{ status }}</p>
  </div>
</template>

<style scoped>
.filter {
  margin-top: 56px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px 28px;
}

.set {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 14px;
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
}
/* a legend ignores flex layout unless it is floated out of the fieldset's edge */
.legend {
  float: left;
  padding: 0;
  font-size: 15px;
  font-weight: 700;
  color: var(--color-mute);
}

.segments {
  display: inline-flex;
  border: 1px solid var(--color-mute);
}
.segment {
  position: relative;
  display: inline-flex;
  align-items: baseline;
  gap: 8px;
  min-height: 44px;
  padding: 11px 18px;
  box-sizing: border-box;
  font-size: 15px;
  font-weight: 700;
  line-height: 20px;
  color: var(--color-paper);
  cursor: pointer;
}
.segment + .segment { border-left: 1px solid var(--color-mute); }
.segment:hover { background: var(--color-plate); }

/* the input itself is not drawn: its label is the control */
.radio {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: pointer;
}

.segment-count {
  font-weight: 400;
  color: var(--color-mute);
  font-variant-numeric: tabular-nums;
}

/* the chosen segment is inverted: ink on paper */
.segment:has(.radio:checked) {
  background: var(--color-paper);
  color: var(--color-ink);
}
.segment:has(.radio:checked) .segment-count { color: var(--color-ink); }

.radio:focus-visible { outline: none; }
.segment:has(.radio:focus-visible) {
  outline: 2px solid var(--color-signal);
  outline-offset: 3px;
  z-index: 1;
}

.status {
  font-size: 15px;
  line-height: 1.5;
  color: var(--color-mute);
}
</style>
