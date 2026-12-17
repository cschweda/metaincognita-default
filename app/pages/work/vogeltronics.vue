<template>
  <CaseStudy slug="vogeltronics">
    <p>I wanted to rebuild the electronic toys I grew up around. The real ones belong to somebody. So I invented a company that could have made them, and then I had to find out what happened to it.</p>

    <p>VogelTronics began in 1961 as the Vogel Novelty Company of Elk Grove Village, Illinois. It made cap guns, then dolls, then a talking rover. It was gone by 1984. None of this is true, and <a href="https://vogeltronics.com">all of it is written down</a>.</p>

    <StudyPicture slug="vogeltronics" />

    <h2>It started as a workaround</h2>

    <p>Nobody can own the rules of a game, but names and packaging are another matter. I needed a brand of my own. A logo would have done the job.</p>

    <p>But a brand needs a reason to exist. Somebody had to start this company, and somebody had to ruin it. That was Walter T. Vogel: cigar, tweed jacket, an opinion on everything. Once he started talking, I had a story and not a label.</p>

    <h2>Jokes with a spine</h2>

    <p>Every product fails in its own way. The Oracle, a fortune-telling ball, has one answer burned into its chip: “I WOULD BET ON IT.” The Whirlwind is a cordless vacuum, as long as you wear the 40-pound battery. Larry is a memory game that mutters “...told you” ten seconds after you switch him off.</p>

    <p>Larry is named after Walter’s brother.</p>

    <p>That’s how the whole history works. The toys are the jokes, and the family is the story. Walter’s wife leaves in 1968 with the manager of the fabric store a few doors down. The history barely stops for it. But the store stays in the background for the next twenty years. I won’t tell you what it’s doing in the last photograph.</p>

    <p>My MFA is in fiction, and this is where I use it. Say less. Trust the object. Let a plate of mushrooms do the work of a speech.</p>

    <h2>Then make it real</h2>

    <p>A story about toys ought to have toys in it.</p>

    <p><strong>Gridiron</strong> is the company’s 1977 football game, and <a href="https://gridiron.vogeltronics.com">you can play it</a>. One bright red light runs from five dimmer ones. It comes with an owner’s manual, written perfectly straight, including how to fit the 9-volt battery.</p>

    <p><strong>VogelVox</strong> is the voice. In the story, it’s a chip that learned to talk a year before anyone else’s. In your browser, it’s a working speech synthesizer, modeled on the kind that spoke in early arcade games. It builds each sound from scratch, with no recordings. <a href="https://vogelvox.vogeltronics.com">Type something and it will say it</a>, badly, in exactly the right way.</p>

    <p>The story sets the rules for the code. Gridiron II promised a forward pass that never worked, so when I build it, the pass won’t work. That isn’t a bug. It’s canon.</p>

    <h2>What isn’t finished</h2>

    <p>Most of the catalog. Rovacon, the talking rover, has a voice and a full set of plans, but no game yet. Larry and the Oracle are still boxes on a shelf.</p>

    <p>Walter would have shipped them anyway.</p>

    <template #under-the-hood>
      <p>VogelVox doesn’t play recordings, and it isn’t a modern voice with an old-radio filter on top. It’s a formant synthesizer: it makes a buzz, then shapes it with filters that stand in for the throat and mouth. It’s written in TypeScript with no libraries, and came to 9.7 KB in the browser.</p>

      <p>The flaws are built in where the old chips had them. The vowels snap to a coarse grid, the filters move in steps you can hear, and everything above a narrow range is missing. Clean any of that up and the charm goes with it.</p>

      <p>Gridiron has its own small secret. Every tackler’s move and every kick comes from one random number generator with a known starting point. Add <code>?seed=1977</code> to the address and you’ll play the same game every time. That’s handy for testing, and for settling arguments.</p>
    </template>
  </CaseStudy>
</template>
