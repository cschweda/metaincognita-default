<template>
  <CaseStudy slug="holdem">
    <p>This is a table of No-Limit Texas Hold’em where you’re the only person. The other seats are filled from 27 computer opponents. No money is involved. It’s for learning the game by playing it.</p>

    <p>Paid poker trainers run from about $85 a year to $250. This one is free, and it has the tools they sell: a coach, live odds, a read on each opponent, and every hand to replay and study.</p>

    <p>The easy way to build a computer opponent today is to hand the job to an AI model. I didn’t. Every decision at this table is made by rules I wrote, running in your browser.</p>

    <StudyPicture slug="holdem" />

    <h2>Twenty-seven players, written by hand</h2>

    <p>Each opponent is a row of numbers: how often they play a hand, how often they raise, how often they bluff, how easily they lose their temper. Seven are made-up beginners with obvious faults, so you can learn to spot a type. Twenty are modeled on the styles of famous professionals, with the names scrambled.</p>

    <p>The numbers shape real choices. An opponent who plays 25 percent of hands plays the best 25 percent, not a random quarter. They look at their own cards and the board, and they bet differently from the last seat than from the first.</p>

    <p>I chose rules over a model mainly because I can explain them. When an opponent does something odd, I can find the line that did it.</p>

    <h2>A coach beside you</h2>

    <p>On your turn, a coach says what it would do and why: your chance of winning, the price of calling, the cards that would help. It never looks at the other players’ cards. It works from what you could know at a real table.</p>

    <p>A second panel reads the opponent who just bet, in plain words: “calls a lot.” You can ask for advice before you act, after you act, or not at all.</p>

    <p>Afterward, every hand is there to replay, with the coach’s note wherever it would have played differently.</p>

    <h2>Opponents that remember</h2>

    <p>In career mode, you start with $150 at the smallest table and move up as your money grows. The opponents get tougher at each level.</p>

    <p>They also keep notes on you. Fold too often to a big raise, and the regulars start raising you more. Old notes fade, so they keep up with you as you improve.</p>

    <h2>Live from the booth</h2>

    <p>If you’ve watched the World Series of Poker on television, you know its two voices. Lon McEachern calls the action, and Norman Chad supplies the jokes. I’ve always loved them, so the simulator has a TV mode in their honor.</p>

    <p>Switch it on and every player’s cards turn face up, as they do on a broadcast. Two made-up commentators, Mon LeEachern and Chorman Nad, call your hand as you play it. Mon gives the straight account, and his analysis follows the board as it happens: when the flop comes down in one suit, he says so, and counts the cards that would finish your draw. Chorman has the ex-wife jokes, the puns and the opinions, and Mon sighs and goes back to the poker.</p>

    <StudyPicture slug="holdem" extra="0" />

    <p>There are about 850 lines between them, and the two answer each other. The commentary is text only. None of it is the real Lon or Norman, and none of it is their words. It’s a fan’s tribute, written with affection for both.</p>

    <h2>Can a cheap trick beat it?</h2>

    <p>Hand-written opponents have a classic weakness. Find one dumb strategy they can’t handle, such as betting everything on every hand, and you win forever while learning nothing.</p>

    <p>The tests include players who do exactly that. Nine crude strategies each play thousands of hands against a table of the professional-style opponents. The test fails if any of them comes out comfortably ahead. When I change how the opponents think, that test tells me if I’ve opened a hole.</p>

    <h2>What isn’t finished</h2>

    <p>The opponents are good practice, but they aren’t solvers. They don’t play the mathematically perfect game that professional training software aims for. The README lists the weaknesses that reviews have found and that I’ve left in, such as folding the big blind too often against small raises when several players are in the hand.</p>

    <p>Hands export in the format PokerStars uses, which poker tracking programs read. I haven’t tested the export in one of those programs.</p>

    <template #under-the-hood>
      <p>The game is a static Nuxt app with no server. Each opponent’s decision is made by one function. Its file, with the simulators that test it, is about 2,200 lines of TypeScript. The function takes the opponent’s numbers, cards, position and the bet it faces, and returns fold, check, call or raise.</p>

      <p>Before the flop, a hand is looked up in a ranked list of the 169 starting hands, and position shifts the cutoff. After the flop, the opponent’s numbers set how often it bets or bluffs in that spot, and a random roll decides this time. That’s why the same spot doesn’t always play the same way.</p>

      <p>Your chance of winning comes from dealing out the rest of the hand 1,000 times against random cards.</p>

      <p>There are 1,806 tests. A simulator deals thousands of hands and compares how each opponent actually played with the numbers it was given. I tuned the numbers until the two matched.</p>

      <StudyPicture slug="holdem" extra="1" />
    </template>
  </CaseStudy>
</template>
