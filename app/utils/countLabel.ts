/** "14 tools", "1 suite", "9 case studies": a count and its unit, pluralised. */
export function countLabel(count: number, unit: string): string {
  if (count === 1) return `1 ${unit}`
  return `${count} ${/[^aeiou]y$/.test(unit) ? `${unit.slice(0, -1)}ies` : `${unit}s`}`
}
