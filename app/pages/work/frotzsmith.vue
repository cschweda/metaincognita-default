<template>
  <CaseStudy slug="frotzsmith">
    <p>A text adventure is a game made of words. You type GO NORTH or OPEN MAILBOX, and the game answers in prose. Infocom sold them for the home computers of the 1980s, and people still write them.</p>

    <p>My favorite language for writing them is Inform 6. I wanted a place on the web made for it, where I could write a game, build it and play the result right away. I made frotzsmith, mostly for myself.</p>

    <StudyPicture slug="frotzsmith" />

    <h2>The compiler comes to you</h2>

    <p>The Inform 6 compiler is an ordinary program, written in C. I rebuilt it as WebAssembly, which lets it run inside a browser tab. You press Compile, and the game is playing on the right, beside its source.</p>

    <p>Nothing is sent to a server. Your source and your game stay in your browser. If the build fails, each error is a link to the line that caused it.</p>

    <p>There’s a second language too. ZIL is what Infocom’s own authors wrote in. Its modern compiler, ZILF, runs in the browser the same way. It’s a much bigger download, so you only get it when you open the ZIL page.</p>

    <h2>Play it, then keep the proof</h2>

    <p>A text adventure breaks easily. You fix the cellar and the attic stops working.</p>

    <p>So frotzsmith records every command you type as you play. One click turns that into a test script, and the script can be played back without you. The Skein goes a step further. You mark a stretch of play as correct, and after every build frotzsmith plays it again and shows in red what changed.</p>

    <p>A map draws itself as you explore. When the game is done, you can export it as a single web page that needs nothing else to play.</p>

    <h2>No connection needed</h2>

    <p>After your first visit, the whole workshop is kept on your device. It opens, compiles Inform 6 and plays with no connection at all. A new version never takes over by itself. frotzsmith tells you one is ready, and waits for you to reload.</p>

    <h2>What isn’t finished</h2>

    <p>Inform 6 support is in beta, and ZIL support is an alpha, which is earlier still. Projects with several source files are planned, and so is an online library of extensions.</p>

    <p>Three security reviews have looked for ways a shared project could do harm. The second found two serious ones. A game file could carry JavaScript in through one of the older players, and a project could swap out a library file for every later game. Both were fixed. One weakness is left: the older players still need a looser security policy than I’d like. Retiring them is how that gets fixed.</p>

    <template #under-the-hood>
      <p>Both compilers run in Web Workers, so a build never freezes the page. If a worker can’t start, the compile falls back to the main thread.</p>

      <p>ZILF is a .NET program. It’s built to .NET WebAssembly, and it downloads and warms up in the background when the ZIL page opens. A compile then takes about five seconds.</p>

      <p>Test scripts play in a second, hidden interpreter, in a worker of its own. It sits behind a small interface, so the engine can be replaced without touching the tests.</p>

      <p>Every push runs the unit tests, a type check, a full build, and an accessibility check with axe-core that allows no violations.</p>
    </template>
  </CaseStudy>
</template>
