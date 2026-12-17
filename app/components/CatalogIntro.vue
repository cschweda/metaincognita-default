<script setup lang="ts">
import { zones, filterableItems } from '~/data/catalog'

// The catalog's own opening: the site's old headline, over everything but the accessibility tools.
</script>

<template>
  <section id="projects" class="wrap projects" aria-labelledby="projects-h">
    <div class="g12 top">
      <h2 id="projects-h" class="col-span-12 title">Built out of curiosity. <br><span class="signal">Given away.</span></h2>
      <ul class="col-span-12 md:col-span-4 lg:col-span-3 facts">
        <li>{{ filterableItems.length }} more projects in {{ zones.length - 1 }} sections</li>
        <li>All open source</li>
        <li>Free</li>
        <li>No sign-ups</li>
      </ul>
      <p class="col-span-12 md:col-start-6 md:col-span-7 lg:col-start-7 lg:col-span-6 lede">
        Tools for writing scripts, for taking apart TRS-80 programs, for putting your
        photos on the wall, and for watching the coffee brew, plus the everyday apps I
        wrote for work. The reborn catalog of VogelTronics, out of Elk Grove Village,
        Illinois. Casino simulations that show their math. frotz, Inc., for writing and
        playing 1980s-style text adventures on the Z-machine. And a 1971 slot car track.
      </p>
    </div>
  </section>
</template>

<style scoped>
.projects { margin-top: clamp(96px, 11vw, 160px); scroll-margin-top: 88px; }
.top { border-top: 1px solid var(--color-paper); padding-top: 28px; }
.title { font-size: clamp(44px, 7vw, 104px); font-weight: 700; line-height: 0.96; letter-spacing: -0.04em; }
.signal { color: var(--color-signal); }
.facts { margin-top: clamp(32px, 4vw, 56px); font-size: 15px; line-height: 1.6; color: var(--color-mute); }
.lede { margin-top: clamp(24px, 4vw, 56px); font-size: clamp(18px, 1.5vw, 21px); line-height: 1.45; color: var(--color-body); }
</style>
