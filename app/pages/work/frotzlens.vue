<template>
  <CaseStudy slug="frotzlens">
    <p>A finished text adventure is one small file, called a story file. Its rooms are in there, and its objects, every word the game understands, and all of its code.</p>

    <p>Since the 1990s, the way to look inside has been Ztools, a pair of programs that print it all as text in a terminal. frotzlens does the same job in a browser tab. You drop a story file onto the page. Nothing is uploaded.</p>

    <StudyPicture slug="frotzlens" />

    <h2>Everything is a link</h2>

    <p>A printout can show you a routine, but it can’t show you who calls it. In frotzlens, every routine, object, string and word is a link, and each one lists what refers to it and what it refers to.</p>

    <p>If you have the debug file that the compiler made, frotzlens uses the names from the source. Routines, objects and variables appear as their author called them.</p>

    <h2>Match the old tools first</h2>

    <p>Before I built any of the screens, I made the output match Ztools exactly, byte for byte, on every story those tools read correctly. That’s how I knew I was reading the file the right way.</p>

    <p>They don’t read everything correctly. Ztools misreads the grammar of games made with PunyInform, a newer library. frotzlens gets those right, and it also reads the grammar tables of games written in ZIL.</p>

    <h2>Source code you can trust</h2>

    <p>frotzlens can turn an Inform story back into Inform 6 source. A decompiler’s output is easy to get nearly right, so this one checks its own work. It compiles the source again, in the browser, and compares the result with the story, routine by routine.</p>

    <p>On every test game, every routine comes back the same. With the debug file, the whole story comes back byte for byte.</p>

    <h2>A map without playing</h2>

    <p>The rooms and their exits are in the file, so frotzlens draws the map from them. A dead end or a one-way door shows up before you’ve played a turn.</p>

    <StudyPicture slug="frotzlens" extra="0" />

    <p>It’s for authors who’d like to see what the compiler made of their game, for archivists who need to know what a file is, and for players who are stuck.</p>

    <h2>What it doesn’t do</h2>

    <p>It can’t turn a ZIL game back into ZIL source yet. That comes next.</p>

    <p>Its reader for ZIL grammar was written for Infocom’s original format too. But I’ve only been able to test it on new games, because Infocom’s own files can’t go in a public repository.</p>

    <template #under-the-hood>
      <p>The reader is a TypeScript library with a typed model of the whole story file. The website and a command-line tool both use it. The command-line tool prints what Ztools prints, so old scripts keep working, and it can give the whole model as JSON.</p>

      <p>The tests hold the library to Ztools’ exact output for each sample game. Ztools has no license, so that output isn’t in the repository. Anyone can build the tools and make it again.</p>

      <p>A story file is read in a Web Worker. Every view has an address of its own, so you can send someone a link to a single routine.</p>

      <p>You can play the story beside its code. The player is walled off in a sandbox, so a hostile file can’t reach the rest of the site. A browser test opens a real story, visits every view and runs axe-core on each.</p>
    </template>
  </CaseStudy>
</template>
