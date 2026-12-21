<template>
  <CaseStudy slug="a11yblick">
    <p>An accessibility monitor crawls a website on a schedule, tests every page and keeps score. An agency with many sites depends on one. The well-known monitors are commercial services, sold by subscription.</p>

    <p>a11yblick is a free one. It’s open source, and it runs on your own server, for one site or many.</p>

    <p>Everything planned for version 1 is built, and it’s running. The first server, <a href="https://app.a11yblick.com" target="_blank" rel="noopener">app.a11yblick.com</a>, monitors six of ICJIA’s websites. On December 21, 2026, its latest scores covered 4,408 pages. Anyone can open its summary, below. The detail is for staff who sign in.</p>

    <p>Version 1.0 isn’t tagged yet. The tests that decide that are at the end of this page. <a href="https://a11yblick.com" target="_blank" rel="noopener">a11yblick.com</a> has sample reports from a real scan.</p>

    <StudyPicture slug="a11yblick" />

    <h2>One score</h2>

    <p>a11yblick reports one number, and only one thing moves it: automated results for WCAG 2.1 Level A and AA. That’s the standard ADA Title II and Illinois law require.</p>

    <p>Best practices, the stricter AAA rules, SEO, readability and spelling aren’t in version 1. When they come, they will be reported apart, and they will never raise or lower the score. There’s no blended index.</p>

    <p>The formula is short, and it’s published. Each page either passes or fails each WCAG rule that can be tested on it. The score is the passes, divided by the passes and failures together, across the whole site.</p>

    <p>A score of 100 means that no automated failures were found. It doesn’t mean the site conforms, and the software never says that it does.</p>

    <p>A site gets a score only when every one of its pages was read. An early build scored a site 100 after reading 3 of its 35 pages, because the scanner had been restarted in the middle of the scan. Now that site says “Not scored,” with the reason for each page.</p>

    <h2>Two engines, one answer</h2>

    <p>Every page is checked by two open-source rule engines. Alfa was developed by Siteimprove, so its rule numbers are the ones Siteimprove’s customers already know. axe-core, from Deque, is the most widely used engine there is.</p>

    <p>They don’t always agree. a11yblick doesn’t average them. If either engine finds a failure, it counts, and the issue says which engine found it.</p>

    <p>Each engine’s own figure is shown beside the score, as a fraction. On the demonstration site the score is 77.2: 112 of 145 checks passed. Alfa alone gives 70.8 and axe-core alone 74.8. The score is higher than both because the engines test different rules, so together they settle more checks, and the same 33 failures weigh less among them.</p>

    <StudyPicture slug="a11yblick" extra="0" />

    <p>That could let one engine’s mistakes inflate the count. So each engine’s rules are run against test pages published by a W3C group, which have known answers. A rule that fails pages it should pass is trusted less. What it finds alone goes to a person for review, and stays out of the score.</p>

    <h2>Never a false “fixed”</h2>

    <p>A monitor can report a fix that didn’t happen. The page timed out, or a firewall blocked the scanner, so the problem wasn’t seen and it dropped off the list.</p>

    <p>In a11yblick, an issue is fixed only when its pages were scanned again, successfully, and the problem is gone. A page that failed to load proves nothing. A firewall’s challenge page is never scored.</p>

    <h2>One fix, not four hundred</h2>

    <p>A mistake in a site’s template shows up on every page. a11yblick groups it into one issue, and ranks it by how much the score would rise if it were fixed.</p>

    <p>Each issue is also labeled as a content fix or a code fix. An editor can repair a missing image description. A broken menu needs a developer. The label sends the issue to the right person.</p>

    <h2>Answers I didn’t write</h2>

    <p>I learned from the <NuxtLink to="/work/accessibility-audit">document checker</NuxtLink> that a tool which grades other people’s work has to be graded itself. a11yblick is tested three ways.</p>

    <ul>
      <li>The W3C group’s test pages, whose answers this project didn’t write.</li>
      <li>Real pages, recorded once and replayed offline. Twelve are recorded, and each gave identical results five times in a row. A person hasn’t yet checked their verdicts; that comes before version 1.0, and the set grows to 50.</li>
      <li>Trap pages I built to catch my own logic, each with a twin that’s done right. All 24 hold.</li>
    </ul>

    <p>Every score on those pages is pinned in a ledger. If a change to the code moves one, the build stops until somebody writes down why.</p>

    <h2>What the first version won’t do</h2>

    <p>It tests pages at desktop size, in a light color scheme. It doesn’t log in to anything, and it doesn’t test whether a page works by keyboard. Those come later, and the software says so on screen.</p>

    <p>It also can’t replace a person. Automated testing finds some accessibility barriers, not all of them.</p>

    <h2>How I’ll know it’s done</h2>

    <p>The design sets four tests for version 1. None is met yet. The first three need four weeks of monitoring, which began in December 2026. Nobody but me has read the install guide.</p>

    <ul>
      <li>It monitors all of ICJIA’s sites for four weeks in a row, with nobody stepping in.</li>
      <li>It reports no false “fixed” in those four weeks.</li>
      <li>On the recorded pages, its findings are at least as trustworthy as the commercial tool’s, with every disagreement reviewed by hand.</li>
      <li>A second person installs it from the documentation alone.</li>
    </ul>

    <p><em>a11yblick is an independent project. It is not affiliated with, sponsored by or endorsed by Siteimprove A/S or Deque Systems, Inc.</em></p>

    <template #under-the-hood>
      <p>The stack is boring on purpose: one server, SQLite and Docker Compose. One person has to be able to run it. The maintenance budget is about four hours a month.</p>

      <p>The first phase built no product. It ran both engines on recorded pages and measured whether their findings could be matched, element by element. To pass, the same page had to give identical results five times in a row, in a median time under ten seconds. All 12 pages did, in a median of 3.5 seconds.</p>

      <p>Every scanned page runs its own JavaScript, in a browser, on your server. So the part that scans holds no keys. The browser’s sandbox stays on. Its only way out is a proxy that refuses private network addresses.</p>

      <p>The code is attacked by a red team and repaired by a blue team in each week it changes, and every finding is published. The first audit, on December 20, 2026, found nothing critical or high. It found two medium and seven low problems, and all nine are fixed or mitigated.</p>

      <p>The name is from the German “Blick,” a glance. It’s in the same family as zoneblick and v6blick.</p>
    </template>
  </CaseStudy>
</template>
