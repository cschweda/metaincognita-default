<script setup lang="ts">
import { zones, type Zone } from '~/data/catalog'

// One page to hand out: everything written for work at ICJIA. The accessibility tools,
// whole, then the Workshop's work tools under a sign of their own. It reads the home
// page's catalog, so a tool marked `origin: 'work'` there appears here.
const workshop = zones.find(z => z.id === 'workshop')!
const sections: Zone[] = [
  zones.find(z => z.id === 'accessibility')!,
  {
    ...workshop,
    sign: 'Everyday tools',
    nav: 'Everyday tools',
    title: 'Tools for the everyday work.',
    titleAccent: 'Tools',
    sub: 'What I wrote for the day-to-day work of running a state agency’s websites: an accessible Markdown editor, share previews, smaller images, and checks on IPv6 and DNS. Free and open source.',
    items: workshop.items.filter(i => i.origin === 'work')
  }
]

usePageMeta({
  path: '/work',
  title: 'Work apps | Christopher Schweda',
  description: 'The apps Christopher Schweda built at the Illinois Criminal Justice Information Authority: accessibility tools and everyday tools, free and open source, with their case studies.'
})
</script>

<template>
  <OriginPage
    group="work"
    title="Built for work. Open source."
    title-accent="Open source."
    unit="app"
    studies-note="What I was after, what I decided, and what each one can’t do. Two are about agency websites that have no card above."
    :sections="sections"
    :other="{ to: '/personal', label: 'My personal projects' }"
  >
    <p>
      Everything on this page I built at the Illinois Criminal Justice Information Authority
      (ICJIA), where I am a web developer.
    </p>
    <p>
      The accessibility tools come first. They find accessibility problems in websites and
      documents, and explain them to the people who have to fix them. After them are the
      tools I wrote for the agency’s everyday web work. All of it is free and open source,
      so any other agency can use it.
    </p>
  </OriginPage>
</template>
