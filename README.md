![Christopher Schweda, web developer and writer. Built out of curiosity. Given away.](public/og-image.png)

# Metaincognita

[![License: MIT](https://img.shields.io/badge/License-MIT-d4af37.svg)](LICENSE)
&nbsp;![Nuxt](https://img.shields.io/badge/Nuxt-4-00DC82?logo=nuxt&logoColor=white)
&nbsp;![Nuxt UI](https://img.shields.io/badge/Nuxt%20UI-4-00DC82)
&nbsp;![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v4-38BDF8?logo=tailwindcss&logoColor=white)
&nbsp;![pnpm](https://img.shields.io/badge/pnpm-10-F69220?logo=pnpm&logoColor=white)
&nbsp;[![Deployed on Netlify](https://img.shields.io/badge/Netlify-deployed-00C7B7?logo=netlify&logoColor=white)](https://metaincognita.com)

The portfolio of **Christopher Schweda**, web developer and writer: who I am, the
accessibility tools I built, twenty-one case studies, and everything else I make and share,
forty-seven free, open-source projects in all.

**Live:** https://metaincognita.com

| Page | What it is |
| --- | --- |
| `/` | The headline and an introduction, the seven numbered sections with the accessibility tools first, then four case studies |
| `/work` | Every app written for work at ICJIA on one page, to hand out: the accessibility tools, then the everyday tools, then their case studies, and a link back to the home page. It reads the same catalog as the home page (`origin: 'work'`) |
| `/personal` | The same page for everything that is not work: the Workshop's personal tools and every section after it, then their case studies |
| `/case-studies` | Twenty-one case studies: ten made at ICJIA, the Illinois Criminal Justice Information Authority, and eleven of my own, the three frotz, Inc. tools grouped together. Each has a one-line tagline saying what sets it apart |
| `/accessibility` | Every accessibility tool on one page, to hand out: the live ones, then any in development, then their case studies. It reads the same catalog as the home page's Accessibility section |
| `/about` | Background, the people who taught me, and how to get in touch |

The home page numbers its sections 01 to 07, one after another with nothing between them:

| Section | Projects | Link |
| --- | --- | --- |
| **Accessibility** | 9 tools, all written for work at ICJIA | `metaincognita.com/#accessibility` |
| **The Workshop** | 18 tools: ten written for work, eight my own; four are in development | `metaincognita.com/#workshop` |
| **VogelTronics** | 3 exhibits from a completely fictional Illinois toy company | `metaincognita.com/#vogeltronics` |
| **Casino Table Games** | 4 simulations that show their math | `metaincognita.com/#casino-table-games` |
| **Casino Machines** | 6 simulations, on the same terms | `metaincognita.com/#casino-machines` |
| **Interactive Fiction** | 1 suite, frotz, Inc.: browser tools for Infocom-style text adventures | `metaincognita.com/#interactive-fiction` |
| **Retro Games, Tools and Simulations** | 6 projects, two in development | `metaincognita.com/#retro-games-tools-and-simulations` |

`metaincognita.com/#projects` is the top of the home page. The Workshop's two
groups can be linked too: `metaincognita.com/#workshop-work` for the seven finished ICJIA tools and
`#workshop-personal` for my own. Old anchors (`#pit`, `#machines`, `#fiction`, `#arcade`, `#retro-games`,
`#retro-games-and-tools`) still work, through `LEGACY_ANCHORS` in `app/data/catalog.ts`.

This repository is *only* this site. Each project is its own deployment (or npm package)
and its own repository. Eleven of the work tools live under
[`github.com/ICJIA`](https://github.com/ICJIA); everything else lives under
[`github.com/cschweda`](https://github.com/cschweda), including three more written for
work (Omsett, v6blick and zoneblick).

> **Not a gambling site.** The casino games are simulations: no real money, nothing to
> win or lose. (Some games ship a scripted AI opponent, such as poker bots or a rival slot
> car, but no casino or retro game here calls an LLM. axecap, contrastcap, lightcap,
> viewcap and plausible-mcp are made for coding agents to run; they call no model themselves.)

## Editing the site

- **My email address, role and availability line:** `app/data/site.ts`. While `email` is
  empty, every email link is left out.
- **A case study:** its facts are in `app/data/caseStudies.ts`, its text is
  `app/pages/work/<slug>.vue`. To add one, add both, plus its route in `nuxt.config.ts`,
  its screenshot in `public/work/<slug>.webp` (every study has one; a test holds that; further screenshots go in its `more` list
  and are placed with `<StudyPicture slug extra="0">`), and `caseStudy: '<slug>'` on its card in
  `app/data/catalog.ts`.
- **A case study's tagline** is its `summary` in `app/data/caseStudies.ts`: one sentence,
  100 characters at most, that says what the thing is and the one thing that sets it
  apart. It shows on `/case-studies` and on the home page. A test holds the length.
  If an ICJIA address ever goes away, delete that study's `live` and the matching `see`
  link; the page is built to read well without them.
- **Each study shows a live "Last commit" date.** The page asks GitHub's public API for the
  newest commit in the study's repository when it opens (`CaseStudy.vue`; `api.github.com` is
  allowed in the CSP in `netlify.toml`). `updated` in `app/data/caseStudies.ts` is only the
  fallback shown before the answer arrives, or when GitHub can't be reached.
- **Each screenshot enlarges** in a dialog when selected (`StudyPicture.vue`).
- **Figures** (checks run, tests and so on) are typed in with the date they were counted (`figuresAsOf`, not shown).
  They are never fetched.

## The collection

### Accessibility

| Tool | Live | Source | What it is |
| --- | --- | --- | --- |
| ICJIA Accessibility Audit | `audit.icjia.app` | [source](https://github.com/ICJIA/file-accessibility-audit) | An accessibility checker for PDF, Word, PowerPoint and Excel: a WCAG 2.1 AA score with fix-it guidance. |
| a11yblick | `a11yblick.com` | [source](https://github.com/cschweda/a11yblick) | Accessibility monitoring for one site or many, free and self-hosted: two open-source engines, Alfa and axe-core, reconciled into one WCAG 2.1 A/AA score. Pre-release: version 1.0 is not tagged yet. |
| axecap | `npmjs.com/package/@icjia/axecap` | [source](https://github.com/ICJIA/axecap-mcp) | WCAG A, AA and AAA audits that run axe-core directly and compress the report into plain text a coding agent can act on. An MCP server and a CLI. |
| contrastcap | `npmjs.com/package/@icjia/contrastcap` | [source](https://github.com/ICJIA/contrastcap-mcp) | WCAG contrast audits that settle axe-core's "needs review" items by sampling rendered pixels, with hex color fixes. An MCP server and a CLI. |
| ICJIA Accessibility Portal | `accessibility.icjia.app` | [source](https://github.com/ICJIA/icjia-accessibility-portal) | A countdown to the WCAG 2.1 AA deadline for ADA Title II, with FAQs and guidance for Illinois state agencies. |
| ICJIA Fleet Audit | `fleet.icjia.app` (password protected) | [source](https://github.com/ICJIA/icjia-fleet-audit) | Scores every document and every web page across ICJIA's websites for accessibility, as one report for auditors, remediators and lawyers. The report lists every file, so the site is behind a password; the source is open. |
| lightcap | `npmjs.com/package/@icjia/lightcap` | [source](https://github.com/ICJIA/lightcap-mcp) | Lighthouse audits (performance, accessibility, best practices, SEO) compressed into plain text a coding agent can act on, with what changed since the last run. An MCP server and a CLI. |
| viewcap | `npmjs.com/package/@icjia/viewcap` | [source](https://github.com/ICJIA/viewcap-mcp) | Screenshots and screencasts of web pages, sized and tiled for how Claude reads images. An MCP server and a CLI. |
| voicecap | `voicecap.icjia.app` | [source](https://github.com/ICJIA/voicecap) | Has a real screen reader, NVDA, read each page of a website and saves every word it says as plain-text transcripts: the half of an accessibility review that code checkers can't do. |

ICJIA Accessibility Audit takes the whole row, with the figures behind it (`evidence` and
`evidenceAsOf` in the catalog). The other eight run two to a row, in alphabetical order by name.

### The Workshop — tools

| Tool | Live | Source | What it is |
| --- | --- | --- | --- |
| aiden-portal | `aiden-portal.netlify.app` (demo) | [source](https://github.com/cschweda/aiden-portal) | A dashboard for a Fellow Aiden coffee brewer — live brew trace, profiles, schedules, brew log, descale tally — reachable only over Tailscale. The link is the demo, on invented data. |
| Drafter | `drafter.dev` | [source](https://github.com/cschweda/drafter) | Screenplays and stage plays in plain-text Fountain, with the formatted pages building as you type; novels in Markdown. |
| Fotobogen | `fotobogen.com` | [source](https://github.com/cschweda/fotobogen) | Free, open-source software for running your own photo website: install it, upload your pictures, publish them at your own address. |
| ICJIA GraphQL Playground | `playground.icjia.app` | [source](https://github.com/ICJIA/graphql-playground) | Write and test queries against any public GraphQL API, with suggestions from its own schema; each API keeps its own tabs, saved in the browser. |
| ICJIA Markdown Editor 2.0 | `markdown.icjia.cloud` | [source](https://github.com/ICJIA/icjia-markdown-editor-2026) | An accessible Markdown editor for ICJIA researchers: write, preview and export. |
| Ipsumify | `ipsumify.com` | [source](https://github.com/ICJIA/ipsumify-next-2026) | Lorem ipsum placeholder text with Markdown support, themed variants and a free public API. |
| MetaPeek | `metapeek.icjia.app` | [source](https://github.com/ICJIA/icjia-metapeek) | Inspect, preview and fix a page's HTML meta tags and Open Graph markup, with share previews for seven platforms. |
| OpenMantel | `openmantel.com` | [source](https://github.com/cschweda/openmantel) | A self-hosted digital picture frame for every screen in the house. |
| plausible-mcp | `npmjs.com/package/@icjia/plausible-mcp` | [source](https://github.com/ICJIA/plausible-mcp) | Plausible Analytics for coding agents: it queries a self-hosted Plausible server and answers in compressed plain text. An MCP server and a CLI. |
| Squish | `squish.icjia.app` | [source](https://github.com/ICJIA/icjia-squish-2026) | Image compression in the browser, with a real-time preview and no uploads. |
| Utenat | `utenat.com` | [source](https://github.com/cschweda/utenat) | Free, open-source software for memorizing anything you need to say aloud: a monologue, a speech, a poem, a part in a scene. |
| v6blick | `cschweda.github.io/v6blick` | [source](https://github.com/cschweda/v6blick) | An IPv6 readiness test for websites, written in Rust: it connects to a site over IPv4 and over IPv6 separately, compares the two, and says what breaks for a visitor without IPv4 and how to fix it. An early build, with no domain of its own, so the card links its GitHub Pages site. |
| W1913 | `w1913.com` | [source](https://github.com/cschweda/w1913) | Webster's Revised Unabridged Dictionary (1913), parsed from the public-domain text and read the way a writer reads it. |
| zoneblick | `zoneblick.com` | [source](https://github.com/cschweda/zoneblick) | A self-hosted DNS zone watchdog, written in Rust: it asks every authoritative nameserver directly and checks the answers, so you know when your DNS drifts. An early release. |
| Omsett | `omsett.com` (not live at the moment) | [source](https://github.com/cschweda/omsett) | A free, open-source file converter that runs in the browser (images, audio, documents, data, archives, fonts, subtitles, common video), so your files never touch a server. Taken down on 18 December 2026; its card sits under the "In development" label and links only the source. |
| snapblick | none yet; the card links the repo | [source](https://github.com/ICJIA/snapblick) | A free, self-hosted backup manager for DigitalOcean: it will show every server and what is backed up, and restore the backups on a schedule to prove they work. The design is written; nothing runs yet. **In development**; its card sits under an "In development" label. |
| Textcroft | `textcroft.com` (landing page) | [source](https://github.com/cschweda/textcroft) | A free, open-source headless CMS for Node that keeps content in readable files by default, or in SQLite, with REST and GraphQL and no database server. The design is written; nothing runs yet. **In development**; its card sits under an "In development" label. |
| Tirunculus | `tirunculus.com` (teaser) | [source](https://github.com/cschweda/tirunculus) | A grammar-first Latin course built on classical authors: fifty chapters, a drill engine, every form traceable to a public-domain source or to original writing. **In development**; its card sits under an "In development" label. |

The Workshop is split under two headings, **For work, at ICJIA** and **On my own**. Work is code
written for ICJIA: anything whose source is under `github.com/ICJIA` or that lives on an
ICJIA address, plus Omsett, v6blick and zoneblick (ten tools). On my own is eight tools,
written out of curiosity, like everything in the sections after it. Each card's `origin` in
`app/data/catalog.ts` decides its group, and a test holds the ICJIA rule. Tools in
development, or not live (Omsett, snapblick, Textcroft and Tirunculus), leave their group for one "In development"
row at the bottom of the section. Nothing on the page
is hidden: the All / Work / Personal switch at the top (`OriginSwitch.vue`) links three pages,
`/`, `/work` and `/personal`; there is no filter, and an old `?show=work` link opens the whole page.

The fifteen tools under the ICJIA organization (the GraphQL Playground, the Markdown editor, Ipsumify, Squish, snapblick, plausible-mcp, the Accessibility Audit, the
Accessibility Portal, the Fleet Audit, MetaPeek, voicecap, axecap, contrastcap, lightcap and viewcap) were written for work at ICJIA, and for my own use; their source lives under the ICJIA
GitHub organization.

axecap, contrastcap, lightcap, viewcap and plausible-mcp have no site of their own, so their cards link
their npm pages. They carry a `runsOn` in the catalog, which makes the structured data
call them installed software rather than web apps.

Every section's finished cards run **in alphabetical order by name** (case and
accents aside), after a showcase card if the section has one, and a test holds the catalog to it. In The Workshop each of the two groups is in that order. **In-development tools always go at the bottom of The Workshop**, however many there
are: a finished tool is added above them, never below. A test holds the catalog to it.
The page draws them as a group of their own, set apart from the live tools under a
hairline rule labeled "In development". Any card with a `status` joins that group;
nothing else is needed.

A project whose site is not up yet carries `notLive: true`: its card prints the domain
with "not live yet" and links only the source, and the structured data and `/llms.txt`
point at the repo instead. Omsett, KV103 and Mother Gopher carry it. Drop the flag the day the
site goes live.

The Workshop's cards lead with each app's own og:image, copied into
`public/workshop/` as WebP (the CSP is `img-src 'self'`, so the cards never load
another origin's image). aiden-portal has no og:image of its own (it is not a public
site), so its picture was made for this page. There are eighteen tools, two to a row
on a wide screen: fourteen finished, then the four in development.

### VogelTronics — A Fictional History

Playable homages to **VogelTronics**, a completely fictional Illinois toy company
(1961–1983) invented from scratch — founder, catalog, logos and all — so these
recreations owe nothing to Hasbro, Mattel, Milton Bradley or anyone else's
trademarks. The [corporate history](https://vogeltronics.com/) is the shared lore.
**Gridiron** is the first playable cabinet; **Rovacon**, the flagship programmable rover,
comes next.

The section is titled **VogelTronics: A Fictional History**, so the page says plainly
that the company is invented; the copy beneath the title reads straight, and the footer's
fine print says which real trademarks are not used.

| Exhibit | Live | Source | What it is |
| --- | --- | --- | --- |
| Gridiron | `gridiron.vogeltronics.com` | [source](https://github.com/cschweda/vogeltronics-gridiron-i) | The 1977 LED football handheld, solo — one bright blip against five tacklers, four downs, a kick on fourth. Keyboard-first. |
| VogelTronics: The Whole Story | `vogeltronics.com` | [source](https://github.com/cschweda/vogeltronics-history) | The magazine-style corporate history, era by era, 1961 to the 1983 crash. |
| VogelVox | `vogelvox.vogeltronics.com` | [source](https://github.com/cschweda/vogeltronics-vogel-vox) | Votrax SC-01-class formant speech synthesis in TypeScript — type a phrase, hear 1980 arcade speech, export WAV. |

### Casino Table Games — simulations

| Simulation | Live | Source | What it is |
| --- | --- | --- | --- |
| Blackjack Trainer | `blackjack.metaincognita.com` | [source](https://github.com/cschweda/metaincognita-blackjack) | Basic-strategy coaching and Hi-Lo card counting on official-rulebook rules. |
| Craps Simulator | `craps.metaincognita.com` | [source](https://github.com/cschweda/metaincognita-craps) | Learn the line, the odds bets and where the edge hides. |
| No-Limit Hold’em | `holdem.metaincognita.com` | [source](https://github.com/cschweda/metaincognita-holdem) | Texas Hold’em vs. intelligent bots, with live equity, outs, pot odds and ranges. |
| Roulette Trainer | `roulette.metaincognita.com` | [source](https://github.com/cschweda/metaincognita-roulette) | A real forward-physics wheel, proven fair by simulation. |

### Casino Machines — simulations

| Simulation | Live | Source | What it is |
| --- | --- | --- | --- |
| Flameout | `flameout.metaincognita.com` | [source](https://github.com/cschweda/metaincognita-flameout) | A crash-game simulator: climb, cash out, then see why the house always wins. |
| Loose Cannons | `loose-cannons.netlify.app` | [source](https://github.com/cschweda/loose-cannons) | A casino sea battle: two dice pick each shot, and every extra missile shows its true worth. |
| Pachinko Parlor | `pachinko.metaincognita.com` | [source](https://github.com/cschweda/metaincognita-pachinko) | Ball-drop physics and payout pockets, with the odds laid bare. |
| Slots Simulator | `slots.metaincognita.com` | [source](https://github.com/cschweda/metaincognita-slots) | Reel strips, virtual-reel weights and exact house edge across eight archetypes. |
| Two-Bit Downs | `two-bit-downs.netlify.app` | [source](https://github.com/cschweda/metaincognita-horserace) | A mechanical horse race of toy horses: bet on first and second, with the odds on show. |
| Video Poker Trainer | `videopoker.metaincognita.com` | [source](https://github.com/cschweda/metaincognita-video-poker) | Optimal play, pay-table literacy and bankroll management. |

### Interactive Fiction — frotz, Inc.

Infocom wrote its 1980s text adventures for the **Z-machine**, an imaginary computer, so
one story file could run on every home computer of the day: you type commands and the game
answers in prose. **[frotz, Inc.](https://frotzinc.com)** is the umbrella for the Z-machine
tools — one project with many tools, so it gets a zone of its own and a single full-width
*showcase* card (its og:image beside the copy, with the suite listed).

| Project | Live | Source | What it is |
| --- | --- | --- | --- |
| frotz, Inc. | `frotzinc.com` | [source](https://github.com/cschweda/frotzinc) | Instruments for the Z-machine: write, build, play, inspect and ship Infocom-style text adventures in the browser. |

The suite today:

- **frotzsmith** ([source](https://github.com/cschweda/frotzsmith)) — a browser IDE for Inform 6 and ZIL; the real compilers run as WebAssembly, building Z-machine or Glulx story files client-side, with inline play and a skein test runner.
- **frotzplay** — a Z-machine player built for screen readers and strict security policies; story files are never uploaded. It ships as part of frotzlens.
- **frotzlens** ([source](https://github.com/cschweda/frotzlens)) — a story-file inspector: header, object tree, dictionary, grammar, strings and cross-referenced disassembly.

Still to come: a debugger (frotztrace), a release packager (frotzpack), a linter
(frotzlint) and a regression tester (frotzcheck). They join the frotz, Inc. card's
suite list, not the floor.

### Retro Games, Tools and Simulations — just for fun

| Project | Live | Source | What it is |
| --- | --- | --- | --- |
| AFX Slot Car Simulator | `slotcar.netlify.app` | [source](https://github.com/cschweda/slotcarsim) | Photorealistic 1970s Aurora AFX HO slot cars — analog trigger throttle, real deslot physics, oval and figure-eight, race a fallible AI or practice solo. Open source. |
| Fugløy | `fugloy.dev` | [source](https://github.com/cschweda/fugloy) | A TRS-80 Model I/III reverse-engineering toolkit: byte-exact disassembler, explaining workbench, emulator. |
| PulpFrame | `pulpframe.com` | [source](https://github.com/cschweda/pulpframe) | A comic book library and reader in the browser: CBZ, CBR, CB7 and PDF, page by page with zoom as close as you like, and your files never leave your computer. |
| railjoiner | `railjoiner.com` | [source](https://github.com/cschweda/railjoiner) | A free, open-source planner for N-scale model railroad layouts, in the browser: lay track, check the benchwork, shape the terrain, get a shopping list with real part numbers, then run trains on it. |
| KV103 | `kv103.com` (not live yet) | [source](https://github.com/cschweda/kv103) | A 1980s small-town classic rock radio station simulator: turntables, cart machines, the program log and transmitter readings, and an aircheck tape of your shift at the end. **In development**; its card sits under an "In development" label. |
| Mother Gopher | `mothergopher.com` (not live yet) | [source](https://github.com/cschweda/mothergopher) | A Gopher (RFC 1436) server written from scratch, and Gopherpup, its clients for the browser and the terminal. The design, the mockups and a teaser page are done; nothing runs yet. **In development**; its card sits under an "In development" label. |

## Design

Swiss, and dark (v3.0.0; it replaced the neon casino-floor design).

- **Grid:** twelve columns, 24px gutters, 1440px maximum width with 64px margins
  (`.wrap` and `.g12` in `main.css`). Cards run three to a row on a wide screen, two on a
  tablet, one on a phone. Accessibility and The Workshop run two to a row; a showcase
  (the Accessibility Audit, and frotz, Inc.) takes a whole row.
- **Type:** one grotesque. **Helvetica Neue** where the system has it, then
  **Inter Tight** (self-hosted by `@nuxt/fonts`, the closest free match), then Arial.
- **Color:** an ink ground (`#111111`), paper-white headings, two grays for body text
  and captions, hairline rules, and **one accent, a muted signal green (`#5aa67d`)**,
  used sparingly: "And fiction." in the opening, "Given away." over the catalog, the lead words of each section title
  ("Tools I built", "VogelTronics:", "Casino Table Games", "Casino Machines",
  "Interactive Fiction", "Retro": a zone's optional `titleAccent`), and the focus ring.
  All tokens live in the `@theme` block of `app/assets/css/main.css`.
- **Cards:** every card leads with its app's own og:image, copied into
  `public/workshop/` as WebP (the CSP is `img-src 'self'`). A card without one would
  show its lucide pictogram instead; none does today. Under the picture: the badge and its caption, the title, the description, then the live address
  and the source link, with a "Case study" link where there is one. The whole card is one
  click target (the live link stretches over it); the other links sit above it.
- **Navigation:** a sticky top bar with All projects (the home page), Work, Personal, Case studies, About me and GitHub. Below 840px wide it
  folds into a **Menu** button (`aria-expanded`, closes on Escape or on a link).
- **Accessibility:** WCAG 2.1 AA. Running text is at least 7.4:1 against the ground and
  the accent is 6.5:1; every interactive target is at least 44px; one visible focus
  ring everywhere; no animation at all, and smooth scrolling stops
  under `prefers-reduced-motion`.

The neon design's line-art scenes (`CabinetArt.vue`) and the catalog's per-card
`accent` colors are not drawn by this design; both are kept (the scenes still tested)
for reuse.

## Tech stack

- **[Nuxt 4](https://nuxt.com)** with the `app/` directory structure, prerendered to static HTML (SSG)
- **[Nuxt UI 4](https://ui.nuxt.com)** + **Tailwind CSS v4**
- Self-hosted fonts via `@nuxt/fonts`: **Inter Tight**, behind Helvetica Neue in the stack
- Lucide icons (`@iconify-json/lucide`, bundled at build — no runtime Iconify calls)
- [Plausible](https://plausible.io) analytics (`@nuxtjs/plausible`)
- **pnpm** · **Node 22**

## Project structure

```
app/
  app.vue              # UApp wrapper, the sticky header and the footer
  app.config.ts        # Nuxt UI theme (green primary, neutral grays)
  assets/css/main.css  # design tokens, the 12-column grid, focus ring
  components/
    TheHeader.vue      # wordmark, five links and GitHub; folds into a Menu button
    TheHero.vue        # the home page's opening: name, "Built out of curiosity. Given away.", the totals, introduction
    SelectedStudies.vue # four case studies on the home page
    SectionIndex.vue   # every section, numbered 01 to 07
    ProjectZone.vue    # one section: its sign and its cards
    CaseStudy.vue      # the layout every case study shares
    StudyPicture.vue   # a case study's picture
    CodeBlock.vue      # code that scrolls inside its box, by keyboard too
    ZoneSign.vue       # a zone's number, name, count, title and sub
    GameCabinet.vue    # a card: plate (og:image or pictogram), badge, copy, links
    TheFooter.vue      # who made this, the GitHub link, fine print
    CabinetArt.vue     # line-art scenes from the neon design; not drawn in v3
  composables/usePageMeta.ts # each page's title, description, canonical, pageview
  data/
    catalog.ts         # zone-shaped data (zones, allItems, catalogItems)
    caseStudies.ts     # each case study's facts, in reading order
    site.ts            # name, role, email, availability, links
  utils/
    countLabel.ts      # "14 tools", "1 suite"
    jsonLd.ts          # JSON-LD structured data builder
    llmsTxt.ts         # builds /llms.txt from the catalog
    siteDescription.ts # shared site description for meta tags and structured data
  pages/
    index.vue          # the home page
    about.vue
    startac.vue        # the StarTAC manual's opening pages, as pictures and as text
    work/              # the case study index, and one page per study
server/
  routes/llms.txt.ts   # /llms.txt, prerendered to a static file
public/
  og-image.png         # Swiss social share card (rendered from og-image.svg)
  work/                # the case studies' pictures
  workshop/            # the cards' pictures (the apps' og:images), as WebP
  apple-touch-icon.png # 180×180, full-bleed — iOS masks its own corners
  favicon.svg
nuxt.config.ts         # SEO/OG head, netlify_static preset, modules
netlify.toml           # security headers + CSP
```

## Adding a project

Everything on the page is data-driven. Edit [`app/data/catalog.ts`](app/data/catalog.ts)
and add an item to a zone's `items` array, in alphabetical order by name (cards in development go last):

```ts
{
  title: 'New Tool',
  description: 'One plain line about what it does.',
  domain: 'new-tool.com',                // no scheme; a package uses its npm page (npmjs.com/package/...)
  repo: 'https://github.com/cschweda/new-tool', // the card's "Source" link (omit only while there is no public repo)
  icon: 'wrench',                        // any lucide name; the plate's pictogram if there is no picture
  accent: '#e0a92e',                     // kept in the data; not drawn by the Swiss design
  badge: 'File converter',               // the card's label; no digits or percentages
  badgeNote: 'one quiet caption',        // the caption beside it
  span: 'shot',                          // see below
  shot: '/workshop/new-tool.webp',       // its og:image
  category: 'UtilitiesApplication',      // schema.org category; defaults to GameApplication
  origin: 'personal',                    // Accessibility ('work') and The Workshop only
  // runsOn: 'macOS, Linux'              // an npm package only: what it installs on
}
```

No template changes are needed: the cards, counts and navigation update automatically.
The tests hold the catalog's counts and order, so update those numbers with it.
Every card carries a `shot` path: the app's og:image, saved as WebP under
`public/workshop/` (the catalog test checks each one exists and is used once). Use
`span: 'shot'` for a card in the grid, or `span: 'showcase'` for an umbrella
project that takes a whole row and lists its `suite`.

Two optional fields cover an app that is not finished. Leave out `repo` and the card
shows no source link; the catalog test lists every such app by domain, so add it there
deliberately. Set `status: 'In development'` on a `shot` card and it moves into the
zone's "In development" group, which says so once, in its label. To add any app, convert its og:image first:

```bash
cwebp -q 82 -resize 1120 588 og.png -o public/workshop/new-tool.webp
```

## Develop

```bash
pnpm install
pnpm dev          # http://localhost:3000 (Nuxt picks the next free port if taken)
```

## Build

```bash
pnpm generate     # static site emitted to ./dist
pnpm preview      # preview the production build locally
```

## Deploy (Netlify)

Configured in [`netlify.toml`](netlify.toml):

- **Build command:** `pnpm generate`
- **Publish directory:** `dist`
- **Node version:** 22 (also pinned in `.nvmrc`)

Netlify builds production from `main`, and each production build is billed, while PR
Deploy Previews are free. So changes are batched: feature branches open PRs into the
long-lived `staging` branch, and `staging` is merged into `main` (a merge commit, never
a squash) only when a batch is ready to ship.

The `netlify_static` nitro preset generates `dist/_redirects` (unknown paths → the
prerendered 404) and `dist/_headers` (immutable caching for `/_nuxt/*` and `/_fonts/*`).
`netlify.toml` layers on the security headers nitro does not emit, including a
Content-Security-Policy scoped to self-hosted assets, inline styles/scripts Nuxt emits,
and Plausible.

The social share card is `public/og-image.png` (1200×630), referenced by the OG/Twitter
meta tags in `nuxt.config.ts`. Edit `public/og-image.svg` and re-render it with
`rsvg-convert -w 1200 -h 630 public/og-image.svg -o public/og-image.png`.

## Quality metrics

Measured on the live site, December 1, 2026, with lightcap, axecap and contrastcap:

**Lighthouse desktop:** Performance 100 · Accessibility 100 · Best Practices 100 · SEO 100

**Lighthouse mobile:** Performance 100 · Accessibility 100 · Best Practices 100 · SEO 100

**axe-core:** 0 violations at WCAG 2.1 AA (desktop and mobile); all 301 text elements checked pass contrast

## License

[MIT](LICENSE) © 2026 metaincognita — free to use, fork, and self-host.
