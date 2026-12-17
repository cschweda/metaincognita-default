# Portfolio: metaincognita.com as Christopher Schweda's calling card

Date: 2026-12-17. Status: approved by Christopher, 2026-12-17.

## Intent

Christopher is retiring from the Illinois Criminal Justice Information Authority (ICJIA) and wants one address to hand to people: accessibility work, other work projects, personal projects, and an About page with background. The reader who matters most is a **prospective employer** who has just been given the link. Today the site is an anonymous catalog of 38 projects. The name appears nowhere on it.

**Success:** within one screen a stranger knows who this is and what they do. The accessibility work is the next thing they see. An email address is never more than one click away.

## Goals

1. A home page that introduces a person, then the accessibility tools, then everything else.
2. An Accessibility section of its own, first, led by ICJIA Accessibility Audit (Christopher's explicit request).
3. `/about`, with the stories of Susan Clift, Rudy Krolopp, J. David Coldren and Candice Kane.
4. `/work` and eight case studies, from the drafts in `docs/content-drafts/`.

## Non-goals

- No CMS, blog, contact form or new dependency. No new colors, no animation.
- No cards added to or dropped from the catalog: it stays at 38.
- No rewrite of the case study drafts beyond the one addition listed under Copy.

## Anti-goals

- **Claims an employer could disprove.** No "enterprise-grade"; show the evidence instead. No credit for DynaTAC documentation. No suggestion of having been a Motorola employee. No plain "ICJIA's first website".
- Presenting VogelTronics fiction as fact, in prose or structured data.
- Losing the personality of the current site to look corporate.

## Approaches

**Home page**
- *A. Add one line and links to the present page* (the original brief). Least work, but the visitor still meets a catalog first.
- *B. Person first, Accessibility section, selected case studies, then the catalog.* More work; moves the current headline down the page. **Proposed. Christopher asked for the Accessibility section and has seen a sketch of this page; approving this document approves B.**
- *C. A separate portfolio site, leaving this one alone.* Two sites to maintain and two addresses to explain. Dropped.

**Holding the copy** (Claude's call)
- *A. One Vue page per case study, sharing a `CaseStudy` layout, with facts in a typed data file.* No dependency, checked by TypeScript, and a ninth is one entry plus one page. **Chosen.**
- *B. Nuxt Content.* Nicer Markdown editing, but a dependency and a build-time database for ten pages.
- *C. A hand-written Markdown parser.* Code to maintain for no visible gain.

## Home page

```
metaincognita                 Case studies   Projects   About
--------------------------------------------------------------
Christopher Schweda
I write code.
And fiction.                  (second line in the signal green)

Web developer and writer      (introduction: see Home page copy)
Email me
About me
--------------------------------------------------------------
01 Accessibility              5 tools
[ ICJIA Accessibility Audit: full-width showcase + evidence ]
[ Accessibility Portal ]      [ voicecap    ]
[ axecap               ]      [ contrastcap ]
--------------------------------------------------------------
Selected case studies
[ Adult Redeploy ]  [ W1913 ]  [ VogelTronics ]
All case studies ->
--------------------------------------------------------------
Built out of curiosity. Given away.       (h2, id="projects")
Show: All 33 | Work 9 | Personal 24
Index of sections 02-07
02 Workshop (16) ... 07 Retro
```

- **h1:** "I write code. / And fiction." with the name above it as an ordinary line of text. The current h1 becomes the h2 over the catalog; the current facts list and lede move with it, reworded so the counts stay true.
- **Accessibility zone:** a new first zone, `id: 'accessibility'`, sign "Accessibility", nav "Accessibility", unit "tool". Title: "Accessibility tools, built to be checked." Five items move out of the Workshop in this order: ICJIA Accessibility Audit (`span: 'showcase'`), ICJIA Accessibility Portal, voicecap, axecap, contrastcap. The last four run two to a row. lightcap stays in the Workshop, since it audits performance and SEO as well.
- **Home page copy** (drafted by Claude, approved with this document):
  - Introduction: "I've worked for Illinois state government since 1997, first as a technical writer and then as a web developer, apart from nearly two years at a university press. Most of my work now is accessibility: tools that check websites and documents, and plain answers about what to fix. The rest is whatever made me curious."
  - Accessibility section text: "Five tools I built at ICJIA to find accessibility problems in websites and documents, and to explain them to the people who have to fix them. Free and open source."
  - Catalog facts: "33 more projects in 6 sections / All open source / Free / No sign-ups". The current lede stays beneath, unchanged.
- **Evidence on the lead card:** a new optional catalog field, `evidence: { figure, label }[]` plus `evidenceAsOf`, allowed only on a showcase. Values: 13,180 checks run; 6,766 automated tests; 325 documents built to fool it; 68 of its own bugs listed in public. Then "Counted December 17, 2026." Figures come from the case study draft; nothing is fetched live.
- **Filter:** sits under the catalog heading and covers only the zones below it. The Accessibility section is always shown. Counts become All 33, Work 9, Personal 24. Work shows the Workshop's nine remaining ICJIA tools. `?show=work` still applies the filter but does not scroll (Claude's call): the reader should meet the Accessibility section first, since it is ICJIA work too. The Work status line reads: "Showing 9 of 33 projects: written for work at ICJIA, along with the 5 accessibility tools above. The personal sections are hidden."
- **Section index:** the numbered links leave the header and sit in a `nav` labelled "Project sections" above the catalog. Under Work it lists only the Workshop.
- **Anchors:** every current and legacy anchor still lands. `#workshop` still means the Workshop.

## Header and footer

- Wordmark links to `/`. Links: Case studies (`/work`), Projects (`/#projects`), About (`/about`), unnumbered, with `aria-current="page"` on the current page (`/work` is also marked on case study pages, as `aria-current="true"`).
- Three links fit a row much sooner, so lower the 1200px breakpoint to whatever measures clean; keep the menu button below it.
- Footer gains "Made by Christopher Schweda, web developer and writer", linked to `/about`, and the email address. The VogelTronics statement stays.

## Case studies

- Routes, order and copy as in `docs/content-drafts/`. `claude-code-prompt.md` there is the original brief. It still governs everything this document does not change: fact list, "Under the hood" rule and `#under-the-hood` anchor, code blocks, image handling, next link, alt text. **Where the two differ, this document wins** (header, home page, email handling, catalog placement).
- `app/data/caseStudies.ts` holds slug, title, description, summary, tags, project, role, made_at, dates, stack, live, source, image. `live` is optional, so a link can be removed if an ICJIA address goes away; every page must read well without it.
- Catalog gains an optional `caseStudy` slug. Cards with one show a "Case study" link above the card overlay: Audit, Portal, voicecap, Squish, W1913, and VogelTronics: The Whole Story.

## Copy

**Audit case study, one addition** after "By the numbers", from the project's README as of 2026-12-17:

> It's built to be run by an agency, not just visited. It takes up to 25 files at a time, has an API so other programs can use it, and runs entirely on the agency's own server.

**About page.** The draft stands, with these changes.

New section after the introduction:

> ## The people who taught me
>
> I learned to write for a living, and then to code for one, because a few people were sure I could.
>
> **Susan Clift** ran Clift Communications, the Chicago firm Motorola hired to write its phone documentation. She was my boss, she was brilliant, and she was a big booster of my writing. She was also the link between us and Motorola, which is how I came to work with Rudy Krolopp.
>
> **Rudy Krolopp** was Motorola's director of industrial design. We worked together on the documentation for the MicroTAC and the StarTAC. He was a nice, gentle man, I learned a lot from him, and what I know about the DynaTAC, the phone that came before them, I learned from his stories.
>
> For the StarTAC, he wanted a manual that was breezy, almost jokey, and still accurate. One Friday afternoon, exhausted, I wrote this:
>
> > Okay, you've got a brand new phone with a bunch of nifty features. Now what?
>
> Rudy loved it. It went into [the manual](https://archive.org/details/manualsbase-id-60621).
>
> **J. David Coldren** taught me the web. In 1997, the Illinois Criminal Justice Information Authority asked me to be its web designer. I knew nothing about it. Literally nothing. **Candice Kane**, who ran the agency, figured I was smart enough to learn, and sent me to work with Coldren, a former head of the Authority, at his new office at the University of Illinois at Chicago. I went there every day for two years. He taught me HTML, CSS, ColdFusion and PHP, and together we built the Authority's first full website, [launched in 1998](https://web.archive.org/web/19981202015002/http://oicj.acsp.uic.edu/icjiadev/).

**Corrected by Christopher, 2026-12-17:** they joined ICJIA in 1997 as a technical writer/editor in the Information Systems Unit, under Terrance Gough, documenting PIMS and ALECS (not ALERTS) and training police departments. The web developer job came later, from Kane. `app/pages/about.vue` has the corrected text.

Two lines aligned with the Clift story (Claude's call):

- Introduction: "Before that, I was a technical writer at Clift Communications in Chicago, where I wrote user documentation for Motorola cell phones."
- "Writing and teaching": "I wrote user documentation for the Motorola StarTAC", in place of "the user documentation".

Timeline, 1996 entry:

> **1996.** Lead technical writer at Clift Communications in Chicago, where I wrote user documentation for Motorola's MicroTAC and StarTAC phones.

Timeline, last entry, worded to be true before and after retirement:

> **2009.** Returned to ICJIA as a web developer, responsible for more than 15 state websites and for making them accessible.

"What I can help with" stays, with accessibility first, so an employer sees what is on offer. `availability` stays hidden until it has a value.

## Metadata

- Title: "Christopher Schweda: web developer and writer". Site name becomes "Metaincognita" everywhere it now reads "Metaincognita Workshop" (Claude's call: the Workshop is one section). Description, 160 characters at most: "Christopher Schweda builds accessible websites and small, useful tools. Accessibility work, case studies, and 38 free, open-source projects."
- Each page sets its own title, description, canonical and Open Graph tags through one shared composable; the global canonical comes out of `nuxt.config.ts`. The 404 page has none.
- New social card (`public/og-image.svg` and `.png`) carrying the name and headline, in the current style. It is also the first thing in the README.
- JSON-LD: ProfilePage and Person on `/about`, Article on case studies, current blocks on home. VogelTronics is described as a work of fiction.
- Every new page records its own Plausible pageview, is prerendered, and is listed in `/llms.txt`.

## Constraints

- Nuxt 4 static site, CSP `img-src 'self'`, so every picture is local.
- WCAG 2.1 AA: one h1 per page, ordered headings, 44px targets, full keyboard use.
- Current Swiss design: `.wrap`, `.g12`, existing tokens and type scale.
- Work on the `portfolio` branch, PR into `staging`. Nothing goes to `main` until Christopher says "ship" (15 Netlify credits). No AI attribution trailers on commits.
- `docs/content-drafts/`, `docs/about-page.md` and `docs/case-study-w1913.md` are not committed.

## Verification

`pnpm test` and `pnpm generate` pass. Tests cover the new zone and counts ([5, 16, 3, 4, 4, 1, 5]), filter scope, header on every route, metadata and case study links. axecap, contrastcap and lightcap runs on every page. Each page viewed at 375, 768 and 1440px.

## Sources for factual claims

- Krolopp's title, 1982 to 1997: https://idsa.org/?p=130569
- StarTAC wording: opening of "Manual Overview" in the StarTAC 3000, 7760 and ST7762 guides (archive.org `manualsbase-id-60621`, `-60620`, `-60613`)
- 1998 site: Wayback capture dated 1998-12-02, credited to ICJIA and a University of Illinois at Chicago group. A simpler ICJIA home page was counting visits from 1996-07-26, hence "first full website".
- Everything else on the About page: Christopher.

## Needed from Christopher

1. The email address to publish. **Settled 2026-12-17**; it is in `app/data/site.ts`.

2. Job title on joining ICJIA in 1997. **Settled 2026-12-17:** technical writer/editor.

## Left to the builder

Exact breakpoint, component names, test layout, image crops, and fine spacing within the existing scale.
