<script setup lang="ts">
import { SITE } from '~/data/site'

// The opening: who this is, what they do, and how to reach them.
</script>

<template>
  <section id="intro" class="wrap" aria-labelledby="hero-h">
    <div class="g12 hero">
      <p class="col-span-12 who">{{ SITE.name }}</p>
      <h1 id="hero-h" class="col-span-12 h1">
        I write code. <br><span class="signal">And fiction.</span>
      </h1>

      <ul class="col-span-12 md:col-span-4 lg:col-span-3 ways">
        <li>Web developer and writer</li>
        <li><NuxtLink to="/about">About me</NuxtLink></li>
        <li v-if="SITE.email"><a :href="`mailto:${SITE.email}`">Email me</a></li>
      </ul>

      <p class="col-span-12 md:col-start-6 md:col-span-7 lg:col-start-7 lg:col-span-6 lede">
        I’ve worked for Illinois state government since 1997, first as a technical writer and
        then as a web developer, apart from nearly two years at a university press. Most of my work now is accessibility: tools
        that check websites and documents, and plain answers about what to fix. The rest is
        whatever made me curious.
      </p>
    </div>
  </section>
</template>

<style scoped>
.hero { padding-top: clamp(48px, 7vw, 104px); }

.who { font-size: clamp(20px, 1.9vw, 28px); font-weight: 700; letter-spacing: -0.02em; }

.h1 {
  margin: clamp(16px, 2vw, 28px) 0 0;
  font-size: clamp(52px, 9.4vw, 140px);
  font-weight: 700;
  line-height: 0.94;
  letter-spacing: -0.045em;
}
.signal { color: var(--color-signal); }

.ways {
  margin-top: clamp(32px, 5vw, 64px);
  font-size: 17px;
  line-height: 1.6;
  color: var(--color-mute);
}
.ways a { display: inline-block; padding: 9px 0; color: var(--color-paper); text-decoration: underline; text-underline-offset: 4px; }

.lede {
  margin-top: clamp(24px, 5vw, 64px);
  font-size: clamp(18px, 1.5vw, 21px);
  line-height: 1.45;
  color: var(--color-body);
}
</style>
