<script setup lang="ts">
import { zones } from '~/data/catalog'
import { caseStudies } from '~/data/caseStudies'
import { SITE } from '~/data/site'

// One page to hand to people: every accessibility tool, the ones in use and any
// still being built. It reads the same catalog as the home page's Accessibility
// section, so a tool added there appears here, and the counts are never typed in.
const zone = zones.find(z => z.id === 'accessibility')!
const live = zone.items.filter(i => !i.status)
const pending = zone.items.filter(i => i.status)

// The case studies behind these tools, in the order of their cards.
const studies = zone.items
  .filter(i => i.caseStudy)
  .map(i => caseStudies.find(s => s.slug === i.caseStudy)!)

const span = (s: string) => s === 'showcase' ? 'col-span-12' : 'col-span-12 md:col-span-6'

usePageMeta({
  path: '/accessibility',
  title: 'Accessibility tools | Christopher Schweda',
  description: 'Free, open-source accessibility tools by Christopher Schweda, built at the Illinois Criminal Justice Information Authority, with the case studies behind them.'
})
</script>

<template>
  <main class="wrap">
    <header class="g12 head">
      <h1 class="col-span-12 page-title">Accessibility tools</h1>
      <div class="col-span-12 md:col-start-6 md:col-span-7 lede">
        <p>
          These tools find accessibility problems in websites and documents, and explain them
          to the people who have to fix them. I built them at the Illinois Criminal Justice
          Information Authority (ICJIA).
        </p>
        <p>
          <template v-if="pending.length">
            {{ live.length }} are live, and {{ pending.length }} {{ pending.length === 1 ? 'is' : 'are' }}
            in development. All of them are free and open source.
          </template>
          <template v-else>
            All {{ live.length }} are live, free and open source.
          </template>
        </p>
        <p class="jump">
          <a href="#live">Live</a>
          <a v-if="pending.length" href="#in-development">In development</a>
          <a href="#case-studies">Case studies</a>
        </p>
      </div>
    </header>

    <section id="live" class="part" aria-labelledby="live-h">
      <h2 id="live-h" class="part-title">Live <span class="part-count">{{ countLabel(live.length, zone.unit) }}</span></h2>
      <div class="g12 floor">
        <GameCabinet v-for="item in live" :key="item.domain" :class="span(item.span)" :item="item" :level="3" />
      </div>
    </section>

    <section v-if="pending.length" id="in-development" class="part" aria-labelledby="in-development-h">
      <h2 id="in-development-h" class="part-title">In development <span class="part-count">{{ countLabel(pending.length, zone.unit) }}</span></h2>
      <div class="g12 floor">
        <GameCabinet v-for="item in pending" :key="item.domain" :class="span(item.span)" :item="item" :level="3" />
      </div>
    </section>

    <section id="case-studies" class="g12 part" aria-labelledby="case-studies-h">
      <h2 id="case-studies-h" class="col-span-12 lg:col-span-4 part-title">Case studies</h2>
      <div class="col-span-12 lg:col-start-6 lg:col-span-7">
        <p class="note">How each one was built, what I decided, and what it can’t do.</p>
        <ul class="rows">
          <li v-for="s in studies" :key="s.slug">
            <h3><NuxtLink :to="`/work/${s.slug}`">{{ s.title }}</NuxtLink></h3>
            <p>{{ s.project }}. {{ s.summary }}</p>
          </li>
        </ul>
        <p class="on">
          <NuxtLink to="/about">About me</NuxtLink>
          <a v-if="SITE.email" :href="`mailto:${SITE.email}`">{{ SITE.email }}</a>
        </p>
      </div>
    </section>
  </main>
</template>

<style scoped>
.head { padding-top: clamp(64px, 9vw, 128px); }
.lede { margin-top: clamp(32px, 5vw, 72px); font-size: clamp(18px, 1.5vw, 21px); line-height: 1.5; color: var(--color-body); }
.lede p + p { margin-top: 16px; }
.jump { display: flex; flex-wrap: wrap; gap: 4px 28px; font-size: 18px; }
.jump a { padding: 10px 0; text-decoration: underline; text-underline-offset: 4px; }

.part { margin-top: clamp(72px, 8vw, 120px); padding-top: 20px; border-top: 1px solid var(--color-paper); row-gap: 24px; scroll-margin-top: 88px; }
.part-title { font-size: clamp(28px, 3vw, 44px); font-weight: 700; line-height: 1.05; letter-spacing: -0.03em; }
.part-count { margin-left: 8px; font-size: 15px; font-weight: 400; letter-spacing: 0; color: var(--color-mute); white-space: nowrap; }

.floor { margin-top: 48px; row-gap: 64px; }

.note { max-width: 38em; font-size: 18px; line-height: 1.55; color: var(--color-body); }
.rows { margin-top: 8px; }
.rows > * { padding: 18px 0; border-bottom: 1px solid var(--color-rule); }
.rows h3 { font-size: 24px; font-weight: 700; line-height: 1.2; letter-spacing: -0.02em; }
.rows h3 a { display: inline-block; padding: 8px 0; text-decoration: underline; text-decoration-color: var(--color-mute); text-decoration-thickness: 1px; text-underline-offset: 5px; }
.rows h3 a:hover { text-decoration-color: currentColor; text-decoration-thickness: 2px; }
.rows p { max-width: 38em; font-size: 18px; line-height: 1.55; color: var(--color-body); }

.on { display: flex; flex-wrap: wrap; gap: 8px 28px; margin-top: 20px; font-size: 18px; }
.on a { padding: 10px 0; text-decoration: underline; text-underline-offset: 4px; }
</style>
