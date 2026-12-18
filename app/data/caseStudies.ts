/** One case study's facts. Its prose is its page, app/pages/work/<slug>.vue. */
export interface CaseStudy {
  /** The last part of its address: /work/<slug>. */
  slug: string
  title: string
  /** For search results and social cards. */
  description: string
  /** One line, for the lists. */
  summary: string
  tags: string[]
  group: 'work' | 'personal'
  /** What the thing itself is called; the title is the story's. */
  project: string
  /**
   * The suite it belongs to, by name (`frotz, Inc.`). Studies of one family sit next to
   * each other in the list, and /work sets them apart as a group of their own.
   */
  family?: string
  role: string
  madeAt: string
  /** Year and month, `2026-03`. */
  started: string
  rebuilt?: string
  /** The day the numbers in the text were counted. They are never fetched. */
  figuresAsOf: string
  stack: string
  /**
   * Where it runs. Optional: if an ICJIA address goes away, drop this and the matching
   * `see` link, and the page still reads well.
   */
  live?: string
  source: string
  /** The links under "See it". Empty leaves the section out. */
  see: { label: string, href: string }[]
  image?: { src: string, width: number, height: number, alt: string }
}

/** In reading order: each page ends with a link to the next. */
export const caseStudies: CaseStudy[] = [
  {
    slug: 'accessibility-audit',
    title: 'A document checker that shows its work',
    description: 'How Christopher Schweda built a free accessibility checker for PDF, Word, PowerPoint and Excel files at ICJIA, and how he tests whether its grades are right.',
    summary: 'Grading documents fairly, and testing the grader.',
    tags: ['Accessibility', 'product design', 'testing'],
    group: 'work',
    project: 'ICJIA Accessibility Audit',
    role: 'Designer and developer',
    madeAt: 'Illinois Criminal Justice Information Authority (ICJIA)',
    started: '2026-03',
    figuresAsOf: '2026-12-17',
    stack: 'Nuxt 4, TypeScript, Express, SQLite, QPDF, pdf.js, veraPDF',
    live: 'https://audit.icjia.app',
    source: 'https://github.com/ICJIA/file-accessibility-audit',
    see: [
      { label: 'Try the checker', href: 'https://audit.icjia.app' },
      { label: 'Look at a sample report', href: 'https://audit.icjia.app/sample-report' },
      { label: 'Read the code', href: 'https://github.com/ICJIA/file-accessibility-audit' }
    ],
    image: {
      src: '/work/accessibility-audit.webp',
      width: 1104,
      height: 515,
      alt: 'The top of a report on a 51-page sample PDF. It has a grade of D and a score of 69 out of 100. The verdict reads: Not ready to publish. 4 fixes needed to meet WCAG 2.1 A/AA. Below are counts of 1 critical, 2 moderate and 1 minor issue.'
    }
  },
  {
    slug: 'accessibility-faqs',
    title: 'Accessibility law, in plain English',
    description: 'How Christopher Schweda wrote and built a public FAQ on digital accessibility for Illinois state employees, with answers tied to official sources.',
    summary: 'More than 100 real questions, answered for people with other jobs to do.',
    tags: ['Writing', 'research'],
    group: 'work',
    project: 'ICJIA Accessibility Portal',
    role: 'Writer, designer and developer',
    madeAt: 'Illinois Criminal Justice Information Authority (ICJIA)',
    started: '2025-12',
    figuresAsOf: '2026-12-17',
    stack: 'Nuxt 4, Vue 3, Vuetify, Markdown',
    live: 'https://accessibility.icjia.app',
    source: 'https://github.com/ICJIA/icjia-accessibility-portal',
    see: [
      { label: 'Read the FAQ', href: 'https://accessibility.icjia.app' },
      { label: 'See why you might trust it', href: 'https://accessibility.icjia.app/trust' },
      { label: 'Read the code', href: 'https://github.com/ICJIA/icjia-accessibility-portal' }
    ],
    image: {
      src: '/work/accessibility-faqs.webp',
      width: 1280,
      height: 900,
      alt: 'One question on the portal, For Content Creators, opened to show a short paragraph and a five-row table of actions and their impact.'
    }
  },
  {
    slug: 'voicecap',
    title: 'What a website sounds like',
    description: 'How Christopher Schweda built voicecap, a free tool that runs a real screen reader through a whole website and keeps every word it says.',
    summary: 'Sending a real screen reader through a whole site, and keeping every word.',
    tags: ['Automation', 'evidence for audits'],
    group: 'work',
    project: 'voicecap',
    role: 'Designer and developer',
    madeAt: 'Illinois Criminal Justice Information Authority (ICJIA)',
    started: '2026-09',
    figuresAsOf: '2026-12-17',
    stack: 'Node.js, Playwright, Guidepup, NVDA, axe-core',
    live: 'https://voicecap.icjia.app',
    source: 'https://github.com/ICJIA/voicecap',
    see: [
      { label: 'Read real reports', href: 'https://voicecap.icjia.app' },
      { label: 'Read the code', href: 'https://github.com/ICJIA/voicecap' }
    ],
    image: {
      src: '/work/voicecap.webp',
      width: 1600,
      height: 1366,
      alt: 'The top of a voicecap report. The verdict reads: 1 problem needs attention, on 32 pages. Below it are four figures: 32 of 32 pages read by NVDA, 1 problem to fix, 2,219 lines NVDA spoke, and 57 minutes 55 seconds of NVDA time.'
    }
  },
  {
    slug: 'adult-redeploy',
    title: 'Same site, new engine',
    description: 'How Christopher Schweda rebuilt a seven-year-old Illinois government website without changing how it looked, and made it faster for readers and quicker to update.',
    summary: 'Rebuilding a seven-year-old government website so that nobody had to learn it again.',
    tags: ['Web development', 'long-term care'],
    group: 'work',
    project: 'Adult Redeploy Illinois website',
    role: 'Developer',
    madeAt: 'Illinois Criminal Justice Information Authority (ICJIA)',
    started: '2019-07',
    rebuilt: '2026-05',
    figuresAsOf: '2026-12-17',
    stack: 'Astro, Tailwind CSS, Alpine.js, Strapi, Netlify',
    live: 'https://icjia.illinois.gov/adultredeploy/',
    source: 'https://github.com/ICJIA/adult-redeploy-client-next',
    see: [
      { label: 'Visit the site', href: 'https://icjia.illinois.gov/adultredeploy/' },
      { label: 'Read the code', href: 'https://github.com/ICJIA/adult-redeploy-client-next' }
    ],
    image: {
      src: '/work/adult-redeploy.webp',
      width: 1280,
      height: 800,
      alt: 'The Adult Redeploy Illinois home page. A person in a hooded jacket stands on a station platform, back to the camera, as a train blurs past. Over the photo, a black panel holds the name of the program, one sentence about its purpose, and two buttons: Learn more and FAQs.'
    }
  },
  {
    slug: 'document-search',
    title: 'Search that looks inside the documents',
    description: 'How Christopher Schweda made PDFs and Office files searchable on small websites, without running a search server.',
    summary: 'Making PDFs and Office files searchable without a search server.',
    tags: ['Software library', 'security'],
    group: 'work',
    project: '@icjia/pdf-search-index',
    role: 'Designer and developer',
    madeAt: 'Illinois Criminal Justice Information Authority (ICJIA)',
    started: '2026-05',
    figuresAsOf: '2026-12-17',
    stack: 'TypeScript, Node.js, pdf.js, Astro, Nuxt',
    live: 'https://icjia-pdf-search.netlify.app',
    source: 'https://github.com/ICJIA/pdf-search-index',
    see: [
      { label: 'Try the demo', href: 'https://icjia-pdf-search.netlify.app' },
      { label: 'Read the code', href: 'https://github.com/ICJIA/pdf-search-index' }
    ]
  },
  {
    slug: 'squish',
    title: 'Pictures that never leave your computer',
    description: 'How Christopher Schweda built Squish, a free image compressor that works entirely in the browser, with nothing uploaded.',
    summary: 'A small tool with a privacy promise you can test yourself.',
    tags: ['Interface design', 'privacy'],
    group: 'work',
    project: 'Squish',
    role: 'Designer and developer',
    madeAt: 'Illinois Criminal Justice Information Authority (ICJIA)',
    started: '2026-02',
    figuresAsOf: '2026-12-17',
    stack: 'Nuxt 4, Vue 3, TypeScript, Canvas API, Web Workers',
    live: 'https://squish.icjia.app',
    source: 'https://github.com/ICJIA/icjia-squish-2026',
    see: [
      { label: 'Try it', href: 'https://squish.icjia.app' },
      { label: 'See how it works', href: 'https://squish.icjia.app/technical-details' },
      { label: 'Read the code', href: 'https://github.com/ICJIA/icjia-squish-2026' }
    ],
    image: {
      src: '/work/squish.webp',
      width: 1072,
      height: 1072,
      alt: 'Squish with a sample photo of the Chicago skyline. A divider runs down the middle, compressed on the left and original on the right. A label reads: 822.9 KB to 274.9 KB, 67% smaller.'
    }
  },
  {
    slug: 'vogeltronics',
    title: 'The toy company that never was',
    description: 'How Christopher Schweda invented a failed Illinois toy company, wrote its history, and began building the toys.',
    summary: 'I invented a failed toy company, wrote its history, and started building the toys.',
    tags: ['Fiction', 'game design', 'sound'],
    group: 'personal',
    project: 'VogelTronics',
    role: 'Writer, designer and developer',
    madeAt: 'Personal project',
    started: '2026-07',
    figuresAsOf: '2026-12-17',
    stack: 'Fiction, HTML, TypeScript, Web Audio, SVG',
    live: 'https://vogeltronics.com',
    source: 'https://github.com/cschweda/vogeltronics-history',
    see: [
      { label: 'Read the whole story', href: 'https://vogeltronics.com' },
      { label: 'Play Gridiron', href: 'https://gridiron.vogeltronics.com' },
      { label: 'Hear VogelVox', href: 'https://vogelvox.vogeltronics.com' },
      { label: 'Read the code', href: 'https://github.com/cschweda/vogeltronics-history' }
    ],
    image: {
      src: '/work/vogeltronics.webp',
      width: 1402,
      height: 1122,
      alt: 'A staged 1981 catalog photo. A woman vacuums a living room with a small machine joined by a hose to an enormous battery pack on her back, lettered VogelTronics Whirlwind. Behind her, a bald man in a tweed jacket sits on a plaid sofa with a cigar and a newspaper.'
    }
  },
  {
    slug: 'w1913',
    title: 'A dictionary worth reading',
    description: 'How Christopher Schweda turned a plain-text copy of Webster’s 1913 dictionary into a tool for writers.',
    summary: 'Turning a million lines of plain text into a word-finder for writers.',
    tags: ['Language', 'data', 'search'],
    group: 'personal',
    project: 'W1913',
    role: 'Designer, developer and editor of the data',
    madeAt: 'Personal project',
    started: '2026-11',
    figuresAsOf: '2026-12-17',
    stack: 'Nuxt 4, TypeScript, SQLite, Node.js',
    live: 'https://w1913.com',
    source: 'https://github.com/cschweda/w1913',
    see: [
      { label: 'Look up a word', href: 'https://w1913.com' },
      { label: 'Open it anywhere and read', href: 'https://w1913.com/w/open' },
      { label: 'Read the code', href: 'https://github.com/cschweda/w1913' }
    ],
    image: {
      src: '/work/w1913.webp',
      width: 1440,
      height: 1000,
      alt: 'The W1913 page for the word Dismay. The word is set very large, above a Say it button. Below are its syllables, with the stress on the second, its history, and two numbered senses. A column on the left lists neighboring words, from Dismarshal to Dismemberment.'
    }
  },
  {
    slug: 'drafter',
    title: 'A screenplay is a text file',
    description: 'How Christopher Schweda built Drafter, a free, open-source app for writing screenplays and stage plays in plain text, where the script never leaves the writer’s device.',
    summary: 'A free screenwriting app, where the script is a plain text file that stays with its writer.',
    tags: ['Writing tools', 'privacy', 'testing'],
    group: 'personal',
    project: 'Drafter',
    role: 'Designer and developer',
    madeAt: 'Personal project',
    started: '2026-10',
    figuresAsOf: '2026-12-18',
    stack: 'Nuxt 4, Vue 3, TypeScript, CodeMirror 6, Electron',
    live: 'https://drafter.dev',
    source: 'https://github.com/cschweda/drafter',
    see: [
      { label: 'Open it and write', href: 'https://drafter.dev' },
      { label: 'Read what it is, and who it’s for', href: 'https://drafter.dev/docs/what-is-drafter/' },
      { label: 'Read the code', href: 'https://github.com/cschweda/drafter' }
    ],
    image: {
      src: '/work/drafter.webp',
      width: 1440,
      height: 900,
      alt: 'Drafter with a screenplay open. On the left is the plain-text source: a scene heading, a synopsis, and character names in color. On the right, the same scene is laid out on a sheet of paper, the way a script page looks.'
    }
  },
  {
    slug: 'fugloy',
    title: 'Take the game apart, then put it back',
    description: 'How Christopher Schweda built Fugløy, a free toolkit for reading TRS-80 programs from the 1980s, with a disassembler that proves its output rebuilds the original byte for byte.',
    summary: 'Reading 1980s TRS-80 programs, and proving the reading is right, byte for byte.',
    tags: ['Retro computing', 'reverse engineering', 'testing'],
    group: 'personal',
    project: 'Fugløy',
    role: 'Designer and developer',
    madeAt: 'Personal project',
    started: '2026-10',
    figuresAsOf: '2026-12-18',
    stack: 'TypeScript, Node.js, Nuxt 4, CodeMirror 6',
    live: 'https://app.fugloy.dev',
    source: 'https://github.com/cschweda/fugloy',
    see: [
      { label: 'Open Sea Dragon in the workbench', href: 'https://app.fugloy.dev/?example=sea-dragon&at=4B9E' },
      { label: 'Read about the toolkit', href: 'https://fugloy.dev' },
      { label: 'Read the code', href: 'https://github.com/cschweda/fugloy' }
    ],
    image: {
      src: '/work/fugloy.webp',
      width: 1440,
      height: 900,
      alt: 'Sea Dragon, a 1982 TRS-80 game, open in the Fugløy workbench. On the left is its machine code as a listing, with named routines and plain-English comments, such as one that says a routine clears the screen. On the right is a sheet about the program: where it loads, the 32K of memory it needs, the hardware it talks to, and how much of it has been decoded as code.'
    }
  },
  {
    slug: 'frotzsmith',
    title: 'Write a text adventure in a browser tab',
    description: 'How Christopher Schweda built frotzsmith, a free browser workshop for writing text adventures in Inform 6 and ZIL, with the real compilers running on the writer’s own machine.',
    summary: 'Two real compilers, running in the browser, with the game playable beside its source.',
    tags: ['Developer tools', 'WebAssembly', 'testing'],
    group: 'personal',
    project: 'frotzsmith',
    family: 'frotz, Inc.',
    role: 'Designer and developer',
    madeAt: 'Personal project',
    started: '2026-06',
    figuresAsOf: '2026-12-18',
    stack: 'Nuxt 4, TypeScript, CodeMirror 6, WebAssembly, Web Workers',
    live: 'https://frotzsmith.frotzinc.com',
    source: 'https://github.com/cschweda/frotzsmith',
    see: [
      { label: 'Write a game', href: 'https://frotzsmith.frotzinc.com' },
      { label: 'Meet the rest of frotz, Inc.', href: 'https://frotzinc.com' },
      { label: 'Read the code', href: 'https://github.com/cschweda/frotzsmith' }
    ],
    image: {
      src: '/work/frotzsmith.webp',
      width: 1440,
      height: 900,
      alt: 'frotzsmith with a small demo game open. A list of project files is on the left, the Inform 6 source is in the middle, and on the right are tabs for Results, Play, Transcript, Test Script, Skein and Map, under a Compile button.'
    }
  },
  {
    slug: 'frotzplay',
    title: 'A game you can listen to',
    description: 'How Christopher Schweda built frotzplay, a free player for text adventures made for people who use screen readers, with its accessibility promises written down and tested.',
    summary: 'A text adventure player for screen readers, with every promise written down and tested.',
    tags: ['Accessibility', 'interpreter', 'testing'],
    group: 'personal',
    project: 'frotzplay',
    family: 'frotz, Inc.',
    role: 'Designer and developer',
    madeAt: 'Personal project',
    started: '2026-11',
    figuresAsOf: '2026-12-18',
    stack: 'TypeScript, Nuxt 4, Playwright, axe-core',
    live: 'https://frotzplay.frotzinc.com',
    source: 'https://github.com/cschweda/frotzlens/tree/main/apps/play',
    see: [
      { label: 'Play a sample story', href: 'https://frotzplay.frotzinc.com' },
      { label: 'Read the accessibility contract', href: 'https://github.com/cschweda/frotzlens/blob/main/docs/accessibility.md' },
      { label: 'Read the code', href: 'https://github.com/cschweda/frotzlens/tree/main/apps/play' }
    ],
    image: {
      src: '/work/frotzplay.webp',
      width: 1100,
      height: 900,
      alt: 'A sample story, The Dark Cellar, playing in frotzplay. A status line reads Cellar, Score 0, Moves 2. Below it are two turns of the game, take lantern and down, a command line, and buttons for Undo, Save, Restore, Settings and Keyboard shortcuts.'
    }
  },
  {
    slug: 'frotzlens',
    title: 'What’s inside a story file',
    description: 'How Christopher Schweda built frotzlens, a free browser tool that opens a compiled text adventure and shows its rooms, words and code, with nothing uploaded.',
    summary: 'Opening a compiled game to show its rooms, its words and its code.',
    tags: ['Developer tools', 'reverse engineering', 'testing'],
    group: 'personal',
    project: 'frotzlens',
    family: 'frotz, Inc.',
    role: 'Designer and developer',
    madeAt: 'Personal project',
    started: '2026-11',
    figuresAsOf: '2026-12-18',
    stack: 'TypeScript, Nuxt 4, Web Workers, Playwright',
    live: 'https://frotzlens.frotzinc.com',
    source: 'https://github.com/cschweda/frotzlens',
    see: [
      { label: 'Open the sample story', href: 'https://frotzlens.frotzinc.com' },
      { label: 'Read the code', href: 'https://github.com/cschweda/frotzlens' }
    ],
    image: {
      src: '/work/frotzlens.webp',
      width: 1440,
      height: 900,
      alt: 'frotzlens showing one routine, Initialise, from a story file. Its five instructions are listed with their addresses. Below are the one place that refers to it and the five things it calls or uses, each a link. A menu on the left counts 133 objects, 722 dictionary words and 531 routines.'
    }
  }
]

/** The study after this one; undefined after the last. */
export const nextStudy = (slug: string): CaseStudy | undefined =>
  caseStudies[caseStudies.findIndex(s => s.slug === slug) + 1]
