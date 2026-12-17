import type { OriginChoice } from '~/components/OriginFilter.vue'

/**
 * The catalog filter's choice, shared by the page and the section links: under Work the
 * page hides every personal section, and the section links drop theirs.
 */
export const useOrigin = () => useState<OriginChoice>('workshop-origin', () => 'all')
