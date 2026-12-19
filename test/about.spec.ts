import { readFileSync } from 'node:fs'
import { describe, it, expect, afterEach } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import About from '~/pages/about.vue'
import { SITE } from '~/data/site'


const open = () => mountSuspended(About, { route: '/about' })
// What a sighted reader reads: the text without each outside link's new-tab note.
const txt = (x: { text(): string }) => x.text().replace(/\s*↗\s*— opens in a new tab/g, '')
const email = SITE.email
afterEach(() => { SITE.email = email; SITE.availability = '' })

describe('/about', () => {
  it('has one h1 and headings in order', async () => {
    const w = await open()
    expect(w.findAll('h1').map(h => txt(h))).toEqual(['Christopher Schweda'])
    const levels = w.findAll('h1, h2, h3').map(h => Number(h.element.tagName[1]))
    levels.forEach((l, i) => { if (i) expect(l - levels[i - 1]!).toBeLessThanOrEqual(1) })
    expect(w.findAll('h2').map(h => txt(h))[0]).toBe('The people who taught me')
  })

  it('tells the ICJIA story in order: technical writer first, web developer later', async () => {
    const text = txt((await open())).replace(/\s+/g, ' ')
    expect(text).toContain('Joined the Illinois Criminal Justice Information Authority (ICJIA) as a technical writer and editor')
    expect(text).toContain('Police Information Management System (PIMS)')
    expect(text).toContain('a little over a year as acting associate director of my agency’s Information Systems Unit')
    expect(text).toContain('acting associate director of the Information Systems Unit')
    expect(text).toContain('Automated Law Enforcement Communications System (ALECS)')
    expect(text).not.toMatch(/ALERTS|web designer|built websites and software for Illinois state government since 1997/)
  })

  it('tells the State Fair launch, after the website it launched', async () => {
    const text = txt((await open()).find('#taught')).replace(/\s+/g, ' ')
    expect(text).toContain('McGruff the Crime Dog')
    expect(text).toContain('in August 1998, at the Illinois State Fair in Springfield')
    expect(text.indexOf('Illinois State Fair')).toBeGreaterThan(text.indexOf('launched in 1998'))
  })

  it('tells how we wrote our own content management system', async () => {
    const text = txt((await open()).find('[aria-labelledby="years-h"]')).replace(/\s+/g, ' ')
    expect(text).toContain('David was the visionary, and I was the coder.')
    expect(text).toContain('Allaire ColdFusion')
    expect(text).toContain('Microsoft Access at first and then SQL Server')
    expect(text).toContain('It was WordPress before WordPress, which came out in 2003.')
    expect(text).toContain('it only ran on ColdFusion')
    expect(text).toContain('This was before GitHub')
    expect(text).toContain('on 3.5-inch floppies or USB keys')
    expect(text).toContain('The Authority uses Strapi now')
  })

  it('links the tools it names, so a curious reader can follow them', async () => {
    const w = await open()
    const links = (sel: string) => w.findAll(`${sel} a`).map(a => [txt(a), a.attributes('href')])
    expect(links('[aria-labelledby="years-h"]')).toEqual([
      ['ColdFusion', 'https://www.adobe.com/products/coldfusion-family.html'],
      ['Microsoft Access', 'https://www.microsoft.com/en-us/microsoft-365/access'],
      ['SQL Server', 'https://www.microsoft.com/en-us/sql-server'],
      ['WordPress', 'https://wordpress.org/'],
      ['GitHub', 'https://github.com/'],
      ['Strapi', 'https://strapi.io/'],
      ['jQuery', 'https://jquery.com/'],
      ['Vue', 'https://vuejs.org/'],
      ['Nuxt', 'https://nuxt.com/'],
      ['Astro', 'https://astro.build/']
    ])
    expect(links('[aria-labelledby="help-h"]')).toEqual([
      ['WCAG 2.1 AA', 'https://www.w3.org/TR/WCAG21/'],
      ['Nuxt', 'https://nuxt.com/'],
      ['Vue', 'https://vuejs.org/'],
      ['Astro', 'https://astro.build/'],
      ['Strapi', 'https://strapi.io/'],
      ['Motorola StarTAC', 'https://en.wikipedia.org/wiki/Motorola_StarTAC']
    ])
    expect(links('[aria-labelledby="off-h"]')).toEqual([
      ['Altair 8800', 'https://en.wikipedia.org/wiki/Altair_8800'],
      ['TRS-80', 'https://en.wikipedia.org/wiki/TRS-80'],
      ['document checker', '/work/accessibility-audit'],
      ['Fugløy', '/work/fugloy'],
      ['frotzlens', '/work/frotzlens']
    ])
    expect(txt(w.find('#taught a[href="https://www.w3.org/TR/WCAG21/"]'))).toBe('WCAG 2.1')
    expect(links('.timeline')).toEqual([
      ['Altair 8800', 'https://en.wikipedia.org/wiki/Altair_8800'],
      ['TRS-80', 'https://en.wikipedia.org/wiki/TRS-80'],
      ['KQCA', 'https://en.wikipedia.org/wiki/KRRY'],
      ['WWQC', 'https://en.wikipedia.org/wiki/WQUB'],
      ['Quincy University', 'https://www.quincy.edu/'],
      ['WVKC', 'https://en.wikipedia.org/wiki/WVKC'],
      ['Knox College', 'https://www.knox.edu/'],
      ['Knox College', 'https://www.knox.edu/'],
      ['Iowa State University', 'https://www.iastate.edu/'],
      ['University of Michigan', 'https://umich.edu/'],
      ['MicroTAC', 'https://en.wikipedia.org/wiki/Motorola_MicroTAC'],
      ['StarTAC', 'https://en.wikipedia.org/wiki/Motorola_StarTAC'],
      ['DeVry University', 'https://www.devry.edu/']
    ])
    expect(txt(w.find('[aria-labelledby="off-h"]'))).toContain('For example, the slot machines tell you how often each symbol comes up.')
    const dds = w.findAll('.timeline dd').map(d => txt(d))
    expect(dds[1]).toContain('Played 45s as a DJ at KQ102 (officially KQCA), a classic rock station in Canton, Missouri.')
    expect(dds[0]).toBe('Started programming, on an Altair 8800 and a TRS-80.')
    expect(dds[2]).toBe('A BA in English from Knox College, an MA in English from Iowa State University, and an MFA in fiction from the University of Michigan.')
    expect(dds[3]).toContain('Motorola’s MicroTAC and StarTAC phones.')
  })

  it('opens every outside link in a new tab, and says so', async () => {
    const w = await open()
    const isOutside = (a: { attributes(n: string): string | undefined }) => /^https?:|\.pdf$/.test(a.attributes('href') ?? '')
    const outside = w.findAll('main a').filter(isOutside)
    expect(outside.length).toBeGreaterThan(40)
    for (const a of outside) {
      expect(a.attributes('target')).toBe('_blank')
      expect(a.attributes('rel')).toBe('noopener noreferrer')
      expect(a.find('.sr-only').text()).toBe('— opens in a new tab')
      expect(a.find('[aria-hidden="true"]').text()).toBe('↗')
    }
    // links inside the site, and the email link, stay in this tab
    for (const a of w.findAll('main a').filter(a => !isOutside(a))) expect(a.attributes('target')).toBeUndefined()
  })

  it('opens a KQ102 photo at twice its size when it is selected', async () => {
    const w = await open()
    const shots = w.findAll('.shots button.shot')
    expect(shots).toHaveLength(5)
    for (const b of shots) {
      expect(b.find('img').attributes('alt')).toBeTruthy()
      expect(b.find('.sr-only').text()).toBe('Show it larger.')
    }
    const dialog = w.find('dialog.viewer')
    expect(dialog.find('img').exists()).toBe(false)
    let shown = 0
    ;(dialog.element as HTMLDialogElement).showModal = () => { shown++ }
    await shots[1]!.trigger('click')
    expect(shown).toBe(1)
    const img = dialog.find('img')
    expect(img.attributes('src')).toBe('/kq102/studio-board.jpg')
    expect(img.attributes('alt')).toBe(shots[1]!.find('img').attributes('alt'))
    expect(img.attributes('width')).toBe('370')
    expect(dialog.find('form[method="dialog"] button').text()).toBe('Close')
    await dialog.trigger('close')
    expect(dialog.find('img').exists()).toBe(false)
  })

  it('publishes an address to write to', () => {
    expect(email).toMatch(/^[^@\s]+@[^@\s]+$/)
  })

  it('credits the five people who taught me, and quotes the StarTAC manual', async () => {
    const w = await open()
    const names = w.findAll('#taught strong').map(s => txt(s))
    expect(names).toEqual(['Susan Clift', 'Rudy Krolopp', 'Terrance Gough', 'Candice Kane', 'J. David Coldren'])
    expect(txt(w.find('blockquote'))).toBe('Okay, you’ve got a brand new phone with a bunch of nifty features. Now what?')
    const hrefs = w.findAll('#taught a').map(a => a.attributes('href'))
    expect(hrefs).toEqual([
      'https://en.wikipedia.org/wiki/Motorola_MicroTAC',
      'https://en.wikipedia.org/wiki/Motorola_StarTAC',
      '/startac',
      '/startac.pdf',
      'https://ilga.gov/Legislation/PublicActs/View/094-0896',
      'https://developer.mozilla.org/en-US/docs/Web/HTML',
      'https://developer.mozilla.org/en-US/docs/Web/CSS',
      'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
      'https://www.adobe.com/products/coldfusion-family.html',
      'https://www.php.net/',
      'https://web.archive.org/web/19981202015002/http://oicj.acsp.uic.edu/icjiadev/',
      'https://www.w3.org/TR/WCAG21/'
    ])
  })

  it('serves the StarTAC manual it links to, and says what the link opens', async () => {
    expect(readFileSync('public/startac.pdf').subarray(0, 5).toString()).toBe('%PDF-')
    expect(txt((await open()).find('a[href="/startac.pdf"]'))).toMatch(/PDF, 96 pages/)
  })

  // Facts an employer could check: see the design's anti-goals.
  it('claims nothing it should not', async () => {
    const text = txt((await open()))
    expect(text).toContain('technical writer at Clift Communications')
    expect(text).toContain('first full website')
    expect(text).not.toMatch(/enterprise-grade|first website/i)
    expect(text).not.toMatch(/DynaTAC/)
    expect(text).toContain('His focus was always on the user.')
    expect(text).toContain('It doesn’t speak for ICJIA.')
  })

  it('links each project to its case study, or to its address in the catalog', async () => {
    const w = await open()
    // "projects", not "work": the list mixes ICJIA projects with my own
    expect(txt(w.find('#selected h2'))).toBe('Selected projects')
    expect(w.findAll('#selected h3 a').map(a => a.attributes('href'))).toEqual([
      '/work/accessibility-audit', '/work/accessibility-faqs', '/work/voicecap', '/work/adult-redeploy',
      '/work/vogeltronics', '/work/w1913', '/work/drafter', '/work/fugloy'
    ])
  })

  it('links both GitHub accounts, and says which is which', async () => {
    const w = await open()
    const items = w.findAll('.see li').map(l => [txt(l).replace(/\s+/g, ' '), l.find('a').attributes('href')])
    expect(items).toContainEqual(['GitHub, for my own code', 'https://github.com/cschweda'])
    expect(items).toContainEqual(['ICJIA on GitHub, for the code I wrote at work', 'https://github.com/ICJIA'])
  })

  it('shows availability and the email address only once there is something to show', async () => {
    let w = await open()
    expect(w.find('.availability').exists()).toBe(false)
    SITE.email = ''
    w = await open()
    expect(w.find('a[href^="mailto:"]').exists()).toBe(false)
    SITE.email = 'someone@example.com'
    SITE.availability = 'Open to work.'
    w = await open()
    expect(w.find('a[href^="mailto:"]').attributes('href')).toBe('mailto:someone@example.com')
    expect(txt(w.find('.availability'))).toBe('Open to work.')
  })
})
