<script setup lang="ts">
// Bound, not typed in the template: Vue folds line breaks in template text into spaces.
const sample = `The tomatoes went last night. The kale didn’t notice.

::pull-quote
---
attribution: Garden notes
---
The kale didn’t notice.
::

There is always the kale.`
</script>

<template>
  <CaseStudy slug="textcroft">
    <p>Most websites keep their words in a database. The software that runs the site, a content management system or CMS, can read them. Nothing else can, not easily. If you want to leave, you have to get your own writing out first.</p>

    <p>Textcroft will keep each page in a text file instead. It’s a CMS I’m designing, free and open source. The design is written, the name is chosen, and nothing runs yet. This page says what I’ve decided and what I still have to prove.</p>

    <StudyPicture slug="textcroft" />

    <h2>Why I want it</h2>

    <p>Years ago I used a CMS that kept its content in files, and I liked it. I gave it up because of what it cost.</p>

    <p>Since then I’ve worked with the other kind: headless systems, which hold the content and leave the website to you. They’re flexible, and any site can use one. But there’s a database behind them, and the writing is inside it.</p>

    <p>I want both ideas in one place, at no charge. I’m also the first customer. I plan to run it on sites of my own, most likely the personal ones first.</p>

    <h2>The page is a file</h2>

    <p>An article is Markdown, plain text with a few marks for headings and links. Anything with more structure, such as a pull quote or a gallery, is a component, written into the text by name:</p>

    <CodeBlock label="An article with a pull quote, as Textcroft will save it">{{ sample }}</CodeBlock>

    <p>The file says “pull-quote” and nothing about how one looks. That’s up to the website. The first version will come with a renderer for Vue, which is what I use, but nothing in the file belongs to Vue. A site built with React could read the same page.</p>

    <p>Any text editor can open that. So can a search tool, a script, or whatever replaces Textcroft one day. Every published version is kept in Git, the system programmers use to track changes, so an old one can be read or brought back.</p>

    <h2>Or one small database</h2>

    <p>Files are the default. Some people would still rather have a database, so Textcroft will offer one: SQLite. It’s small and simple, the whole thing is a single file, and it’s fast enough for most blogs and text-based sites. It will hold the same text the files would, so a site can switch either way.</p>

    <p>That’s the only database it will have. The others need a server of their own, and doing without one is the point.</p>

    <h2>Nobody has to see the marks</h2>

    <p>Most people who edit a website don’t want to learn Markdown, and shouldn’t need to. They’ll get a visual editor, with a form for each component. The file underneath stays clean.</p>

    <p>Publishing will take effect right away. Some file-based systems rebuild the whole site for every correction, and the editor waits. Textcroft will serve the new version as soon as it’s saved.</p>

    <h2>Checked before it’s published</h2>

    <p>My work is mostly accessibility, and I’ve built <NuxtLink to="/work/accessibility-audit">tools</NuxtLink> that find problems after a page is public. The better time is before.</p>

    <p>So when somebody presses Publish, Textcroft will look for pictures with no description, headings that skip a level and tables with no header row, and stop until they’re fixed. An editor can overrule it, but has to say why. It won’t claim that a page which passes is accessible. Software can only check part of that.</p>

    <h2>The part that could sink it</h2>

    <p>A visual editor and a text file have to agree perfectly. Open a file, change one word, save it, and only that word should be different. If the editor quietly drops a table or a component it doesn’t recognize, it has destroyed somebody’s work.</p>

    <p>That’s the first thing I’ll build, before any sign-in page or menu. It has to pass thousands of generated documents, and files broken on purpose. If it can’t, the design says to stop and choose another format.</p>

    <h2>What it won’t do</h2>

    <p>It isn’t for every site. Files suit articles, pages and staff lists. They don’t suit orders, comments or anything that thousands of people write to at once.</p>

    <p>It will need a small server that stays on. Forms and translations will come after version 1.</p>

    <h2>How I’ll know it’s done</h2>

    <p>The design sets twelve tests for version 1. None is met, because there’s nothing to test. These are the ones I care about most:</p>

    <ul>
      <li>Saving a file twice changes nothing the second time.</li>
      <li>The server is killed 1,000 times in the middle of saving, and no saved work is lost.</li>
      <li>Somebody restores a site from its backup using only the instructions.</li>
      <li>Two real websites run on it for 60 days.</li>
    </ul>

    <p>A croft is a small farm, usually worked by the family that lives on it. That’s about the size I have in mind.</p>

    <template #under-the-hood>
      <p>By default there is one source of truth, the files. A SQLite index sits beside them so that lists can be filtered, sorted and searched quickly. Delete the index and it’s rebuilt from the files. Accounts, sessions and API tokens go in a second SQLite file, which never enters Git. Neither needs a database server.</p>

      <p>There will be two ways to read and write content, REST and GraphQL. Both are thin layers over one service, which holds the permissions and the publishing checks. One set of tests will run every case through both and compare the answers.</p>

      <p>The component syntax is MDC, from the Nuxt project. I left out the parts that only Vue understands. MDX, the best-known alternative, lets a page import code and run it. I’d rather a page stayed a document.</p>

      <p>Saving writes to a temporary file, then renames it over the old one, so a crash leaves the old version or the new one and never half of each. If two people edit the same page, the second to save sees both versions. Nothing is overwritten in silence.</p>

      <p>Drafts are kept out of Git, because a public repository would publish them early.</p>

      <p>The planned stack is Nuxt 4 with Nuxt UI, TipTap for the editor, GraphQL Yoga and SQLite, in TypeScript, running as one Node process. No code comes from another CMS.</p>
    </template>
  </CaseStudy>
</template>
