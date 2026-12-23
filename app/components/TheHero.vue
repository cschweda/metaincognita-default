<script setup lang="ts">
import { SITE } from '~/data/site'
import { zones, allItems } from '~/data/catalog'

// The opening: the switch to Work and Personal, the site's headline, what is on it in figures, who made it and how to
// reach them. It carries the #projects anchor, so "Projects" lands on the top of the page.
</script>

<template>
  <section id="projects" class="wrap top" aria-labelledby="hero-h">
    <div class="g12 hero">
      <OriginSwitch class="col-span-12" current="all" />
      <p class="col-span-12 who">{{ SITE.name }}</p>
      <h1 id="hero-h" class="col-span-12 h1">
        Built out of curiosity. <br><span class="signal">Given away.</span>
      </h1>

      <div class="col-span-12 md:col-span-4 lg:col-span-3 side">
        <ul class="facts">
          <li>{{ allItems.length }} projects in {{ zones.length }} sections</li>
          <li>All open source</li>
          <li>Free</li>
          <li>No sign-ups</li>
        </ul>
        <ul class="ways">
          <li>Web developer and writer</li>
          <li><NuxtLink to="/about">About me</NuxtLink></li>
          <li v-if="SITE.email"><a :href="`mailto:${SITE.email}`">Email me</a></li>
        </ul>
      </div>

      <div class="col-span-12 md:col-start-6 md:col-span-7 lg:col-start-7 lg:col-span-6 lede">
        <p>
          I’ve worked for Illinois state government since 1997, first as a technical writer and
          then as a web developer, apart from nearly two years at a university press. Most of my work now is
          making sure websites meet the WCAG accessibility guidelines. Where no tool did the job,
          I built my own: custom tools that check websites and documents, and say in plain words
          what to fix. The rest is whatever made me curious.
        </p>
        <p>
          Tools for writing scripts, for taking apart TRS-80 programs, for putting your
          photos on the wall, and for watching the coffee brew, plus the everyday apps I
          wrote for work. The catalog of VogelTronics, a toy company from Elk Grove Village,
          Illinois, that I invented. Casino simulations that show their math. frotz, Inc., for writing and playing
          1980s-style text adventures. And a 1971 slot car track.
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* a link to #projects stops at the very top, clear of the bar */
.top { scroll-margin-top: 88px; }
.hero { padding-top: clamp(28px, 3.4vw, 48px); }

.who { margin-top: clamp(32px, 4vw, 60px); font-size: clamp(20px, 1.9vw, 28px); font-weight: 700; letter-spacing: -0.02em; }

.h1 {
  margin: clamp(16px, 2vw, 28px) 0 0;
  font-size: clamp(44px, 8.2vw, 124px);
  font-weight: 700;
  line-height: 0.94;
  letter-spacing: -0.045em;
}
.signal { color: var(--color-signal); }

.side {
  margin-top: clamp(32px, 5vw, 64px);
  font-size: 17px;
  line-height: 1.6;
  color: var(--color-mute);
}
.facts li:first-child { font-weight: 700; color: var(--color-paper); }
.ways { margin-top: 20px; padding-top: 12px; border-top: 1px solid var(--color-rule); }
.ways a { display: inline-block; padding: 9px 0; color: var(--color-paper); text-decoration: underline; text-underline-offset: 4px; }

.lede {
  margin-top: clamp(24px, 5vw, 64px);
  font-size: clamp(18px, 1.5vw, 21px);
  line-height: 1.45;
  color: var(--color-body);
}
.lede p + p { margin-top: 1em; }
</style>
