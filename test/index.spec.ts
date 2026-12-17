import { describe, it, expect, afterEach, vi } from 'vitest'
import { nextTick } from 'vue'
import { enableAutoUnmount } from '@vue/test-utils'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import IndexPage from '~/pages/index.vue'
import { zones, allItems, LEGACY_ANCHORS } from '~/data/catalog'

// The filter's choice is shared state (useOrigin); unmounting a page puts it back on
// All, so each test starts from there.
enableAutoUnmount(afterEach)

describe('index page', () => {
  // A makeover, not a cut: every project in the catalog is on the page as a card,
  // the in-development ones included.
  it('draws a card for every project in the catalog', async () => {
    const w = await mountSuspended(IndexPage)
    expect(w.findAll('article.cab')).toHaveLength(allItems.length)
    expect(w.findAll('.cab-title').map(t => t.text())).toEqual(allItems.map(i => i.title))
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

    const live = workshop.find('.floor:not(.floor-pending)')
    expect(live.findAll('.cab')).toHaveLength(15)
    expect(live.findAll('.cab-pending')).toHaveLength(0)

    const bench = workshop.find('.bench')
    expect(bench.attributes('role')).toBe('group')
    expect(bench.attributes('aria-labelledby')).toBe('workshop-pending')
    expect(bench.find('#workshop-pending').text()).toBe('In development')
    expect(bench.findAll('.cab-title').map(t => t.text())).toEqual(['Tirunculus'])
    expect(bench.findAll('.cab').every(c => c.classes('cab-pending'))).toBe(true)
    expect(live.findAll('.cab-title').map(t => t.text()).slice(-6)).toEqual(['Squish', 'Utenat', 'v6blick', 'viewcap', 'W1913', 'zoneblick'])
  })

  // The Workshop runs two to a row. A card alone on its last row keeps one column.
  it('lays The Workshop out two to a row, never stretching a lone card', async () => {
    const w = await mountSuspended(IndexPage)
    const cards = w.findAll('#workshop .cab')
    expect(cards).toHaveLength(16)
    expect(cards.every(c => c.classes('md:col-span-6') && !c.classes('lg:col-span-4'))).toBe(true)
    expect(w.find('#casino-table-games .cab').classes('lg:col-span-4')).toBe(true)
  })

  it('leads with the Audit across the row, then the other accessibility tools two to a row', async () => {
    const w = await mountSuspended(IndexPage)
    const cards = w.findAll('#accessibility .cab')
    expect(cards).toHaveLength(5)
    expect(cards[0]!.classes()).toContain('cab-showcase')
    expect(cards[0]!.find('.evidence').exists()).toBe(true)
    expect(cards.slice(1).every(c => c.classes('md:col-span-6') && !c.classes('lg:col-span-4'))).toBe(true)
  })

  // Under every choice: they are what an employer came to see.
  it('always shows the accessibility tools, above the filter', async () => {
    const w = await mountSuspended(IndexPage)
    for (const choice of ['work', 'personal', 'all']) {
      await w.find(`#show input[value="${choice}"]`).setValue(true)
      expect(w.findAll('#accessibility .cab'), choice).toHaveLength(5)
    }
    const order = w.findAll('#accessibility, #show, #workshop').map(e => e.attributes('id'))
    expect(order).toEqual(['accessibility', 'show', 'workshop'])
  })

  it('puts the filter back on All when the page is left', async () => {
    const w = await mountSuspended(IndexPage)
    await w.find('#show input[value="personal"]').setValue(true)
    expect(useOrigin().value).toBe('personal')
    w.unmount()
    expect(useOrigin().value).toBe('all')
    history.replaceState(null, '', '/')
  })

  // The Workshop's filter: All (the default), Work (written for ICJIA) or Personal.
  describe('the page filter', () => {
    const titles = (w: Awaited<ReturnType<typeof mountSuspended>>) =>
      w.findAll('#workshop .cab-title').map(t => t.text())

    it('is a radio group of three, on All by default, above the sections it covers', async () => {
      const w = await mountSuspended(IndexPage)
      expect(w.findAll('.filter')).toHaveLength(1)
      // above the sections it covers, inside none of them
      expect(w.find('section .filter').exists()).toBe(false)
      expect(w.find('main > #show + nav.index + section.zone').attributes('id')).toBe('workshop')
      const set = w.find('#show fieldset')
      expect(set.find('legend').text()).toBe('Show')
      const radios = set.findAll('input[type="radio"]')
      expect(radios.map(r => r.attributes('value'))).toEqual(['all', 'work', 'personal'])
      expect(new Set(radios.map(r => r.attributes('name'))).size).toBe(1)
      expect(radios.map(r => (r.element as HTMLInputElement).checked)).toEqual([true, false, false])
      expect(set.findAll('.segment').map(l => l.text().replace(/\s+/g, ' '))).toEqual(['All 33', 'Work 9', 'Personal 24'])
      expect(w.find('#show [role="status"]').text()).toBe('Showing all 33 projects: work and personal.')
    })

    it('shows only the ICJIA tools on Work, with no in-development group', async () => {
      const w = await mountSuspended(IndexPage)
      await w.find('#show input[value="work"]').setValue(true)
      expect(titles(w)).toEqual([
        'ICJIA Markdown Editor 2.0', 'Ipsumify', 'lightcap', 'MetaPeek', 'Omsett', 'Squish', 'v6blick', 'viewcap', 'zoneblick'
      ])
      expect(w.find('#workshop .bench').exists()).toBe(false)
      expect(w.find('#show [role="status"]').text()).toBe('Showing 9 of 33 projects: written for work at ICJIA, along with the 5 accessibility tools above. The personal sections are hidden.')
    })

    it('shows only my own tools on Personal, the one in development still last', async () => {
      const w = await mountSuspended(IndexPage)
      await w.find('#show input[value="personal"]').setValue(true)
      expect(titles(w)).toEqual(['aiden-portal', 'Drafter', 'Fotobogen', 'OpenMantel', 'Utenat', 'W1913', 'Tirunculus'])
      expect(w.findAll('#workshop .bench .cab-title').map(t => t.text())).toEqual(['Tirunculus'])
      expect(w.find('#show [role="status"]').text()).toBe('Showing 24 of 33 projects: my own projects, written out of curiosity.')
    })

    // Every zone but the Workshop is personal: Work hides them, so nothing on the page
    // but the ICJIA tools; Personal and All show them whole.
    it('hides every other zone on Work, and shows them whole on Personal and All', async () => {
      const w = await mountSuspended(IndexPage)
      const ids = () => w.findAll('main > section.zone').map(s => s.attributes('id'))
      await w.find('#show input[value="work"]').setValue(true)
      expect(ids()).toEqual(['accessibility', 'workshop'])
      expect(w.findAll('article.cab')).toHaveLength(5 + 9)
      expect(w.find('#workshop .count-n').text()).toBe('16')
      expect(w.text()).not.toContain('KV103')
      expect(w.text()).not.toContain('PulpFrame')
      expect(w.find('#workshop-h').exists()).toBe(true)

      await w.find('#show input[value="personal"]').setValue(true)
      expect(ids()).toEqual(zones.map(z => z.id))
      const others = zones.filter(z => z.id !== 'workshop' && z.id !== 'accessibility').reduce((n, z) => n + z.items.length, 0)
      expect(w.findAll('article.cab')).toHaveLength(5 + 7 + others)
      expect(w.text()).toContain('KV103')
      expect(w.text()).toContain('PulpFrame')

      await w.find('#show input[value="all"]').setValue(true)
      expect(w.findAll('article.cab')).toHaveLength(allItems.length)
    })

    // A link to a section Work has hidden (the top bar's Casino, say) still lands:
    // the filter goes back to All, so the section is there to scroll to.
    it('goes back to All when the address asks for a section Work hides', async () => {
      const w = await mountSuspended(IndexPage)
      try {
        await w.find('#show input[value="work"]').setValue(true)
        expect(w.find('#interactive-fiction').exists()).toBe(false)
        history.replaceState(history.state, '', '#interactive-fiction')
        window.dispatchEvent(new HashChangeEvent('hashchange'))
        await nextTick()
        expect(w.find('#interactive-fiction').exists()).toBe(true)
        expect((w.find('#show input[value="all"]').element as HTMLInputElement).checked).toBe(true)

        history.replaceState(history.state, '', '#workshop')
        await w.find('#show input[value="work"]').setValue(true)
        window.dispatchEvent(new HashChangeEvent('hashchange'))
        await nextTick()
        expect(w.find('#interactive-fiction').exists()).toBe(false)
      } finally {
        w.unmount()
        history.replaceState(null, '', '/')
      }
    })

    it('keeps the choice in the address, and All as the bare address', async () => {
      const w = await mountSuspended(IndexPage)
      await w.find('#show input[value="work"]').setValue(true)
      expect(new URLSearchParams(window.location.search).get('show')).toBe('work')
      await w.find('#show input[value="all"]').setValue(true)
      expect(new URLSearchParams(window.location.search).has('show')).toBe(false)
    })

    it('opens on the filter a link asks for, and ignores one it does not know', async () => {
      history.replaceState(null, '', '/?show=personal')
      const personal = await mountSuspended(IndexPage)
      await nextTick()
      expect(titles(personal)).toHaveLength(7)
      personal.unmount()

      history.replaceState(null, '', '/?show=everything')
      const unknown = await mountSuspended(IndexPage)
      await nextTick()
      expect(titles(unknown)).toHaveLength(16)
      history.replaceState(null, '', '/')
    })

    // A prerendered page mounts on the bare address: Nuxt holds back the query and the
    // hash until it has hydrated, then restores them with a router navigation.
    // An old anchor to a section Work hides wins over the filter: the section is shown.
    it('applies a filter and an old anchor the router restores after mounting', async () => {
      history.replaceState(null, '', '/')
      const w = await mountSuspended(IndexPage)
      try {
        expect(titles(w)).toHaveLength(16)
        await useRouter().replace('/?show=work#pit')
        await nextTick()
        expect(titles(w)).toHaveLength(16)
        expect(w.find('#casino-table-games').exists()).toBe(true)
        expect(window.location.hash).toBe('#casino-table-games')
      } finally {
        w.unmount()
        await useRouter().replace('/')
        history.replaceState(null, '', '/')
      }
    })
  })

  it('draws no rule in a zone with nothing in development', async () => {
    const w = await mountSuspended(IndexPage)
    expect(w.findAll('.bench')).toHaveLength(2)
    expect(w.find('#casino-table-games .bench').exists()).toBe(false)
  })

  it('opens with a person: the name, then "I write code. And fiction."', async () => {
    const w = await mountSuspended(IndexPage)
    expect(w.findAll('h1')).toHaveLength(1)
    expect(w.find('h1').text()).toBe('I write code. And fiction.')
    expect(w.find('h1 .signal').text()).toBe('And fiction.')
    expect(w.find('.who').text()).toBe('Christopher Schweda')
    expect(w.find('.hero').text()).toContain('since 1997, first as a technical writer and then as a web developer')
    expect(w.find('.hero a[href="/about"]').exists()).toBe(true)
  })

  it('runs in the approved order: person, accessibility, case studies, then the catalog', async () => {
    const w = await mountSuspended(IndexPage)
    expect(w.findAll('#intro, #accessibility, #case-studies, #projects, #show, nav.index, #workshop').map(e => e.attributes('id') ?? 'index'))
      .toEqual(['intro', 'accessibility', 'case-studies', 'projects', 'show', 'index', 'workshop'])
    expect(w.findAll('#case-studies h3 a').map(a => a.attributes('href'))).toEqual(['/work/adult-redeploy', '/work/w1913', '/work/vogeltronics'])
    expect(w.find('#case-studies a.all').attributes('href')).toBe('/work')
    expect(w.find('#projects h2').text()).toBe('Built out of curiosity. Given away.')
    expect(w.find('#projects .facts').text()).toContain('33 more projects in 6 sections')
  })

  it('indexes the catalog\'s sections by number, and only the Workshop under Work', async () => {
    const w = await mountSuspended(IndexPage)
    const links = () => w.findAll('nav.index a').map(a => [a.text().replace(/\s+/g, ' '), a.attributes('href')])
    expect(links()).toEqual([
      ['02 Workshop', '#workshop'], ['03 VogelTronics', '#vogeltronics'], ['04 Casino Table Games', '#casino-table-games'],
      ['05 Casino Machines', '#casino-machines'], ['06 Interactive Fiction', '#interactive-fiction'],
      ['07 Retro & Simulations', '#retro-games-tools-and-simulations']
    ])
    await w.find('#show input[value="work"]').setValue(true)
    expect(links()).toEqual([['02 Workshop', '#workshop']])
    history.replaceState(null, '', '/')
  })

  it.each(Object.entries(LEGACY_ANCHORS))('lands the old anchor #%s on its section', async (old, now) => {
    history.replaceState(null, '', `/#${old}`)
    const w = await mountSuspended(IndexPage)
    await nextTick()
    expect(window.location.hash).toBe(`#${now}`)
    expect(w.find(`#${now}`).exists()).toBe(true)
    history.replaceState(null, '', '/')
  })

  // Deliberate: a shared work link still opens on the person and the accessibility tools.
  it('filters on ?show=work without scrolling past the accessibility tools', async () => {
    const scroll = vi.spyOn(Element.prototype, 'scrollIntoView').mockImplementation(() => {})
    history.replaceState(null, '', '/?show=work')
    const w = await mountSuspended(IndexPage)
    await nextTick()
    expect((w.find('#show input[value="work"]').element as HTMLInputElement).checked).toBe(true)
    expect(scroll).not.toHaveBeenCalled()
    scroll.mockRestore()
    history.replaceState(null, '', '/')
  })

  // The top bar's Projects link is /#projects: following it must not drop the filter from the address.
  it('keeps a chosen filter in the address after a link on the page is followed', async () => {
    const w = await mountSuspended(IndexPage)
    await w.find('#show input[value="personal"]').setValue(true)
    await useRouter().push('/#projects')
    await nextTick()
    expect(useOrigin().value).toBe('personal')
    expect(window.location.search + window.location.hash).toBe('?show=personal#projects')
    w.unmount()
    await useRouter().replace('/')
    history.replaceState(null, '', '/')
  })
})

describe('the selected case studies', () => {
  it('name the project each one is about', async () => {
    const w = await mountSuspended(IndexPage)
    expect(w.findAll('#case-studies .project').map(p => p.text())).toEqual(['Adult Redeploy Illinois website', 'W1913', 'VogelTronics'])
  })
})
