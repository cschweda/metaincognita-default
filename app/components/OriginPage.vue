<script setup lang="ts">
import { allItems, type Zone } from '~/data/catalog'
import { caseStudies } from '~/data/caseStudies'
import { SITE } from '~/data/site'

/**
 * A page to hand out: everything of one origin, /work or /personal. A headline with
 * the figures beside it, the sections by number, the sections themselves (the same
 * cards as the home page, from the same catalog), that origin's case studies, and a
 * way back to the home page. The page's introduction is the default slot.
 */
const props = defineProps<{
  group: 'work' | 'personal'
  /** The headline, and the part of it set in the accent colour. */
  title: string
  titleAccent: string
  /** What the things are called in the figures: `app`, `project`. */
  unit: string
  /** A line over the case studies. */
  studiesNote: string
  sections: Zone[]
  /** The other page of the pair. */
  other: { to: string, label: string }
}>()

const count = computed(() => props.sections.reduce((n, z) => n + z.items.length, 0))
const studies = caseStudies.filter(s => s.group === props.group)
const plain = computed(() => props.title.replace(props.titleAccent, '').trim())

// The switch between the pair, on both pages in the same place: the page you are on is
// the solid half. Each half says how much is behind it.
const work = allItems.filter(i => i.origin === 'work').length
const pair = [
  { group: 'work', to: '/work', label: 'Work', note: countLabel(work, 'app') },
  { group: 'personal', to: '/personal', label: 'Personal', note: countLabel(allItems.length - work, 'project') }
] as const
const n = (i: number) => String(i + 1).padStart(2, '0')
</script>

<template>
  <main>
    <header class="wrap g12 hero">
      <nav class="col-span-12 switch" aria-label="Work or personal">
        <ul>
          <li v-for="p in pair" :key="p.to">
            <NuxtLink v-slot="{ href, navigate }" :to="p.to" custom>
              <a :href="href" :aria-current="p.group === group ? 'page' : undefined" @click="navigate"><b>{{ p.label }}</b> <span>{{ p.note }}</span></a>
            </NuxtLink>
          </li>
        </ul>
      </nav>
      <p class="col-span-12 who">{{ SITE.name }}</p>
      <h1 class="col-span-12 h1">{{ plain }} <br><span class="signal">{{ titleAccent }}</span></h1>

      <ul class="col-span-12 md:col-span-4 lg:col-span-3 facts">
        <li>{{ countLabel(count, unit) }} in {{ countLabel(sections.length, 'section') }}</li>
        <li>{{ countLabel(studies.length, 'case study') }}</li>
        <li>All open source</li>
        <li>Free</li>
      </ul>

      <div class="col-span-12 md:col-start-6 md:col-span-7 lg:col-start-7 lg:col-span-6 lede">
        <slot />
      </div>
    </header>

    <nav class="wrap index" aria-label="On this page">
      <ul>
        <li v-for="(z, i) in sections" :key="z.id">
          <a :href="`#${z.id}`"><span class="n">{{ n(i) }}</span> {{ z.nav }}</a>
        </li>
        <li><a href="#case-studies"><span class="n">{{ n(sections.length) }}</span> Case studies</a></li>
      </ul>
    </nav>

    <ProjectZone v-for="(z, i) in sections" :key="z.id" :zone="z" :index="i + 1" />

    <section id="case-studies" class="wrap zone" aria-labelledby="case-studies-h">
      <ZoneSign
        heading-id="case-studies-h"
        :index="sections.length + 1"
        sign="Case studies"
        title="How they were built."
        title-accent="How"
        :sub="studiesNote"
        :count="studies.length"
        unit="study"
      />
      <div class="g12">
        <ul class="col-span-12 md:col-start-4 md:col-span-9 rows">
          <li v-for="s in studies" :key="s.slug">
            <h3><NuxtLink :to="`/work/${s.slug}`">{{ s.title }}</NuxtLink></h3>
            <p>{{ s.project }}. {{ s.summary }}</p>
          </li>
        </ul>
      </div>
    </section>

    <nav class="wrap on" aria-label="More">
      <NuxtLink class="home" to="/"><span aria-hidden="true">←</span> Back to the Metaincognita workshop</NuxtLink>
      <p>
        <NuxtLink :to="other.to">{{ other.label }}</NuxtLink>
        <NuxtLink to="/about">About me</NuxtLink>
        <a v-if="SITE.email" :href="`mailto:${SITE.email}`">{{ SITE.email }}</a>
      </p>
    </nav>
  </main>
</template>

<style scoped>
.hero { padding-top: clamp(28px, 3.4vw, 48px); }

/* Two halves of one box. The page you are on is filled; the other is an outline. */
.switch ul { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); max-width: 480px; border: 2px solid var(--color-paper); }
.switch a { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 0 12px; height: 100%; padding: 12px 16px; }
@media (max-width: 479px) { .switch a { display: grid; justify-content: start; align-content: start; } }
.switch b { font-size: 20px; letter-spacing: -0.02em; }
.switch span { font-size: 15px; color: var(--color-body); }
.switch a:hover b { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 4px; }
.switch a[aria-current] { background: var(--color-signal); color: var(--color-ink); }
.switch a[aria-current] span { color: inherit; }
.who { margin-top: clamp(32px, 4vw, 60px); font-size: clamp(20px, 1.9vw, 28px); font-weight: 700; letter-spacing: -0.02em; }
.h1 {
  margin: clamp(16px, 2vw, 28px) 0 0;
  font-size: clamp(44px, 8.2vw, 124px);
  font-weight: 700;
  line-height: 0.94;
  letter-spacing: -0.045em;
}
.signal { color: var(--color-signal); }

.facts { margin-top: clamp(32px, 5vw, 64px); font-size: 17px; line-height: 1.6; color: var(--color-mute); }
.facts li:first-child { font-weight: 700; color: var(--color-paper); }

.lede { margin-top: clamp(24px, 5vw, 64px); font-size: clamp(18px, 1.5vw, 21px); line-height: 1.45; color: var(--color-body); }
.lede :deep(p + p) { margin-top: 1em; }

.index { margin-top: clamp(40px, 5vw, 72px); }
.index ul { display: flex; flex-wrap: wrap; gap: 0 28px; font-size: 15px; }
.index a { display: inline-block; padding: 12px 0; }
.index a:hover { text-decoration: underline; text-underline-offset: 4px; }
.n { color: var(--color-mute); font-variant-numeric: tabular-nums; }
.index + .zone { margin-top: 24px; }

#case-studies { margin-top: clamp(96px, 11vw, 160px); }
.rows { margin-top: 40px; }
.rows > * { padding: 18px 0; border-bottom: 1px solid var(--color-rule); }
.rows h3 { font-size: 24px; font-weight: 700; line-height: 1.2; letter-spacing: -0.02em; }
.rows h3 a { display: inline-block; padding: 8px 0; text-decoration: underline; text-decoration-color: var(--color-mute); text-decoration-thickness: 1px; text-underline-offset: 5px; }
.rows h3 a:hover { text-decoration-color: currentColor; text-decoration-thickness: 2px; }
.rows p { max-width: 38em; font-size: 18px; line-height: 1.55; color: var(--color-body); }

/* The way out: the home page first and large, the smaller links under it. */
.on { margin-top: clamp(72px, 8vw, 120px); padding-top: 20px; border-top: 1px solid var(--color-paper); }
.home {
  display: inline-block;
  padding: 8px 0;
  font-size: clamp(28px, 3vw, 44px);
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.03em;
  text-decoration: underline;
  text-decoration-color: var(--color-mute);
  text-decoration-thickness: 2px;
  text-underline-offset: 8px;
}
.home:hover { text-decoration-color: var(--color-signal); }
.on p { display: flex; flex-wrap: wrap; gap: 8px 28px; margin-top: 12px; font-size: 18px; }
.on p a { padding: 10px 0; text-decoration: underline; text-underline-offset: 4px; }
</style>
