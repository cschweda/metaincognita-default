<script setup lang="ts">
// The site changes page without reloading: say the new title, and move focus to it.
useRouteFocus()
</script>

<template>
  <UApp>
    <NuxtRouteAnnouncer />
    <div id="top">
      <TheHeader />
      <NuxtPage />
      <TheFooter />
    </div>
  </UApp>
</template>
