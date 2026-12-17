<script setup lang="ts">
/** A block of code in the site's plain style. Long lines scroll inside it, by keyboard too. */
defineProps<{ label: string }>()
</script>

<template>
  <pre tabindex="0" role="region" :aria-label="`Code. ${label}`"><code><slot /></code></pre>
</template>
