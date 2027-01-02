import { describe, it, expect, afterEach } from 'vitest'
import { nextTick } from 'vue'
import { enableAutoUnmount } from '@vue/test-utils'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import IndexPage from '~/pages/index.vue'
import { zones, allItems, LEGACY_ANCHORS } from '~/data/catalog'

enableAutoUnmount(afterEach)

describe('index page', () => {
  // A makeover, not a cut: every project in the catalog is on the page as a card,
  // the in-development ones included.
  it('draws a card for every project in the catalog', async () => {
    const w = await mountSuspended(IndexPage)
    expect(w.findAll('article.cab')).toHaveLength(allItems.length)
    expect(w.findAll('.cab-title').map(t => t.text()).sort()).toEqual(allItems.map(i => i.title).sort())
  })

  it('draws the zones in floor order, each labelled by its own heading', async () => {
    const w = await mountSuspended(IndexPage)
    const sections = w.findAll('main > section.zone')
    expect(sections.map(s => s.attributes('id'))).toEqual(zones.map(z => z.id))
    for (const s of sections) {
      const id = s.attributes('aria-labelledby')!
      expect(s.find(`h2#${id}`).exists()).toBe(true)
    }
  })

  // Finished tools and in-development ones are separate groups: the flagged cards
  // sit in their own grid, under a rule that names the group.
  it('sets the in-development cards apart from the live ones', async () => {
    const w = await mountSuspended(IndexPage)
    const workshop = w.find('#workshop')

    const live = workshop.findAll('.floor:not(.floor-pending) .cab')
    expect(live).toHaveLength(14)
    expect(live.some(c => c.classes('cab-pending'))).toBe(false)

    const bench = workshop.find('.bench')
    expect(bench.attributes('role')).toBe('group')
    // one row for the whole section, work and personal together, outside both groups
    expect(workshop.findAll('.bench')).toHaveLength(1)
    expect(bench.element.closest('.group')).toBeNull()
    expect(bench.attributes('aria-labelledby')).toBe('workshop-pending')
    expect(bench.find('#workshop-pending').text().replace(/\s+/g, ' ')).toBe('In development 4 tools')
    expect(bench.findAll('.cab-title').map(t => t.text())).toEqual(['Omsett', 'snapblick', 'Textcroft', 'Tirunculus'])
    expect(bench.findAll('.cab').every(c => c.classes('cab-pending'))).toBe(true)
    // in development is the very last thing in the section
    expect(workshop.findAll('.cab-title').at(-1)!.text()).toBe('Tirunculus')
  })

  // The Workshop runs two to a row. A card alone on its last row keeps one column.
  it('lays The Workshop out two to a row, never stretching a lone card', async () => {
    const w = await mountSuspended(IndexPage)
    const cards = w.findAll('#workshop .cab')
    expect(cards).toHaveLength(18)
    expect(cards.every(c => c.classes('md:col-span-6') && !c.classes('lg:col-span-4'))).toBe(true)
    expect(w.find('#casino-table-games .cab').classes('lg:col-span-4')).toBe(true)
  })

  it('leads with the Audit across the row, then the other accessibility tools two to a row', async () => {
    const w = await mountSuspended(IndexPage)
    const cards = w.findAll('#accessibility .cab')
    expect(cards).toHaveLength(9)
    expect(cards.map(c => c.find('.cab-title').text())).toEqual(['ICJIA Accessibility Audit', 'a11yblick', 'axecap', 'contrastcap', 'ICJIA Accessibility Portal', 'ICJIA Fleet Audit', 'lightcap', 'viewcap', 'voicecap'])
    expect(cards[0]!.classes()).toContain('cab-showcase')
    expect(cards[0]!.find('.evidence').exists()).toBe(true)
    expect(cards.slice(1).every(c => c.classes('md:col-span-6') && !c.classes('lg:col-span-4'))).toBe(true)
  })

  // No filter: everything shows. The Workshop says which tools were written for work
  // by putting them under a heading of their own, ahead of my own.
  describe('The Workshop, split in two', () => {
    it('shows the work tools under one heading and my own under another, in that order', async () => {
      const w = await mountSuspended(IndexPage)
      const groups = w.findAll('#workshop .group')
      expect(groups.map(g => g.find('h3.group-title').text().replace(/\s+/g, ' '))).toEqual(['For work, at ICJIA 8 tools', 'On my own 6 tools'])
      expect(groups.map(g => g.find('h3.group-title').attributes('id'))).toEqual(['workshop-work', 'workshop-personal'])
      expect(groups.map(g => g.attributes('aria-labelledby'))).toEqual(['workshop-work', 'workshop-personal'])
      expect(groups[0]!.findAll('.cab-title').map(t => t.text())).toEqual([
        'ICJIA GraphQL Playground', 'ICJIA Markdown Editor 2.0', 'Ipsumify', 'MetaPeek', 'plausible-mcp', 'Squish', 'v6blick', 'zoneblick'
      ])
      expect(groups[1]!.findAll('.cab-title').map(t => t.text())).toEqual(['aiden-portal', 'Drafter', 'Fotobogen', 'OpenMantel', 'Utenat', 'W1913'])
      expect(groups.some(g => g.find('.bench').exists())).toBe(false)
      expect(w.find('#workshop .count-n').text()).toBe('18')
    })

    // Section h2, group h3, card h4: no level is skipped and none is shared.
    // The in-development row belongs to the section, not to a group: its cards are h3.
    it('keeps the headings in order: cards sit a level under their group', async () => {
      const w = await mountSuspended(IndexPage)
      expect(w.findAll('#workshop .group .cab-title').every(t => t.element.tagName === 'H4')).toBe(true)
      expect(w.findAll('#workshop .group .cab-title')).toHaveLength(14)
      expect(w.findAll('#workshop .bench .cab-title').map(t => t.element.tagName)).toEqual(['H3', 'H3', 'H3', 'H3'])
      expect(w.findAll('#accessibility .cab-title, #casino-machines .cab-title').every(t => t.element.tagName === 'H3')).toBe(true)
      expect(w.findAll('.group')).toHaveLength(2)
    })

    it('has no filter, and shows everything whatever an old link asks for', async () => {
      history.replaceState(null, '', '/?show=work')
      const w = await mountSuspended(IndexPage)
      await nextTick()
      expect(w.find('.filter, #show, input[type="radio"]').exists()).toBe(false)
      expect(w.findAll('article.cab')).toHaveLength(allItems.length)
      expect(w.findAll('main > section.zone').map(s => s.attributes('id'))).toEqual(zones.map(z => z.id))
      history.replaceState(null, '', '/')
    })
  })

  it('draws no rule in a zone with nothing in development', async () => {
    const w = await mountSuspended(IndexPage)
    expect(w.findAll('.bench')).toHaveLength(2)
    expect(w.find('#accessibility .bench').exists()).toBe(false)
    expect(w.find('#casino-table-games .bench').exists()).toBe(false)
  })

  it('opens with the headline, the figures for the whole page, and the person', async () => {
    const w = await mountSuspended(IndexPage)
    expect(w.findAll('h1')).toHaveLength(1)
    expect(w.find('h1').text()).toBe('Built out of curiosity. Given away.')
    expect(w.find('h1 .signal').text()).toBe('Given away.')
    expect(w.text()).not.toContain('I write code.')
    expect(w.find('.who').text()).toBe('Christopher Schweda')
    // the totals count every section, accessibility included
    expect(w.findAll('.hero .facts li').map(l => l.text())).toEqual([
      `${allItems.length} projects in ${zones.length} sections`, 'All open source', 'Free', 'No sign-ups'
    ])
    expect(w.find('.hero .facts li').text()).toBe('47 projects in 7 sections')
    expect(w.find('.hero').text()).toContain('since 1997, first as a technical writer and then as a web developer')
    expect(w.find('.hero a[href="/about"]').exists()).toBe(true)
  })

  // The home page is All: every project, with the total. The other two parts add up to it.
  it('opens with the All / Work / Personal switch, on All', async () => {
    const w = await mountSuspended(IndexPage)
    const parts = w.findAll('.hero nav.switch a')
    expect(parts.map(a => [a.text().replace(/\s+/g, ' '), a.attributes('href'), a.attributes('aria-current')])).toEqual([
      ['All 47 projects', '/', 'page'], ['Work 19 apps', '/work', undefined], ['Personal 28 projects', '/personal', undefined]
    ])
  })

  // 01 to 07 run without a break: nothing sits between two numbered sections.
  it('runs in order: headline, section index, the seven sections together, then case studies', async () => {
    const w = await mountSuspended(IndexPage)
    expect(Array.from(w.find('main').element.children).map(e => e.id || e.className.split(' ').find(c => c === 'index'))).toEqual([
      'projects', 'index', ...zones.map(z => z.id), 'case-studies'
    ])
    expect(w.findAll('section.zone .num').map(n => n.text())).toEqual(['01', '02', '03', '04', '05', '06', '07'])
    expect(w.findAll('#case-studies h3 a').map(a => a.attributes('href'))).toEqual(['/work/a11yblick', '/work/adult-redeploy', '/work/w1913', '/work/vogeltronics'])
    expect(w.find('#case-studies a.all').attributes('href')).toBe('/case-studies')
    expect(w.find('#case-studies a.all').text()).toBe('All 21 case studies')
  })

  // "All projects" on /about links /#projects: the top of the page.
  it('puts the #projects anchor on the opening, so a link to it lands at the top', async () => {
    const w = await mountSuspended(IndexPage)
    expect(w.find('main').element.firstElementChild!.id).toBe('projects')
    expect(w.find('#projects h1').exists()).toBe(true)
  })

  it('indexes every section by number', async () => {
    const w = await mountSuspended(IndexPage)
    const links = () => w.findAll('nav.index a').map(a => [a.text().replace(/\s+/g, ' '), a.attributes('href')])
    expect(links()).toEqual([
      ['01 Accessibility', '#accessibility'], ['02 Workshop', '#workshop'], ['03 VogelTronics', '#vogeltronics'],
      ['04 Casino Table Games', '#casino-table-games'], ['05 Casino Machines', '#casino-machines'],
      ['06 Interactive Fiction', '#interactive-fiction'], ['07 Retro & Simulations', '#retro-games-tools-and-simulations']
    ])
  })

  it.each(Object.entries(LEGACY_ANCHORS))('lands the old anchor #%s on its section', async (old, now) => {
    history.replaceState(null, '', `/#${old}`)
    const w = await mountSuspended(IndexPage)
    await nextTick()
    expect(window.location.hash).toBe(`#${now}`)
    expect(w.find(`#${now}`).exists()).toBe(true)
    history.replaceState(null, '', '/')
  })

})

describe('the selected case studies', () => {
  it('name the project each one is about', async () => {
    const w = await mountSuspended(IndexPage)
    expect(w.findAll('#case-studies .project').map(p => p.text())).toEqual(['a11yblick', 'Adult Redeploy Illinois website', 'W1913', 'VogelTronics'])
  })
})
