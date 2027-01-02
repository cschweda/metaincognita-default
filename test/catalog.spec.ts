import { describe, it, expect } from 'vitest'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { zones, allItems, catalogItems, LEGACY_ANCHORS, type Span } from '~/data/catalog'

const SPANS: Span[] = ['std', 'wide', 'feature', 'banner', 'shot', 'showcase']

describe('catalog', () => {
  it('has exactly seven zones in floor order — accessibility first, then the workshop', () => {
    expect(zones.map(z => z.id)).toEqual(['accessibility', 'workshop', 'vogeltronics', 'casino-table-games', 'casino-machines', 'interactive-fiction', 'retro-games-tools-and-simulations'])
  })

  // A section's anchor is a link people are given, so it reads as the section's name:
  // lower case, words joined by hyphens, punctuation dropped.
  it('names every anchor after its section, and keeps the old anchors pointing home', () => {
    for (const z of zones) {
      expect(z.id, z.sign).toMatch(/^[a-z]+(-[a-z]+)*$/)
      expect(z.sign.toLowerCase().replace(/^the /, '').replace(/,/g, '').replace(/ /g, '-'), z.id).toBe(z.id)
    }
    for (const target of Object.values(LEGACY_ANCHORS)) {
      expect(zones.map(z => z.id)).toContain(target)
    }
  })

  it('carries all forty-seven apps', () => {
    expect(allItems).toHaveLength(47)
    expect(zones.map(z => z.items.length)).toEqual([9, 18, 3, 4, 6, 1, 6])
  })

  it('gives every item a complete, non-empty record', () => {
    for (const item of allItems) {
      expect(item.title, item.domain).toBeTruthy()
      expect(item.description, item.domain).toBeTruthy()
      expect(item.icon, item.domain).toBeTruthy()
      expect(item.badge, item.domain).toBeTruthy()
      expect(item.badgeNote, item.domain).toBeTruthy()
      expect(SPANS, item.domain).toContain(item.span)
      expect(item.accent, item.domain).toMatch(/^#[0-9a-f]{6}$/i)
      // A hostname with no scheme (GameCabinet prepends https://). Usually a
      // metaincognita.com subdomain, but a project can live anywhere (slotcar.netlify.app),
      // and one on GitHub Pages carries its project path (cschweda.github.io/v6blick). A package with no site
      // links its npm page, scope and all (npmjs.com/package/@icjia/axecap).
      expect(item.domain, item.domain).toMatch(/^[a-z0-9-]+(\.[a-z0-9-]+)+(\/@?[a-z0-9-]+)*$/)
    }
  })

  it('points every app at its GitHub repository', () => {
    for (const item of allItems) {
      if (item.repo) {
        expect(item.repo, item.domain).toMatch(/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+$/)
      }
    }
    // Every cabinet links its source. A new app whose repo is not public yet may
    // ship without one (the link affordance just stays off) — but it must be
    // named here deliberately, never forgotten.
    expect(allItems.filter(i => !i.repo).map(i => i.domain)).toEqual([])

    const repos = allItems.map(i => i.repo).filter(Boolean)
    expect(new Set(repos).size).toBe(repos.length)
  })

  it('never prints a house-edge percentage on a badge', () => {
    // The whole point: we do not ship numbers we cannot source from the apps.
    for (const item of allItems) {
      expect(item.badge.length, item.domain).toBeGreaterThan(0)
      expect(item.badge, item.domain).not.toMatch(/\d/)
      expect(item.badge, item.domain).not.toContain('%')
    }
  })

  // Every card leads with its app's own og:image. The frotz, Inc. umbrella is the one
  // showcase (a whole row, with its suite); everything else is a shot in the grid.
  it('gives every app a picture card, with a showcase for the Audit and the umbrella project', () => {
    expect(allItems.filter(i => i.span === 'showcase').map(i => i.domain)).toEqual(['audit.icjia.app', 'frotzinc.com'])
    for (const item of allItems) {
      expect(['shot', 'showcase'], item.domain).toContain(item.span)
      // a scene is drawn only where there is no picture, and now there always is one
      expect(item.art, item.domain).toBeUndefined()
    }
  })

  // The CSP is img-src 'self': a shot must be a local file, never the app's own URL.
  it('gives every card a same-origin og:image that exists, each its own', () => {
    const shots = allItems.map(i => i.shot)
    expect(new Set(shots).size).toBe(shots.length)
    for (const item of allItems) {
      expect(Boolean(item.shot), item.domain).toBe(true)
      if (item.shot) {
        expect(item.shot, item.domain).toMatch(/^\/workshop\/[a-z0-9-]+\.webp$/)
        expect(existsSync(resolve(__dirname, '../public', item.shot.slice(1))), item.domain).toBe(true)
      }
    }
  })

  // Only a showcase has the room to list a suite.
  it('lists a suite only on a showcase cabinet', () => {
    for (const item of allItems) {
      if (item.suite || item.suiteMore) expect(item.span, item.domain).toBe('showcase')
      for (const tool of item.suite ?? []) {
        expect(tool.repo, tool.name).toMatch(/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+$/)
      }
    }
  })

  // The ribbon hangs on the picture, so only a cabinet with one can carry a status.
  it('flags a status only on a cabinet with a picture', () => {
    for (const item of allItems) {
      if (item.status) expect(Boolean(item.shot), item.domain).toBe(true)
    }
    expect(allItems.filter(i => i.status).map(i => [i.domain, i.status])).toEqual([
      ['omsett.com', 'In development'],
      ['github.com/icjia/snapblick', 'In development'],
      ['textcroft.com', 'In development'],
      ['tirunculus.com', 'In development'],
      ['kv103.com', 'In development'],
      ['mothergopher.com', 'In development']
    ])
  })

  // A site that is not up yet is never linked, so the card needs its repo to link.
  // Omsett was live and was taken down (2026-12-18); KV103 and Mother Gopher have never been up.
  // The Fleet Audit is up, but behind a password: a visitor cannot open it either.
  it('marks the Fleet Audit, Omsett, KV103 and Mother Gopher not open to visitors, with a repo', () => {
    expect(allItems.filter(i => i.notLive).map(i => i.domain)).toEqual(['fleet.icjia.app', 'omsett.com', 'kv103.com', 'mothergopher.com'])
    for (const item of allItems.filter(i => i.notLive)) expect(item.repo, item.domain).toBeTruthy()
    // "yet" would be wrong for a site that was up
    expect(allItems.filter(i => i.notLiveNote).map(i => [i.domain, i.notLiveNote])).toEqual([['fleet.icjia.app', 'password protected'], ['omsett.com', 'offline for now']])
  })

  // Standing rule: in-development cabinets sit at the bottom of their zone, however
  // many there are. Nothing finished may follow one.
  it('keeps in-development cabinets last in their zone', () => {
    for (const zone of zones) {
      const flags = zone.items.map(i => Boolean(i.status))
      const first = flags.indexOf(true)
      if (first !== -1) expect(flags.slice(first).every(Boolean), zone.id).toBe(true)
    }
  })

  // Every section runs A to Z by title, case and accents aside. Two things come before
  // the alphabet: a showcase card leads its section, and cards in development go last,
  // A to Z among themselves. The Workshop's two groups are each cut from the one run.
  it('runs every section\'s cards in alphabetical order, a showcase first and the ones in development last', () => {
    const fold = (t: string) => t.replace(/ø/g, 'o').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    const sorted = (titles: string[]) => [...titles].sort((a, b) => fold(a).localeCompare(fold(b)))
    for (const zone of zones) {
      const lead = zone.items.filter(i => i.span === 'showcase' && !i.status).map(i => i.title)
      const open = zone.items.filter(i => i.span !== 'showcase' && !i.status).map(i => i.title)
      const pending = zone.items.filter(i => i.status).map(i => i.title)
      expect(zone.items.map(i => i.title), zone.id).toEqual([...sorted(lead), ...sorted(open), ...sorted(pending)])
    }
  })

  // The Workshop's two groups, For work and On my own, read `origin`. Work is code written
  // for ICJIA: anything under the ICJIA organisation or on an ICJIA address, plus
  // Omsett, v6blick and zoneblick, which are named so by hand.
  it('marks every Accessibility tool as work, every Workshop tool as either, and nothing else', () => {
    for (const zone of zones) {
      for (const item of zone.items) {
        if (zone.id === 'accessibility') expect(item.origin, item.domain).toBe('work')
        else if (zone.id === 'workshop') expect(['work', 'personal'], item.domain).toContain(item.origin)
        else expect(item.origin, item.domain).toBeUndefined()
      }
    }
  })

  it('counts anything with an ICJIA repo, address or name as work', () => {
    const workshop = zones.find(z => z.id === 'workshop')!.items
    for (const item of workshop) {
      if (/icjia/i.test(`${item.title} ${item.domain} ${item.repo ?? ''}`)) expect(item.origin, item.domain).toBe('work')
    }
    expect(workshop.filter(i => i.origin === 'work').map(i => i.title)).toEqual([
      'ICJIA GraphQL Playground', 'ICJIA Markdown Editor 2.0', 'Ipsumify', 'MetaPeek', 'plausible-mcp', 'Squish', 'v6blick', 'zoneblick', 'Omsett', 'snapblick'
    ])
    expect(workshop.filter(i => i.origin === 'personal').map(i => i.title)).toEqual([
      'aiden-portal', 'Drafter', 'Fotobogen', 'OpenMantel', 'Utenat', 'W1913', 'Textcroft', 'Tirunculus'
    ])
  })

  it('leads with the accessibility tools, the Audit first', () => {
    expect(zones[0]!.items.map(i => i.title)).toEqual([
      'ICJIA Accessibility Audit', 'a11yblick', 'axecap', 'contrastcap', 'ICJIA Accessibility Portal', 'ICJIA Fleet Audit', 'lightcap', 'viewcap', 'voicecap'
    ])
    expect(catalogItems).toHaveLength(38)
    expect(catalogItems.some(i => zones[0]!.items.includes(i))).toBe(false)
  })

  it('carries evidence only on a showcase, and always with the day it was counted', () => {
    expect(allItems.filter(i => i.evidence).map(i => i.domain)).toEqual(['audit.icjia.app'])
    for (const item of allItems) {
      expect(Boolean(item.evidence), item.domain).toBe(Boolean(item.evidenceAsOf))
      if (item.evidence) expect(item.span).toBe('showcase')
    }
    expect(zones[0]!.items[0]!.evidence!.map(e => e.figure)).toEqual(['13,180', '6,766', '325', '68'])
  })

  it('uses unique domains', () => {
    const domains = allItems.map(i => i.domain)
    expect(new Set(domains).size).toBe(domains.length)
  })
})
