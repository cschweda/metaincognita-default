import type { OriginChoice } from '~/components/OriginFilter.vue'

/**
 * The Workshop filter's choice, shared by the page and the top bar: under Work the
 * page hides every personal section, and the top bar drops its links to them.
 */
export const useOrigin = () => useState<OriginChoice>('workshop-origin', () => 'all')
