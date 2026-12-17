/**
 * Put focus on what a link asked for: the section it names, or the new page's heading.
 * Scrolling is the router's job, so focus never moves the page.
 */
export function focusPage(hash: string) {
  const el = (hash && document.getElementById(hash.slice(1))) || document.querySelector<HTMLElement>('h1')
  if (!el) return
  if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1')
  el.focus({ preventScroll: true })
}

/**
 * A link to another page of the site does not reload it, so focus would be left on
 * nothing. Move it once the new page is drawn. A change of section or filter on the
 * same page is left alone.
 */
export function useRouteFocus() {
  if (import.meta.server) return
  const { currentRoute } = useRouter()
  let last = currentRoute.value.path
  useNuxtApp().hook('page:finish', () => {
    const { path, hash } = currentRoute.value
    if (path === last) return
    last = path
    nextTick(() => focusPage(hash))
  })
}
