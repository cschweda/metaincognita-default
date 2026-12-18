<template>
  <CaseStudy slug="frotzplay">
    <p>A text adventure is all words. That ought to make it a good game for someone who uses a screen reader.</p>

    <p>It only works if the page is built for listening. Each turn should be said once. The score shouldn’t be read again when it hasn’t changed. The place you type should never lose its focus. frotzplay is a player built around those things.</p>

    <StudyPicture slug="frotzplay" />

    <h2>The promises are written down</h2>

    <p>frotzplay has an accessibility contract. It’s a public list of what the player promises, and each promise names the WCAG rule it serves and the test that checks it. Here are a few:</p>

    <ul>
      <li><strong>Each turn is announced once,</strong> as one block, and never word by word.</li>
      <li><strong>The status line is announced only when it changes.</strong></li>
      <li><strong>The command line keeps the focus</strong> after every turn.</li>
      <li><strong>Every keyboard shortcut can be changed or turned off.</strong></li>
      <li><strong>A timed puzzle says so,</strong> and you can pause it or turn the timer off.</li>
    </ul>

    <p>A change that breaks one of them doesn’t ship. The tests run in three browser engines on every change. Before each release, I also go through a checklist by hand with NVDA, a free screen reader.</p>

    <h2>Easy on the eyes, too</h2>

    <p>The default theme is dark, and all of its text has a contrast of at least 7 to 1. There’s a light theme and a high-contrast one. You can change the font, the size of the text and its spacing.</p>

    <h2>A player that asks for little</h2>

    <p>frotzplay runs its games with its own interpreter, written in TypeScript. It needs no WebAssembly and never builds code as it runs. That lets it sit on a page with a strict security policy, the kind a careful website has.</p>

    <p>You can also take a game with you. Export makes one web page, with the player and the story inside, that plays from a double-click.</p>

    <h2>What it doesn’t do</h2>

    <p>It plays one kind of game: Z-machine story files, in versions 3, 4, 5 and 8. For everything else there’s Parchment, which Dannii Willis has maintained since 2008. frotzplay is new by comparison, and I think of it as Parchment’s sibling.</p>

    <p>The check by hand uses one screen reader. Other screen readers may behave differently.</p>

    <template #under-the-hood>
      <p>The interpreter is written from the Z-Machine Standards Document, and it runs one instruction at a time. It passes Czech and Praxix, two test suites written for Z-machine interpreters.</p>

      <p>I also checked it against an older interpreter, ZVM. Every sample story, played from its walkthrough, gives the same transcript in both, turn by turn. A saved game made in one is the same bytes as a save made in the other, and restores in both.</p>

      <p>Every session has a seed. The same seed and the same commands always play the same game. That’s what will let frotztrace, the debugger I’m building on it, step backwards.</p>

      <p>The player has 87 browser tests, with axe-core run in every state. The site has 38 more, run under the same security policy as the live site.</p>
    </template>
  </CaseStudy>
</template>
