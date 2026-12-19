<script setup lang="ts">
// A link that leaves the page: it opens in a new tab, so the reader keeps their place,
// and it says so, with an arrow for the eye and words for a screen reader.
defineProps<{ href: string }>()
</script>

<template>
  <a :href="href" target="_blank" rel="noopener noreferrer"><slot /><span class="ext-arrow" aria-hidden="true">↗</span><span class="sr-only"> — opens in a new tab</span></a>
</template>

<style scoped>
.ext-arrow { display: inline-block; margin-left: 0.12em; font-size: 0.8em; text-decoration: none; }
</style>
