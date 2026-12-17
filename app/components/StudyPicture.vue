<script setup lang="ts">
import { caseStudies } from '~/data/caseStudies'

const props = defineProps<{ slug: string }>()
const image = computed(() => caseStudies.find(s => s.slug === props.slug)?.image)
</script>

<template>
  <figure v-if="image" class="picture">
    <img :src="image.src" :alt="image.alt" :width="image.width" :height="image.height" decoding="async">
  </figure>
</template>

<style scoped>
.picture { border: 1px solid var(--color-rule); background: var(--color-plate); }
.picture img { display: block; width: 100%; height: auto; }
</style>
