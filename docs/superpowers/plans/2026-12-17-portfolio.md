# Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: use superpowers:subagent-driven-development or superpowers:executing-plans, task by task.

**Goal:** Turn metaincognita.com into Christopher Schweda's portfolio: person first, accessibility tools second, then case studies and the full catalog.

**Architecture:** A static Nuxt site. Catalog and case study facts live in typed data files. Each case study is a small Vue page inside one shared layout. One composable sets every page's metadata and records its pageview.

**Tech stack:** Nuxt 4, Vue 3, TypeScript, Tailwind 4, Vitest. No new dependencies.

**Spec:** `docs/superpowers/specs/2026-12-17-portfolio-design.md` (approved). It holds the exact copy. The drafts and original brief are in `docs/content-drafts/`; where they differ, the spec wins.

## Global constraints

- WCAG 2.1 AA: one h1 per page, ordered headings, 44px targets, full keyboard use.
- Existing design tokens only; no new colors or animation; all images local.
- Use the approved copy exactly. No "enterprise-grade", no DynaTAC writing credit, no plain "first website".
- Work on `portfolio`; PR into `staging`; `main` only when Christopher says "ship" (15 credits).
- No AI attribution in commits. Never commit `docs/content-drafts/`, `docs/about-page.md` or `docs/case-study-w1913.md`.
- Each task: write the failing tests, see them fail, implement, see `pnpm test` pass, commit.

## Review focus (each has a test in the task named)

- An old link such as `/#pit` still lands on its section (Task 7).
- A header link to `/#projects` works from `/about` and from a case study (Task 3).
- `/?show=personal` still shows the accessibility tools, and leaving the page resets the filter (Task 1).
- A case study with no `live` link shows no empty row or dead link (Task 4).
- An unknown address such as `/work/nope` gets the 404 page, with no canonical and no pageview (Task 2).

## Tasks

### Task 1: Accessibility section and filter scope
- [ ] Files: `app/data/catalog.ts`, `app/pages/index.vue`, `app/components/GameCabinet.vue`, `OriginFilter.vue`; tests `catalog`, `index`, `GameCabinet`, `ai-readiness`.
- [ ] Produces: zone id `'accessibility'`; `CatalogItem.evidence?: { figure: string, label: string }[]`; `evidenceAsOf?: string`; `filterableItems: CatalogItem[]` (every item outside that zone).
- [ ] Tests: zone sizes `[5, 16, 3, 4, 4, 1, 5]`, total 38; order Audit, Portal, voicecap, axecap, contrastcap; evidence only on a showcase; filter reads All 33, Work 9, Personal 24; accessibility shows under all three.
- [ ] Move the five items, make the Audit the showcase with its four figures and date, and place the filter below this section.

### Task 2: Metadata for every page
- [ ] Files: create `app/composables/usePageMeta.ts`; modify `nuxt.config.ts`, `app/utils/siteDescription.ts`, `package.json` description, `app/pages/index.vue`; test `page-meta.spec.ts`.
- [ ] Produces: `usePageMeta({ path, title, description, type? }: PageMeta): void`. It sets title, description, canonical and social tags, and records one pageview on mount.
- [ ] Tests: exactly one canonical per page; none on the 404; one pageview per visit; site name is "Metaincognita"; author is Christopher Schweda.

### Task 3: Header and footer
- [ ] Files: `TheHeader.vue`, `TheFooter.vue`, create `app/data/site.ts`; tests `TheHeader`, `TheFooter`.
- [ ] Produces: `SITE = { name, role, email, linkedin, github }`. `email` stays `''` until Christopher supplies it, and email links hide while it is empty.
- [ ] Tests: links are `/work`, `/#projects`, `/about` on every route; `aria-current` is `page` on the page itself and `true` on case studies; the menu still closes on Escape; footer links name to `/about`.
- [ ] Lower the 1200px breakpoint to the narrowest width where the row fits cleanly.

### Task 4: Case study layout, with the Accessibility Audit first
- [ ] Files: create `app/data/caseStudies.ts`, `app/components/CaseStudy.vue`, `app/pages/work/accessibility-audit.vue`; test `case-studies.spec.ts`.
- [ ] Produces: `CaseStudy` type with the spec's fields (`live?` optional); `caseStudies: CaseStudy[]` in brief order; `nextStudy(slug: string): CaseStudy | undefined`; `<CaseStudy :slug>` with default and `under-the-hood` slots.
- [ ] Tests: fact list; `#under-the-hood` anchor and its link; code blocks take keyboard focus; next link; no empty row without `live`.
- [ ] Add the approved "run by an agency" paragraph to the Audit page.

### Task 5: The other seven case studies and `/work`
- [ ] Files: create seven pages in `app/pages/work/`, `app/pages/work/index.vue`, WebP images in `public/work/`; modify `catalog.ts` and `GameCabinet.vue`.
- [ ] Produces: `CatalogItem.caseStudy?: string`.
- [ ] Tests: eight routes in order; the last links to `/work`; every image exists with alt text, width and height; exactly six cards carry a "Case study" link above the card overlay.
- [ ] Capture the Adult Redeploy site at 1280x800. If that fails, leave the picture out and say so.

### Task 6: About page
- [ ] Files: create `app/pages/about.vue`; test `about.spec.ts`.
- [ ] Copy: the draft plus the spec's changes: "The people who taught me" (Clift, Krolopp, Coldren, Kane), the Clift wording, and the 1996 and 2009 entries.
- [ ] Tests: the four names and the StarTAC quotation appear; archive links are correct; project links come from the catalog; "availability" is hidden while empty.
- [ ] The 1997 entry keeps "web developer and technical writer" unless Christopher corrects it.

### Task 7: Home page
- [ ] Files: `TheHero.vue`, `app/pages/index.vue`, create `SelectedStudies.vue` and `SectionIndex.vue`; test `index.spec.ts`.
- [ ] Tests: h1 is "I write code. And fiction."; order is hero, Accessibility, three case studies (Adult Redeploy, W1913, VogelTronics), `#projects`, filter, section index, zones 02 to 07; all current and legacy anchors land; `?show=work` filters without scrolling.
- [ ] Use the spec's introduction, section text, facts and status line word for word.

### Task 8: Structured data and llms.txt
- [ ] Files: `jsonLd.ts`, `llmsTxt.ts`, `nuxt.config.ts` prerender list; tests `structured-data`, `ai-readiness`.
- [ ] Produces: `personJsonLd(): object` and `articleJsonLd(study: CaseStudy): object`.
- [ ] Tests: ProfilePage and Person on `/about` with GitHub and LinkedIn; Article on each study; no VogelTronics character, date or product given as fact; all ten new routes prerendered and listed.

### Task 9: Social card and documentation
- [ ] Files: `public/og-image.svg`, `public/og-image.png` (1200x630), `README.md`, `CHANGELOG.md`.
- [ ] The card carries the name and headline, and stays the first thing in the README.

### Task 10: Check everything, then open the PR
- [ ] `pnpm test` and `pnpm generate` pass; the built HTML holds the full copy without JavaScript.
- [ ] Run axecap, contrastcap and lightcap on all eleven pages; fix every AA failure.
- [ ] View every page at 375, 768 and 1440px, and walk the header, filter and cards by keyboard.
- [ ] Confirm no draft files are committed, push `portfolio`, and open the PR into `staging` for the free preview.

## Still needed from Christopher

- The public email address. Building can start without it; the PR must not merge until it is set.
- The 1997 job title, if the draft timeline is wrong.

## How to build it

- **Recommended: native.** I do all ten tasks in this session, then one fresh reviewer checks the whole branch. The tasks share the same few files, so handing each to a new agent would add cost and little safety.
- **Alternative: subagent-driven.** A fresh agent builds each task and another reviews it: more thorough, but slower and more expensive.
