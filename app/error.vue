<script setup lang="ts">
import type { NuxtError } from '#app'

// What an address that is not here shows, in the site's own page. No canonical and no
// pageview: there is nothing at this address to point at or count.
const props = defineProps<{ error: NuxtError }>()
const missing = computed(() => props.error.statusCode === 404)
const title = computed(() => missing.value ? 'That page isn’t here.' : 'Something went wrong.')
const tabTitle = computed(() => `${title.value} | Christopher Schweda`)
useHead({ title: tabTitle })
// When the error comes while the site is first loading, a title update already under way
// puts the home page's title back over this one. Set it again once that has finished:
// the title is the first thing a screen reader says.
onMounted(() => setTimeout(() => { document.title = tabTitle.value }))
</script>

<template>
  <UApp>
    <div id="top">
      <TheHeader />
      <main class="wrap g12 lost">
        <h1 class="col-span-12 page-title">{{ title }}</h1>
        <div class="col-span-12 lg:col-start-6 lg:col-span-7 copy">
          <p v-if="missing">The address may be mistyped, or the page may have moved. These are still where they should be:</p>
          <p v-else>Try loading the page again, or start from one of these:</p>
          <ul class="see">
            <li><NuxtLink to="/">Home</NuxtLink></li>
            <li><NuxtLink to="/case-studies">Case studies</NuxtLink></li>
            <li><NuxtLink to="/#projects">Projects</NuxtLink></li>
            <li><NuxtLink to="/about">About</NuxtLink></li>
          </ul>
        </div>
      </main>
      <TheFooter />
    </div>
  </UApp>
</template>

<style scoped>
.lost { padding-top: clamp(64px, 9vw, 128px); row-gap: clamp(32px, 5vw, 72px); }
</style>
