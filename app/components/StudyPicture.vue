<script setup lang="ts">
import { caseStudies } from '~/data/caseStudies'

/**
 * One of a case study's screenshots. Selecting it opens the picture at full size in a
 * dialog, for readers who want to study it; Escape, the Close button or a click outside
 * the picture closes it. `extra` picks one of the study's further screenshots, from 0.
 */
const props = defineProps<{ slug: string, extra?: number | string }>()
const image = computed(() => {
  const study = caseStudies.find(s => s.slug === props.slug)
  return props.extra === undefined ? study?.image : study?.more?.[Number(props.extra)]
})

const dialog = ref<HTMLDialogElement>()
const open = ref(false)
function show() {
  open.value = true
  nextTick(() => dialog.value?.showModal())
}
function close() {
  dialog.value?.close()
}
// a click on the dialog itself, not on what is in it, is a click on the backdrop
function backdrop(event: MouseEvent) {
  if (event.target === dialog.value) close()
}
</script>

<template>
  <div v-if="image" class="shot">
    <figure class="picture">
      <button type="button" class="enlarge" aria-haspopup="dialog" @click="show">
        <img :src="image.src" :alt="image.alt" :width="image.width" :height="image.height" decoding="async">
        <span class="hint" aria-hidden="true">Enlarge</span>
        <span class="sr-only">. Enlarge this picture.</span>
      </button>
    </figure>
    <dialog ref="dialog" class="viewer" aria-label="The picture, enlarged" @click="backdrop" @close="open = false">
      <template v-if="open">
        <button type="button" class="close" autofocus @click="close">Close</button>
        <div class="stage">
          <img class="full" :src="image.src" :alt="image.alt" :width="image.width" :height="image.height">
        </div>
      </template>
    </dialog>
  </div>
</template>

<style scoped>
.picture { border: 1px solid var(--color-rule); background: var(--color-plate); }
.enlarge { position: relative; display: block; width: 100%; padding: 0; border: 0; background: none; cursor: zoom-in; }
.enlarge img { display: block; width: 100%; height: auto; }
.enlarge:focus-visible { outline: 3px solid var(--color-signal); outline-offset: 3px; }
.hint {
  position: absolute; right: 10px; bottom: 10px; padding: 4px 10px;
  font-size: 13px; line-height: 1.4; color: #fff; background: #111; border: 1px solid #fff;
}
.viewer {
  width: 100vw; height: 100vh; max-width: none; max-height: none; margin: 0; padding: 56px 16px 16px;
  border: 0; background: rgb(0 0 0 / 0.92); color: #fff; overflow: auto;
}
.viewer::backdrop { background: rgb(0 0 0 / 0.92); }
.stage { display: flex; justify-content: center; }
.full { display: block; max-width: none; width: auto; height: auto; }
.close {
  position: fixed; top: 12px; right: 16px; padding: 8px 16px; font-size: 16px;
  color: #111; background: #fff; border: 1px solid #fff; cursor: pointer;
}
.close:focus-visible { outline: 3px solid var(--color-signal); outline-offset: 3px; }
@media (max-width: 1500px) { .full { max-width: 100%; } }
</style>
