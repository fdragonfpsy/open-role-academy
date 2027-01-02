// Contrast check for the design tokens (docs/DESIGN.md §3.2, §6). Reads the colour tokens from src/styles/global.css.
// Text pairs need 4.5:1 (WCAG 1.4.3), UI parts and graphics 3:1 (WCAG 1.4.11). Add a pair here whenever components combine two tokens.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const css = readFileSync(new URL('../src/styles/global.css', import.meta.url), 'utf8');
const tokens: Record<string, string> = Object.fromEntries(
  [...css.matchAll(/--color-([a-z-]+):\s*(#[0-9a-f]{6})\s*;/gi)].map((m) => [m[1] ?? '', (m[2] ?? '').toLowerCase()]),
);

function luminance(hex: string): number {
  const channel = (i: number): number => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(1) + 0.7152 * channel(3) + 0.0722 * channel(5);
}

function contrast(a: string, b: string): number {
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

// [foreground, background]
const textPairs: [string, string][] = [
  ['ink', 'paper'],
  ['ink', 'surface'],
  ['ink', 'sunken'],
  ['ink', 'brand-soft'],
  ['ink', 'note-soft'],
  ['ink', 'ok-soft'],
  ['ink', 'danger-soft'],
  ['ink', 'signal-soft'],
  ['muted', 'paper'],
  ['muted', 'surface'],
  ['muted', 'sunken'],
  ['muted', 'brand-soft'],
  ['muted', 'ok-soft'],
  ['muted', 'note-soft'],
  ['brand', 'paper'],
  ['brand', 'surface'],
  ['brand', 'brand-soft'],
  ['brand-strong', 'surface'],
  ['brand-strong', 'brand-soft'],
  ['on-brand', 'brand'],
  ['on-brand', 'brand-strong'],
  ['on-brand', 'danger'],
  ['on-brand', 'danger-strong'],
  ['ok', 'surface'],
  ['ok', 'ok-soft'],
  ['danger', 'surface'],
  ['danger', 'danger-soft'],
  ['note', 'surface'],
  ['note', 'note-soft'],
];

const uiPairs: [string, string][] = [
  ['line-strong', 'paper'],
  ['line-strong', 'surface'],
  ['brand', 'paper'],
  ['brand', 'sunken'],
  ['brand', 'brand-soft'],
  ['signal', 'paper'],
  ['signal', 'surface'],
  ['signal', 'signal-soft'],
  ['focus', 'paper'],
  ['focus', 'surface'],
  ['focus', 'brand-soft'],
  ['surface', 'brand'],
  ['ok', 'ok-soft'],
  ['danger', 'danger-soft'],
  ['note', 'note-soft'],
  // D4: choice rows, state borders and icon badges (white glyph on a state colour)
  ['brand', 'surface'],
  ['ok', 'surface'],
  ['danger', 'surface'],
  ['surface', 'ok'],
  ['surface', 'danger'],
  ['surface', 'note'],
];

describe('design tokens', () => {
  it('defines every token used in the pairs', () => {
    for (const [a, b] of [...textPairs, ...uiPairs]) {
      expect(tokens[a], a).toMatch(/^#/);
      expect(tokens[b], b).toMatch(/^#/);
    }
  });
  it.each(textPairs)('text %s on %s reaches 4.5:1', (fg, bg) => {
    expect(contrast(tokens[fg] ?? '', tokens[bg] ?? '')).toBeGreaterThanOrEqual(4.5);
  });
  it.each(uiPairs)('UI part %s on %s reaches 3:1', (fg, bg) => {
    expect(contrast(tokens[fg] ?? '', tokens[bg] ?? '')).toBeGreaterThanOrEqual(3);
  });
});
