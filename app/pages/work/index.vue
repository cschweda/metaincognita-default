<script setup lang="ts">
import { caseStudies, type CaseStudy } from '~/data/caseStudies'

usePageMeta({
  path: '/work',
  title: 'Case studies | Christopher Schweda',
  description: 'Thirteen case studies by Christopher Schweda, on accessibility, government websites, search, a 1913 dictionary, a screenwriting app, TRS-80 programs, text adventures and a toy company that never existed.'
})

/** A suite's studies are listed as a group of their own, under its name and this line. */
const FAMILIES: Record<string, { id: string, note: string, href: string }> = {
  'frotz, Inc.': {
    id: 'frotz-inc',
    note: 'My tools for 1980s-style text adventures: one to write them, one to play them and one to look inside.',
    href: 'https://frotzinc.com'
  }
}

interface Block { family?: string, studies: CaseStudy[] }

/** The studies in order, with each run that shares a family gathered into one block. */
function blocks(studies: CaseStudy[]) {
  const out: Block[] = []
  for (const s of studies) {
    const last = out.at(-1)
    if (last && last.family === s.family) last.studies.push(s)
    else out.push({ family: s.family, studies: [s] })
  }
  return out
}

const groups = [
  { id: 'for-work', title: 'For work', blocks: blocks(caseStudies.filter(s => s.group === 'work')) },
  { id: 'for-love', title: 'For the love of it', blocks: blocks(caseStudies.filter(s => s.group === 'personal')) }
]
</script>

<template>
  <main class="wrap">
    <header class="g12 head">
      <h1 class="col-span-12 page-title">Case studies</h1>
      <p class="col-span-12 md:col-start-6 md:col-span-7 lede">
        Thirteen projects: six I made at the Illinois Criminal Justice Information Authority, and
        seven I made because I wanted to. Each one says what I was after, what I decided, and
        what isn’t finished or can’t be done. Each also has a section called “Under the hood,”
        for developers. All of the code is open source.
      </p>
    </header>

    <section v-for="g in groups" :key="g.id" class="g12 group" :aria-labelledby="g.id">
      <h2 :id="g.id" class="col-span-12 lg:col-span-4 group-title">{{ g.title }}</h2>
      <div class="col-span-12 lg:col-start-6 lg:col-span-7 list">
        <template v-for="b in g.blocks" :key="b.family ?? b.studies[0]!.slug">
          <!-- A suite: its name level with the other studies, its own studies stepped in under it. -->
          <section v-if="b.family" class="family" :aria-labelledby="FAMILIES[b.family]!.id">
            <h3 :id="FAMILIES[b.family]!.id" class="family-title">{{ b.family }} <span class="family-count">{{ b.studies.length }} case studies</span></h3>
            <p class="family-note">{{ FAMILIES[b.family]!.note }} <a :href="FAMILIES[b.family]!.href">{{ FAMILIES[b.family]!.href.replace('https://', '') }}</a></p>
            <ul>
              <li v-for="s in b.studies" :key="s.slug" class="entry">
                <h4><NuxtLink :to="`/work/${s.slug}`">{{ s.title }}</NuxtLink></h4>
                <p class="summary">{{ s.summary }}</p>
                <p class="tags">{{ s.project }} · {{ s.tags.join(' · ') }}</p>
              </li>
            </ul>
          </section>
          <ul v-else>
            <li v-for="s in b.studies" :key="s.slug" class="entry">
              <h3><NuxtLink :to="`/work/${s.slug}`">{{ s.title }}</NuxtLink></h3>
              <p class="summary">{{ s.summary }}</p>
              <p class="tags">{{ s.project }} · {{ s.tags.join(' · ') }}</p>
            </li>
          </ul>
        </template>
      </div>
    </section>
  </main>
</template>

<style scoped>
.head { padding-top: clamp(64px, 9vw, 128px); }
.lede { margin-top: clamp(32px, 5vw, 72px); font-size: clamp(18px, 1.5vw, 21px); line-height: 1.5; color: var(--color-body); }
.group { margin-top: clamp(72px, 8vw, 120px); border-top: 1px solid var(--color-paper); padding-top: 20px; row-gap: 24px; }
.group-title { font-size: clamp(28px, 3vw, 44px); font-weight: 700; line-height: 1.05; letter-spacing: -0.03em; }

.entry { position: relative; padding: 24px 0; border-bottom: 1px solid var(--color-rule); }
.list > ul:first-child > .entry:first-child { padding-top: 4px; }
.entry h3, .entry h4 { font-size: clamp(24px, 2.2vw, 32px); font-weight: 700; line-height: 1.15; letter-spacing: -0.025em; }
/* the title's link covers the whole entry, like a card */
.entry a::after { content: ""; position: absolute; inset: 0; }
.entry a:focus-visible { outline: none; }
.entry:has(a:focus-visible) { outline: 2px solid var(--color-signal); outline-offset: 3px; }
.entry a { text-decoration: underline; text-decoration-color: var(--color-mute); text-decoration-thickness: 1px; text-underline-offset: 5px; }
.entry:hover a { text-decoration-color: currentColor; text-decoration-thickness: 2px; }
.summary { margin-top: 10px; font-size: 18px; line-height: 1.5; color: var(--color-body); }
.tags { margin-top: 10px; font-size: 14px; color: var(--color-mute); }

/* A suite: its name is an entry like the others, flush with them and the same size, so
   it reads as their equal. Only its own studies step in, behind a signal rule. */
.family { padding: 24px 0; border-bottom: 1px solid var(--color-rule); }
.family-title { font-size: clamp(24px, 2.2vw, 32px); font-weight: 700; line-height: 1.15; letter-spacing: -0.025em; }
.family-count { margin-left: 8px; font-size: 15px; font-weight: 400; letter-spacing: 0; color: var(--color-mute); white-space: nowrap; }
.family-note { margin-top: 10px; font-size: 18px; line-height: 1.5; color: var(--color-body); }
.family-note a { display: inline-block; padding: 9px 0; text-decoration: underline; text-underline-offset: 4px; }
.family ul { margin-top: 12px; padding-left: clamp(20px, 3vw, 40px); border-left: 3px solid var(--color-signal); }
.family .entry h4 { font-size: clamp(20px, 1.8vw, 24px); }
.family .entry:first-child { padding-top: 4px; }
.family .entry:last-child { padding-bottom: 4px; border-bottom: 0; }
</style>
