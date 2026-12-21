<script setup lang="ts">
import { zones, type Zone } from '~/data/catalog'

// The other page to hand out: everything that is not for work. The Workshop's own
// tools, then every section after it, whole. Only the Accessibility and Workshop cards
// carry an origin, and the Accessibility ones are all work.
const sections: Zone[] = zones
  .filter(z => z.id !== 'accessibility')
  .map(z => z.id === 'workshop'
    ? {
        ...z,
        sub: 'Software I wrote for my own use. Free, open source, no sign-ups, and your files stay yours.',
        items: z.items.filter(i => i.origin === 'personal')
      }
    : z)

usePageMeta({
  path: '/personal',
  title: 'Personal projects | Christopher Schweda',
  description: 'What Christopher Schweda builds on his own time: tools for writers, casino simulations that show their math, 1980s-style text adventures, an invented toy company and retro games. Free and open source.'
})
</script>

<template>
  <OriginPage
    group="personal"
    title="Built for the love of it. Given away."
    title-accent="Given away."
    unit="project"
    studies-note="What I was after, what I decided, and what isn’t finished or can’t be done."
    :sections="sections"
    :other="{ to: '/work', label: 'My work apps' }"
  >
    <p>
      None of this is for work. I built it on my own time, because something made me curious.
    </p>
    <p>
      Tools for writing scripts and looking up words. The catalog of VogelTronics, a toy
      company I invented. Casino simulations that show their math. frotz, Inc., for writing
      and playing 1980s-style text adventures. And a 1971 slot car track. All of it is free
      and open source, with no sign-ups.
    </p>
  </OriginPage>
</template>
