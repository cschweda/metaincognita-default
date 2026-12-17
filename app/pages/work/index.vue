<script setup lang="ts">
import { caseStudies } from '~/data/caseStudies'

usePageMeta({
  path: '/work',
  title: 'Case studies | Christopher Schweda',
  description: 'Eight case studies by Christopher Schweda, on accessibility, government websites, search, a 1913 dictionary and a toy company that never existed.'
})

const groups = [
  { id: 'for-work', title: 'For work', studies: caseStudies.filter(s => s.group === 'work') },
  { id: 'for-love', title: 'For the love of it', studies: caseStudies.filter(s => s.group === 'personal') }
]
</script>

<template>
  <main class="wrap">
    <header class="g12 head">
      <h1 class="col-span-12 page-title">Case studies</h1>
      <p class="col-span-12 md:col-start-6 md:col-span-7 lede">
        Eight projects: six I made at the Illinois Criminal Justice Information Authority, and
        two I made because I wanted to. Each one says what I was after, what I decided, and
        what isn’t finished or can’t be done. Each also has a section called “Under the hood,”
        for developers. All of the code is open source.
      </p>
    </header>

    <section v-for="g in groups" :key="g.id" class="g12 group" :aria-labelledby="g.id">
      <h2 :id="g.id" class="col-span-12 lg:col-span-4 group-title">{{ g.title }}</h2>
      <ul class="col-span-12 lg:col-start-6 lg:col-span-7">
        <li v-for="s in g.studies" :key="s.slug" class="entry">
          <h3><NuxtLink :to="`/work/${s.slug}`">{{ s.title }}</NuxtLink></h3>
          <p class="summary">{{ s.summary }}</p>
          <p class="tags">{{ s.project }} · {{ s.tags.join(' · ') }}</p>
        </li>
      </ul>
    </section>
  </main>
</template>

<style scoped>
.head { padding-top: clamp(64px, 9vw, 128px); }
.lede { margin-top: clamp(32px, 5vw, 72px); font-size: clamp(18px, 1.5vw, 21px); line-height: 1.5; color: var(--color-body); }
.group { margin-top: clamp(72px, 8vw, 120px); border-top: 1px solid var(--color-paper); padding-top: 20px; row-gap: 24px; }
.group-title { font-size: clamp(28px, 3vw, 44px); font-weight: 700; line-height: 1.05; letter-spacing: -0.03em; }

.entry { position: relative; padding: 24px 0; border-bottom: 1px solid var(--color-rule); }
.entry:first-child { padding-top: 4px; }
.entry h3 { font-size: clamp(24px, 2.2vw, 32px); font-weight: 700; line-height: 1.15; letter-spacing: -0.025em; }
/* the title's link covers the whole entry, like a card */
.entry a::after { content: ""; position: absolute; inset: 0; }
.entry a:focus-visible { outline: none; }
.entry:has(a:focus-visible) { outline: 2px solid var(--color-signal); outline-offset: 3px; }
.entry a { text-decoration: underline; text-decoration-color: var(--color-mute); text-decoration-thickness: 1px; text-underline-offset: 5px; }
.entry:hover a { text-decoration-color: currentColor; text-decoration-thickness: 2px; }
.summary { margin-top: 10px; font-size: 18px; line-height: 1.5; color: var(--color-body); }
.tags { margin-top: 10px; font-size: 14px; color: var(--color-mute); }
</style>
