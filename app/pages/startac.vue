<script setup lang="ts">
usePageMeta({
  path: '/startac',
  title: 'The StarTAC manual',
  description: 'The opening pages of the 1997 Motorola StarTAC 3000 User’s Guide, written at Clift Communications, with the whole manual as a PDF.',
  type: 'article'
})

// Pictures of pages of text say nothing to a screen reader, so each page is also set
// out as text beside its picture. Paragraphs are the manual's own; a `head` is a line
// the manual sets in bold.
interface Para { head?: string, text: string }
const around: { n: number, title: string, alt: string, words: Para[] }[] = [
  {
    n: 1,
    title: 'Page 1: Welcome',
    alt: 'Page 1 of the StarTAC 3000 User’s Guide, headed Welcome. Its text follows.',
    words: [
      { text: 'Thank you for choosing Motorola—a global leader in communications technology.' },
      { text: 'All Motorola cellular phones are designed and manufactured in the United States to meet Motorola’s exacting specifications and world-class quality standards. During development, our laboratory testing team took the durable StarTAC™ phone through its paces. They cooked it, steamed it, shook it, shocked it, dusted it, and dropped it—and the phone still worked! We’re confident that the StarTAC phone you purchased will meet your own exacting standards.' },
      { text: 'Enjoy your new StarTAC wearable phone!' }
    ]
  },
  {
    n: 3,
    title: 'Page 3: the rest of the overview',
    alt: 'Page 3 of the StarTAC 3000 User’s Guide, with a cartoon of a smiling woman holding a StarTAC phone. Its text follows.',
    words: [
      { head: 'The Basics (begins on page 22)', text: 'What do all those buttons and lights mean? How do I make my first phone call? We’ll teach you “The Basics” in this section and get you up and running with your new StarTAC™ phone.' },
      { head: 'Using Memory (begins on page 36)', text: 'Spend a little time with “Using Memory” and we’ll show you how to make the most of your phone’s built-in Phone Book. Plus learn how to dial numbers with the touch of a button.' },
      { head: 'The Works (begins on page 42)', text: 'When you’re ready to get into the more advanced features your StarTAC 3000 phone has to offer, just turn to “The Works.” Learn about everything from navigating the Feature Menu to viewing your Caller IDs*.' },
      { text: 'So relax! Let us show you what your StarTAC 3000 phone can do!' },
      { text: '* Contact your Service Provider for availability.' }
    ]
  }
]
</script>

<template>
  <main class="wrap">
    <header class="g12 head">
      <h1 class="col-span-12 page-title">The StarTAC manual</h1>
      <div class="col-span-12 lg:col-start-6 lg:col-span-7 copy intro">
        <p>
          In 1996 and 1997, I was lead technical writer at Clift Communications, the Chicago firm
          Motorola hired to write its phone documentation. I wrote user documentation for the
          StarTAC. These are the opening pages of the StarTAC 3000 User’s Guide, from 1997.
        </p>
      </div>
    </header>

    <section class="g12 part" aria-labelledby="opening-h">
      <h2 id="opening-h" class="col-span-12 part-title">The overview page</h2>
      <div class="col-span-12 g12 page">
        <figure class="col-span-12 md:col-span-6 lg:col-span-5 sheet">
          <img
            src="/startac/page-2.webp"
            alt="Page 2 of the StarTAC 3000 User’s Guide, headed Manual Overview, with a cartoon of a worried man scratching his head and holding a phone. Its text follows."
            width="850"
            height="1200"
            decoding="async"
          >
        </figure>
        <div class="col-span-12 md:col-span-6 lg:col-start-7 lg:col-span-6 copy">
          <p>
            Susan Clift ran the firm. Rudy Krolopp was Motorola’s director of industrial design.
            They wanted a manual that was breezy, almost jokey, and still accurate. One Friday
            afternoon, exhausted, I wrote this:
          </p>
          <blockquote>Okay, you’ve got a brand new phone with a bunch of nifty features. Now what?</blockquote>
          <p>Susan loved it. Rudy loved it. That one sentence set the tone for the entire manual, and it opens the overview.</p>
          <div class="words">
            <h3>Page 2 as text</h3>
            <p><strong>Manual Overview</strong></p>
            <p>
              Okay, you’ve got a brand new phone with a bunch of nifty features. Now what? Afraid
              you’ll press the wrong key? Or forget a feature or two? Don’t sweat it!
            </p>
            <p>
              We’ve designed this User’s Guide to take you step-by-step through each feature of
              your new StarTAC™ 3000 phone. We’ll show you what key to press and what happens when
              you press it. Follow along, chapter-by-chapter, and you’ll find it’s as easy as 1-2-3.
            </p>
            <p>Here’s just a sampling of what you’ll learn in each chapter:</p>
            <p>
              <strong>Introduction (begins on page 6)</strong><br>
              Let us introduce you to this miracle of miniaturization. In the “Introduction” we’ll
              show you some exciting things about your new StarTAC 3000 wearable cellular phone.
            </p>
            <p>
              <strong>Getting Started (begins on page 14)</strong><br>
              First things first. We’ll explain what came with your phone and show you how to
              install and charge your battery so that you can get started with “The Basics” in the
              next section.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section class="g12 part" aria-labelledby="around-h">
      <h2 id="around-h" class="col-span-12 part-title">The pages around it</h2>
      <div v-for="p in around" :key="p.n" class="col-span-12 g12 page">
        <figure class="col-span-12 md:col-span-6 lg:col-span-5 sheet">
          <img
            :src="`/startac/page-${p.n}.webp`"
            :alt="p.alt"
            width="850"
            height="1200"
            decoding="async"
          >
        </figure>
        <div class="col-span-12 md:col-span-6 lg:col-start-7 lg:col-span-6 copy">
          <div class="words first">
            <h3>{{ p.title }}</h3>
            <p v-for="(w, i) in p.words" :key="i">
              <template v-if="w.head"><strong>{{ w.head }}</strong><br></template>{{ w.text }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <section class="g12 part" aria-labelledby="whole-h">
      <h2 id="whole-h" class="col-span-12 lg:col-span-4 part-title">The whole manual</h2>
      <div class="col-span-12 lg:col-start-6 lg:col-span-7 copy">
        <p><a href="/startac.pdf">The StarTAC 3000 User’s Guide (PDF, 96 pages, 3.6 MB)</a></p>
        <p>
          This is the original 1997 file, so it isn’t tagged for screen readers. That’s why the
          pages above are also set out as text.
        </p>
        <p>
          More about Clift, Rudy Krolopp and what came next is on the
          <NuxtLink to="/about">About page</NuxtLink>.
        </p>
      </div>
    </section>
  </main>
</template>

<style scoped>
.head { padding-top: clamp(64px, 9vw, 128px); }
.intro { margin-top: clamp(32px, 5vw, 72px); font-size: clamp(20px, 1.8vw, 25px); line-height: 1.5; }

.part { margin-top: clamp(72px, 8vw, 120px); padding-top: 20px; border-top: 1px solid var(--color-paper); row-gap: 24px; }
.part-title { font-size: clamp(28px, 3vw, 44px); font-weight: 700; line-height: 1.05; letter-spacing: -0.03em; text-wrap: balance; }

.page { margin-top: clamp(16px, 3vw, 40px); row-gap: 28px; align-items: start; }
.page + .page { margin-top: clamp(56px, 7vw, 96px); padding-top: clamp(40px, 5vw, 64px); border-top: 1px solid var(--color-rule); }

/* The page itself: white paper on the dark site, so it gets a hairline edge. */
.sheet { margin: 0; }
.sheet img { display: block; width: 100%; height: auto; max-width: 460px; border: 1px solid var(--color-rule); background: #fff; }

.words { margin-top: 40px; padding-top: 20px; border-top: 1px solid var(--color-rule); }
.words.first { margin-top: 0; padding-top: 0; border-top: 0; }
.words p + p { margin-top: 14px; }
.words h3 { margin-bottom: 12px; font-size: 15px; font-weight: 700; color: var(--color-mute); }
</style>
