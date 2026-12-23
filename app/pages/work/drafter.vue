<script setup lang="ts">
// Bound, not typed in the template: Vue folds line breaks in template text into spaces.
const sample = `INT. KITCHEN - NIGHT

MARGARET sits at the table, not eating.

MARGARET
(quietly)
You said you’d call.`
</script>

<template>
  <CaseStudy slug="drafter">
    <p>A script page has rules. A character’s name sits near the middle, the speech runs in a narrow column under it, and a page comes to about a minute on screen. Software keeps those rules for you. Most of it costs money, wants an account, or keeps your script on its own servers.</p>

    <p>I write plays and screenplays. I wanted an app that asked for none of that, so I made Drafter. It’s free, it has no sign-in, and the script never leaves your device.</p>

    <StudyPicture slug="drafter" />

    <h2>The script is a text file</h2>

    <p>Drafter is built on Fountain, a way of writing a script in plain text, created by John August and Stu Maschwitz. You type it the way you’d type a note:</p>

    <CodeBlock label="Fountain: the start of a scene">{{ sample }}</CodeBlock>

    <p>You write on the left. On the right, the pages build as you type, set out the way readers, agents and productions expect. I borrowed the two facing panes from Inform 7, a tool for writing text adventures.</p>

    <p>The file is yours. Any text editor can open it, and it will still open in fifty years. No lapsed license can lock you out of your own work.</p>

    <h2>For hands that know another way</h2>

    <p>Many screenwriters learned on Final Draft, where Enter and Tab take you from a name to a speech to the next scene. I didn’t want them to have to learn Fountain’s marks first.</p>

    <p>So Drafter has a second way to type, called Classic Mode. It works with Enter and Tab, and it hides the marks. The file underneath is still Fountain, and one click switches back. Drafter also opens and saves Final Draft files, so you can trade scripts with anyone who uses it.</p>

    <StudyPicture slug="drafter" extra="0" />

    <h2>More than pages</h2>

    <p>Beside the script are tabs for an outline, scene cards and statistics. The cards lay the story out by act, one scene to a card, in the colors you’ve given the scenes.</p>

    <StudyPicture slug="drafter" extra="1" />

    <h2>Nothing leaves your device</h2>

    <p>Writers worry about a script getting out before it’s ready. Drafter has no accounts, no database and nowhere to upload a script to. The website is a set of files that sends the app to your browser. After that, everything happens on your device, and it works offline.</p>

    <p>A promise like that should be checked. A privacy audit ran a writing session on the live site, in three browser engines, with every request recorded. A made-up phrase was typed into the script. It appeared in none of the requests.</p>

    <p>The audit did find one leak. When you reported a problem, the text of your report could reach the visit counter. It was fixed the same day.</p>

    <h2>Open a file from anyone</h2>

    <p>Scripts get passed around, so Drafter has to open files from strangers. It’s tested against 298 files that are broken or hostile on purpose. Each one has to end one of two ways: opened with its text, or refused with a plain message. Nothing may crash, run code or fetch anything.</p>

    <p>Three more audits set one team of AI agents to attack the app and a second to check and fix what it found. The findings and the fixes are published with the code.</p>

    <h2>What it doesn’t do</h2>

    <p>There’s no AI in Drafter. Nothing reads your script to suggest a line or to learn from it.</p>

    <p>It can’t import a PDF yet, it has no television templates, and two people can’t write in one script at the same time. There are desktop apps for Windows and Linux, but no Mac download so far. On a Mac you use the website, or build the app yourself.</p>

    <template #under-the-hood>
      <p>Every time you type a letter, Drafter reads the whole script again. Fountain is simple to read, so even a long script takes too little time to notice. The colors, the outline and the list of problems all come from that one reading, so they always agree.</p>

      <p>The parser loses nothing. Print what it read and you get the same text back, spaces and mistakes included. Tests generate thousands of random scripts to check that, and to check that Classic Mode never writes anything you couldn’t have typed by hand.</p>

      <p>Putting a script on pages takes longer. That happens in a Web Worker, 50 milliseconds after you stop typing, so it never holds up the keys.</p>

      <p>The engine is written from scratch, from public specifications. No code comes from another screenwriting app or Fountain library, and audits check that too.</p>

      <p>As of version 0.29.1 there are 9,408 unit and property tests, and 1,575 browser tests that each run in five browser setups. They run on every proposed change.</p>
    </template>
  </CaseStudy>
</template>
