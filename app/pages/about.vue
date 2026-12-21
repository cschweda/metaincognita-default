<script setup lang="ts">
import { SITE } from '~/data/site'

usePageMeta({
  path: '/about',
  title: 'About Christopher Schweda',
  description: 'Christopher Schweda is a web developer and writer. Accessibility, Nuxt and Vue sites, small open-source tools, documentation and teaching.',
  type: 'profile'
})

useHead({ script: [{ type: 'application/ld+json', innerHTML: JSON.stringify(personJsonLd()) }] })

const selected = [
  { title: 'ICJIA Accessibility Audit', to: '/work/accessibility-audit', text: 'Upload a PDF, Word, PowerPoint or Excel file. Get a grade, and a list of what to fix. It has run more than 13,000 checks. Built at ICJIA.' },
  { title: 'ICJIA Accessibility Portal', to: '/work/accessibility-faqs', text: 'More than 100 questions about accessibility law and practice, answered for people who have other jobs to do. Written and built at ICJIA.' },
  { title: 'voicecap', to: '/work/voicecap', text: 'Runs a real screen reader through a whole website and keeps every word it says. Built at ICJIA.' },
  { title: 'Adult Redeploy Illinois', to: '/work/adult-redeploy', text: 'A state website I started in 2019 and rebuilt in 2026, without changing how it looked. Built at ICJIA.' },
  { title: 'VogelTronics', to: '/work/vogeltronics', text: 'A toy company that never existed. I wrote its history, then started building its toys. This is my MFA at work.' },
  { title: 'W1913', to: '/work/w1913', text: 'Webster’s 1913 dictionary, rebuilt for writers. Find a word by its meaning, its rhythm or who used it best.' },
  { title: 'Drafter', to: '/work/drafter', text: 'A free editor for screenplays and stage plays in plain text. The formatted pages build as you type.' },
  { title: 'Fugløy', to: '/work/fugloy', text: 'A workbench for taking apart programs for the TRS-80, the machine I learned on.' }
]

interface Shot { src: string, alt: string, w: number, h: number, full?: boolean }

// Photos and paper from KQ102, shown under its entry in the timeline.
const kq102: Shot[] = [
  { src: '/kq102/logo.jpg', alt: 'The KQ102 FM logo: blue letters on yellow, with red stripes.', w: 280, h: 75, full: true },
  { src: '/kq102/studio-board.jpg', alt: 'The KQ102 studio: a control board with rotary knobs, and a turntable beside it.', w: 185, h: 185 },
  { src: '/kq102/studio-rack.jpg', alt: 'A rack of broadcast equipment beside a wall of tape cartridges.', w: 181, h: 180 },
  { src: '/kq102/studio-turntable.jpg', alt: 'A turntable and a microphone in front of the control board.', w: 184, h: 185 },
  { src: '/kq102/rate-card.jpg', alt: 'A pink KQ102 FM rate card from Lewis and Clark Broadcasting in Canton, Missouri. It advertises a “Weekend Wipeout” of 125 thirty-second spots and has a map of the station’s coverage in Iowa, Missouri and Illinois.', w: 447, h: 288, full: true }
]

const timeline: { when: string, text: string, links?: Record<string, string>, shots?: Shot[], caption?: string }[] = [
  { when: 'Age 12', text: 'Started programming, on an Altair 8800 and a TRS-80.', links: { 'Altair 8800': 'https://en.wikipedia.org/wiki/Altair_8800', 'TRS-80': 'https://en.wikipedia.org/wiki/TRS-80' } },
  { when: 'The 1980s', text: 'Played 45s as a DJ at KQ102 (officially KQCA), a classic rock station in Canton, Missouri. I also worked at two college stations: WWQC at Quincy College (now Quincy University) and WVKC at Knox College. A radio station simulator is one of my projects in the works.', links: { 'KQCA': 'https://en.wikipedia.org/wiki/KRRY', 'WWQC': 'https://en.wikipedia.org/wiki/WQUB', 'Quincy University': 'https://www.quincy.edu/', 'WVKC': 'https://en.wikipedia.org/wiki/WVKC', 'Knox College': 'https://www.knox.edu/' }, shots: kq102, caption: 'KQ102: the logo, the studio and a rate card.' },
  { when: 'School', text: 'A BA in English from Knox College, an MA in English from Iowa State University, and an MFA in fiction from the University of Michigan.', links: { 'Knox College': 'https://www.knox.edu/', 'Iowa State University': 'https://www.iastate.edu/', 'University of Michigan': 'https://umich.edu/' } },
  { when: '1996', text: 'Lead technical writer at Clift Communications in Chicago, where I wrote user documentation for Motorola’s MicroTAC and StarTAC phones.', links: { MicroTAC: 'https://en.wikipedia.org/wiki/Motorola_MicroTAC', StarTAC: 'https://en.wikipedia.org/wiki/Motorola_StarTAC' } },
  { when: '1997', text: 'Joined the Illinois Criminal Justice Information Authority (ICJIA) as a technical writer and editor in its Information Systems Unit. Later became its web developer.' },
  { when: '2006', text: 'Became acting associate director of the Information Systems Unit, where I’d started. A little over a year of running it taught me that I’d rather write code than manage people who do. I also started teaching at DeVry University, and kept at it until 2017.', links: { 'DeVry University': 'https://www.devry.edu/' } },
  { when: '2007', text: 'Left to be production editor at DeVry University Press.' },
  { when: '2009', text: 'Returned to ICJIA as a web developer, responsible for more than 15 state websites and for making them accessible.' }
]

// Split an entry's text around the names it links, so each name can be an <a>.
function parts(t: { text: string, links?: Record<string, string> }) {
  const out: { text: string, href?: string }[] = []
  let rest = t.text
  const names = Object.keys(t.links ?? {}).sort((a, b) => t.text.indexOf(a) - t.text.indexOf(b))
  for (const name of names) {
    const i = rest.indexOf(name)
    if (i < 0) continue
    if (i) out.push({ text: rest.slice(0, i) })
    out.push({ text: name, href: t.links![name] })
    rest = rest.slice(i + name.length)
  }
  if (rest) out.push({ text: rest })
  return out
}

// The scans are small. Selecting one opens it at twice its size, in a dialog.
const viewer = ref<HTMLDialogElement | null>(null)
const big = ref<Shot | null>(null)
function enlarge(s: Shot) {
  big.value = s
  viewer.value?.showModal()
}
// A click on the backdrop lands on the dialog itself; a click on the picture does not.
function onViewerClick(e: MouseEvent) {
  if (e.target === viewer.value) viewer.value?.close()
}
</script>

<template>
  <main class="wrap">
    <header class="g12 head">
      <h1 class="col-span-12 page-title">Christopher Schweda</h1>
      <div class="col-span-12 lg:col-start-6 lg:col-span-7 copy intro">
        <p>
          I’ve worked for Illinois state government since 1997, first as a technical writer and
          then as a web developer. The one break was nearly two years as production editor at a
          university press. I also spent a little over a year
          as acting associate director of my agency’s Information Systems Unit. Before all that, I was a
          technical writer at Clift Communications in Chicago, where I wrote user documentation
          for Motorola cell phones. I also have an MFA in fiction from the University of Michigan.
        </p>
        <p v-if="SITE.availability" class="availability"><strong>{{ SITE.availability }}</strong></p>
        <p v-if="SITE.email"><a :href="`mailto:${SITE.email}`">{{ SITE.email }}</a></p>
      </div>
    </header>

    <section id="taught" class="g12 part" aria-labelledby="taught-h">
      <h2 id="taught-h" class="col-span-12 lg:col-span-4 part-title">The people who taught me</h2>
      <div class="col-span-12 lg:col-start-6 lg:col-span-7 copy">
        <p>I learned to write for a living, and then to code for one, because a few people were sure I could.</p>
        <p>
          <strong>Susan Clift</strong> ran Clift Communications, the Chicago firm Motorola hired to
          write its phone documentation. She hired me, she was brilliant, and she was a big
          booster of my writing. She was also the link between Clift Communications and Motorola,
          which is how I came to work with Rudy Krolopp.
        </p>
        <p>
          <strong>Rudy Krolopp</strong> was Motorola’s director of industrial design. We worked
          together on the documentation for the
          <ExtLink href="https://en.wikipedia.org/wiki/Motorola_MicroTAC">MicroTAC</ExtLink> and the
          <ExtLink href="https://en.wikipedia.org/wiki/Motorola_StarTAC">StarTAC</ExtLink>. What I know about
          cell phones, and about writing for the people who use them, I learned from Rudy’s stories
          about designing for Motorola. His focus was always on the user.
        </p>
        <p>
          For the StarTAC, Susan and Rudy wanted a manual that was breezy, almost jokey, and still accurate. One
          Friday afternoon, exhausted, I wrote this:
        </p>
        <blockquote>Okay, you’ve got a brand new phone with a bunch of nifty features. Now what?</blockquote>
        <p>
          Susan loved it. Rudy loved it. That one sentence set the tone for the entire manual.
          <NuxtLink to="/startac">See its opening pages</NuxtLink>,
          or read <ExtLink href="/startac.pdf">the whole manual (PDF, 96 pages, 3.6 MB)</ExtLink>.
        </p>
        <p>
          This was when a phone still came with a printed manual in the box. Ours was spiral-bound,
          and thick. Late in the project, somebody tried to pack one. It didn’t fit in
          the StarTAC’s box. So Susan and I spent a weekend at the Clift office making it smaller,
          without losing any of the detail about what the phone could do. By Monday, it fit.
        </p>
        <p>
          In 1997, I joined the Illinois Criminal Justice Information Authority as a technical
          writer and editor. My first boss there was <strong>Terrance Gough</strong>, who ran the Information
          Systems Unit. I wrote the documentation for two of the Authority’s police systems: the
          Police Information Management System (PIMS) and the Automated Law Enforcement
          Communications System (ALECS). I also traveled with colleagues to police departments
          across the state, to teach officers how to use them.
          Both are named in state law, in the
          <ExtLink href="https://ilga.gov/Legislation/PublicActs/View/094-0896">Illinois Public Safety Agency Network Act</ExtLink>.
        </p>
        <p>
          Then <strong>Candice Kane</strong>, who ran the agency, asked if I wanted to be its web
          developer. I knew nothing about web design. Literally nothing. Candice figured I was smart
          enough to learn quickly. She sent me to work with <strong>J. David Coldren</strong>, a former head of the
          Authority, at his new office at the University of Illinois at Chicago. I went there every
          day for two years. He taught me <ExtLink href="https://developer.mozilla.org/en-US/docs/Web/HTML">HTML</ExtLink>, <ExtLink href="https://developer.mozilla.org/en-US/docs/Web/CSS">CSS</ExtLink>,
          <ExtLink href="https://developer.mozilla.org/en-US/docs/Web/JavaScript">JavaScript</ExtLink>,
          <ExtLink href="https://www.adobe.com/products/coldfusion-family.html">ColdFusion</ExtLink> and
          <ExtLink href="https://www.php.net/">PHP</ExtLink>. The Authority
          had a tiny site then, all text. Together we built its first full website,
          <ExtLink href="https://web.archive.org/web/19981202015002/http://oicj.acsp.uic.edu/icjiadev/">launched in 1998</ExtLink>.
        </p>
        <p>
          We launched it twice. The first time was in August 1998, at the Illinois State Fair in
          Springfield. Everything went well until it started to rain. The tent flooded, and we had to shut off
          all of our computers. Then the giant inflatable McGruff the Crime Dog collapsed and fell
          on the side of the tent where the computers were. A few weeks later, we launched it again
          at one of the Authority’s quarterly meetings. That time, all went well.
        </p>
        <p>
          I’ve been the Authority’s web developer for most of the years since. In 2006, I became
          acting associate director of the unit where I’d started. In 2007, I left to be production
          editor at DeVry University Press. I came back to the Authority in 2009, and I’ve been
          there ever since. I also taught at DeVry, from 2006 to 2017.
        </p>
        <p>
          Today I look after more than 15 state websites. I build them, keep them up to date, and
          keep them accessible under <ExtLink href="https://www.w3.org/TR/WCAG21/">WCAG 2.1</ExtLink>. I still write the documentation. And I still work
          the way those people taught me: write for the reader, keep the user in mind, and
          learn the next thing by building something with it.
        </p>
      </div>
    </section>

    <section class="g12 part" aria-labelledby="help-h">
      <h2 id="help-h" class="col-span-12 lg:col-span-4 part-title">What I can help with</h2>
      <div class="col-span-12 lg:col-start-6 lg:col-span-7 copy">
        <ul>
          <li><strong>Accessibility.</strong> I check websites and documents against <ExtLink href="https://www.w3.org/TR/WCAG21/">WCAG 2.1 AA</ExtLink>, fix the websites, and explain what’s left in plain language.</li>
          <li><strong>Web development.</strong> New sites, and old ones that need to move to something current. Mostly <ExtLink href="https://nuxt.com/">Nuxt</ExtLink>, <ExtLink href="https://vuejs.org/">Vue</ExtLink>, <ExtLink href="https://astro.build/">Astro</ExtLink> and <ExtLink href="https://strapi.io/">Strapi</ExtLink>.</li>
          <li><strong>Small, useful tools.</strong> Software that does one job, asks for no account and keeps your files private.</li>
          <li><strong>Writing and teaching.</strong> Documentation, editing and training. I wrote user documentation for the <ExtLink href="https://en.wikipedia.org/wiki/Motorola_StarTAC">Motorola StarTAC</ExtLink>. I taught web development, technical writing and freshman composition at DeVry University for more than ten years.</li>
        </ul>
      </div>
    </section>

    <section id="selected" class="g12 part" aria-labelledby="selected-h">
      <h2 id="selected-h" class="col-span-12 lg:col-span-4 part-title">Selected projects</h2>
      <div class="col-span-12 lg:col-start-6 lg:col-span-7">
        <ul class="rows">
          <li v-for="s in selected" :key="s.title">
            <h3><NuxtLink :to="s.to">{{ s.title }}</NuxtLink></h3>
            <p>{{ s.text }}</p>
          </li>
        </ul>
        <p class="on"><NuxtLink to="/case-studies">All case studies</NuxtLink> <NuxtLink to="/#projects">All projects</NuxtLink></p>
      </div>
    </section>

    <section class="g12 part" aria-labelledby="how-h">
      <h2 id="how-h" class="col-span-12 lg:col-span-4 part-title">How I got here</h2>
      <dl class="col-span-12 lg:col-start-6 lg:col-span-7 rows timeline">
        <div v-for="t in timeline" :key="t.when">
          <dt>{{ t.when }}</dt>
          <dd><template v-for="(p, i) in parts(t)" :key="i"><ExtLink v-if="p.href" :href="p.href">{{ p.text }}</ExtLink><template v-else>{{ p.text }}</template></template>
            <figure v-if="t.shots" class="shots">
              <div>
                <button v-for="s in t.shots" :key="s.src" type="button" class="shot" :class="{ full: s.full }" @click="enlarge(s)">
                  <img :src="s.src" :alt="s.alt" :width="s.w" :height="s.h" loading="lazy" decoding="async">
                  <span class="sr-only"> Show it larger.</span>
                </button>
              </div>
              <figcaption v-if="t.caption">{{ t.caption }} Select a picture to see it larger.</figcaption>
            </figure>
          </dd>
        </div>
      </dl>
    </section>

    <section class="g12 part" aria-labelledby="years-h">
      <h2 id="years-h" class="col-span-12 lg:col-span-4 part-title">More than twenty-five years of web development</h2>
      <div class="col-span-12 lg:col-start-6 lg:col-span-7 copy">
        <p>
          I started with <ExtLink href="https://www.adobe.com/products/coldfusion-family.html">ColdFusion</ExtLink>. The site we launched in 1998 ran on a content management system
          that David Coldren and I wrote ourselves, front end and back. We wrote it in what was then Allaire
          ColdFusion, before Macromedia and then Adobe owned it. David was the visionary, and I was
          the coder. The content lived in a database,
          <ExtLink href="https://www.microsoft.com/en-us/microsoft-365/access">Microsoft Access</ExtLink> at first and then
          <ExtLink href="https://www.microsoft.com/en-us/sql-server">SQL Server</ExtLink>.
          You could change the design without touching the content. It was <ExtLink href="https://wordpress.org/">WordPress</ExtLink> before WordPress, which
          came out in 2003.
        </p>
        <p>
          This was before <ExtLink href="https://github.com/">GitHub</ExtLink>. Agencies around the country called to ask how we did it, and we
          always sent them the source code, on 3.5-inch floppies or USB keys. We did warn them that
          it only ran on ColdFusion. We kept upgrading it, and used it for many years. The Authority
          uses <ExtLink href="https://strapi.io/">Strapi</ExtLink> now.
        </p>
        <p>
          After ColdFusion came <ExtLink href="https://jquery.com/">jQuery</ExtLink>, then <ExtLink href="https://vuejs.org/">Vue</ExtLink> and
          <ExtLink href="https://nuxt.com/">Nuxt</ExtLink>, and now <ExtLink href="https://astro.build/">Astro</ExtLink>. I learned them by using them on working government websites.
        </p>
        <p>Moving old sites forward has taught me more than any one framework. The tools get replaced every few years. The content, the addresses and the people who rely on them stay, so that’s what I build around.</p>
        <p>Every case study here has a section called “Under the hood,” for anyone who’d like to see how the work was done.</p>
      </div>
    </section>

    <section class="g12 part" aria-labelledby="off-h">
      <h2 id="off-h" class="col-span-12 lg:col-span-4 part-title">What ties it together</h2>
      <div class="col-span-12 lg:col-start-6 lg:col-span-7 copy">
        <p>
          Curiosity, mostly. I started programming at 12, on an
          <ExtLink href="https://en.wikipedia.org/wiki/Altair_8800">Altair 8800</ExtLink> and a
          <ExtLink href="https://en.wikipedia.org/wiki/TRS-80">TRS-80</ExtLink>, because
          I wanted to know how the machines worked. I’ve been writing code ever since, for work
          and for myself, and I usually learn a new tool by building something real with it.
        </p>
        <p>
          The jobs have ranged widely. I’ve played records on the radio, written user
          documentation for Motorola phones, taught police officers to use new software, been
          production editor at a university press, run an information systems unit, and taught
          college classes for more than ten years. For most of that time I’ve also built and
          looked after government websites. Each job was something new to figure out, and then
          to explain to someone else.
        </p>
        <p>I like things that show you how they work, and I build mine that way:</p>
        <ul>
          <li>The <NuxtLink to="/work/accessibility-audit">document checker</NuxtLink> lists every problem behind the grade it gives, and publishes its own bugs.</li>
          <li>The casino games show the math behind the odds. For example, the slot machines tell you how often each symbol comes up.</li>
          <li><NuxtLink to="/work/fugloy">Fugløy</NuxtLink> takes a TRS-80 program apart and explains every line.</li>
          <li><NuxtLink to="/work/frotzlens">frotzlens</NuxtLink> opens a finished text adventure and shows the code inside.</li>
        </ul>
      </div>
    </section>

    <section class="g12 part" aria-labelledby="touch-h">
      <h2 id="touch-h" class="col-span-12 lg:col-span-4 part-title">Get in touch</h2>
      <div class="col-span-12 lg:col-start-6 lg:col-span-7 copy">
        <p>Have a project, a question or a TRS-80 story? Write to me.</p>
        <ul class="see contact">
          <li v-if="SITE.email"><a :href="`mailto:${SITE.email}`">{{ SITE.email }}</a></li>
          <li><ExtLink :href="SITE.linkedin">LinkedIn</ExtLink></li>
          <li><ExtLink :href="SITE.github">GitHub</ExtLink>, for my own code</li>
          <li><ExtLink :href="SITE.githubWork">ICJIA on GitHub</ExtLink>, for the code I wrote at work</li>
        </ul>
        <p><em>This is my own site. It doesn’t speak for ICJIA.</em></p>
      </div>
    </section>

    <!-- A photo, shown at twice its size. A native dialog: Esc closes it, and focus goes back to the photo. -->
    <dialog ref="viewer" class="viewer" aria-label="Larger picture" @click="onViewerClick" @close="big = null">
      <img v-if="big" :src="big.src" :alt="big.alt" :width="big.w * 2" :height="big.h * 2" :style="{ width: `min(${big.w * 2}px, calc(92vw - 34px))` }">
      <form method="dialog"><button class="viewer-close">Close</button></form>
    </dialog>
  </main>
</template>

<style scoped>
.head { padding-top: clamp(64px, 9vw, 128px); }
.intro { margin-top: clamp(32px, 5vw, 72px); font-size: clamp(20px, 1.8vw, 25px); line-height: 1.5; }

.part { margin-top: clamp(72px, 8vw, 120px); padding-top: 20px; border-top: 1px solid var(--color-paper); row-gap: 24px; }
.part-title { font-size: clamp(28px, 3vw, 44px); font-weight: 700; line-height: 1.05; letter-spacing: -0.03em; text-wrap: balance; }

.rows > * { padding: 18px 0; border-bottom: 1px solid var(--color-rule); }
.rows > :first-child { padding-top: 4px; }
.rows h3 { font-size: 24px; font-weight: 700; line-height: 1.2; letter-spacing: -0.02em; }
.rows h3 a { display: inline-block; padding: 8px 0; }
.rows h3 a { text-decoration: underline; text-decoration-color: var(--color-mute); text-decoration-thickness: 1px; text-underline-offset: 5px; }
.rows h3 a:hover { text-decoration-color: currentColor; text-decoration-thickness: 2px; }
.rows p, .rows dd { max-width: 38em; font-size: 18px; line-height: 1.55; color: var(--color-body); }

.timeline > div { display: grid; grid-template-columns: 104px minmax(0, 1fr); gap: 20px; }
.timeline dt { font-weight: 700; line-height: 1.75; color: var(--color-paper); }
.timeline dd { margin: 0; }
.timeline dd a { color: var(--color-paper); text-decoration: underline; text-underline-offset: 4px; text-decoration-color: var(--color-signal); }
.timeline dd a:hover { text-decoration-thickness: 2px; }
/* small scans, shown at their own size; each is a button that opens it at twice the size */
.shots { margin: 18px 0 0; }
.shots > div { display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; }
.shot { display: block; width: 100%; max-width: 185px; padding: 0; border: 0; background: none; cursor: zoom-in; }
.shot img { display: block; width: 100%; height: auto; border: 1px solid var(--color-rule); }
.shot:hover img { border-color: var(--color-mute); }
/* the logo and the rate card each take a row of their own */
.shot.full { grid-column: 1 / -1; justify-self: start; width: auto; max-width: 100%; }
.shot.full img { width: auto; max-width: 100%; }
@media (min-width: 640px) { .shots > div { grid-template-columns: repeat(3, minmax(0, 185px)); } }
.shots figcaption { margin-top: 10px; font-size: 15px; line-height: 1.5; color: var(--color-mute); }

.viewer { width: fit-content; max-width: min(92vw, 960px); max-height: 92vh; margin: auto; padding: 16px; overflow: auto; color: var(--color-paper); background: var(--color-plate); border: 1px solid var(--color-rule); }
.viewer::backdrop { background: rgb(0 0 0 / 0.8); }
.viewer img { display: block; max-width: none; height: auto; }
.viewer form { margin-top: 12px; text-align: right; }
.viewer-close { min-height: 44px; padding: 8px 18px; font-weight: 700; color: var(--color-paper); background: none; border: 1px solid var(--color-mute); cursor: pointer; }
.viewer-close:hover { border-color: var(--color-paper); }

.on { display: flex; flex-wrap: wrap; gap: 8px 28px; margin-top: 20px; font-size: 18px; }
.on a { padding: 10px 0; text-decoration: underline; text-underline-offset: 4px; }
/* a contact link can have a few words after it, on the same line */
.copy .see.contact a { display: inline-block; }
.copy .see.contact li { color: var(--color-body); }
</style>
