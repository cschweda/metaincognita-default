<script setup lang="ts">
import { caseStudies, nextStudy } from '~/data/caseStudies'

/**
 * The layout every case study shares: title, facts, the story (default slot), "Under
 * the hood" for developers (its own slot), where to see it, and the next one. To add a
 * study: an entry in caseStudies.ts, a page in pages/work/, and its route in nuxt.config.ts.
 */
const props = defineProps<{ slug: string }>()

const study = caseStudies.find(s => s.slug === props.slug)!
const next = nextStudy(props.slug)

usePageMeta({
  path: `/work/${study.slug}`,
  title: `${study.title} | Christopher Schweda`,
  description: study.description,
  type: 'article'
})

useHead({ script: [{ type: 'application/ld+json', innerHTML: JSON.stringify(articleJsonLd(study)) }] })

const date = (iso: string, options: Intl.DateTimeFormatOptions) =>
  new Date(`${iso.length === 7 ? `${iso}-01` : iso}T12:00:00Z`).toLocaleDateString('en-US', { timeZone: 'UTC', ...options })
const month = (iso: string) => date(iso, { month: 'long', year: 'numeric' })
const day = (iso: string) => date(iso, { month: 'long', day: 'numeric', year: 'numeric' })

/**
 * "Last commit" is live: once the page is open, it asks GitHub's public API for the
 * newest commit in the study's repository (or in its folder, for a project that shares
 * one). Until that answers, or if it can't, the typed date in caseStudies.ts shows.
 * An answer is kept for an hour in the tab, so paging through studies asks once each.
 */
const updated = ref(study.updated)
const live = ref(false)
onMounted(async () => {
  if (import.meta.test) return
  const m = study.source.match(/^https:\/\/github\.com\/([^/]+)\/([^/]+)(?:\/tree\/[^/]+\/(.+))?$/)
  if (!m) return
  const key = `last-commit:${study.slug}`
  try {
    const kept = JSON.parse(sessionStorage.getItem(key) ?? 'null')
    if (kept && Date.now() - kept.at < 3_600_000) {
      updated.value = kept.day
      live.value = true
      return
    }
    const url = `https://api.github.com/repos/${m[1]}/${m[2]}/commits?per_page=1${m[3] ? `&path=${encodeURIComponent(m[3])}` : ''}`
    const res = await fetch(url, { headers: { Accept: 'application/vnd.github+json' } })
    if (!res.ok) return
    const iso = (await res.json())[0]?.commit?.committer?.date
    if (typeof iso !== 'string') return
    updated.value = iso.slice(0, 10)
    live.value = true
    sessionStorage.setItem(key, JSON.stringify({ day: updated.value, at: Date.now() }))
  }
  catch { /* offline, rate-limited or storage blocked: the typed date stays */ }
})
const bare = (url: string) => url.replace(/^https:\/\//, '').replace(/\/$/, '')
</script>

<template>
  <main class="wrap study">
    <header class="g12 head">
      <p class="col-span-12 eyebrow"><NuxtLink to="/case-studies">Case studies</NuxtLink> <span aria-hidden="true">/</span> {{ study.project }}</p>
      <h1 class="col-span-12 lg:col-span-10 page-title">{{ study.title }}</h1>
    </header>

    <div class="g12 columns">
      <div class="col-span-12 lg:col-span-4">
        <dl class="facts">
          <div><dt>Role</dt><dd>{{ study.role }}</dd></div>
          <div><dt>{{ study.group === 'work' ? 'Made at' : 'Kind' }}</dt><dd>{{ study.madeAt }}</dd></div>
          <div><dt>Started</dt><dd>{{ month(study.started) }}<template v-if="study.rebuilt">, rebuilt {{ month(study.rebuilt) }}</template></dd></div>
          <div><dt>Last commit</dt><dd :data-live="live">{{ day(updated) }}</dd></div>
          <div><dt>Built with</dt><dd>{{ study.stack }}</dd></div>
          <div v-if="study.live"><dt>Live</dt><dd><a :href="study.live">{{ bare(study.live) }}</a></dd></div>
          <div><dt>Source</dt><dd><a :href="study.source">{{ bare(study.source) }}</a></dd></div>
          <div><dt>For developers</dt><dd><a href="#under-the-hood">Under the hood</a></dd></div>
        </dl>
      </div>

      <article class="col-span-12 lg:col-start-6 lg:col-span-7 copy">
        <slot />

        <section class="hood" aria-labelledby="under-the-hood">
          <h2 id="under-the-hood">Under the hood</h2>
          <slot name="under-the-hood" />
        </section>

        <template v-if="study.see.length">
          <h2>See it</h2>
          <ul class="see">
            <li v-for="s in study.see" :key="s.href"><a :href="s.href">{{ s.label }}</a></li>
          </ul>
        </template>
      </article>
    </div>

    <nav class="next" aria-label="Next case study">
      <p class="next-label">{{ next ? 'Next case study' : 'That’s the last one' }}</p>
      <NuxtLink :to="next ? `/work/${next.slug}` : '/case-studies'">{{ next ? next.title : 'All case studies' }} <span aria-hidden="true">→</span></NuxtLink>
    </nav>
  </main>
</template>

<style scoped>
.eyebrow { font-size: 15px; color: var(--color-mute); }
.eyebrow a { display: inline-block; padding: 12px 0; color: var(--color-paper); text-decoration: underline; text-underline-offset: 4px; }
.head { padding-top: clamp(32px, 5vw, 72px); }
.columns { margin-top: clamp(40px, 6vw, 88px); row-gap: 56px; align-items: start; }

.facts { border-top: 1px solid var(--color-paper); font-size: 15px; line-height: 1.5; }
.facts div {
  display: grid;
  grid-template-columns: 116px minmax(0, 1fr);
  gap: 16px;
  padding: 12px 0;
  border-bottom: 1px solid var(--color-rule);
}
.facts dt { color: var(--color-mute); }
.facts dd { margin: 0; color: var(--color-paper); overflow-wrap: anywhere; }
/* padding buys a 44px target without loosening the list */
.facts a { display: inline-block; padding: 11px 0; margin: -11px 0; text-decoration: underline; text-underline-offset: 4px; }

.hood { margin-top: 72px; border-top: 1px solid var(--color-rule); }

.next { margin-top: clamp(80px, 9vw, 128px); border-top: 1px solid var(--color-paper); padding-top: 20px; }
.next-label { font-size: 15px; color: var(--color-mute); }
.next a {
  display: inline-block;
  margin-top: 8px;
  padding: 6px 0;
  font-size: clamp(28px, 3.6vw, 52px);
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.03em;
}
.next a:hover { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 6px; }
</style>
