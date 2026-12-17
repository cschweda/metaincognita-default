<template>
  <CaseStudy slug="accessibility-faqs">
    <p>Most people who have to follow accessibility rules never asked to learn them. They write reports, run programs or manage a budget. Then someone tells them their PDF failed a check.</p>

    <p>Their questions aren’t legal ones. Do I have to do anything about this? Who’s going to notice? Can’t we buy something that fixes it?</p>

    <p>I wrote the answers, and built the site they live on.</p>

    <StudyPicture slug="accessibility-faqs" />

    <h2>Start with the real question</h2>

    <p>The portal answers more than 100 questions, in the words people use:</p>

    <ul>
      <li>I’m already overloaded. How am I supposed to add accessibility to my workload?</li>
      <li>What do I do with an old PDF: fix it, remove it, archive it, or leave it?</li>
      <li>Can we claim “undue burden” if fixing something is too hard or too expensive?</li>
      <li>Why should I trust this FAQ?</li>
    </ul>

    <p>Separate starting points cover writers, web developers, managers and executives, because each has a different job to do. There’s a glossary, a search and a version to print.</p>

    <h2>Don’t trust the author</h2>

    <p>I’m not a lawyer, and the site says so. That’s why it doesn’t ask anyone to take my word for it.</p>

    <p>Answers about the law link to the source: the federal rule, the Illinois standards or the guidelines both rely on. There were 427 of those links at the last full review. The headline on the page explaining all this is “Don’t trust the author. Check the sources.”</p>

    <h2>Keep it true</h2>

    <p>Accessibility guidance goes out of date quickly. In April 2026, the federal government moved its main deadline back a year, to April 26, 2027.</p>

    <p>So the FAQ is never finished. It had seven full reviews between May and December 2026, each one dated in public. The latest set out to find fault. It changed 78 answers, some of them because I had claimed more than the rules say.</p>

    <h2>One subject, two tools</h2>

    <p>The FAQ explains the rules. The <NuxtLink to="/work/accessibility-audit">document checker</NuxtLink> tells you whether your file meets them. I built both, because a failing grade isn’t much use until someone explains what to do about it.</p>

    <template #under-the-hood>
      <p>The whole FAQ is one Markdown file, so editing an answer is editing text. A date tag beside a question, such as <code>{updated:2026-12-05}</code>, becomes an “Updated” label on the page. After 21 days, the label takes itself down.</p>

      <p>The numbers on the trust page aren’t typed in. When the site is built, code walks through the parsed document, counts the headings that end in a question mark, and sorts the links by the agency they point to. The counts can’t drift from the text, because they come from it.</p>

      <p>The review dates are guarded too. If the list of reviews and the date on the FAQ disagree, a test fails.</p>
    </template>
  </CaseStudy>
</template>
