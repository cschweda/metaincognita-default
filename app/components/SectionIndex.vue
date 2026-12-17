<script setup lang="ts">
import { zones } from '~/data/catalog'

// The catalog's sections by number. Bare hashes on purpose: this is only ever on the
// page that has the sections, and a native jump keeps ?show= in the address.
const origin = useOrigin()
const links = computed(() => zones
  .map((z, i) => ({ id: z.id, label: z.nav, n: String(i + 1).padStart(2, '0') }))
  .filter(l => l.id !== 'accessibility' && (origin.value !== 'work' || l.id === 'workshop')))
</script>

<template>
  <nav class="wrap index" aria-label="Project sections">
    <ul>
      <li v-for="l in links" :key="l.id">
        <a :href="`#${l.id}`"><span class="n">{{ l.n }}</span> {{ l.label }}</a>
      </li>
    </ul>
  </nav>
</template>

<style scoped>
.index { margin-top: 28px; }
ul { display: flex; flex-wrap: wrap; gap: 0 28px; font-size: 15px; }
a { display: inline-block; padding: 12px 0; }
a:hover { text-decoration: underline; text-underline-offset: 4px; }
.n { color: var(--color-mute); font-variant-numeric: tabular-nums; }
</style>
