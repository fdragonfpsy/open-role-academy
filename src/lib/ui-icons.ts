/**
 * UI state icons: Lucide (ISC, https://lucide.dev/license), copied as inner SVG markup (24 × 24, stroke 2, round caps).
 * Self-hosted, no runtime icon library (docs/DESIGN.md §1, docs/ASSETS.md). Role icons live in role-icons.ts.
 */
const icons = {
  check: '<path d="M20 6 9 17l-5-5"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  'book-open':
    '<path d="M12 5v16"/><path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"/>',
} as const;

export type UiIconName = keyof typeof icons;

export function uiIconMarkup(name: UiIconName): string {
  return icons[name];
}

/** A complete decorative `<svg>` string for code that builds DOM by hand (the pre-question panel). */
export function uiIconSvg(name: UiIconName, className = 'h-4 w-4'): string {
  return `<svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${icons[name]}</svg>`;
}
