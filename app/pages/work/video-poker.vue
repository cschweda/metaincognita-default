<template>
  <CaseStudy slug="video-poker">
    <p>Two video poker machines sit side by side in a casino. Same cabinet, same screen, same buttons. On one, a full house pays 9 coins and a flush pays 6. On the other, they pay 8 and 5.</p>

    <p>Played perfectly, the first machine returns 99.54 percent of the money put into it. The second returns 97.30 percent. Almost nobody notices the difference, though it’s printed on the screen.</p>

    <p>I built this trainer to teach the two skills that matter: reading the pay table, and knowing which cards to keep.</p>

    <StudyPicture slug="video-poker" />

    <h2>Every draw, counted</h2>

    <p>You’re dealt five cards and choose which to hold. There are 32 ways to do that. A trainer could look the answer up in a strategy chart.</p>

    <p>This one works it out. For each of the 32 choices, it goes through every set of cards you could draw, about 2.6 million draws in all, and adds up what each one would pay. The answer is exact. It isn’t a sample or an estimate.</p>

    <p>Because every draw is counted, it can show the best hold, and every other hold ranked beneath it. Change your mind about a card, and the chance of each result updates as you do.</p>

    <h2>The price of a mistake</h2>

    <p>When you hold the wrong cards, the trainer doesn’t only say so. It says what the choice cost you on average, to the cent: 19 cents, perhaps, for keeping an ace beside a pair of sevens.</p>

    <p>The cents add up over a session. At the end, you get the number of mistakes, the money left on the table, and the return you really played at.</p>

    <h2>Four other players</h2>

    <p>When a session ends, the same hands you were dealt are played again by four made-up players. Perfect Pat never makes a mistake. Almost Alice follows a short strategy that fits on a card. Gut-Feel Gary plays the way most people do. Superstitious Sam holds cards more or less at random.</p>

    <p>On the best Jacks or Better machine, Pat’s play returns 99.54 percent on average, Alice’s 99.46, Gary’s 92.6 and Sam’s 35. The gap between Pat and Gary is what learning the strategy is worth.</p>

    <h2>Why any of this mattered</h2>

    <p>Video poker is the one machine in a casino where a player could have an edge. On a few pay tables, perfect play returned slightly more than 100 percent. From the early 1990s, a small group of people made a living from that edge and the casinos’ reward programs. Then the casinos changed both. The project’s README tells that history.</p>

    <p>The trainer has six games. Jacks or Better comes with five pay tables, from the best to the worst, each labeled with its true return.</p>

    <h2>What it doesn’t do</h2>

    <p>Nothing is saved. Every visit starts a new session, so you can’t follow your progress from one week to the next.</p>

    <p>Alice, Gary and Sam use Jacks or Better strategy in every game, so in the other games they do worse than a real player who knew that game would.</p>

    <template #under-the-hood>
      <p>Counting 2.6 million draws takes real work, so it runs in a Web Worker, away from the screen. The cards deal and animate while the arithmetic finishes. If you draw before it’s done, your score is filled in when the answer arrives.</p>

      <p>The hands you play are shuffled with the browser’s cryptographic random numbers. The tests shuffle 50,000 times and check that every card is equally likely to land in every position.</p>

      <p>A separate page plays thousands of hands at a time to show how far luck can pull a session from the expected return. For speed it uses strategy tables there. I measured those tables against exact play over every possible deal, and they fall short by between 0.001 and 0.006 percentage points.</p>
    </template>
  </CaseStudy>
</template>
