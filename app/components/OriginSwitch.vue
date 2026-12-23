<script setup lang="ts">
import { allItems } from '~/data/catalog'

/**
 * All, Work or Personal: the home page, /work and /personal, which open with this in the
 * same place. The page you are on is the solid part. Each part says how much is behind it.
 * They are links to three pages, not a filter: nothing is hidden on any of them.
 */
defineProps<{ current: 'all' | 'work' | 'personal' }>()

const work = allItems.filter(i => i.origin === 'work').length
const parts = [
  { id: 'all', to: '/', label: 'All', note: countLabel(allItems.length, 'project') },
  { id: 'work', to: '/work', label: 'Work', note: countLabel(work, 'app') },
  { id: 'personal', to: '/personal', label: 'Personal', note: countLabel(allItems.length - work, 'project') }
] as const
</script>

<template>
  <nav class="switch" aria-label="All, work or personal">
    <ul>
      <li v-for="p in parts" :key="p.id">
        <NuxtLink v-slot="{ href, navigate }" :to="p.to" custom>
          <a :href="href" :aria-current="p.id === current ? 'page' : undefined" @click="navigate"><b>{{ p.label }}</b> <span>{{ p.note }}</span></a>
        </NuxtLink>
      </li>
    </ul>
  </nav>
</template>

<style scoped>
/* Three parts of one box. The page you are on is filled; the others are outlines. */
ul { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); max-width: 720px; border: 2px solid var(--color-paper); }
li + li { border-left: 1px solid var(--color-rule); }
a { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 0 12px; height: 100%; padding: 12px 16px; }
b { font-size: 20px; letter-spacing: -0.02em; }
span { font-size: 15px; color: var(--color-body); }
a:hover b { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 4px; }
a[aria-current] { background: var(--color-signal); color: var(--color-ink); }
a[aria-current] span { color: inherit; }
@media (max-width: 639px) {
  a { display: grid; justify-content: start; align-content: start; padding: 10px 8px; }
  b { font-size: 17px; }
  span { font-size: 14px; }
}
</style>
