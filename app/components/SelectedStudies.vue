<script setup lang="ts">
import { caseStudies } from '~/data/caseStudies'

// Four to follow the accessibility tools: a11yblick, the accessibility monitor, now
// running, then a long-running work site, then the two personal ones. The other
// accessibility case studies are linked from their own cards.
const SLUGS = ['a11yblick', 'adult-redeploy', 'w1913', 'vogeltronics']
const studies = SLUGS.map(slug => caseStudies.find(s => s.slug === slug)!)
</script>

<template>
  <section id="case-studies" class="wrap studies" aria-labelledby="case-studies-h">
    <div class="top">
      <h2 id="case-studies-h" class="title">Selected case studies</h2>
      <NuxtLink class="all" to="/case-studies">All {{ caseStudies.length }} case studies</NuxtLink>
    </div>
    <ul class="g12 grid">
      <li v-for="s in studies" :key="s.slug" class="col-span-12 md:col-span-6 lg:col-span-3 study">
        <img v-if="s.image" :class="{ wide: s.image.width / s.image.height > 1.75 }" :src="s.image.src" alt="" :width="s.image.width" :height="s.image.height" loading="lazy" decoding="async">
        <h3><NuxtLink :to="`/work/${s.slug}`">{{ s.title }}</NuxtLink></h3>
        <p>{{ s.summary }}</p>
        <p class="project">{{ s.project }}</p>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.studies { margin-top: clamp(96px, 11vw, 160px); }
.top {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px 28px;
  border-top: 1px solid var(--color-paper);
  padding-top: 20px;
}
.title { font-size: clamp(32px, 3.6vw, 52px); font-weight: 700; line-height: 1.05; letter-spacing: -0.035em; }
.all { padding: 10px 0; font-size: 17px; text-decoration: underline; text-underline-offset: 4px; }
.grid { margin-top: 48px; row-gap: 56px; }

.study { position: relative; }
.study img { display: block; width: 100%; aspect-ratio: 8 / 5; object-fit: cover; object-position: top; background: var(--color-plate); }
/* A picture much wider than the frame (a social card) is shown whole, not cropped at the sides. */
.study img.wide { object-fit: contain; object-position: center; }
.study h3 { margin-top: 20px; font-size: clamp(22px, 1.9vw, 26px); font-weight: 700; line-height: 1.1; letter-spacing: -0.02em; }
.study p { margin-top: 10px; font-size: 16px; line-height: 1.5; color: var(--color-body); }
.study .project { font-size: 14px; color: var(--color-mute); }
/* the title's link is the whole card */
.study a::after { content: ""; position: absolute; inset: 0; }
.study a:focus-visible { outline: none; }
.study:has(a:focus-visible) { outline: 2px solid var(--color-signal); outline-offset: 6px; }
.study a { text-decoration: underline; text-decoration-color: var(--color-mute); text-decoration-thickness: 1px; text-underline-offset: 5px; }
.study:hover a { text-decoration-color: currentColor; text-decoration-thickness: 2px; }
</style>
