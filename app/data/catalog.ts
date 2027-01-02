/**
 * Footprint on a zone's mosaic grid. DOM order matters — see main.css.
 * `shot` is The Workshop's tile: half the floor wide, led by the app's own
 * og:image instead of a drawn scene. `showcase` is the same picture across the
 * whole floor, set beside the copy — for an umbrella project with a suite to list.
 */
export type Span = 'std' | 'wide' | 'feature' | 'banner' | 'shot' | 'showcase'

/**
 * Selects a cabinet's bespoke line-art scene. See CabinetArt.vue.
 * The Swiss layout (v3) does not draw the scenes: a card without an og:image shows
 * its lucide pictogram instead. The scenes stay in CabinetArt.vue, tested, for reuse.
 * `pao` currently has no cabinet: The Mind is off the floor while its zone is
 * rethought.
 */
export type ArtKey = 'blackjack' | 'holdem' | 'flameout' | 'roulette' | 'pachinko' | 'pao' | 'slotcar' | 'vogeltronics' | 'rovacon' | 'gridiron'

/**
 * Who a Workshop tool was written for: `work` is code written for ICJIA (anything
 * under the ICJIA organisation or on an ICJIA address, and the few named so by hand:
 * Omsett, v6blick and zoneblick); `personal` is my own, written out of curiosity. The
 * Workshop shows the two under headings of their own, work first.
 */
export type Origin = 'work' | 'personal'

export interface CatalogItem {
  /** Display name shown on the cabinet. */
  title: string
  /** One-line description, lifted from each app's own metadata. */
  description: string
  /**
   * Hostname, no scheme; the cabinet's live-link affordance. Usually a
   * `<name>.metaincognita.com` subdomain, but a project can live anywhere it
   * likes (The Arcade's slot car sim ships on `slotcar.netlify.app`), and one on
   * GitHub Pages carries its project path (`cschweda.github.io/v6blick`). A package
   * with no site links its npm page (`npmjs.com/package/@icjia/axecap`).
   */
  domain: string
  /**
   * Full GitHub URL; the cabinet's view-source affordance. Every app is open
   * source — optional only so a cabinet whose repo is not public, or not started, yet
   * shows no link rather than a dead one.
   */
  repo?: string
  /** lucide icon name (rendered as `i-lucide-<icon>`). Never an emoji. */
  icon: string
  /** Per-item neon accent driving the glow, bulb strip, ring and icon tint. */
  accent: string
  /**
   * The gold chip: the *method* by which this app exposes the edge.
   * Deliberately non-numeric — we do not print house-edge percentages we
   * cannot source from the app itself. See the design spec.
   */
  badge: string
  /** Caption beneath the chip. */
  badgeNote: string
  span: Span
  /**
   * The bespoke scene that fills the tile's dead band. Every roomy span gets
   * one — only a `std` cabinet has no room, and would just be crowded. Where it
   * is set it replaces the watermark glyph; the two must never both render.
   */
  art?: ArtKey
  /**
   * A `shot` cabinet's picture: the app's own og:image, copied into
   * `public/workshop/` (the CSP is `img-src 'self'`, so it must be same-origin).
   * Root-relative path, e.g. `/workshop/drafter.webp`.
   */
  shot?: string
  /**
   * An umbrella project's member tools, each a name, a one-line note and its
   * source repo (two tools may share one), and the slug of its case study if it has
   * one, listed under the description. Only a
   * `showcase` cabinet has room for it.
   */
  suite?: { name: string, note: string, repo?: string, caseStudy?: string }[]
  /** One closing line after the suite: what is still to come. */
  suiteMore?: string
  /**
   * A short state worth flagging, e.g. `In development`: drawn as a ribbon across
   * the top-right corner of the picture, so only a `shot` or `showcase` cabinet
   * can carry one.
   */
  status?: string
  /**
   * The domain is the project's, but a visitor cannot open it: nothing is served there
   * yet, or it is behind a password (the Fleet Audit). The card prints the
   * domain with "not live yet" and links nothing but the source; the structured data
   * and llms.txt point at the repo instead. Drop it the day the site goes up.
   */
  notLive?: boolean
  /** What the card says beside a `notLive` domain. Defaults to `not live yet`; a site that was up and came down says so, and so does one behind a password. */
  notLiveNote?: string
  /**
   * Figures that back a project's claims, drawn under its description. Only a
   * `showcase` has room. Counted by hand on `evidenceAsOf`, never fetched.
   */
  evidence?: { figure: string, label: string }[]
  /** The slug of its case study on this site: the card then links /work/<slug>. */
  caseStudy?: string
  /** The day the evidence was counted, as printed ("December 17, 2026"). */
  evidenceAsOf?: string
  /** schema.org applicationCategory. Defaults to `GameApplication`. */
  category?: string
  /**
   * The operating systems an installed package runs on (`macOS, Linux`). Only a tool
   * installed from npm has one: the structured data then calls it a
   * SoftwareApplication. Everything else is a WebApplication.
   */
  runsOn?: string
  /** Work or personal. Every Accessibility and Workshop tool carries one, and no other card does. */
  origin?: Origin
}

export interface Zone {
  /**
   * The section's scroll anchor (metaincognita.com/#<id>), so it is a link people are
   * given: it reads as the section's name. Renamed anchors stay reachable through
   * LEGACY_ANCHORS below.
   */
  id: 'accessibility' | 'workshop' | 'vogeltronics' | 'casino-table-games' | 'casino-machines' | 'interactive-fiction' | 'retro-games-tools-and-simulations'
  /** The zone's name, shown above its title and in the page index. */
  sign: string
  /** Its label in the top navigation. */
  nav: string
  /** Zone neon colour. */
  color: string
  title: string
  /** Optional: the part of `title` set in the accent colour. */
  titleAccent?: string
  sub: string
  /** Singular noun; ZoneSign pluralises it by count. */
  unit: string
  items: CatalogItem[]
}

export const zones: Zone[] = [
  {
    // First: the work an employer should meet first.
    // The lead card runs the whole row; the other eight run two to a row, A to Z by title
    // (a test holds every section to that order).
    id: 'accessibility',
    sign: 'Accessibility',
    nav: 'Accessibility',
    color: '#5aa67d',
    title: 'Accessibility tools, built to be checked.',
    titleAccent: 'Accessibility tools',
    sub: 'Nine tools I built at ICJIA to find accessibility problems in websites and documents, and to explain them to the people who have to fix them. Free and open source.',
    unit: 'tool',
    items: [
      {
        title: 'ICJIA Accessibility Audit',
        description: 'Free accessibility checker for PDF, Word, PowerPoint and Excel: an instant WCAG 2.1 AA score with fix-it guidance for ADA Title II and Illinois IITAA.',
        domain: 'audit.icjia.app',
        caseStudy: 'accessibility-audit',
        repo: 'https://github.com/ICJIA/file-accessibility-audit',
        icon: 'scan-search',
        accent: '#19c9b4',
        badge: 'Instant score',
        badgeNote: 'with fix-it guidance',
        span: 'showcase',
        shot: '/workshop/accessibility-audit.webp',
        evidence: [
          { figure: '13,180', label: 'checks run' },
          { figure: '6,766', label: 'automated tests' },
          { figure: '325', label: 'documents built to fool it' },
          { figure: '68', label: 'of its own bugs, listed in public' }
        ],
        evidenceAsOf: 'December 17, 2026',
        category: 'UtilitiesApplication',
        origin: 'work'
      },
      {
        // Written for ICJIA. Pre-release: everything planned for version 1 is built and
        // running on a first server, and 1.0 is not tagged yet. a11yblick.com is its
        // landing page, with sample reports. Its own design says how to name the engines:
        // Alfa "developed by Siteimprove" is a fact; "open-source Siteimprove" is not to be said.
        title: 'a11yblick',
        description: 'Accessibility monitoring for one website or many, free and on your own server. It crawls each site on a schedule, checks every page with two open-source engines, Alfa and axe-core, and reports one score for WCAG 2.1 A and AA. Pre-release: version 1.0 is not tagged yet.',
        domain: 'a11yblick.com',
        caseStudy: 'a11yblick',
        repo: 'https://github.com/cschweda/a11yblick',
        icon: 'radar',
        accent: '#ff4f00',
        badge: 'Accessibility monitor',
        badgeNote: 'two engines, one score',
        span: 'shot',
        shot: '/workshop/a11yblick.webp',
        category: 'UtilitiesApplication',
        origin: 'work'
      },
      {
        // Written for ICJIA: an MCP server and command-line tool. It has no site of its
        // own, so the card links its npm page.
        title: 'axecap',
        description: 'Accessibility audits of any web page for Claude and other coding agents. It runs axe-core directly, at WCAG level A, AA or AAA, and compresses the huge raw report into plain text short enough for a model to read, fix from and run again.',
        domain: 'npmjs.com/package/@icjia/axecap',
        repo: 'https://github.com/ICJIA/axecap-mcp',
        icon: 'accessibility',
        accent: '#ff3b30',
        badge: 'WCAG audits',
        badgeNote: 'compressed for Claude',
        span: 'shot',
        shot: '/workshop/axecap.webp',
        category: 'DeveloperApplication',
        runsOn: 'macOS, Linux',
        origin: 'work'
      },
      {
        // Written for ICJIA: an MCP server and command-line tool. It has no site of its
        // own, so the card links its npm page.
        title: 'contrastcap',
        description: 'Color contrast audits for Claude and other coding agents. Where text sits on a gradient, a photo or an overlay, axe-core can only say “needs review”; contrastcap samples the pixels as rendered, decides, and suggests a color that passes.',
        domain: 'npmjs.com/package/@icjia/contrastcap',
        repo: 'https://github.com/ICJIA/contrastcap-mcp',
        icon: 'contrast',
        accent: '#30d158',
        badge: 'Contrast audits',
        badgeNote: 'settled pixel by pixel',
        span: 'shot',
        shot: '/workshop/contrastcap.webp',
        category: 'DeveloperApplication',
        runsOn: 'macOS, Linux',
        origin: 'work'
      },
      {
        // The ICJIA Accessibility Portal: a countdown to the ADA Title II deadline,
        // with FAQs and guidance for Illinois state agencies.
        title: 'ICJIA Accessibility Portal',
        description: 'Countdown to the ADA Title II accessibility deadline (April 26, 2027, extended from April 24, 2026), with resources, FAQs and guidance for Illinois state agencies.',
        domain: 'accessibility.icjia.app',
        caseStudy: 'accessibility-faqs',
        repo: 'https://github.com/ICJIA/icjia-accessibility-portal',
        icon: 'accessibility',
        accent: '#a47bff',
        badge: 'Deadline countdown',
        badgeNote: 'FAQs and guidance',
        span: 'shot',
        shot: '/workshop/accessibility-portal.webp',
        category: 'ReferenceApplication',
        origin: 'work'
      },
      {
        // Written for ICJIA: it scores every document and page on the agency's sites.
        // The site is up, but behind a Netlify password, because the report lists every
        // file on every site. So the card prints the address without linking it, and
        // links the source, which is public.
        title: 'ICJIA Fleet Audit',
        caseStudy: 'fleet-audit',
        description: 'Scores every document and every web page across ICJIA’s websites for accessibility, and publishes the results as one report for auditors, remediators and lawyers. The report lists every file on every site, so it sits behind a password. The source is open, and can be adapted to another fleet of websites.',
        domain: 'fleet.icjia.app',
        repo: 'https://github.com/ICJIA/icjia-fleet-audit',
        icon: 'files',
        accent: '#ff8a3d',
        badge: 'Fleet-wide audit',
        badgeNote: 'every file, every page',
        span: 'shot',
        shot: '/workshop/fleet-audit.webp',
        category: 'UtilitiesApplication',
        origin: 'work',
        notLive: true,
        notLiveNote: 'password protected'
      },
      {
        // Written for ICJIA: an MCP server and command-line tool. It has no site of its
        // own, so the card links its npm page.
        title: 'lightcap',
        description: 'Google Lighthouse audits for Claude and other coding agents: performance, accessibility, best practices and SEO. It compresses the huge raw report into a short plain-text list of what to fix, and a re-audit shows what changed since the last run.',
        domain: 'npmjs.com/package/@icjia/lightcap',
        repo: 'https://github.com/ICJIA/lightcap-mcp',
        icon: 'gauge',
        accent: '#ffd60a',
        badge: 'Lighthouse audits',
        badgeNote: 'compressed for Claude',
        span: 'shot',
        shot: '/workshop/lightcap.webp',
        category: 'DeveloperApplication',
        runsOn: 'macOS, Linux',
        origin: 'work'
      },
      {
        // Written for ICJIA: an MCP server and command-line tool. It has no site of its
        // own, so the card links its npm page.
        title: 'viewcap',
        description: 'Screenshots and screencasts of web pages, for Claude and other coding agents. It captures a full page or a single element, sized and tiled so that the model sees every image at full resolution.',
        domain: 'npmjs.com/package/@icjia/viewcap',
        repo: 'https://github.com/ICJIA/viewcap-mcp',
        icon: 'camera',
        accent: '#0a84ff',
        badge: 'Web page screenshots',
        badgeNote: 'sized for Claude',
        span: 'shot',
        shot: '/workshop/viewcap.webp',
        category: 'DeveloperApplication',
        runsOn: 'macOS, Linux',
        origin: 'work'
      },
      {
        // Written for ICJIA: it drives NVDA through a site's pages on a Windows PC and
        // keeps what it says. The card links the site built from the shared reports.
        title: 'voicecap',
        description: 'A real screen reader, NVDA, reads each page of a website the way a blind visitor would, and voicecap saves every word it says as plain-text transcripts. Code checkers test the markup; this is the other half of an accessibility review, how the page sounds.',
        domain: 'voicecap.icjia.app',
        caseStudy: 'voicecap',
        repo: 'https://github.com/ICJIA/voicecap',
        icon: 'audio-lines',
        accent: '#f6b73c',
        badge: 'Screen reader audits',
        badgeNote: 'every word NVDA says',
        span: 'shot',
        shot: '/workshop/voicecap.webp',
        category: 'DeveloperApplication',
        origin: 'work'
      }
    ]
  },
  {
    id: 'workshop',
    sign: 'The Workshop',
    nav: 'Workshop',
    color: '#00d6ff',
    title: 'Tools I built and use.',
    titleAccent: 'Tools I built',
    sub: 'Software I wrote for my own use and for work. Free, open source, no sign-ups, and your files stay yours.',
    unit: 'tool',
    items: [
      {
        title: 'aiden-portal',
        description: 'A dashboard for my Fellow Aiden coffee brewer: a live trace of every brew, profiles and schedules, a brew log and a descale tally. It runs on my own machine and is reachable only over Tailscale; the demo runs on invented data.',
        domain: 'aiden-portal.netlify.app',
        repo: 'https://github.com/cschweda/aiden-portal',
        icon: 'coffee',
        accent: '#fbbf24',
        badge: 'Tailscale only',
        badgeNote: 'no public address',
        span: 'shot',
        shot: '/workshop/aiden-portal.webp',
        category: 'UtilitiesApplication',
        origin: 'personal'
      },
      {
        title: 'Drafter',
        description: 'Write screenplays and stage plays in plain-text Fountain and watch the formatted pages build as you type, or draft a novel in Markdown.',
        domain: 'drafter.dev',
        repo: 'https://github.com/cschweda/drafter',
        icon: 'clapperboard',
        accent: '#8fb8ff',
        badge: 'Plain-text Fountain',
        badgeNote: 'or classic enter and tab',
        span: 'shot',
        shot: '/workshop/drafter.webp',
        category: 'DesignApplication',
        caseStudy: 'drafter',
        origin: 'personal'
      },
      {
        title: 'Fotobogen',
        description: 'A publishing platform for photographs. Install it, upload your pictures, and publish them on a website of your own.',
        domain: 'fotobogen.com',
        repo: 'https://github.com/cschweda/fotobogen',
        icon: 'images',
        accent: '#ff3b30',
        badge: 'Photo publishing',
        badgeNote: 'free and open source',
        span: 'shot',
        shot: '/workshop/fotobogen.webp',
        category: 'MultimediaApplication',
        origin: 'personal'
      },
      {
        title: 'ICJIA GraphQL Playground',
        description: 'Write and test queries against any public GraphQL API, with suggestions from its own schema. Every API keeps its own tabs, and your work is saved in your browser.',
        domain: 'playground.icjia.app',
        caseStudy: 'graphql-playground',
        repo: 'https://github.com/ICJIA/graphql-playground',
        icon: 'braces',
        accent: '#34d399',
        badge: 'Any GraphQL API',
        badgeNote: 'no setup, no sign-up',
        span: 'shot',
        shot: '/workshop/graphql-playground.webp',
        category: 'DeveloperApplication',
        origin: 'work'
      },
      {
        title: 'ICJIA Markdown Editor 2.0',
        description: 'Accessible Markdown editor for ICJIA researchers. Write, preview and export Markdown documents.',
        domain: 'markdown.icjia.cloud',
        repo: 'https://github.com/ICJIA/icjia-markdown-editor-2026',
        icon: 'file-pen-line',
        accent: '#a98bff',
        badge: 'Accessible editor',
        badgeNote: 'write, preview, export',
        span: 'shot',
        shot: '/workshop/markdown-editor.webp',
        category: 'DesignApplication',
        origin: 'work'
      },
      {
        title: 'Ipsumify',
        description: 'Generate lorem ipsum placeholder text with Markdown support, themed variants and a free public API. No sign-up required.',
        domain: 'ipsumify.com',
        repo: 'https://github.com/ICJIA/ipsumify-next-2026',
        icon: 'pilcrow',
        accent: '#2ee6a8',
        badge: 'Free public API',
        badgeNote: 'no sign-up required',
        span: 'shot',
        shot: '/workshop/ipsumify.webp',
        category: 'UtilitiesApplication',
        origin: 'work'
      },
      {
        title: 'MetaPeek',
        description: 'Inspect, preview and fix a page’s HTML meta tags and Open Graph markup, and see how a link will look when it is shared on seven platforms. Free, open source, no login.',
        domain: 'metapeek.icjia.app',
        repo: 'https://github.com/ICJIA/icjia-metapeek',
        icon: 'tags',
        accent: '#3b82f6',
        badge: 'Share previews',
        badgeNote: 'seven platforms at once',
        span: 'shot',
        shot: '/workshop/metapeek.webp',
        caseStudy: 'metapeek',
        category: 'DeveloperApplication',
        origin: 'work'
      },
      {
        title: 'OpenMantel',
        description: 'A digital picture frame you host yourself: a small computer behind a monitor, and your photos on every screen in the house. No subscription, no one else’s cloud.',
        domain: 'openmantel.com',
        repo: 'https://github.com/cschweda/openmantel',
        icon: 'image',
        accent: '#ff8a5c',
        badge: 'Self-hosted',
        badgeNote: 'your photos, your server',
        span: 'shot',
        shot: '/workshop/openmantel.webp',
        category: 'MultimediaApplication',
        origin: 'personal'
      },
      {
        // Written for ICJIA: an MCP server and command-line tool. It has no site of its
        // own, so the card links its npm page.
        title: 'plausible-mcp',
        description: 'Ask Claude, or another coding agent, how your websites are doing. It queries your own Plausible Analytics server for visits, top pages, sources and goals, compares each period with the one before, and answers in short plain text instead of raw data.',
        domain: 'npmjs.com/package/@icjia/plausible-mcp',
        repo: 'https://github.com/ICJIA/plausible-mcp',
        icon: 'chart-line',
        accent: '#7c83ff',
        badge: 'Website analytics',
        badgeNote: 'compressed for Claude',
        span: 'shot',
        shot: '/workshop/plausible-mcp.webp',
        category: 'DeveloperApplication',
        runsOn: 'macOS, Windows, Linux',
        origin: 'work'
      },
      {
        title: 'Squish',
        description: 'Image compression for writers and developers. It runs in your browser, with a live preview. Nothing is uploaded.',
        domain: 'squish.icjia.app',
        caseStudy: 'squish',
        repo: 'https://github.com/ICJIA/icjia-squish-2026',
        icon: 'shrink',
        accent: '#8be36a',
        badge: 'In your browser',
        badgeNote: 'nothing is uploaded',
        span: 'shot',
        shot: '/workshop/squish.webp',
        category: 'MultimediaApplication',
        origin: 'work'
      },
      {
        title: 'Utenat',
        description: 'Utenat is free, open-source software for memorizing anything you need to say aloud: a monologue, a speech, a poem, or your part in a scene. The name is Norwegian for by heart.',
        domain: 'utenat.com',
        repo: 'https://github.com/cschweda/utenat',
        icon: 'drama',
        accent: '#f2efe8',
        badge: 'Learn it by heart',
        badgeNote: 'speeches and lines',
        span: 'shot',
        shot: '/workshop/utenat.webp',
        category: 'EducationalApplication',
        origin: 'personal'
      },
      {
        // An early build: `v6blick check` and `v6blick doctor` work; the whole-page
        // test is designed and not built. No domain of its own, so the card links
        // the project page on GitHub Pages. Not flagged "In development".
        title: 'v6blick',
        description: 'Does your site work for someone who has no IPv4? An IPv6 readiness test for websites, written in Rust. It connects over IPv4 and over IPv6 separately, compares the two, and says what breaks and how to fix it.',
        domain: 'cschweda.github.io/v6blick',
        repo: 'https://github.com/cschweda/v6blick',
        icon: 'network',
        accent: '#4fb3ff',
        // The badge rule bans digits (no unsourced numbers), so "IPv6" goes in the note.
        badge: 'Readiness test',
        badgeNote: 'IPv4 against IPv6',
        span: 'shot',
        shot: '/workshop/v6blick.webp',
        category: 'DeveloperApplication',
        origin: 'work'
      },
      {
        // The badge rule bans digits, so the year stays in the title and description.
        title: 'W1913',
        description: 'Webster’s Revised Unabridged Dictionary of 1913, read the way a writer reads it: more than a hundred thousand words, parsed from the public-domain text.',
        domain: 'w1913.com',
        caseStudy: 'w1913',
        repo: 'https://github.com/cschweda/w1913',
        icon: 'book-a',
        accent: '#ff3b30',
        badge: 'A writer’s dictionary',
        badgeNote: 'public domain',
        span: 'shot',
        shot: '/workshop/w1913.webp',
        category: 'ReferenceApplication',
        origin: 'personal'
      },
      {
        // An early pre-release: the one-shot `zoneblick check` command works; the
        // daemon, history and web UI are still to come. Not flagged "In development".
        title: 'zoneblick',
        description: 'A self-hosted DNS zone watchdog, written in Rust. It asks every authoritative nameserver directly and checks the answers, so you can see when your DNS has drifted. An early release: the one-shot check command works today.',
        domain: 'zoneblick.com',
        repo: 'https://github.com/cschweda/zoneblick',
        icon: 'radar',
        accent: '#ff4a33',
        badge: 'DNS zone watchdog',
        badgeNote: 'self-hosted, in Rust',
        span: 'shot',
        shot: '/workshop/zoneblick.webp',
        category: 'DeveloperApplication',
        origin: 'work'
      },
      // Finished tools above this line run A to Z by title (case and accents aside;
      // a test holds the order). Cabinets flagged "In development" always go last in
      // the zone, however many there are: a finished tool is added above this line,
      // never below it. The page
      // draws them as a group of their own, under an "In development" rule.
      {
        // Omsett is Norwegian for "to translate, to convert".
        title: 'Omsett',
        description: 'A free, open-source file converter that runs in your browser: images, audio, documents, data, archives, fonts, subtitles and common video. Drop a file, pick a format; nothing leaves your device.',
        domain: 'omsett.com',
        repo: 'https://github.com/cschweda/omsett',
        icon: 'arrow-right-left',
        accent: '#3d6dff',
        badge: 'File converter',
        badgeNote: 'runs in your browser',
        span: 'shot',
        shot: '/workshop/omsett.webp',
        category: 'UtilitiesApplication',
        origin: 'work',
        // Taken down on 2026-12-18 (server trouble); nothing is served at omsett.com for now.
        status: 'In development',
        notLive: true,
        notLiveNote: 'offline for now'
      },
      {
        // Written for ICJIA. In development: the design is written and nothing runs yet. It
        // has no site, so the card links the repo. Drop `status` when it ships, and move the
        // card up into the alphabetical run.
        title: 'snapblick',
        description: 'A free, self-hosted backup manager for DigitalOcean. It will show every server you run, what’s backed up and what isn’t, then restore those backups on a schedule and start the app, so you know they work before you need them. The design is written; nothing runs yet.',
        domain: 'github.com/icjia/snapblick',
        repo: 'https://github.com/ICJIA/snapblick',
        icon: 'database-backup',
        accent: '#3ddc97',
        badge: 'Backup manager',
        badgeNote: 'restores tested on a schedule',
        span: 'shot',
        shot: '/workshop/snapblick.webp',
        category: 'DeveloperApplication',
        origin: 'work',
        status: 'In development'
      },
      {
        // In development: the design and a landing page are done, and nothing can be installed
        // yet. textcroft.com went up on 2026-12-23. Drop `status` when the CMS ships, then move
        // the card up into the alphabetical run. A croft is a small farm.
        title: 'Textcroft',
        description: 'A free, open-source headless CMS for Node that keeps your content in readable files, or in SQLite if you’d rather. Write in a visual editor, and any website can read it through REST or GraphQL. The design is written; nothing runs yet.',
        domain: 'textcroft.com',
        caseStudy: 'textcroft',
        repo: 'https://github.com/cschweda/textcroft',
        icon: 'sprout',
        accent: '#35c15f',
        badge: 'Headless CMS',
        badgeNote: 'files or SQLite, no database server',
        span: 'shot',
        shot: '/workshop/textcroft.webp',
        category: 'DeveloperApplication',
        origin: 'personal',
        status: 'In development'
      },
      {
        // In development: the workspace and a one-page teaser at tirunculus.com are
        // done; the course itself is still to be built. Drop `status` when it ships,
        // and move the card up into the alphabetical run.
        title: 'Tirunculus',
        description: 'A grammar-first Latin course built on classical authors: fifty chapters, a drill engine, and every form traceable to a public-domain source or to original writing. The name is Latin for a raw recruit.',
        domain: 'tirunculus.com',
        repo: 'https://github.com/cschweda/tirunculus',
        icon: 'scroll-text',
        accent: '#f2b23e',
        badge: 'A Latin course',
        badgeNote: 'grammar first, classical authors',
        span: 'shot',
        shot: '/workshop/tirunculus.webp',
        status: 'In development',
        category: 'EducationalApplication',
        origin: 'personal'
      }
    ]
  },
  {
    id: 'vogeltronics',
    sign: 'VogelTronics',
    nav: 'VogelTronics',
    color: '#ff4436',
    title: 'VogelTronics: A Fictional History.',
    titleAccent: 'VogelTronics:',
    sub: 'Elk Grove Village, Illinois, 1961 to 1983: twenty-two years of chasing American childhood and never quite catching it, then one loud swerve into electronics at the end. Every toy here is rebuilt from the ground up, with no trademarks borrowed and nothing lifted.',
    unit: 'exhibit',
    items: [
      {
        title: 'Gridiron',
        description: 'The 1977 LED football handheld, rebuilt for solo play: one bright blip against five tacklers, four downs to move the chains, and a kick on fourth. Keyboard-first.',
        domain: 'gridiron.vogeltronics.com',
        repo: 'https://github.com/cschweda/vogeltronics-gridiron-i',
        icon: 'gamepad-2',
        accent: '#ff2a1a',
        badge: 'Nine yards of LED',
        badgeNote: 'it thinks two plays ahead',
        span: 'shot',
        shot: '/workshop/gridiron.webp'
      },
      {
        title: 'VogelTronics: The Whole Story',
        description: 'The magazine-style corporate history, from Elk Grove Village in 1961 to the crash of 1983, forever in the wrong place at the wrong time.',
        domain: 'vogeltronics.com',
        caseStudy: 'vogeltronics',
        repo: 'https://github.com/cschweda/vogeltronics-history',
        icon: 'factory',
        accent: '#ff4436',
        badge: 'Games that think!',
        badgeNote: 'the whole sad story',
        span: 'shot',
        shot: '/workshop/vogel-history.webp'
      },
      {
        title: 'VogelVox',
        description: 'VogelTronics’ flagship voice chip, rebuilt as Votrax-class formant speech synthesis in the browser. Type a phrase, hear 1980 arcade speech.',
        domain: 'vogelvox.vogeltronics.com',
        repo: 'https://github.com/cschweda/vogeltronics-vogel-vox',
        icon: 'audio-waveform',
        accent: '#f4efe6',
        badge: 'Formant synthesis',
        badgeNote: 'the voice that shouldn’t exist',
        span: 'shot',
        shot: '/workshop/vogelvox.webp'
      }
    ]
  },
  {
    id: 'casino-table-games',
    sign: 'Casino Table Games',
    nav: 'Casino Table Games',
    color: '#2fe58f',
    title: 'Casino Table Games rebuilt as open-source simulations.',
    titleAccent: 'Casino Table Games',
    sub: 'True odds, basic strategy and the exact house edge, all out in the open. No money, no sign-ups.',
    unit: 'table',
    items: [
      {
        title: 'Blackjack Trainer',
        description: 'Basic-strategy coaching and Hi-Lo card counting on rules taken straight from official casino documents.',
        domain: 'blackjack.metaincognita.com',
        repo: 'https://github.com/cschweda/metaincognita-blackjack',
        icon: 'spade',
        accent: '#2fe58f',
        badge: 'Basic strategy',
        badgeNote: 'plus the Hi-Lo count',
        span: 'shot',
        shot: '/workshop/blackjack.webp'
      },
      {
        title: 'Craps Simulator',
        description: 'A browser craps table for learning the line, the odds bets and where the edge really hides.',
        domain: 'craps.metaincognita.com',
        repo: 'https://github.com/cschweda/metaincognita-craps',
        icon: 'dice-5',
        accent: '#35baff',
        badge: 'True odds',
        badgeNote: 'the zero-edge bet',
        span: 'shot',
        shot: '/workshop/craps.webp'
      },
      {
        title: 'No-Limit Hold’em',
        description: 'No-Limit Texas Hold’em against 27 bots, with live equity, outs, pot odds and hand ranges as you play, and every hand there to replay and study.',
        domain: 'holdem.metaincognita.com',
        repo: 'https://github.com/cschweda/metaincognita-holdem',
        icon: 'club',
        accent: '#8a8cff',
        badge: 'Live equity',
        badgeNote: 'odds as you play',
        span: 'shot',
        shot: '/workshop/holdem.webp',
        caseStudy: 'holdem'
      },
      {
        title: 'Roulette Trainer',
        description: 'A wheel run by real physics, tested for fairness by simulation. See exactly why you can’t beat it.',
        domain: 'roulette.metaincognita.com',
        repo: 'https://github.com/cschweda/metaincognita-roulette',
        icon: 'disc-3',
        accent: '#ff4d63',
        badge: 'Real physics',
        badgeNote: 'no rigging required',
        span: 'shot',
        shot: '/workshop/roulette.webp'
      }
    ]
  },
  {
    id: 'casino-machines',
    sign: 'Casino Machines',
    nav: 'Casino Machines',
    color: '#ff1ba6',
    title: 'Casino Machines rebuilt as open-source simulations.',
    titleAccent: 'Casino Machines',
    sub: 'Reels, pins and multipliers. The loudest machines on any floor, and the ones that take the most. Here is exactly how.',
    unit: 'machine',
    items: [
      {
        title: 'Flameout',
        description: 'Watch the multiplier climb and cash out before the crash. Then see why the house always wins.',
        domain: 'flameout.metaincognita.com',
        repo: 'https://github.com/cschweda/metaincognita-flameout',
        icon: 'flame',
        accent: '#ff7a3d',
        badge: 'The crash curve',
        badgeNote: 'cash out or burn',
        span: 'shot',
        shot: '/workshop/flameout.webp'
      },
      {
        title: 'Loose Cannons',
        description: 'Four ships hide on a small sea, and two dice pick each shot. Place your fleet, chase the point, and see what one more missile is really worth.',
        domain: 'loose-cannons.netlify.app',
        repo: 'https://github.com/cschweda/loose-cannons',
        icon: 'anchor',
        accent: '#2fd3c0',
        badge: 'Real dice odds',
        badgeNote: 'one more shot?',
        span: 'shot',
        shot: '/workshop/loose-cannons.webp'
      },
      {
        title: 'Pachinko Parlor',
        description: 'Ball-drop physics and payout pockets, with the odds behind the pins laid bare.',
        domain: 'pachinko.metaincognita.com',
        repo: 'https://github.com/cschweda/metaincognita-pachinko',
        icon: 'circle-dot',
        accent: '#ff5bb0',
        badge: 'Ball physics',
        badgeNote: 'the house sets the pins',
        span: 'shot',
        shot: '/workshop/pachinko.webp'
      },
      {
        title: 'Slots Simulator',
        description: 'Reel strips, virtual-reel weights and the exact house edge across eight kinds of machine.',
        domain: 'slots.metaincognita.com',
        repo: 'https://github.com/cschweda/metaincognita-slots',
        icon: 'cherry',
        accent: '#ffb62e',
        badge: 'Exact odds',
        badgeNote: 'every reel weight',
        span: 'shot',
        shot: '/workshop/slots.webp'
      },
      {
        title: 'Two-Bit Downs',
        description: 'Five toy horses run around a table, 1990s casino style. Pick the two that finish first and second, and see what the odds board really pays.',
        domain: 'two-bit-downs.netlify.app',
        repo: 'https://github.com/cschweda/metaincognita-horserace',
        icon: 'trophy',
        accent: '#e8b04a',
        badge: 'Odds on show',
        badgeNote: 'pretend quarters only',
        span: 'shot',
        shot: '/workshop/two-bit-downs.webp'
      },
      {
        title: 'Video Poker Trainer',
        description: 'Optimal play, pay-table literacy and bankroll management, taught one hand at a time.',
        domain: 'videopoker.metaincognita.com',
        repo: 'https://github.com/cschweda/metaincognita-video-poker',
        icon: 'diamond',
        accent: '#c46bff',
        badge: 'Optimal play',
        badgeNote: 'ranked by expected value',
        span: 'shot',
        shot: '/workshop/videopoker.webp',
        caseStudy: 'video-poker'
      }
    ]
  },
  {
    id: 'interactive-fiction',
    sign: 'Interactive Fiction',
    nav: 'Interactive Fiction',
    color: '#ffb627',
    title: 'Interactive Fiction Tools.',
    titleAccent: 'Interactive Fiction',
    sub: 'In 1979 Infocom wrote its adventures for an imaginary computer, the Z-machine, so one story file could run on the many home computers of the day: you type GO NORTH or OPEN MAILBOX, and the game answers in prose. The format outlived the company, and people still write for it. frotz, Inc. is the umbrella for my Z-machine tools, which run in the browser and are open source.',
    unit: 'suite',
    items: [
      {
        title: 'frotz, Inc.',
        description: 'Instruments for the Z-machine: everything that used to come in the box, and a few things that didn’t. Write, build, play, inspect and ship Infocom-style text adventures, all in the browser.',
        domain: 'frotzinc.com',
        repo: 'https://github.com/cschweda/frotzinc',
        icon: 'scroll-text',
        accent: '#ffb627',
        badge: 'One suite',
        badgeNote: 'write, play, inspect, ship',
        span: 'showcase',
        shot: '/workshop/frotzinc.webp',
        suite: [
          {
            name: 'frotzsmith',
            note: 'A browser workshop for writing games in Inform 6 and ZIL. The real compilers run as WebAssembly and build Z-machine or Glulx story files on your own machine; play them inline and test them with a skein.',
            repo: 'https://github.com/cschweda/frotzsmith',
            caseStudy: 'frotzsmith'
          },
          {
            name: 'frotzplay',
            note: 'A Z-machine player built for screen readers and strict security policies. Your story files are never uploaded. Ships as part of frotzlens.',
            repo: 'https://github.com/cschweda/frotzlens',
            caseStudy: 'frotzplay'
          },
          {
            name: 'frotzlens',
            note: 'Opens a story file and shows what is inside: header, object tree, dictionary, grammar, strings and cross-referenced disassembly. Given Inform’s debug file, it uses the names from the source.',
            repo: 'https://github.com/cschweda/frotzlens',
            caseStudy: 'frotzlens'
          }
        ],
        suiteMore: 'Still to come: a debugger, a release packager, a linter and a regression tester.',
        category: 'DeveloperApplication'
      }
    ]
  },
  {
    id: 'retro-games-tools-and-simulations',
    sign: 'Retro Games, Tools and Simulations',
    // The full name does not fit the top bar below ~1380px; this one does at 1200.
    nav: 'Retro & Simulations',
    color: '#ff6a2b',
    title: 'Retro Games, Tools and Simulations.',
    titleAccent: 'Retro',
    sub: 'No edge here and nothing to beat, just games, tools and simulations built for the joy of it. A slot car track from 1971, a TRS-80 toolkit, a comic book reader and a model railroad to plan and run; a 1980s radio station and a Gopher server on the way.',
    unit: 'project',
    items: [
      {
        title: 'AFX Slot Car Simulator',
        description: 'Photoreal 1970s HO slot cars. Squeeze the trigger, brake into the corner, or fly off into the shag carpet.',
        domain: 'slotcar.netlify.app',
        repo: 'https://github.com/cschweda/slotcarsim',
        icon: 'car-front',
        accent: '#ff6a2b',
        badge: 'Analog throttle',
        badgeNote: 'no house, just the track',
        span: 'shot',
        shot: '/workshop/slotcar.webp'
      },
      {
        title: 'Fugløy',
        description: 'Take TRS-80 Model I and III programs apart: a disassembler whose output rebuilds the original byte for byte, a workbench that explains every line, and an emulator.',
        domain: 'fugloy.dev',
        repo: 'https://github.com/cschweda/fugloy',
        icon: 'cpu',
        accent: '#5fe3c9',
        badge: 'Byte-exact round trip',
        badgeNote: 'read faithfully',
        span: 'shot',
        shot: '/workshop/fugloy.webp',
        caseStudy: 'fugloy',
        category: 'DeveloperApplication'
      },
      {
        title: 'PulpFrame',
        description: 'A comic book library and reader that runs in your browser: point it at your folders of comics and old pulp magazines and read them page by page in full color, zooming in as close as you like. Your files never leave your computer.',
        domain: 'pulpframe.com',
        repo: 'https://github.com/cschweda/pulpframe',
        icon: 'book-open',
        accent: '#ef4a2f',
        badge: 'Up close',
        badgeNote: 'CBZ, CBR, CB7 and PDF',
        span: 'shot',
        shot: '/workshop/pulpframe.webp',
        category: 'MultimediaApplication',
        caseStudy: 'pulpframe'
      },
      {
        // The app writes its own name in lower case.
        title: 'railjoiner',
        description: 'A free, open-source planner for N-scale model railroad layouts that runs in your browser: lay the track, check the benchwork, shape the terrain, get a shopping list with real part numbers, then run trains on it.',
        domain: 'railjoiner.com',
        repo: 'https://github.com/cschweda/railjoiner',
        icon: 'train-track',
        accent: '#ff5a2b',
        badge: 'Model railroad',
        badgeNote: 'plan it, then run the trains',
        span: 'shot',
        shot: '/workshop/railjoiner.webp'
      },
      // Finished projects above, A to Z. Cabinets flagged "In development" always go
      // last in the zone (a test holds it), under the "In development" rule. Drop
      // `status` when one ships and move it up into the run.
      {
        // In development: the design is done; the build starts with the audio core.
        title: 'KV103',
        description: 'A 1980s small-town radio station simulator: cue 45s on two turntables, fire spots from the cart machines, read the transmitter and give the legal ID, then take home an aircheck tape of your shift.',
        domain: 'kv103.com',
        repo: 'https://github.com/cschweda/kv103',
        icon: 'radio',
        accent: '#ffc83d',
        badge: 'Classic rock radio',
        badgeNote: 'KVCA, Canton, Missouri, 1982',
        span: 'shot',
        shot: '/workshop/kv103.webp',
        status: 'In development',
        notLive: true
      },
      {
        // In development: the design, the mockups and a teaser page are in the repo, and
        // nothing runs yet. mothergopher.com does not resolve (checked 2026-12-19): drop
        // `notLive` when the teaser goes up, and `status` when the server ships, then
        // move the card up into the alphabetical run. The project writes its name as
        // two words; Gopherpup is its client family.
        title: 'Mother Gopher',
        description: 'A Gopher server written from scratch, and Gopherpup, its clients for the browser and the terminal. Gopher (RFC 1436) is the internet of menus that came before the web: the server turns a plain folder of files into menus on port 70. The design is written; nothing runs yet.',
        domain: 'mothergopher.com',
        repo: 'https://github.com/cschweda/mothergopher',
        icon: 'folder-tree',
        accent: '#ffb000',
        badge: 'Gopher server and clients',
        badgeNote: 'RFC 1436, port 70',
        span: 'shot',
        shot: '/workshop/mothergopher.webp',
        status: 'In development',
        notLive: true
      }
    ]
  }
]

/**
 * Anchors the sections used to have, from the casino-floor design, mapped to the ones
 * they have now. Links already given out (metaincognita.com/#pit) still land on the
 * right section: the page swaps the old anchor for the new one on load.
 */
export const LEGACY_ANCHORS: Record<string, Zone['id']> = {
  pit: 'casino-table-games',
  machines: 'casino-machines',
  fiction: 'interactive-fiction',
  arcade: 'retro-games-tools-and-simulations',
  'retro-games': 'retro-games-tools-and-simulations',
  'retro-games-and-tools': 'retro-games-tools-and-simulations'
}

/** Where a project is: its site, or its repo while the site is not live yet. */
export const projectUrl = (item: CatalogItem) =>
  item.notLive && item.repo ? item.repo : `https://${item.domain}`

/** Every item on the floor, in floor order. Drives the JSON-LD ItemList. */
export const allItems: CatalogItem[] = zones.flatMap(z => z.items)

/** The catalog proper: everything after the Accessibility section, which leads the page. */
export const catalogItems: CatalogItem[] = zones.filter(z => z.id !== 'accessibility').flatMap(z => z.items)
