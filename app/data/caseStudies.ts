/** One case study's facts. Its prose is its page, app/pages/work/<slug>.vue. */
export interface CaseStudy {
  /** The last part of its address: /work/<slug>. */
  slug: string
  title: string
  /** For search results and social cards. */
  description: string
  /** One line, for the lists: what the thing is and the one thing that sets it apart. */
  summary: string
  tags: string[]
  group: 'work' | 'personal'
  /** What the thing itself is called; the title is the story's. */
  project: string
  /**
   * The suite it belongs to, by name (`frotz, Inc.`). Studies of one family sit next to
   * each other in the list, and /case-studies sets them apart as a group of their own.
   */
  family?: string
  role: string
  madeAt: string
  /** Year and month, `2026-03`. */
  started: string
  rebuilt?: string
  /** The project's latest commit, ISO: the fallback for "Last commit", which the page fetches live from GitHub. */
  updated: string
  /** The day the numbers in the text were counted. They are never fetched. Not shown. */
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
  /** Further screenshots, placed in the text with `<StudyPicture slug extra="0">`. */
  more?: { src: string, width: number, height: number, alt: string }[]
}

/** In reading order: each page ends with a link to the next. */
export const caseStudies: CaseStudy[] = [
  {
    slug: 'accessibility-audit',
    title: 'A document checker that shows its work',
    description: 'How Christopher Schweda built a free accessibility checker for PDF, Word, PowerPoint and Excel files at ICJIA, and how he tests whether its grades are right.',
    summary: 'An enterprise-grade accessibility audit for PDF and Office files, proven on 325 trap documents.',
    tags: ['Accessibility', 'product design', 'testing'],
    group: 'work',
    project: 'ICJIA Accessibility Audit',
    role: 'Designer and developer',
    madeAt: 'Illinois Criminal Justice Information Authority (ICJIA)',
    started: '2026-03',
    updated: '2026-12-18',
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
    },
    more: [
      { src: '/work/accessibility-audit-fixes.webp', width: 1104, height: 1150, alt: 'Further down the same report. On the left, What to fix, in order: four numbered fixes, each marked critical, moderate or minor and Required by WCAG 2.1, with a Show how button. The first, Describe images with alt text, points to the pictures on pages 1 and 51. On the right, Where the points went: a score out of 100 for each of eight categories.' }
    ]
  },
  {
    slug: 'accessibility-faqs',
    title: 'Accessibility law, in plain English',
    description: 'How Christopher Schweda wrote and built a public FAQ on digital accessibility for Illinois state employees, with answers tied to official sources.',
    summary: 'More than 100 accessibility questions answered in plain English, with the law linked at its source.',
    tags: ['Writing', 'research'],
    group: 'work',
    project: 'ICJIA Accessibility Portal',
    role: 'Writer, designer and developer',
    madeAt: 'Illinois Criminal Justice Information Authority (ICJIA)',
    started: '2025-12',
    updated: '2026-12-15',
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
    title: 'The NVDA review that WCAG checkers can’t do',
    description: 'How Christopher Schweda built voicecap, a free tool that sends the NVDA screen reader through a whole website and keeps every word it says: the half of a WCAG 2.1 review that code checkers can’t do.',
    summary: 'Runs NVDA through every page of a site, recording what WCAG 2.1 code checkers can’t hear.',
    tags: ['Automation', 'evidence for audits'],
    group: 'work',
    project: 'voicecap',
    role: 'Designer and developer',
    madeAt: 'Illinois Criminal Justice Information Authority (ICJIA)',
    started: '2026-09',
    updated: '2026-12-15',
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
    },
    more: [
      { src: '/work/voicecap-problem.webp', width: 1440, height: 1270, alt: 'The report’s one problem, opened. The graphic i2i Logo is read as Unlabeled graphic, on 32 pages, 65 times. The card quotes what NVDA said in the header and in the main content, then gives the likely cause, why it matters, the fix in the code, what NVDA should say afterward, and four steps to take next.' },
      { src: '/work/voicecap-heard.webp', width: 1440, height: 439, alt: 'A panel headed Heard on this site, three ways. Three columns quote NVDA’s first lines on a page: line by line with the Down Arrow key, heading by heading with the H key, and control by control with the Tab key. Each line shows how long it took, 1.3 seconds.' }
    ]
  },
  {
    slug: 'fleet-audit',
    title: 'You can’t fix what you haven’t counted',
    description: 'How Christopher Schweda built the ICJIA Fleet Audit, which inventories and scores every document and every web page across an agency’s websites, so that accessibility repairs can be scoped, priced and tracked.',
    summary: 'Scores every document and web page on eleven state websites, so the repair work can be priced.',
    tags: ['Accessibility', 'audits at scale'],
    group: 'work',
    project: 'ICJIA Fleet Audit',
    role: 'Designer and developer',
    madeAt: 'Illinois Criminal Justice Information Authority (ICJIA)',
    started: '2026-05',
    updated: '2026-12-15',
    figuresAsOf: '2026-11-04',
    stack: 'Node.js, pdf.js, ExcelJS, axe-core, plain HTML and CSS, Netlify',
    // No `live`: the report is behind a password, so there is nothing for a visitor to open.
    source: 'https://github.com/ICJIA/icjia-fleet-audit',
    see: [
      { label: 'Read the code', href: 'https://github.com/ICJIA/icjia-fleet-audit' }
    ],
    image: {
      src: '/work/fleet-audit.webp',
      width: 1439,
      height: 1370,
      alt: 'The top of the ICJIA Fleet Audit report. Under the heading ICJIA Accessibility Fleet Audit, a panel says 3,270 files may need an accessibility audit, about 41,809 document pages, out of 6,815 files scanned across 11 ICJIA websites. A ring chart beside it reads 48 percent. A note below says the figures are a potential workload, not a fixed commitment.'
    },
    more: [
      { src: '/work/fleet-audit-sites.webp', width: 1439, height: 1212, alt: 'Two of the report’s site cards, under the heading Websites in this audit. Safe From the Start has 5 files, and none may need an audit. ICJIA Research Hub has 330 files; 262 may need an audit, about 8,862 document pages, and its file accessibility score is 62 out of 100. Each card has a picture of the site, a Site live marker and a button to view its detailed report.' },
      { src: '/work/fleet-audit-site.webp', width: 1392, height: 580, alt: 'The top of the report for one site, Adult Redeploy Illinois. It says 433 files may need audit work, about 2,947 document pages, 75.2 percent of the site’s 576 files. Below a green button to download the site’s file list is its file accessibility score: 69 out of 100, partial progress, with 416 of 433 files scored.' },
      { src: '/work/fleet-audit-web.webp', width: 1440, height: 590, alt: 'The same site’s website accessibility score, in a separate panel: 99 out of 100, grade A, with 307 of 307 pages scored. A note says this is the website’s score and not its documents’. Two cards list what is outstanding: by severity, one serious, one moderate and one minor issue; by WCAG level, none at level A or AA.' }
    ]
  },
  {
    slug: 'adult-redeploy',
    title: 'Same site, new engine',
    description: 'How Christopher Schweda rebuilt a seven-year-old Illinois government website without changing how it looked, and made it faster for readers and quicker to update.',
    summary: 'A seven-year-old government site rebuilt underneath, with nothing changed on top.',
    tags: ['Web development', 'long-term upkeep'],
    group: 'work',
    project: 'Adult Redeploy Illinois website',
    role: 'Developer',
    madeAt: 'Illinois Criminal Justice Information Authority (ICJIA)',
    started: '2019-07',
    rebuilt: '2026-05',
    updated: '2026-12-15',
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
    title: 'Document search without the search server',
    description: 'How Christopher Schweda built a free package that adds search inside PDFs and Office files to an existing website, doing the job of a paid search server with no server, no Java and no fees.',
    summary: 'Adds search inside PDFs and Office files to any website, with no search server and no fees.',
    tags: ['Software library', 'security'],
    group: 'work',
    project: '@icjia/pdf-search-index',
    role: 'Designer and developer',
    madeAt: 'Illinois Criminal Justice Information Authority (ICJIA)',
    started: '2026-05',
    updated: '2026-12-15',
    figuresAsOf: '2026-12-17',
    stack: 'TypeScript, Node.js, pdf.js, Astro, Nuxt',
    live: 'https://icjia-pdf-search.netlify.app',
    source: 'https://github.com/ICJIA/pdf-search-index',
    see: [
      { label: 'Try the demo', href: 'https://icjia-pdf-search.netlify.app' },
      { label: 'Read the code', href: 'https://github.com/ICJIA/pdf-search-index' }
    ],
    image: {
      src: '/work/document-search.webp',
      width: 1440,
      height: 1130,
      alt: 'The package’s live demo. Four of its 14 sample documents are listed, three PDFs and a Word file, each with its page count and how many characters of text were pulled out of it. A scanned PDF is flagged: needs OCR, title only. Below is a box to search all 14, with a choice of three search engines.'
    }
  },
  {
    slug: 'squish',
    title: 'Pictures that never leave your computer',
    description: 'How Christopher Schweda built Squish, a free image compressor that works entirely in the browser, with nothing uploaded.',
    summary: 'An image compressor that uploads nothing, with a privacy promise you can test in airplane mode.',
    tags: ['Interface design', 'privacy'],
    group: 'work',
    project: 'Squish',
    role: 'Designer and developer',
    madeAt: 'Illinois Criminal Justice Information Authority (ICJIA)',
    started: '2026-02',
    updated: '2026-12-14',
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
    slug: 'metapeek',
    title: 'One link, seven previews',
    description: 'How Christopher Schweda built MetaPeek at ICJIA, a free tool that shows how a link will look when it is shared on seven platforms, and gives the code to fix it.',
    summary: 'Shows how one link will look on seven platforms at once, and hands you the code to fix it.',
    tags: ['Web development', 'security', 'search'],
    group: 'work',
    project: 'MetaPeek',
    role: 'Designer and developer',
    madeAt: 'Illinois Criminal Justice Information Authority (ICJIA)',
    started: '2026-02',
    updated: '2026-12-15',
    figuresAsOf: '2026-12-18',
    stack: 'Nuxt 4, Vue 3, TypeScript, Netlify Functions, headless Chromium, Supabase',
    live: 'https://metapeek.icjia.app',
    source: 'https://github.com/ICJIA/icjia-metapeek',
    see: [
      { label: 'Check a link', href: 'https://metapeek.icjia.app' },
      { label: 'Read why it matters, with sources', href: 'https://metapeek.icjia.app/why' },
      { label: 'Read the code', href: 'https://github.com/ICJIA/icjia-metapeek' }
    ],
    image: {
      src: '/work/metapeek.webp',
      width: 1100,
      height: 1175,
      alt: 'MetaPeek’s Platform Preview step, for a sample page. Six cards show the same link as it would appear on Google, Facebook, LinkedIn, X, WhatsApp and Slack. Each has the page’s title and description, and all but Google its picture, cropped and cut short the way that platform does it. The seventh, iMessage, is out of the picture.'
    },
    more: [
      { src: '/work/metapeek-score.webp', width: 1100, height: 1003, alt: 'MetaPeek’s score for the sample page: 88 out of 100, grade B, with two issues to fix. The title is 68 characters, over the limit of 60, and the description is 185, over 160. Below, a bar for each of seven categories shows its weight and its score: two at 60 out of 100, five at 100.' }
    ]
  },
  {
    slug: 'graphql-playground',
    title: 'One page for every API',
    description: 'How Christopher Schweda built the ICJIA GraphQL Playground, a free, open-source page for writing and testing queries against any public GraphQL API.',
    summary: 'Write and test queries against any public GraphQL API, on a page that remembers each one.',
    tags: ['Developer tools', 'security'],
    group: 'work',
    project: 'ICJIA GraphQL Playground',
    role: 'Designer and developer',
    madeAt: 'Illinois Criminal Justice Information Authority (ICJIA)',
    started: '2026-02',
    updated: '2026-12-23',
    figuresAsOf: '2026-12-23',
    stack: 'Nuxt 4, Vue 3, TypeScript, CodeMirror 6, Netlify Functions',
    live: 'https://playground.icjia.app',
    source: 'https://github.com/ICJIA/graphql-playground',
    see: [
      { label: 'Try it', href: 'https://playground.icjia.app' },
      { label: 'Read the security review', href: 'https://github.com/ICJIA/graphql-playground#red-team--blue-team-review-december-23-2026' },
      { label: 'Read the code', href: 'https://github.com/ICJIA/graphql-playground' }
    ],
    image: {
      src: '/work/graphql-playground.webp',
      width: 1440,
      height: 900,
      alt: 'The playground, connected to a public API about the cartoon Rick and Morty. On the left is a nine-line query asking for each character’s name, species and status. On the right is the answer, a list that starts with Rick Sanchez, Human, Alive. A round green button between them runs the query.'
    },
    more: [
      { src: '/work/graphql-playground-docs.webp', width: 1440, height: 900, alt: 'The Schema Explorer, a panel open over the right side of the playground. Under a search box it lists the nine queries this API accepts, such as character, characters and episodes, each with the values it takes and the type it returns. A collapsed heading below reads Types (17).' }
    ]
  },
  {
    slug: 'a11yblick',
    title: 'Two engines, one honest score',
    description: 'How Christopher Schweda built a11yblick, a free, self-hosted accessibility monitor for one website or many, on two open-source engines, Alfa and axe-core. Pre-release.',
    summary: 'A free, self-hosted accessibility monitor that reconciles two open-source engines into one score.',
    tags: ['Accessibility', 'pre-release'],
    group: 'work',
    project: 'a11yblick',
    role: 'Designer and developer',
    madeAt: 'Illinois Criminal Justice Information Authority (ICJIA)',
    started: '2026-12',
    updated: '2026-12-21',
    figuresAsOf: '2026-12-21',
    stack: 'Nuxt 4, TypeScript, SQLite, Playwright, Alfa, axe-core, Docker Compose',
    live: 'https://a11yblick.com',
    source: 'https://github.com/cschweda/a11yblick',
    see: [
      { label: 'See the running summary', href: 'https://app.a11yblick.com/summary' },
      { label: 'See sample reports', href: 'https://a11yblick.com' },
      { label: 'Read the design', href: 'https://github.com/cschweda/a11yblick/blob/main/docs/design.md' },
      { label: 'Follow the code', href: 'https://github.com/cschweda/a11yblick' }
    ],
    // Both pictures are of the running instance, app.a11yblick.com, on December 21, 2026:
    // its public summary and its "Can I trust this?" page, which need no sign-in.
    image: {
      src: '/work/a11yblick.webp',
      width: 1100,
      height: 1456,
      alt: 'The public summary of the running a11yblick, headed How accessible are our websites? A box beside the heading counts 6 websites checked and 4,408 pages tested in the latest scores, with the most recent check on December 21, 2026. Below, two sites each show an Automated WCAG 2.1 AA score of 100.0, out of 100, no automated failure found, with a note that every page was read. DVFR has 49 pages tested, checked 2 times. i2i has 36 pages tested, checked 3 times. For both, the change over time reads No change.'
    },
    more: [
      { src: '/work/a11yblick-engines.webp', width: 1100, height: 672, alt: 'A table from the running app, headed How a11yblick reconciles them: element by element, before anything is counted. Its columns are Alfa says, axe-core says, Result and The test that holds it, which links each row to the test that enforces it. Where both failed, the result is Failed, both engines agree. Where one failed and the other passed, had no rule or could not tell, the result is Failed, labelled with the engine that found it. Where one could not tell and the other did not fail, the result is Needs review, not in the score. Where both passed, Passed.' }
    ]
  },
  {
    slug: 'vogeltronics',
    title: 'The toy company that never was',
    description: 'How Christopher Schweda invented a failed Illinois toy company, wrote its history, and began building the toys.',
    summary: 'A toy company I invented: I wrote its twenty-two-year history, and now I’m building its toys.',
    tags: ['Fiction', 'game design', 'sound'],
    group: 'personal',
    project: 'VogelTronics',
    role: 'Writer, designer and developer',
    madeAt: 'Personal project',
    started: '2026-07',
    updated: '2026-07-29',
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
    summary: 'The 1913 Webster’s, rebuilt so writers can find a word by meaning, by rhythm or by who used it.',
    tags: ['Language', 'data', 'search'],
    group: 'personal',
    project: 'W1913',
    role: 'Designer, developer and editor of the data',
    madeAt: 'Personal project',
    started: '2026-11',
    updated: '2026-12-13',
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
    },
    more: [
      { src: '/work/w1913-home.webp', width: 1440, height: 900, alt: 'The W1913 home page. Under the heading Look up any word in the 1913 Webster’s is one large search box and a Look up button. Three numbered steps explain how to search, and six words are offered to try: sublime, saunter, petrichor, susurrus, gossamer and lambent.' }
    ]
  },
  {
    slug: 'drafter',
    title: 'Professional screenwriting software, given away',
    description: 'How Christopher Schweda built Drafter, a free, open-source app for writing screenplays and stage plays in plain text, where the script never leaves the writer’s device.',
    summary: 'A free screenwriting app that types like the paid ones, and opens and saves their scripts.',
    tags: ['Writing tools', 'privacy', 'testing'],
    group: 'personal',
    project: 'Drafter',
    role: 'Designer and developer',
    madeAt: 'Personal project',
    started: '2026-10',
    updated: '2026-12-15',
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
    },
    more: [
      { src: '/work/drafter-classic.webp', width: 1440, height: 900, alt: 'Drafter in Classic Mode with the same script. On the left, the scene is typed with no marks, each name and speech already in its place, under a bar of buttons for Scene, Action, Character, Dialogue and Transition. On the right is the finished script page.' },
      { src: '/work/drafter-cards.webp', width: 1440, height: 900, alt: 'Drafter’s Cards tab beside the script. Twelve scenes are laid out as cards under the headings Act One, Act Two and Act Three. Each card has its scene number, its heading, a one-line summary, its length in eighths of a page, and a color along its top edge.' }
    ]
  },
  {
    // Nothing runs yet: this is the story of the design. The picture is a diagram, and says
    // so. `live` is a landing page. Add a real screenshot and the tests' results as they come.
    slug: 'textcroft',
    title: 'A CMS you can walk away from',
    description: 'How Christopher Schweda is designing Textcroft, a free, open-source headless CMS that keeps every page in a readable text file, or in SQLite if you choose. In development.',
    summary: 'A headless CMS, still being designed, that keeps every page in a file you can open without it.',
    tags: ['Publishing', 'software design', 'in development'],
    group: 'personal',
    project: 'Textcroft',
    role: 'Designer and developer',
    madeAt: 'Personal project',
    started: '2026-12',
    updated: '2026-12-23',
    figuresAsOf: '2026-12-23',
    stack: 'Planned: Nuxt 4, TypeScript, TipTap, GraphQL Yoga, SQLite, Git',
    live: 'https://textcroft.com',
    source: 'https://github.com/cschweda/textcroft',
    see: [
      { label: 'Visit the landing page', href: 'https://textcroft.com' },
      { label: 'Read the design', href: 'https://github.com/cschweda/textcroft/blob/main/docs/design.md' },
      { label: 'Follow the code', href: 'https://github.com/cschweda/textcroft' }
    ],
    image: {
      src: '/work/textcroft.webp',
      width: 1440,
      height: 900,
      alt: 'A diagram of the design, marked: Nothing runs yet. On the left is one article as a text file, First Frost, with its title and date at the top and a pull quote written into the text as a named component. Arrows lead from it to two boxes on the right. One shows the article returned by the REST API, the other a GraphQL query that asks for its title and body.'
    }
  },
  {
    slug: 'fugloy',
    title: 'Take the game apart, then put it back',
    description: 'How Christopher Schweda built Fugløy, a free toolkit for reading TRS-80 programs from the 1980s, with a disassembler that proves its output rebuilds the original byte for byte.',
    summary: 'A TRS-80 disassembler that proves its listing rebuilds the original program, byte for byte.',
    tags: ['Retro computing', 'reverse engineering', 'testing'],
    group: 'personal',
    project: 'Fugløy',
    role: 'Designer and developer',
    madeAt: 'Personal project',
    started: '2026-10',
    updated: '2026-11-13',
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
    slug: 'pulpframe',
    title: 'A comic library for the whole collection',
    description: 'How Christopher Schweda built PulpFrame, a free comic book library and reader for large collections that runs in the browser, with no subscription, no account and nothing uploaded.',
    summary: 'PulpFrame is a free comic book library and reader for large collections, with no subscription.',
    tags: ['Reading', 'privacy', 'free software'],
    group: 'personal',
    project: 'PulpFrame',
    role: 'Designer and developer',
    madeAt: 'Personal project',
    started: '2026-12',
    updated: '2026-12-06',
    figuresAsOf: '2026-12-18',
    stack: 'Nuxt 4, TypeScript, SQLite and libarchive as WebAssembly, pdf.js, Tauri',
    live: 'https://pulpframe.com',
    source: 'https://github.com/cschweda/pulpframe',
    see: [
      { label: 'Try the demo comics', href: 'https://pulpframe.com' },
      { label: 'Read what it keeps, and where', href: 'https://pulpframe.com/privacy' },
      { label: 'Read the code', href: 'https://github.com/cschweda/pulpframe' }
    ],
    image: {
      src: '/work/pulpframe.webp',
      width: 1440,
      height: 900,
      alt: 'PulpFrame’s home page. Under a banner drawn like a pulp magazine cover, a heading reads: Read your comics up close. Below it are two buttons, Add a library and Try the demo, and a note that the demo is four public-domain comics from 1940 to 1950.'
    }
  },
  {
    slug: 'holdem',
    title: 'Twenty-seven opponents and no AI',
    description: 'How Christopher Schweda built a free No-Limit Texas Hold’em simulator with the coach, live odds and hand review of a paid poker trainer, and 27 computer opponents written by hand.',
    summary: 'A free Texas Hold’em simulator with the coach, live odds and hand review that paid trainers sell.',
    tags: ['Games', 'simulation', 'testing'],
    group: 'personal',
    project: 'No-Limit Hold’em Simulator',
    role: 'Designer and developer',
    madeAt: 'Personal project',
    started: '2026-03',
    updated: '2026-12-12',
    figuresAsOf: '2026-12-18',
    stack: 'Nuxt 4, Vue 3, TypeScript, Pinia, Vitest',
    live: 'https://holdem.metaincognita.com',
    source: 'https://github.com/cschweda/metaincognita-holdem',
    see: [
      { label: 'Play a hand', href: 'https://holdem.metaincognita.com' },
      { label: 'Read how the opponents decide', href: 'https://github.com/cschweda/metaincognita-holdem#how-the-bot-intelligence-works' },
      { label: 'Read the code', href: 'https://github.com/cschweda/metaincognita-holdem' }
    ],
    image: {
      src: '/work/holdem.webp',
      width: 1440,
      height: 864,
      alt: 'A poker table in the simulator, on the player’s turn with a pair of tens. On the right, the coach says to call 24 dollars and gives the reason, above the numbers behind it and a plain-words read on the opponent who bet. A running commentary is on the left.'
    },
    more: [{
      src: '/work/holdem-tv.webp',
      width: 1440,
      height: 864,
      alt: 'The same table in TV mode, with an opponent’s cards face up. On the left, two commentators take turns. Mon calls the action: Hero has 9 outs to the heart flush draw. Chorman answers: A draw! The most hopeful hand in poker. It’s like buying a lottery ticket, except you paid 50 dollars for it.'
    }, {
      src: '/work/holdem-analysis.webp',
      width: 1440,
      height: 712,
      alt: 'The simulator’s Bot Analysis Report after a run of 3,000 hands. For a two-player table of 1,000 hands it gives the average pot and how often hands ended before the flop, then a table comparing each opponent’s observed numbers with its targets, and a list of interesting hands to open.'
    }]
  },
  {
    slug: 'video-poker',
    title: 'What a mistake costs',
    description: 'How Christopher Schweda built a video poker trainer that works out every possible draw for every hand, and tells the player what each mistake cost, to the cent.',
    summary: 'A video poker trainer that works out every possible draw, and prices each mistake to the cent.',
    tags: ['Games', 'probability', 'teaching'],
    group: 'personal',
    project: 'Video Poker Trainer',
    role: 'Designer and developer',
    madeAt: 'Personal project',
    started: '2026-04',
    updated: '2026-12-12',
    figuresAsOf: '2026-12-18',
    stack: 'Nuxt 4, Vue 3, TypeScript, Pinia, Web Workers',
    live: 'https://videopoker.metaincognita.com',
    source: 'https://github.com/cschweda/metaincognita-video-poker',
    see: [
      { label: 'Play a hand', href: 'https://videopoker.metaincognita.com' },
      { label: 'Read the history of the players who beat it', href: 'https://github.com/cschweda/metaincognita-video-poker#the-brief-fascinating-era-of-professional-video-poker' },
      { label: 'Read the code', href: 'https://github.com/cschweda/metaincognita-video-poker' }
    ],
    image: {
      src: '/work/video-poker.webp',
      width: 1440,
      height: 900,
      alt: 'The Video Poker Trainer’s opening screen. Six games are listed, each with the percentage it pays back. Below them, Jacks or Better has five pay tables to pick from, labeled 9/6 down to 6/5, with returns from 99.54 percent down to 95 percent.'
    }
  },
  {
    slug: 'frotzsmith',
    title: 'Write a text adventure in a browser tab',
    description: 'How Christopher Schweda built frotzsmith, a free browser workshop for writing text adventures in Inform 6 and ZIL, with the real compilers running on the writer’s own machine.',
    summary: 'The real Inform 6 and ZIL compilers in a browser tab, with the game playable beside its source.',
    tags: ['Developer tools', 'WebAssembly', 'testing'],
    group: 'personal',
    project: 'frotzsmith',
    family: 'frotz, Inc.',
    role: 'Designer and developer',
    madeAt: 'Personal project',
    started: '2026-06',
    updated: '2026-12-15',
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
    summary: 'A text adventure player built for screen readers, with every accessibility promise tested.',
    tags: ['Accessibility', 'interpreter', 'testing'],
    group: 'personal',
    project: 'frotzplay',
    family: 'frotz, Inc.',
    role: 'Designer and developer',
    madeAt: 'Personal project',
    started: '2026-11',
    updated: '2026-11-09',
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
    summary: 'Opens a compiled text adventure, and checks its decompiled source by compiling it again.',
    tags: ['Developer tools', 'reverse engineering', 'testing'],
    group: 'personal',
    project: 'frotzlens',
    family: 'frotz, Inc.',
    role: 'Designer and developer',
    madeAt: 'Personal project',
    started: '2026-11',
    updated: '2026-12-15',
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
    },
    more: [
      { src: '/work/frotzlens-map.webp', width: 1440, height: 900, alt: 'frotzlens’s Map page for a story file. A note says the game has 19 rooms and starts in Wind-Scoured Mesa. Below, the rooms are drawn as boxes joined by lines for their exits, with the starting room outlined. Two exits worked out as the game runs are drawn dashed.' }
    ]
  }
]

/** The study after this one; undefined after the last. */
export const nextStudy = (slug: string): CaseStudy | undefined =>
  caseStudies[caseStudies.findIndex(s => s.slug === slug) + 1]
