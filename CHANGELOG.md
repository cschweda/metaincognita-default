# Changelog

All notable changes to this project are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added: plausible-mcp, in The Workshop
- **Plausible Analytics for Claude and other coding agents**, written for ICJIA: an MCP
  server and command-line tool, so its card links its npm page. 47 projects now, 19 of
  them for work.

### Added: snapblick, in The Workshop
- **A self-hosted backup manager for DigitalOcean** that will restore its own backups to
  prove they work. Written for ICJIA and in development; it has no site yet, so its card
  links the GitHub repo. 46 projects now, 18 of them for work.

### Fixed: every page opens at the address the sitemap gives
- **`/about` and the 26 other pages below the home page no longer redirect to an address
  with a slash.** The sitemap and each page's canonical give the address without one, so
  search engines were sent in a circle.

### Added: Loose Cannons, in Casino Machines
- **A casino sea battle**: hidden ships, two dice and pretend money, with the odds on show.
  45 projects now, six of them casino machines.

### Added: Two-Bit Downs, in Casino Machines
- **A mechanical horse race**: five toy horses, pretend quarters, and the odds on show.
  44 projects now, five of them casino machines.

### Changed: PachinkoParlor's picture
- **The card shows the game's new og:image**: the board between Mount Fuji and a great
  curling wave, in the manner of a Japanese woodblock print.

### Changed: the Video Poker Trainer's picture
- **The card shows the trainer's new og:image**: a royal flush in front of its three casino
  looks, a Venetian canal, a flower garden and a neon strip.

### Changed: Flameout's picture
- **The Flameout card shows the game's new og:image**: one flight through a candy land, a
  neon city and the Vegas strip, past a pigeon in goggles. The old one was a dark starfield.

### Changed: Textcroft offers SQLite as well as files
- **The card, its picture and the case study say so.** Files are still the default.

### Added: All, in the Work and Personal switch
- **The top bar and the phone menu now read All projects, Work, Personal, Case
  studies, About me and GitHub.** All projects is the home page. It takes the place of
  Projects, which went to the same page.
- **The switch has three parts, and the home page has it too**: All (43 projects), Work
  (17 apps) and Personal (26 projects). The home page is All. They are three pages, not a
  filter, so each has its own address and nothing is hidden.

### Changed: textcroft.com is up
- **Textcroft's card and case study link its landing page.** The CMS itself is still in
  development, and the card stays in that row.

### Added: the ICJIA GraphQL Playground, with a case study
- **The ICJIA GraphQL Playground joins The Workshop's work tools** (`playground.icjia.app`,
  source at `github.com/ICJIA/graphql-playground`). Its card leads with its og:image and
  links the study. The catalog has forty-three projects, seventeen of them work.
- **`/work/graphql-playground`, "One page for every API"**: what a playground is for, how
  this one reaches any API safely, what its December 23, 2026 security review found, and
  what it doesn't do. There are twenty-one case studies now, ten of them work.

### Fixed: the Drafter case study's sample script
- **The scene shows its line breaks again.** It had been running together as one line.

### Changed: you can see whether you are on Work or Personal
- **`/work` and `/personal` open with a two-part switch**, Work (16 apps) and Personal
  (26 projects). The page you are on is the solid green half; the other half is the link.
- **The top bar and the phone menu mark the current page with a solid block**, in place of
  a thin underline, on every page.

### Added: a case study of Textcroft, in development
- **`/work/textcroft`, "A CMS you can walk away from"**: why I want it, what the design
  decides, and what has to be proved first. Nothing runs yet, and the page says so; its
  picture is a diagram, marked as one. Its card links the study. There are twenty case
  studies now, eleven of them personal.

### Added: Textcroft, in development
- **Textcroft joins The Workshop, in development.** A free, open-source headless CMS for
  Node that keeps content in files, with REST and GraphQL (`textcroft.com`, not live yet;
  source at `github.com/cschweda/textcroft`). Its card leads with its og:image and sits
  between Omsett and Tirunculus in the section's "In development" row. The catalog has
  forty-two projects.

### Added: /work and /personal, two pages to hand out
- **`/work` is every app written for work at ICJIA**: the nine accessibility tools, then
  the Workshop's seven work tools under "Everyday tools", then the nine work case studies.
- **`/personal` is everything else**: the Workshop's personal tools and the five sections
  after it, then the ten personal case studies.
- Both open on a headline with their own figures, number their sections, and end with a
  link back to the home page. They read the home page's catalog, so nothing is typed twice.
- **The list of case studies moved from `/work` to `/case-studies`.** Each study keeps its
  address, `/work/<slug>`.
- **Work and Personal are in the top bar and the footer**, on every page.

### Added: Mother Gopher, in development
- **Mother Gopher joins Retro Games, Tools and Simulations, in development.** A Gopher
  (RFC 1436) server written from scratch, with Gopherpup, its clients for the browser and
  the terminal (`mothergopher.com`, not live yet; source at
  `github.com/cschweda/mothergopher`). Its card leads with its og:image and sits beside
  KV103 in the section's "In development" row. The catalog has forty-one projects.

### Changed: the site is now a portfolio
- **The home page opens on "Built out of curiosity. Given away."**, under Christopher
  Schweda's name, with the totals for the whole page beside it: 38 projects in 7
  sections, all open source, free, no sign-ups. `#projects` is the top of the page.
- **Sections 01 to 07 run one after another**, with nothing between them. The section
  index lists all seven and sits above them; the selected case studies close the page.
- **The accessibility tools have a section of their own, first.** ICJIA Accessibility
  Audit leads it with its figures; the Accessibility Portal, voicecap, axecap and
  contrastcap follow. The Workshop keeps sixteen tools, and the catalog is still 38.
- **The All / Work / Personal filter is gone, and everything shows.** The Workshop is
  split under two headings instead: "For work, at ICJIA" (9 tools) and "On my own" (7),
  at `#workshop-work` and `#workshop-personal`. Old `?show=` links open the whole page.
- **The top bar has three links**, Case studies, Projects and About, that work from every
  page, and a fourth to the code on GitHub, which opens in a new tab. The numbered section links sit under the opening.
- **The site is called Metaincognita**, and has a new social card.

### Changed: Omsett is down, lightcap is an accessibility tool
- **Omsett is not live at the moment** (taken down on 18 December 2026). Its card moves
  to The Workshop's "In development" row, prints its address without linking it, and
  links only the source.
- **In-development cards share one row at the bottom of their section**, work and
  personal together, with a count. The Workshop's groups count finished tools only:
  "For work, at ICJIA" (7) and "On my own" (6), with 2 in development.
- **lightcap moves to Accessibility**, which now has six tools. The Workshop has fifteen,
  and the catalog is still 38.

### Added
- **`/about`**: background, and the people who taught me.
- **`/startac`**: the opening pages of the 1997 StarTAC manual, as pictures and as text,
  with the whole manual as a PDF (`/startac.pdf`).
- **A "page not found" page** in the site's own design, and a phone menu that shows its
  links without JavaScript.
- **Changing page is announced to screen readers**, and focus moves to the new page.
- **`/work` and seventeen case studies**, linked from the matching cards: seven made at
  ICJIA (MetaPeek among them) and ten of my own, among them Drafter, Fugløy, PulpFrame,
  No-Limit Hold’em, the Video Poker Trainer and the three live frotz, Inc. tools
  (frotzsmith, frotzplay, frotzlens), which `/work` sets apart as a group of their own.
- **Every case study has a new tagline**: one sentence, 100 characters at most, that says
  what the thing is and the one thing that sets it apart.
- Each page has its own title, description, canonical address and structured data, and
  `/llms.txt` lists them.

### Changed
- **PulpFrame is live** at `pulpframe.com`. Its card leaves the In development group
  for the finished run in Retro Games, Tools, and Simulations, and links the site.
  KV103 is the one project there still in development. The card carries PulpFrame's
  new og:image and its copy follows the app: page by page, up close (frame view is
  out of the app for now).
- **Retro Games and Tools is now Retro Games, Tools, and Simulations**, at
  `#retro-games-tools-and-simulations`. The old anchor `#retro-games-and-tools` still
  lands on it.
- **Work shows only the work.** Choosing Work in The Workshop's filter now hides every
  other section (VogelTronics, the casino, interactive fiction, the retro games), since
  they are all personal; only the ICJIA tools remain. All and Personal show them as
  before. A link to a hidden section, from an in-page link or an old anchor, switches the
  filter back to All so the section is there to land on.
- **The structured data is one JSON-LD block per node**, not one `@graph`, so readers
  that look only at the top level of a block find the dates.

### Added
- **KV103 and PulpFrame join Retro Games, Tools, and Simulations, in development.**
  KV103 is a 1980s small-town radio station simulator (kv103.com); PulpFrame is a comic
  book library and reader that runs in the browser (pulpframe.com). Each leads with its
  own og:image and sits in the zone's In development group. Neither site is up yet,
  so their cards say "not live yet" and link only the source. The catalog has
  thirty-eight apps.
- **`/llms.txt`**, for language models: every project with its link, description and
  source, built from the catalog ([llmstxt.org](https://llmstxt.org)).
- **Published and modified dates** in the structured data. The modified date is the last
  commit that touched `app/`, `public/` or
  `nuxt.config.ts`, read from git at build time.
- **axecap, contrastcap, lightcap and viewcap join The Workshop.** Written for ICJIA, and marked
  work: axe-core audits, contrast audits, Lighthouse audits, and screenshots, each an MCP server and a
  CLI for coding agents (source under `github.com/ICJIA`). They have no sites of their
  own, so the cards link their npm pages. Each leads with the og:image from its README.
  The catalog has thirty-six apps; The Workshop has twenty-one tools, fourteen of them work.
- **The Workshop has an All / Work / Personal filter.** Work is code written for ICJIA:
  anything under `github.com/ICJIA` or on an ICJIA address, plus Omsett, v6blick and
  zoneblick (fourteen tools). Personal is my own, written out of curiosity (seven). It opens on All.
  The choice is kept in the address (`?show=work`, `?show=personal`), so a filtered
  view can be linked to, for an auditor who wants only the ICJIA code. Each Workshop
  card carries an `origin` in the catalog. The control is a native radio group with a
  status line that says how many tools are showing.
- **voicecap joins The Workshop.** Written for ICJIA: it has a real screen reader,
  NVDA, read each page of a website and saves every word it says as plain-text
  transcripts (`voicecap.icjia.app`, source at `github.com/ICJIA/voicecap`). Its card
  leads with its own og:image and sits between v6blick and W1913. The catalog has
  thirty-two apps.
- **Tirunculus joins The Workshop, in development.** A grammar-first Latin course built
  on classical authors (`tirunculus.com`, source at `github.com/cschweda/tirunculus`).
  Its card leads with its own og:image and sits in the "In development" group at the
  bottom of the section, which is back now that a card carries a `status`. The catalog
  has thirty-one apps.

### Fixed
- **The structured data calls npm packages what they are.** axecap, contrastcap, lightcap
  and viewcap are a `SoftwareApplication` for macOS and Linux, not a `WebApplication`.
- **Linked filters and old anchors work on the built site.** `?show=work` opened on All,
  and `#pit` was not swapped for `#casino-table-games`: on a prerendered page Nuxt
  holds back the query and the hash until it has hydrated, so the page read a bare
  address. It now reads it again once the router has restored it.

### Changed
- **Fugløy moves from The Workshop to Retro Games and Tools.** It is decidedly retro,
  not a daily tool. It sits between the slot car simulator and railjoiner. The
  Workshop now has fifteen tools; Retro Games and Tools, three projects.

### Added
- **Retro Games is now Retro Games and Tools.** The section's anchor is
  `#retro-games-and-tools`; the old `#retro-games` (and `#arcade`) links still land on it.
- **railjoiner joins Retro Games and Tools.** A browser-based planner for N-scale model railroad
  layouts (`railjoiner.com`, source at `github.com/cschweda/railjoiner`), beside the
  slot car simulator and led by its own og:image. The catalog now has thirty apps.

### Changed
- **Utenat is out of development.** It joins the finished tools in The Workshop, in
  alphabetical order, links its source (`github.com/cschweda/utenat`), and leads with
  its new og:image. The Workshop has no "In development" group for now; the group
  comes back by itself when a card next carries a `status`.

## [3.0.0] - 2026-11-26

### Changed
- **A new look: Swiss, and dark.** The neon casino floor gives way to a twelve-column
  grid, hairline rules and one grotesque (Helvetica Neue, then a self-hosted
  Inter Tight). One accent, a muted signal green, used sparingly: "Given away." in
  the opening, the lead words of each section title and the focus ring. Section
  numbers are large white numerals. Every card, every og:image and
  every line of copy carries over; only the presentation changes.
- **Every card leads with its app's own og:image** — all 27, the casino tables and
  machines, VogelTronics and the slot car included (they had drawn neon scenes before).
  Badge and caption, title, description, live address and source link follow. Three to a row on a wide screen, two on a tablet, one on a phone.
- **Top navigation**: a sticky bar with the six zones, numbered 01 to 06: Workshop,
  VogelTronics, Casino Table Games, Casino Machines, Interactive Fiction, Retro Games.
  Below 1200px it folds into a Menu button (closes on Escape or on a link).
- Zone names follow the navigation: The Pit is now **Casino Table Games**, The Machines
  **Casino Machines**, The Arcade **Retro Games**.
- The opening sets the thesis large, with the facts and the lede beside it. The top
  navigation is the index to the six zones.
- In-development tools stay full cards, in their own group under an "In development"
  label: the one place the page says so (Utenat's description no longer repeats it).
- Each section title sets its lead words in the accent green.
- Section anchors read as the section names (`#casino-table-games`, `#casino-machines`,
  `#interactive-fiction`, `#retro-games`); the old `#pit`, `#machines`, `#fiction` and
  `#arcade` still land on the right section.
- The Workshop's intro is cut to one line; the footer's GitHub link goes to the
  repositories (the fixed status bar is gone).
- **New og:image** for metaincognita.com in the same Swiss system.

### Removed
- The neon decoration: room glow, film grain, bulb strips, the scrolling ticker and the
  fixed status bar (its GitHub link moved into the footer).
- **Floor audio**: the casino-ambience switch, its composable and the loops in
  `public/audio/`. The page makes no sound.
  `CabinetArt.vue` and the catalog's per-card accents are kept, and tested, but not drawn.

## [2.16.0] - 2026-11-26

### Added
- **Omsett** joins The Workshop: a free, open-source file converter that runs in the
  browser, so your files never leave your device. Card art is its own og:image.
- **ICJIA Accessibility Portal** (`accessibility.icjia.app`) joins The Workshop beside the
  Accessibility Audit: a countdown to the WCAG 2.1 AA deadline, with FAQs and guidance
  for Illinois state agencies. Card art is its own og:image.

### Changed
- **Fotobogen** leaves the "In development" group: it is live, with a public repository,
  so the card loses its ribbon, lights its bulbs and links its source. Its card art is
  refreshed from the current og:image.
- The ICJIA Accessibility Audit's card art is refreshed from its current og:image.
- **New floor order**: The Workshop now opens the page, VogelTronics follows it, and the
  casino floor, the machines, Interactive Fiction and The Arcade come after. The hero's
  copy and buttons follow the same order, with The Workshop as the lead button.
- Zone copy, site description, JSON-LD and README mention the new tools. The Workshop
  holds fourteen tools: thirteen live, then Utenat in development.

## [2.15.0] - 2026-11-14

### Added
- **v6blick** joins The Workshop: an IPv6 readiness test for websites, written in Rust.
  It connects to a site over IPv4 and over IPv6 separately, compares the two, and says
  what breaks for a visitor without IPv4. It has no domain of its own, so the card links
  its GitHub Pages site (`cschweda.github.io/v6blick`); a catalog `domain` may now carry
  a path.

### Changed
- In-development tools (Fotobogen and Utenat) are a group of their own in The Workshop,
  set apart from the ten live tools under a hairline rule labelled "In development".
  Any cabinet with a `status` joins that group.

## [2.14.0] - 2026-11-13

### Changed
- **zoneblick** is no longer flagged in development: the ribbon is gone, its bulb strip
  is lit, and the card carries the site's new og:image (unaltered, now that no ribbon
  hangs over its corner). It moves up, above Fotobogen and Utenat.
- In-development tools always sit at the bottom of The Workshop, however many there
  are. A catalog test enforces it.

## [2.13.1] - 2026-11-13

### Changed
- The Workshop's cards are all the same size. The rows are equal, so the tallest card
  (the longest description) sets the height for every other, at every breakpoint. An
  odd last card no longer stretches across the whole row.

## [2.13.0] - 2026-11-13

### Added
- **zoneblick** joins The Workshop: a self-hosted DNS zone watchdog that asks every
  authoritative nameserver directly, checks the answers and keeps a history, so you
  know when your DNS drifts. It is in development: the card links the landing page at
  `zoneblick.com`, wears the **In development** ribbon and keeps its bulb strip unlit.
  Unlike Fotobogen and Utenat it has a public repository, so the card links its source.
  Its og:image prints a label where the ribbon hangs, so the card's copy of the picture
  has that label painted out. The Workshop holds eleven tools.

## [2.12.0] - 2026-11-11

### Added
- **Utenat** joins The Workshop: free, open-source software for memorizing anything
  you need to say aloud (the name is Norwegian for "by heart"). Like Fotobogen it is
  in development: the card links the placeholder page at `utenat.com`, has no source
  link (there is no repository yet), wears the same **In development** ribbon and
  keeps its bulb strip unlit. Its og:image prints its own "In development" label where
  the ribbon hangs, so the card's copy of the picture has that label painted out. The
  Workshop holds ten tools, two to a row, with no gap.
- README brought up to date: where the repositories live, the in-development cards,
  the `status` field, and the staging-then-main deploy routine.

## [2.11.0] - 2026-11-11

### Added
- **Fotobogen** joins The Workshop: free, open-source software for running your own
  photo website. It is still in development, so the card links the teaser page at
  `fotobogen.com`, has no source link (there is no repository yet), and wears an **In development** ribbon
  across the top-right corner of its picture. Its bulb strip stays unlit.
- A cabinet can carry a `status`, drawn as that ribbon (new optional catalog field).
- The Workshop holds nine tools, two to a row; the ninth sits alone until the next
  one arrives.

## [2.10.0] - 2026-11-10

### Added
- **Four more tools in The Workshop**, written for work at ICJIA and for my own use:
  the **ICJIA Markdown Editor 2.0** (`markdown.icjia.cloud`), **Ipsumify**
  (`ipsumify.com`), **Squish** (`squish.icjia.app`) and the **ICJIA Accessibility
  Audit** (`audit.icjia.app`). Each card carries the app's own SEO description and
  og:image (as local WebP), and links its source under the ICJIA organisation. The
  Workshop now runs eight tools, two to a row.
- The zone copy, site description, JSON-LD, hero and README mention them.

## [2.9.0] - 2026-11-08

### Added
- **aiden-portal** joins The Workshop: a dashboard for a Fellow Aiden coffee brewer,
  reachable only over Tailscale. The card links the public demo (invented data) and
  carries a purpose-made og:image, since the app has none of its own. The Workshop is
  two-by-two again.
- The site description, JSON-LD and hero copy mention it.
- **The footer tagline** is "All open source / No sign-ups / Always free", three stacked
  lines, in place of "all of it, all source". The line beside it that said the same
  thing is now "No real money, ever."
- **The share card shows five rooms**: Fiction (an amber open book) joins Casino, Workshop,
  Arcade and VogelTronics, and its line reads "tools, text adventures, and games".

## [2.8.0] - 2026-11-08

### Added
- **Interactive Fiction**, a new zone between The Workshop and The Arcade, for
  **frotz, Inc.** (`frotzinc.com`), the umbrella for the Z-machine tools. The zone copy
  explains the Z-machine; the cabinet lists the suite (**frotzsmith**, **frotzplay**,
  **frotzlens**) and says what is still to come.
- **A `showcase` span**: one cabinet across the whole floor, the project's og:image
  on the left and the copy with its suite list on the right; it stacks below a tablet.
  New optional `suite` and `suiteMore` fields on catalog items carry the list.
- A hero button for Interactive fiction, and a ticker line: "Games you play by typing".

### Changed
- **Frotzsmith leaves The Workshop**; it is one of the frotz, Inc. tools now. The
  Workshop runs its three remaining tools three abreast on desktop.
- The site description (meta, Open Graph, JSON-LD), hero copy and README name frotz,
  Inc. and 1980s Infocom-style interactive fiction.

## [2.7.0] - 2026-11-05

The landing page stops being only a casino. The casino floor still opens the page;
behind it is a workshop.

### Added
- **The Workshop**, a new zone between The Machines and The Arcade, with four tools:
  **Drafter** (screenplays in Fountain), **Frotzsmith** (an interactive fiction IDE),
  **Fugløy** (a TRS-80 reverse-engineering toolkit) and **OpenMantel** (a self-hosted
  picture frame). It lays out two by two on desktop and tablet, one per row on a phone.
- **A `shot` span** for cabinets that lead with the app's own og:image. The images are
  copied into `public/workshop/` as WebP (about 20–35 KB each), lazy-loaded, set in a
  bezel lit by the card's accent, and kept out of the accessibility tree because they
  repeat the card's own text.
- Optional `category` on catalog items, so the JSON-LD calls a tool a
  `DeveloperApplication` (or similar) rather than a `GameApplication`.

### Changed
- **Hold’em leads the casino floor.** It takes The Pit’s feature cabinet, with a new
  line-art scene (the board, the hero’s two cards, the pot); Blackjack moves to a
  standard cabinet. Hold’em is the most-worked-on app here and the one in daily use.
- **The hero speaks for the whole collection.** New eyebrow ("a collection · all open
  source"), tagline ("Built out of curiosity. Given away."), and copy covering every
  room. The CTAs are now: The casino floor, The workshop, Games for fun, VogelTronics games.
- **"No generative AI" is gone** from the hero chips, ticker, footer and JSON-LD.
  No app uses generative AI, but the apps themselves are built with Claude, so the claim
  read as broader than it is. The chips are now Free · No sign-ups · No real money.
- **The backdrop is graph paper**, not drifting card suits: a fine cyan grid with a
  heavier rule every fifth line, a few drafting crosshairs, and the same coloured room
  light as before.
- The ticker carries a line for every room, not only the casino.
- The Arcade's title is "Games for fun." ("Tools for fun" would blur into The Workshop.)
- **The page is titled "Metaincognita Workshop"**: the `<title>`, `og:title`,
  `twitter:title`, `og:site_name` and the JSON-LD site name all say so, and the meta
  descriptions open with it.
- The page title, meta description, og:image alt text and **og:image** cover the whole
  collection: four tiles (casino, workshop, arcade, VogelTronics) replace the card hand.
- The status bar's GitHub link lists every repository, not only the `metaincognita-*` ones.
- The VogelTronics section is titled **VogelTronics: A Fictional History** (was
  *Games That Think!*, which stays on the history cabinet's badge). The ticker
  line follows: "A fictional history".
- The slot car cabinet is titled **AFX Slot Car Simulator**, the name the app uses for
  itself and on its new share image.

### Revisited: reusing each app's `og:image`
2.2.0 rejected og:images as cabinet art. For The Workshop they are used, and the four
objections no longer hold there: the files are copied locally, so the CSP is untouched;
each has its own bezel and accent rather than sharing a scene with drawn neighbours;
all four exist. The repeated text is accepted: on a tool, the screenshot is the product.
The casino and VogelTronics cabinets keep their line-art scenes.

### Fixed
- Three catalog and structured-data tests had gone stale when Gridiron joined
  VogelTronics (they still expected eleven apps). They now count sixteen.

## [2.6.1] - 2026-07-25

The VogelTronics wing moves onto its own domain.

### Changed
- **The Whole Story cabinet now points at `history.vogeltronics.com`.** The universe
  has its own domain: every VogelTronics property lives under `vogeltronics.com`, with
  each game on its own subdomain. Updating `domain` in the catalog fixes the cabinet
  link and the JSON-LD `url` together, since both derive from that one field. Earlier
  entries below record the previous address and are left as written.

## [2.6.0] - 2026-07-19

The fictional toymaker gets a name no real company answers to.

### Changed
- **The toy company is VogelTronics now — everywhere.** The invented company's previous
  name turned out to collide with a real toymaker, so the fiction is renamed to stay
  unmistakably fiction: founded 1961 in Elk Grove Village, Illinois as the Vogel Novelty
  Company by Walter T. Vogel, renamed VogelTronics in the electronics craze of 1977, dead
  by 1983. Same lore, same tagline (*Games That Think!*), same games. The zone sign, hero
  link and copy, meta description, JSON-LD, README and tests all follow; the zone anchor
  is `#vogeltronics`; the voice bench's cream accent is VogelVox cream; and the history
  cabinet points at its new canonical home, `vogeltronics.metaincognita.com`. Entries
  below are rewritten to the new name so the record reads as one company.

## [2.5.1] - 2026-07-18

The last cabinet joins the open floor.

### Changed
- **The hold'em cabinet shows its source too.** 2.5.0 shipped with one deliberate gap —
  the hold'em repository was private, so its cabinet showed no source link rather than a
  dead one. The repo is `metaincognita-holdem`; its link is in, and the catalog test now
  expects *every* cabinet to name its repository (a future not-yet-public app must be
  excepted deliberately, never forgotten). Note: the link stays dead to visitors until
  the repository itself is flipped public on GitHub.

## [2.5.0] - 2026-07-18

The VogelTronics wing opens, and every cabinet shows its source.

### Added
- **A new zone: VogelTronics.** *Games That Think!* — playable homages to a completely fictional
  Illinois toy company (1961–1983), invented from scratch so the retro-toy recreations
  step on no one's trademarks. Two wide cabinets stand shoulder to shoulder under a sign
  in the logo's own LED red: **VogelTronics: The Whole Story** (`vogeltronics.metaincognita.com`), the
  magazine-style corporate history, and the **Rovacon Voice Bench**
  (`rovacon-voice.netlify.app`), the flagship's Votrax-class voice chip rebuilt in the
  browser. Its badge caption is lifted straight from the lore: *the voice that shouldn't
  exist*. The wing grows next — a full Rovacon toy simulation is in the works.
- **Two new wide scenes.** The history cabinet gets a gaudy box-art sunburst — thirteen
  rays, long-short-long — crowning the flagship rover, photo-eye lit and one keypad key
  glowing mid-command. The voice bench gets the DIP package itself, a quantized formant
  burst stepping out of its output pin and decaying into the copy fade, over seven
  phoneme ticks: R OH: V AH K AA: N. Both stand on the roulette/pachinko substrate and,
  like every scene, name no colour of their own.
- **The cream cabinet.** The voice bench's accent is VogelVox cream (`#f4efe6`) — red beside
  cream is the VogelTronics logo's own two-tone, and the first white-neon cabinet on the floor.
- **Every cabinet now links its source.** A quiet mono `source` link with the GitHub mark
  sits in each cabinet's footer row, straight to the app's repository — every app on the
  floor is open source, so the floor now says so, per cabinet. The one gap is the
  hold'em repo, private for now; its cabinet simply shows no source link rather than a
  dead one. The JSON-LD carries each repository as `sameAs`, and the README tables grew
  a Source column.

### Changed
- **The cabinet is an `article` now, not one big anchor.** Two links per cabinet means
  nested anchors — invalid HTML — so the live link stretches itself over the tile via a
  `::after` overlay (the card still plays like a single button, ring and lift intact via
  `:has()`), and the source link floats above the overlay on its own z-index. Both links
  name their app to screen readers, so eleven "source" links stay distinguishable.
- The hero's sub-paragraph and ghost links follow the floor: *Tools for fun* (#arcade)
  and *VogelTronics games* (#vogeltronics). Meta description, JSON-LD and README all now name the
  toy company that never existed.

### Removed
- **The Mind is off the floor — for now.** The PAO Speed Trainer's zone is parked while
  it is rethought, not retired: the 52-card lattice scene stays drawn and tested in
  `CabinetArt.vue`, so its return is a one-line catalog edit.

## [2.4.1] - 2026-07-18

The floor stops preaching, and admits it was curious the whole time.

### Changed
- **Retoned the landing copy off the honesty-crusade and onto the mathematics — and the
  curiosity behind it.** The 2.4.0 hero read like a slogan (*"Every machine on this floor
  tells the truth."*); it now reads **"Nothing at stake. Everything simulated."** The
  sub-paragraph reframes the site as what it actually is — *a small, curated collection of
  open-source projects, built out of pure curiosity* — casino simulations that show their
  math, memory trainers, and games just for fun. No "truth", no "honest", no "expose/reveal"
  left doing moral work anywhere on the page.
- **An origin line in the footer.** This stuff has been rolling around one head for a long
  time: *"In the works, one way or another, since a video poker game I wrote on a TRS-80
  Model III — sometime in the 1980s, in BASIC."* The Video Poker trainer on the floor is its direct
  descendant.
- Footer eyebrow *an honest floor* → *all simulation, all source*.
- **Ticker:** the two lines that had drifted toward sermon are retoned to the register of the
  one everyone liked (*"The math is the point"*): *"Every edge is published"* →
  **"The edge is just arithmetic"**, and *"Nothing here is rigged — it doesn't need to be"* →
  **"Fake chips, real math"**. The factual joke (*"The house always wins"*) stays.
- Meta description, JSON-LD and the README swept for the same vocabulary and reframed as a
  curated, curiosity-driven collection whose sims show their math. The Arcade sub drops a
  stray "reveal"; the Pit and Machines keep their edge-facts (they are, genuinely, about the
  math).

## [2.4.0] - 2026-07-18

The Arcade opens — and the floor stops being all about the edge.

### Added
- **A fourth zone: The Arcade.** The floor was three rooms about the house edge and one
  about memory; it is a collection now. The Arcade is where nothing is rigged because
  nothing is at stake — games built for the joy of it, under an AFX-orange sign. First
  cabinet in: **AFX Slot Car Racing** (`slotcar.netlify.app`), a photoreal 1970s Aurora
  HO sim — analog trigger throttle, real deslot physics, race a fallible AI or practice
  solo. Its badge names the hook, not a number: *Analog throttle · no house, just the track*.
- **A slot-car scene for the banner.** It is the roulette wheel's own construction,
  re-themed: concentric ellipses squashed into the floor's perspective — outer rail, two
  dashed lanes, an inner apron, rumble ticks around the rim — with a car mid-corner on the
  near stretch, tail hung out and motion streaking off it. Like every scene it names no
  colour; the whole oval inherits the cabinet's AFX orange from one hex in `catalog.ts`.
- A cabinet can now live anywhere. The slot car ships on `slotcar.netlify.app`, so the
  catalog no longer assumes every app is a `metaincognita.com` subdomain — any bare
  hostname works, and the tests check for one rather than for the old suffix.

### Changed
- **The hero is about the collection now, not the edge alone.** The tagline moves from
  *"The house edge, revealed."* to **"Every machine on this floor tells the truth."** The
  edge-revealing identity is not gone — it stays down in the Pit and Machines intros, where
  it is literally true, rather than stretched across memory trainers and slot cars. The
  sub-paragraph names all three families plainly, the eyebrow reads *a collection · not
  gambling* (the not-gambling disclaimer is load-bearing and stays), and a third hero link,
  *Tools for fun*, reaches The Arcade. The footer's old *the house edge, revealed* becomes
  *an honest floor*.
- **"No AI" is now "No generative AI" — everywhere it appears** (hero chip, ticker thesis,
  footer, JSON-LD). The site has always had scripted opponents — Hold'em's bots, and now
  the slot car's rival driver — which are game AI, not a language model. The bare "No AI"
  chip was a lie waiting for anyone who had just raced that car; the precise claim is the
  kind of honesty the rest of the site is built on. There is no generative model anywhere,
  and the copy now says exactly that.
- Title, meta description, JSON-LD and the README reposition to the collection — casino
  simulators, memory trainers, and games built for fun.

## [2.3.0] - 2026-07-17

Floor polish: the wides get scenes, mobile gets a marquee, the small type gets a notch.

### Added
- **Scenes on the two wide cabinets.** Roulette gets its wheel in perspective — rim, dashed
  ball track, the pegs between pockets, a ball riding the outer track — with a scatter of
  simulated outcomes on the floor beside it. Pachinko gets its staggered pin field, one
  ball's bounce path kinking pin to pin, and five payout pockets with exactly one lit.
  The 2.2.0 spec scoped the wides out as "already dense"; filling the big tiles falsified
  that — they had become the only tiles on the floor with a dead half.
- **The cabinet art survives phones now.** Below 620px a feature or wide scene stops being
  a 0.3-opacity backdrop smudge and becomes the cabinet's marquee screen: an in-flow,
  hairline-bordered panel under the bulb strip. No copy ever sits on it, so it runs at
  full strength — the contrast argument that forced 0.3 dissolves instead of being
  re-balanced. (The banner stays a backdrop: 52 lattice cells in a ~340px panel is mud.)
- **Reveals now happen where you can see them.** Cabinets and zone signs animate on
  viewport entry (`animation-timeline: view()`) instead of all firing at page load and
  finishing unwatched below the fold. Browsers without view timelines get the load-time
  behaviour unchanged; reduced motion kills it like everything else.
- `apple-touch-icon.png` — iOS share sheets and home screens got a page screenshot before.

### Changed
- **Nothing on the page renders below 0.66rem any more.** The caption tier came up one
  notch across the board: badge captions 0.56→0.66rem, domains 0.62→0.7rem, status bar
  0.64→0.7rem, hero chips 0.66→0.7rem, badge chips 0.68→0.72rem, zone counts
  0.68→0.72rem, ticker 0.72→0.76rem. Contrast was always engineered; size now is too.
- The ticker's glow dropped from a 10px/0.9 wash to a 7px/0.55 halo — at 12px the old
  bloom muddied the letterforms it was supposed to flatter.
- **Copy pass.** The "No login" chip is gone ("No accounts" said it already). The hero's
  ghost CTA says "Tools for the mind" — button, sign and zone title now share one name.
  Five badge captions rewritten so no caption repeats its own description, shadows a
  zone headline, or shares a formula with its neighbours: craps "the zero-edge bet",
  roulette "no rigging required", flameout "cash out or burn", pachinko "the house sets
  the pins", video poker "ranked by expected value". Descriptions stay verbatim — they
  are lifted from each app's own metadata.
- A wide's copy box is capped at 21rem, same mechanism and reasoning as the banner's
  44rem cap: the fade needs an edge it can clear.

## [2.2.0] - 2026-07-14

The big cabinets get artwork, not a watermark.

### Added
- **Bespoke line-art scenes on the three big cabinets.** Blackjack gets a felt-arc table
  with two fanned cards and a chip stack; Flameout gets its crash curve with a rocket
  riding it and multiplier ticks up the axis; PAO gets a 52-card lattice with one
  Person–Action–Object triplet firing across it. All three stand on the same perspective
  floor, receding to a vanishing point.
- `CabinetArt.vue`, and an optional `art` key on `CatalogItem`. Where a cabinet has a
  scene it supersedes the watermark glyph; the glyph stays as the fallback for a big
  cabinet nobody has drawn yet.

### Changed
- **No scene names a colour.** Every stroke resolves through `currentColor`, which each
  cabinet sets to its own accent — so Blackjack renders green, Flameout orange and PAO
  teal with no per-scene decision, and the three cannot drift apart. A future cabinet gets
  coherent art by setting one hex value in `catalog.ts`.
- The banner's title and description are capped at 44rem. Uncapped they ran ~1100px — a
  measure no one should have to read, and one that reached across the artwork.

### Not done: reusing each app's `og:image`
The obvious idea, investigated and rejected on four counts, recorded so nobody has to
re-litigate it:
- **They already contain the cabinet's own text.** Flameout's reads *"Watch the multiplier
  climb. Cash out before the crash. Then see why the house always wins"* — word for word
  the description the cabinet renders as live text. Every feature tile would state itself
  twice, once as unselectable, untranslatable pixels.
- **The CSP forbids them.** `img-src 'self' data:`, and a subdomain is a separate origin.
  The 2.0.0 spec locked that down on purpose: all decoration is CSS or inline SVG.
- **They don't cohere.** Blackjack is green felt on a blueprint grid, Flameout a purple
  starfield. Three tiles would read as three brands.
- **They don't all exist.** Craps, Video Poker and PAO ship none — and PAO is one of the
  three tiles that needed one. Hold'em declares one that 404s to the SPA shell.

### Accessibility
- Scenes are `aria-hidden` and contribute nothing to the accessible name. Each fades out
  before the copy begins rather than sitting behind it at low alpha.
- Below 980px the artwork scales with the tile but the copy does not, so a scene slides
  under the description as the viewport narrows — bone-300 on a full-strength stroke
  measures 1.03:1, which is not low contrast but invisible. The art is held to ambient
  strength there. No new contrast failures against the pre-change baseline.
- Reduced motion needs no new code: the global rule already stops every animation, and the
  scenes are composed to read correctly standing still.

## [2.1.0] - 2026-07-14

Sound is now off. Always.

### Changed
- **Floor audio is off on every page load, without exception.** It was on by default,
  behind an arrival curtain. That turned out to be far more annoying in practice than it
  looked on paper.
- **Nothing is persisted.** There is deliberately no stored audio preference now. If we
  remembered an "on" choice, a reload would leave the switch reading *on* over a silent
  page — browsers won't start audio without a gesture — and one stray click would bring
  the noise back unannounced. Nothing stored means nothing to be surprised by. Reload,
  revisit, come back tomorrow: silence.
- The equaliser bars on the switch read from whether the floor is *actually audible*
  rather than from the setting, so the control can never claim to be playing over a
  silent page.

### Removed
- **The Doors** — the arrival curtain. Its only job was supplying the user gesture that
  browsers require before audio may play. With sound off by default it had no job left,
  and a curtain that says "click anywhere" and then does nothing is just a click tax on
  every visit. The status-bar switch is the gesture now.

### Unchanged
- `play()` is still never called outside a user-gesture handler, and `preload="none"`
  still means zero audio bytes are fetched until the switch is actually flipped.

## [2.0.0] - 2026-07-13

A ground-up visual rebuild: from restrained "casino noir" to a modern casino floor.

> **Superseded in 2.1.0:** the audio behaviour described below (on by default, behind
> The Doors) is gone. Sound is off on every load and The Doors were removed.

### Added
- **Neon Palace design language** — violet-black canvas, cyan architecture, magenta
  energy, gold money. Neon wordmark with a polished-floor reflection.
- **The Doors** — an arrival curtain that supplies the user gesture browsers require
  before audio may play. Real `role="dialog"`, focus-managed, Escape-dismissible.
- **Floor audio** — an opt-in ambient casino loop (Opus 451 KB / AAC 563 KB, seamless
  94s). Preference defaults to on, persists, and is toggleable from the status bar.
  `preload="none"`, so first paint is untouched for every visitor.
- **The Ticker** — an LED marquee carrying the site's thesis, with a real pause control
  (WCAG 2.2.2).
- **Zoned mosaic floor** — The Pit / The Machines / The Mind, each with a glowing neon
  sign and a varied-size cabinet grid whose feature tile mirrors between zones.
- **Game cabinets** — chasing bulb strip, neon icon, and a gold badge naming the
  *method* each app uses to expose the edge.
- Vitest + `@nuxt/test-utils` test suite (**62 tests**, covering catalog data integrity,
  the audio composable's no-autoplay guarantee, the doors' focus trap, and the
  JSON-LD structured data).
- Extraction of the JSON-LD builder to `app/utils/jsonLd.ts`.

### Changed
- `catalog.ts` is now zone-shaped (`zones`, `allItems`); `simulations` / `tools` removed.
- Per-item accents saturated for neon.
- Status bar restyled and now hosts the audio switch.

### Fixed
- Reduced-motion now uses `animation: none` rather than the common `0.01ms` idiom —
  `0.01ms` runs each animation once and lands it on its *end* keyframe, which for the
  bulb chase is `opacity: 0.3`, i.e. **dark bulbs**. `none` reverts to the static
  value, leaving them lit.
- No animation touches `box-shadow`, `filter`, or any layout property — in
  `transition:` lists as much as in `@keyframes`.
- The status-bar GitHub link keeps an accessible name at phone widths, where its
  visible label is hidden.
- The sound switch's accessible name matches its visible text (WCAG 2.5.3 Label in Name).
- `bone-500` lightened to `#949db5` for contrast headroom on the smallest mono captions.

### Removed
- `AppCard.vue` (superseded by `GameCabinet.vue`).
- `SectionHeading.vue` (superseded by `ZoneSign.vue`).

### Notes
- **Badges are deliberately non-numeric.** We do not print house-edge percentages we
  cannot source from the apps themselves — the roulette wheel's zero count, Flameout's
  real edge, and the video-poker pay table are all unconfirmed. The badge is a plain
  string in `catalog.ts`; swap it once each figure is verified.

## [1.0.0] - 2026-06-14

Initial release — a from-scratch rebuild of the metaincognita landing page.

### Added
- **Nuxt 4** app (the `app/` directory structure) + **Nuxt UI 4** + **Tailwind CSS v4**, prerendered to static HTML for Netlify.
- **Casino-noir design** — gold-on-black palette, film grain, drifting suit glyphs, per-item accent glow with a cursor-tracking spotlight on each card.
- **Infographic typography** — Sora (geometric display + body) and Geist Mono (technical labels), self-hosted at build via `@nuxt/fonts`.
- **Simulations** section — eight casino simulations (Blackjack, No-Limit Hold'em, Roulette, Slots, Craps, Video Poker, Flameout, Pachinko), each linking to its `<name>.metaincognita.com` deployment.
- **Tooling** section — PAO Speed Trainer.
- Data-driven catalog (`app/data/catalog.ts`): each simulation/tool is a single array entry.
- Prominent **"not gambling"** messaging — no real money, no accounts, no login, no AI — surfaced as hero chips and reinforced in the footer.
- Fixed **open-source status bar** linking `github.com/cschweda` (MIT · free to use · fork · self-host).
- Branded **og-image** (1200×630), `favicon.svg`, and full SEO/OpenGraph/Twitter meta.
- **Plausible** analytics.
- **Netlify** deploy config (`netlify_static` nitro preset → `dist`) with security headers and a Content-Security-Policy.
- **MIT** license.

### Changed
- Replaced the previous Nuxt 3 + Vuetify starter entirely.
- Switched the package manager from Yarn to **pnpm**; pinned **Node 22** via `.nvmrc`.
