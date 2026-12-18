<template>
  <CaseStudy slug="w1913">
    <p>Most dictionaries tell you what a word means and send you on your way. The 1913 Webster’s stays to talk. It quotes Milton. It explains how <em>abandon</em> differs from <em>desert</em> and <em>forsake</em>. Writers have loved it for years.</p>

    <p>It’s also out of copyright, so it’s free all over the web, mostly as a search box and a block of text. I wanted one built for the way writers look for words. I made one.</p>

    <StudyPicture slug="w1913" />

    <h2>First, find the dictionary</h2>

    <p>The whole book exists as one enormous text file, nearly a million lines long, at Project Gutenberg. It has no labels. Nothing in it says “this is a definition” or “this is Shakespeare.” There’s only a habit of capital letters, blank lines and abbreviations.</p>

    <p>I taught a program the habits. It found 113,409 entries, and sorted each one into its parts: senses, word history, synonyms, quotations. If you put the entries back together, you get the original text exactly. A test checks that every time.</p>

    <h2>Which copy is really free?</h2>

    <p>There was an easier way. Another edition already had all the labels, but I couldn’t be sure it was free to reuse. I wrote to Project Gutenberg to ask. They said to use their public-domain file.</p>

    <p>So I used the other edition only as an answer key, to measure how well my program was doing. Not a word of it is on the site. Everything I publish comes from the public-domain text, and I’ve given my version away with no conditions at all.</p>

    <h2>Ask it like a writer</h2>

    <p>Once the dictionary was in pieces, it could answer better questions:</p>

    <StudyPicture slug="w1913" extra="0" />

    <ul>
      <li><strong>What’s the word for walking idly?</strong> <em>Saunter</em>, <em>stroll</em> and <em>stroam</em>.</li>
      <li><strong>I need something like “lofty,” with two syllables.</strong> <em>Haughty</em>. <em>Stately</em>.</li>
      <li><strong>How did the masters use it?</strong> There are nearly 44,000 quotations, and you can read them by author. Shakespeare has 6,449.</li>
      <li><strong>Would anyone have said this in 1913?</strong> Paste in a page, and it marks the words the book doesn’t know, such as <em>taxi</em> and <em>airplane</em>. Your page never leaves your browser.</li>
    </ul>

    <p>Two features aren’t useful at all, and they’re my favorites. One shows you each word’s neighbors, the way a printed page does. The other keeps a trail of where you’ve wandered. That’s how I’ve always used a dictionary: I look up one word and come back with six.</p>

    <h2>Admit what’s missing</h2>

    <p>The Gutenberg text isn’t perfect. Most of the Greek is gone, and so are the pronunciations.</p>

    <p>I got many of the sounds back from a school dictionary Webster’s published the same year, read from a scan. For others, the program guesses from the spelling, and the site says “a guess” beside them. I’d rather have a dictionary that tells you when it isn’t sure.</p>

    <p>There’s one modern addition. You can describe a thing in your own words, and a small language model looks for definitions that come close. In a test of 48 descriptions, it put a fitting word in the top ten for 38 of them. Ordinary search managed 21. The model only does the finding. Every definition you read is from 1913.</p>

    <template #under-the-hood>
      <p>Searching by meaning usually calls for a vector database. I wrote the search myself, in about 30 lines of TypeScript, because the dictionary doesn’t change and the server is small.</p>

      <p>A language model turns each of the 150,554 definitions into 384 numbers. Kept at full size, they’d take 221 MB. I keep two smaller copies instead: one with a single bit for each number, and one with a single byte.</p>

      <p>When you describe a word, the first pass compares only the bits. That’s the heart of it:</p>

      <CodeBlock label="TypeScript: the first pass">for (let w = 0; w &lt; W; w++) h += POP[bits[o++]! ^ qb[w]!]!;</CodeBlock>

      <p>It narrows 150,554 definitions to about 3,000. The second pass ranks those by their bytes. On my 48 test questions, the answers were the same as with the full-size numbers, and the comparison took about 10 milliseconds on a small shared server.</p>

      <p>The model runs on that server too, so your words aren’t sent to an AI company. Ordinary word search runs beside it, in SQLite.</p>
    </template>
  </CaseStudy>
</template>
