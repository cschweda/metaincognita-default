<template>
  <CaseStudy slug="fugloy">
    <p>I learned to program on a TRS-80. Its games came as machine code: numbers, with no source and no comments. If you wanted to know how a game like Sea Dragon worked, you had to work it out from the numbers.</p>

    <p>A disassembler turns those numbers back into instructions a person can read. Fugløy is one, made for the TRS-80 Model I and Model III. It grew into a toolkit for taking old programs apart and keeping what you learn about them.</p>

    <StudyPicture slug="fugloy" />

    <h2>Prove the listing is right</h2>

    <p>A disassembly is a claim: this is what the program says. It’s easy to get one that looks right and isn’t. A table of text, read as instructions, still comes out as tidy nonsense.</p>

    <p>So Fugløy checks itself. Its output is source code that an assembler can build again, and the result has to match the original file, byte for byte. The tests do that for 83 real programs, for every instruction the processor has, and for the Model I’s own ROM.</p>

    <h2>Know the machine</h2>

    <p>General tools treat a program as a block of memory. TRS-80 programs weren’t that simple.</p>

    <ul>
      <li><strong>Games hid machine code inside BASIC programs,</strong> so that one load brought in both. Fugløy reads every line as BASIC, and a line that can’t be BASIC is machine code.</li>
      <li><strong>Many games copied themselves</strong> to another part of memory before they ran. Fugløy reads the code where it runs, not where the file put it.</li>
      <li><strong>The machine had its own addresses</strong> for the keyboard, the screen and the built-in routines. Fugløy names 634 of them, and each name cites a page of a published manual.</li>
    </ul>

    <h2>Explain every line</h2>

    <p>The workbench runs in a browser, with nothing to install. Four games that their authors released into the public domain are one click away.</p>

    <p>Click any line and the Explain tab says what it does, in plain English. It works from values it can prove, and it doesn’t guess. It also says why a programmer of the time would have written the line that way.</p>

    <p>Your own names and notes go into a plain text file, so they outlast the tool.</p>

    <h2>Run it, and learn from the run</h2>

    <p>Reading only finds the code you can reach by following the jumps. For the rest, Fugløy has an emulator, a TRS-80 in software. It runs the program and records what really executed, and the disassembler uses that record to find code it had missed.</p>

    <p>You can write programs too. Type Z80 assembly, press Run, and it runs on the emulated machine, with the current line lit as it goes.</p>

    <h2>What it doesn’t do</h2>

    <p>It doesn’t come with the TRS-80’s ROM, the software built into the machine. You bring your own. Without one, only programs that never call the ROM will run.</p>

    <p>It covers only the Model I and Model III, though the emulator also runs as a Model 4. A course in assembly for people who don’t program is planned.</p>

    <template #under-the-hood>
      <p>The core libraries have no dependencies and use nothing from Node or the browser. The same code runs in the command-line tool, the website and the tests.</p>

      <p>The disassembler works by recursive descent. It starts at the program’s real entry points and follows every jump and call, which keeps data out of the instructions. Where it suspects a jump table or a loader that moves the program, it proposes the fix and waits. It never applies one behind your back.</p>

      <p>The emulator’s processor passes ZEXDOC and ZEXALL, the standard tests for a Z80. It’s deterministic: the same inputs give the same run every time, so a recorded session repeats exactly.</p>

      <p>There’s also an MCP server. It lets an AI assistant load a program, run it, set breakpoints and write down what it finds, in the same file the disassembler reads.</p>
    </template>
  </CaseStudy>
</template>
