<template>
  <CaseStudy slug="adult-redeploy">
    <p>Adult Redeploy Illinois is a state grant program. It pays for local services that keep people out of prison. I started building its website in 2019, and by 2026 the site had a problem that nobody could see.</p>

    <p>The software under it had reached the end of its life. It no longer got updates, and every page made a phone download code it never used. On Google’s Lighthouse test, the site scored 54 out of 100 for speed on mobile.</p>

    <StudyPicture slug="adult-redeploy" />

    <h2>Don’t make people learn it again</h2>

    <p>The site looked fine, and people knew their way around it. So I didn’t redesign it. I kept the look, the addresses and the content, and replaced everything underneath.</p>

    <p>The old site built each page in the visitor’s browser. The new one sends pages that are already finished: 290 of them, made ahead of time. The old version stayed in place until the new one was ready, and was kept so I could go back.</p>

    <h2>By the numbers</h2>

    <table>
      <thead>
        <tr><td></td><th scope="col">Before</th><th scope="col">After</th></tr>
      </thead>
      <tbody>
        <tr><th scope="row">Mobile speed score</th><td>54</td><td>94 to 98</td></tr>
      </tbody>
    </table>

    <p><em>Google Lighthouse tests, May 2026. The after figures cover the page types tested.</em></p>

    <p>Automated accessibility checks found no problems on the new pages.</p>

    <h2>Fast pages that stay current</h2>

    <p>Finished pages have a catch. When someone edits the site, the pages are out of date until they’re all made again.</p>

    <p>The people who run the program want to publish something, look at it, and fix it. So I had each page arrive finished and then quietly ask whether anything had changed. If it has, the new text fades in. Editors see their change the next time they load the page.</p>

    <h2>What I got wrong</h2>

    <p>In October, a new board member was added and didn’t appear on the site. The live updates covered news and meetings, but I hadn’t added them to the staff and board pages. A rebuild that should have caught it had never been switched on.</p>

    <p>I extended the updates to nearly every page an editor can change, and added a rebuild every night as a backstop. Now if one part misses something, another catches it.</p>

    <h2>Why it’s here</h2>

    <p>Most web work isn’t new. It’s looking after something people already depend on, and improving it without getting in their way. I’ve been doing that for this site, on and off, for seven years.</p>

    <template #under-the-hood>
      <p>Each page carries a short fingerprint of the content it was built from. When you open it, a small script asks the content system for the current version, makes the same fingerprint, and compares the two. If they match, nothing happens. If they don’t, it swaps in the new text.</p>

      <p>The same code draws the page when the site is built and when the text is swapped, so the two versions can’t look different. The part that turns Markdown into a page is only downloaded when something has changed, which for most visits is never.</p>

      <p>My favorite trick is the error page. If someone publishes an article and follows its link before the page exists, the “not found” page checks the content system, finds the article, and shows it.</p>

      <p>The site began in Vue 2 and Vuetify. It’s now Astro, Tailwind and a little Alpine.js.</p>
    </template>
  </CaseStudy>
</template>
