# Metaincognita game design standard

**Version 2.0, 2026-12-26.** How to build a new casino game so that it looks, works and teaches like the others. This is the only copy; other repositories should link here.

It replaces `METAINCOGNITA-GUIDELINES-v1.2.md` (in blackjack, roulette and slots) for look, layout, money, sound, trophies and share pictures. The older document is still good on engine architecture and on writing a README. Where the two disagree, this one wins.

**Fastest start:** copy `metaincognita-horserace` for a video game or `metaincognita-blackjack` for a table game, then work down the [checklist](#12-checklist).

## Contents

1. Which kind of game is it?
2. What never changes
3. The frame: top bar and bottom bar
4. Video games
5. Table games
6. Pages every game has
7. Money
8. Honesty rules
9. Sound
10. Trophies
11. Share picture, README, search and security
12. Checklist
13. Where to copy from

## 1. Which kind of game is it?

| | **Video game** | **Table game** |
|---|---|---|
| Examples | Slots, Video Poker, Flameout, PachinkoParlor, Two-Bit Downs | Blackjack, Craps, Hold'em, Roulette |
| In a casino | A machine you sit at alone, or a mechanical attraction | A dealer, a layout, other players |
| Mood | Gaudy, funny, loud: the Strip at its silliest | Serious: a good table in a quiet room |
| The page | A painted room fills it | Near-black, no picture |
| Lettering | Bungee signs | Plain system type |
| Color | Many, saturated | One accent, plus felt, walnut and gold |
| Movement | Lights, fountains, crowds, celebrations | Cards, dice, chips and the ball. Nothing else |
| Jokes | In names, signs and characters | In the companions' lines only |
| Teaching | X-ray switch, lab, short lessons | Advisor on every decision, analysis, drills, lab |

If a game could be either, ask whether the player makes decisions that change the odds. If they do, and there is a dealer, it is a table game.

## 2. What never changes

- **Pretend money.** No account, no server, no tracking. Everything is saved in the player's own browser. The bottom bar says "Play money only — bankrolls are fictitious".
- **The real odds are on show**, and they come from the code that plays the game.
- **Dark mode only.** The page is dark before any stylesheet loads: `bodyAttrs: { style: 'background-color: #0a0a0a' }`.
- **Same tools:** Nuxt 4 with `ssr: false` and `netlify_static`, Vue 3, Nuxt UI 4, Tailwind 4, Pinia, strict TypeScript, Vitest, pnpm, Node 22.
- **Plain English.** Short sentences. No jargon without a glossary entry. Say "you're down $4", not "net −4.00 u".
- **Accessible.** WCAG 2.1 AA with no axe violations, everything reachable by keyboard, color never the only signal, and `prefers-reduced-motion` obeyed.
- **Works at 320 px wide** with no sideways scrolling.

## 3. The frame: top bar and bottom bar

Identical in both families. Copy the markup from `app/layouts/default.vue`; don't restyle it.

```
┌──────────────────────────────────────────────────────────┐
│ [⇥ METAINCOGNITA] │ ← Rooms          (Game on) (Crowd on)│  36 px
├──────────────────────────────────────────────────────────┤
│                                                          │
│                 main: the only thing that scrolls        │
│                                                          │
├──────────────────────────────────────────────────────────┤
│ Rooms Race Lab Learn Story History Trophies   Play money…│  36 px
└──────────────────────────────────────────────────────────┘
```

| Part | Rule |
|---|---|
| Both bars | `h-9`, `bg-neutral-900`, `border-neutral-800`, `text-xs`. Links `text-neutral-400`; the current page `text-amber-400` |
| `AppHubLink` | First on the left, on every page, gold in every game. Same tab, never confirms. Its label contains the word METAINCOGNITA exactly as shown |
| Way back | Beside it, on every page but the first: an arrow and the name of the setup page. On the setup page, the game's name with one word in amber |
| `SoundSwitches` | Far right: **Game** and **Crowd**. Icons alone below 640 px |
| Bottom links | In this order, leaving out what a game doesn't have: Setup · Play · Lab · Learn · Story/Analysis · History · Trophies/Drills |
| Bottom right | The play-money line, `v1.2.3` in monospace, GitHub icon. These give way first on small screens |
| Page | `h-dvh flex flex-col`; `main` is `relative flex-1 min-h-0 overflow-y-auto` and returns to its top when the page changes |

`app.config.ts`: `neutral: 'slate'`, and `primary` is the game's accent. Video games use `amber`.

| Table game | Accent |
|---|---|
| Blackjack | amber |
| Craps | emerald |
| Hold'em | green |
| Roulette | rose |

## 4. Video games

### Type

| Use | Font |
|---|---|
| Signs, headings, big buttons, money | **Bungee**, `/fonts/Bungee-Regular.woff2` |
| Prices, scores, announcers: anything a machine would light up | **Orbitron** 700 |
| Old things: 1970s to 1990s signs, story titles | **Shrikhand**, as `var(--font-sign)` |
| Everything you read | system-ui, at least 14 px, 16 to 18 px in lessons |

Fonts are files in `public/fonts`. Never load them from another site.

### The sign

The first page opens with a sign, centered: a rounded board with a thick border, a dotted row of bulbs inside it, the name of the game, and one line saying what you do. ("Five toy horses. Pick the first two. 25¢ a pair.")

- Neon: Bungee, gold gradient, dark purple board, pink border, cyan bulbs. *(slots)*
- Vintage: Shrikhand, cream-gold on red, brass border, a few dead bulbs. *(horserace)*

### Rooms

- **At least three rooms**, each a full picture and not a color swap: a sky or wall, a middle distance, a floor, and one light source. Good subjects are Las Vegas excess: canals, pyramids, neon, fake skylines, carpets nobody would choose.
- A room changes the **look, names and jokes only**. Odds, pays and timing are the same in all of them, and the page says so.
- Players can move rooms in mid-session. Money and bets go with them.
- Draw them in code: canvas for things that move, SVG or CSS for the rest. A fixed seed keeps the "random" details in place. Paint the still parts once and keep them.
- Each room has a **trim** color, `--trim`, for borders, headings and glow.
- **Panels sit on the picture**: `#12060cf2`, 14 to 18 px corners, white text. Never put text straight on a busy background.
- Prefer original names. Refer to real casinos and products only in the Story, with sources.

### Movement

- The room moves a little when nothing is happening, and a lot on a win.
- The celebration matches the win. Getting back less than you bet is a loss: say so and play the quiet sound.
- 60 frames a second. Stop drawing when the tab is hidden.
- With reduced motion: no flashing, no drifting, and the result still arrives in a few plain steps.

### Colors in use

| | |
|---|---|
| Money | `#ffe27a` |
| Lit prices | `#ffb84a` |
| Main button | `linear-gradient(#d8332e, #a50f26)`, border `#ffd98a`, white Bungee, 28 px corners or rounder |
| Selected choice | border `#ffe27a`, background `#3a2708` |
| X-ray and good news | `#9af0c0` |
| Losses | `#ffb3a6` |
| Trophy page | `#07323a`, cards `#0a3a43`, earned `#0f5563`, tier in `#ffe27a` |

Lab, Learn and History are calmer: `neutral-950`, cards `#171717` with a `#404040` border, amber headings.

## 5. Table games

### The room

- `bg-neutral-950`. No picture, no pattern, no signs, no bulbs.
- System type throughout. Every number in Fira Code or the system monospace.
- One accent for the title's first word, the selected choice and the main button. Gold for the hub link and the felt's trim.

### The table

| Token | Value | For |
|---|---|---|
| `--felt-green` | `#0a5c36` | the cloth |
| `--felt-green-light` | `#0d7a48` | its lit center: `radial-gradient(ellipse at center, #0d7a48, #0a5c36 50%, #074a2b)` |
| `--rail-walnut`, `-dark` | `#5c3a1e`, `#3d2713` | the rail |
| `--accent-gold` | `#d4a847` | lines and lettering on the felt |
| `--accent-cream` | `#f5f0e1` | text on the felt |
| Chips | white `#f0f0f0`, red `#dc2626`, green `#16a34a`, black `#1a1a1a`, purple `#7c3aed`, orange `#ea580c` | |

Shadows are soft and there is one light, from above. Cards, dice, chips and the wheel look like the real things.

### The setup page

- Title centered: `text-4xl font-bold`, first word in the accent, the rest `text-neutral-300`, one quiet line under it.
- Choices in cards: `rounded-xl`, `border-neutral-800`, `bg-neutral-900/80`. The selected card has an accent border and a faint accent fill.
- Each rule set shows its house edge on its card.

### At the table

- Your money stays in view.
- The advisor can be on, graded afterwards, or off.
- Each decision shows what it cost against the best play, in money.
- When a round ends, the result is said where your eyes already are.
- A sketch of the real procedure (who acts, when bets lock) comes from a cited rulebook in `docs/`.

## 6. Pages every game has

| Page | Video | Table | What it is for |
|---|---|---|---|
| Setup `/` | ✓ | ✓ | Pick and start. **Two columns from 1000 px: choices left, a sticky start panel right.** One column below that, with the start panel first. The defaults are ready to play. A session in progress offers "Back to the game" before "Start over" |
| Game | ✓ | ✓ | Game and controls on one 1280 × 800 screen, main button included, with the X-ray on. On a phone, the controls come straight after the game |
| Lab `/lab` | ✓ | ✓ | Runs the real engine by the thousand. Ends in one sentence that says what happened, then the table, then a picture |
| Learn `/learn` | ✓ | ✓ | Short lessons that compute live from the engine, and a glossary |
| Story `/story` | ✓ | in Learn | The true history, with links to every source. Legends are called legends |
| History `/history` | ✓ | ✓ | What you did, a line of your money, and cut against luck |
| Trophies `/trophies` | ✓ | optional | See section 10 |
| Analysis, Drills | | ✓ | Your repeated mistakes, and practice on them |

Lab runs happen in slices of about 14 ms, or in a worker, with a percentage on the button. The page never freezes.

## 7. Money

It should always be plain that you are playing for money, even though it isn't real.

1. **Bring and goal.** Setup says what you have and asks what you want to leave with. "Just practice" is always a choice.
2. **Chance of making it beside chance of going broke**, for two or three ways of playing. Found by playing thousands of sessions with the real engine.
3. **The money bar** at the top of the game: what you have (largest), progress to the goal with a mark at what you brought, up or down, and **Go home**.
4. **Reaching the goal** says so and offers going home first, "Keep playing" second.
5. **Going home** shows what you brought and left with, then splits the difference into the house's cut and your luck.
6. **Moving** to another machine, room or table never costs you your money or asks you to start over.
7. Money is held in whole units (cents, quarters or credits). Never in fractions.

## 8. Honesty rules

- The result is drawn **when bets close**, by the browser's cryptographic random numbers. Animation is made to fit it afterwards.
- Nothing on screen gives the result away early, and nothing pretends a loss was close when it wasn't.
- Closing the page in mid-round doesn't undo the draw. It is settled when you return.
- Never suggest that betting more, playing longer or chasing a loss helps.
- "Due", "hot" and "cold" appear only to be tested.
- Every number on screen is computed or cited. Estimates are labeled.
- The simulation uses the same functions as the game, and a test compares it with the exact math.
- The setup page says where the real game's house edge falls, and the choices span it.

## 9. Sound

- Copy `app/utils/casinoAudio.ts`, `SoundSwitches.vue` and `public/audio/` as they are.
- Two switches, both on at first, both remembered: **Game** (made in code) and **Crowd** (one recorded loop).
- The crowd plays on the setup and game pages only.
- New sounds go in the `cues` table. Set them against the recording, a little above it.
- Nothing plays before the first click, and the sounds stop when the tab is hidden.
- Table games: cards, chips, dice, the ball. Video games: anything, as long as winning sounds match the win.

## 10. Trophies

- For **trying** or **learning** something. Never for a big bet, a long session or a big win.
- About twelve: bronze for first tries, silver for the lab and X-ray, gold for finishing a set, one platinum for the rest.
- Kept under their own key, so starting over doesn't clear them. Two open tabs merge.
- The notice appears bottom left for 4.5 seconds and can be closed. It must never cover the main button, which sits bottom right on wide screens.

## 11. Share picture, README, search and security

**Share picture**, `public/og-image.png`, 1200 × 630, drawn from the game's own art by `pnpm og`.

| | |
|---|---|
| Top | A wide bulb-lit sign: the name, and one line ending in the math ("All the math the casino hides.") |
| Middle | Five framed cards, the center one largest, each with its own scene |
| Bottom | METAINCOGNITA · PLAY MONEY ONLY |
| Older games | Age it: brass, dead bulbs, chipped paint, warm dark corners |
| Table games | The table itself on the navy graph-paper background from video poker's `docs/design-system.md`, title in the accent. No bulbs |

**README.** The share picture is the very first thing, then the badges, then the title. After that: the play-money note, what's in it, a short history with "good to know" and variations, the math, how to run it, where things are, and credits.

**Search.** One table in `app/utils/seo.ts` feeds the page tags, `sitemap.xml` and `llms.txt`. Descriptions are 160 characters at most. A test checks that every entry has a page. History and Trophies are `noindex`.

**Security.** Copy `netlify.toml` and `scripts/csp-hashes.mjs`. `pnpm smoke:csp` opens the built site under the real headers. Check that every `vite` in the lockfile is a patched version. Dev servers stay on localhost.

**Releasing.** Work on a branch, PR into `staging`, which deploys for free. `main` is production and costs credits: one merge, only when told to ship.

## 12. Checklist

**Before any art**

- [ ] Decide the family: video or table
- [ ] Collect the real rules, pays and measured house edges, with links
- [ ] Copy the skeleton; change the name, port, storage keys and addresses
- [ ] Engine in `app/engine`, no Vue in it: rules, draw, pays, plans, simulation, goal odds
- [ ] Tests: exact return, draw frequencies, no early giveaways, simulation against math
- [ ] Store: whole-unit money, checked save, settled when reopened

**Then**

- [ ] The game's own picture, looked at on its own first
- [ ] Setup, game, money bar, going home
- [ ] Lab, lessons, glossary, story, history, trophies
- [ ] Sounds
- [ ] Share picture, README, changelog, search table

**Before calling it done**

- [ ] Lint, types, tests, build, `smoke:csp`
- [ ] Played through in a real browser with no console errors
- [ ] Looked at, not only tested, at 2000, 1280, 768, 390 and 320 px
- [ ] `axecap`, `contrastcap` and `lightcap`: no violations
- [ ] Reloaded in mid-round
- [ ] Reduced motion tried
- [ ] Hub card added, with the new share picture

## 13. Where to copy from

| For | Copy from |
|---|---|
| A whole new video game | **horserace** |
| A whole new table game | **blackjack** |
| Frame, hub link, sound switches | horserace `app/layouts/default.vue`, `AppHubLink`, `SoundSwitches` |
| Canvas rooms, moving pieces | horserace `app/utils/{roomArt,tableArt,racerArt}.ts` |
| Money bar, goal odds, going home | horserace `MoneyBar`, `useGoalOdds`, `GoingHome` |
| Skins for a machine | video-poker |
| Reels, pay lines, passport and postcards | slots |
| Felt, cards, chips | holdem `main.css`, blackjack |
| Advisor, graded decisions, drills | blackjack |
| Bets on a layout, wheel physics | roulette |
| Dice, study mode | craps |
| Physics toys, print-style art | pachinko |
| Exact odds for a small game, dragging pieces on a board | seabattle |

*When a new game needs a rule this page doesn't have, add the rule here in the same week.*
