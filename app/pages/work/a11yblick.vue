<template>
  <CaseStudy slug="a11yblick">
    <p>An accessibility monitor crawls a website on a schedule, tests every page and keeps score. An agency with many sites depends on one. The well-known monitors are commercial services, sold by subscription.</p>

    <p>a11yblick is my plan for a free one. It will be open source, and it will run on your own server, for one site or many.</p>

    <p>It isn’t built yet. The design is written and public, and the first phase of building comes next. This page is about the design. I’ll update it as the work lands.</p>

    <StudyPicture slug="a11yblick" />

    <h2>One score</h2>

    <p>a11yblick will report one number, and only one thing will move it: automated results for WCAG 2.1 Level A and AA. That’s the standard ADA Title II and Illinois law require.</p>

    <p>Best practices, the stricter AAA rules, SEO, readability and spelling can be reported. They will never raise or lower the score. There’s no blended index.</p>

    <p>The formula is short, and it’s published. Each page either passes or fails each WCAG rule that can be tested on it. The score is the passes, divided by the passes and failures together, across the whole site.</p>

    <p>A score of 100 will mean that no automated failures were found. It won’t mean the site conforms, and the software will never say that it does.</p>

    <h2>Two engines, one answer</h2>

    <p>Every page will be checked by two open-source rule engines. Alfa was developed by Siteimprove, so its rule numbers are the ones Siteimprove’s customers already know. axe-core, from Deque, is the most widely used engine there is.</p>

    <p>They don’t always agree. a11yblick won’t show two scores, and it won’t average them. If either engine finds a failure, it counts, and the issue says which engine found it.</p>

    <p>That could let one engine’s mistakes inflate the count. So each engine’s rules are first run against test pages published by a W3C group, which have known answers. A rule that fails pages it should pass is trusted less. What it finds alone goes to a person for review, and stays out of the score.</p>

    <h2>Never a false “fixed”</h2>

    <p>A monitor can report a fix that didn’t happen. The page timed out, or a firewall blocked the scanner, so the problem wasn’t seen and it dropped off the list.</p>

    <p>In a11yblick, an issue is fixed only when its pages were scanned again, successfully, and the problem is gone. A page that failed to load proves nothing. A firewall’s challenge page is never scored.</p>

    <h2>One fix, not four hundred</h2>

    <p>A mistake in a site’s template shows up on every page. a11yblick will group it into one issue, and rank it by how much the score would rise if it were fixed.</p>

    <p>Each issue will also be labeled as a content fix or a code fix. An editor can repair a missing image description. A broken menu needs a developer. The label sends the issue to the right person.</p>

    <h2>Answers I didn’t write</h2>

    <p>I learned from the <NuxtLink to="/work/accessibility-audit">document checker</NuxtLink> that a tool which grades other people’s work has to be graded itself. a11yblick will be tested three ways before anyone sees a score.</p>

    <ul>
      <li>The W3C group’s test pages, whose answers this project didn’t write.</li>
      <li>Real pages, recorded once and replayed offline, with each verdict checked by a person. It starts with 12 pages and grows to 50.</li>
      <li>Trap pages I build to catch my own logic, each with a twin that’s done right.</li>
    </ul>

    <p>Every score on those pages will be pinned in a ledger. If a change to the code moves one, the build stops until somebody writes down why.</p>

    <h2>What the first version won’t do</h2>

    <p>It will test pages at desktop size, in a light color scheme. It won’t log in to anything, and it won’t test whether a page works by keyboard. Those come later, and the software will say so on screen.</p>

    <p>It also can’t replace a person. Automated testing finds some accessibility barriers, not all of them.</p>

    <h2>How I’ll know it’s done</h2>

    <p>The design sets four tests for version 1.</p>

    <ul>
      <li>It monitors all of ICJIA’s sites for four weeks in a row, with nobody stepping in.</li>
      <li>It reports no false “fixed” in those four weeks.</li>
      <li>On the recorded pages, its findings are at least as trustworthy as the commercial tool’s, with every disagreement reviewed by hand.</li>
      <li>A second person installs it from the documentation alone.</li>
    </ul>

    <p><em>a11yblick is an independent project. It is not affiliated with, sponsored by or endorsed by Siteimprove A/S or Deque Systems, Inc.</em></p>

    <template #under-the-hood>
      <p>The plan is boring on purpose: one server, SQLite and Docker Compose. One person has to be able to run it. The maintenance budget is about four hours a month.</p>

      <p>The first phase builds no product. It runs both engines on recorded pages and measures whether their findings can be matched, element by element. To pass, the same page has to give identical results five times in a row, in a median time under ten seconds.</p>

      <p>Every scanned page runs its own JavaScript, in a browser, on your server. So the part that scans holds no keys. The browser’s sandbox stays on. Its only way out is a proxy that refuses private network addresses.</p>

      <p>The name is from the German “Blick,” a glance. It’s in the same family as zoneblick and v6blick.</p>
    </template>
  </CaseStudy>
</template>
