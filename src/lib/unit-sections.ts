// D3 (docs/DESIGN.md): wrap the two closing sections of a unit at build time, so that they can be styled without layout shift.
// - the key-takeaways heading and everything up to the next H2 -> `<section data-recall>` (the same element that
//   `wrapTakeaways` in recall-ui.ts creates at runtime; it reuses an existing one, so L1 behaves as before);
// - the section right before it, if its heading names an example -> `<section class="unit-example">`.
// Presentation only: no text is added, removed or reordered. Astro 7 compiles .mdx with Sätteri, so this is a hast
// plugin for it (`markdown.processor` in astro.config.mjs); `planUnitSections` is the pure part and is unit-tested.
import { defineHastPlugin } from 'satteri';
import { isTakeawaysHeading } from './recall';

const EXAMPLE_HEADING = /beispiel|example/i;

export interface SectionPlan {
  /** Index of the first node of the worked-example section, or -1 */
  exampleStart: number;
  takeStart: number;
  takeEnd: number;
}

/** Given the top-level nodes as (isH2, text) pairs, find the ranges to wrap. */
export function planUnitSections(nodes: readonly { h2: boolean; text: string }[]): SectionPlan | null {
  const h2s = nodes.map((n, i) => (n.h2 ? i : -1)).filter((i) => i >= 0);
  const k = h2s.findIndex((i) => isTakeawaysHeading(nodes[i]!.text));
  if (k < 0) return null;
  const takeStart = h2s[k]!;
  const takeEnd = h2s[k + 1] ?? nodes.length;
  const prev = k > 0 ? h2s[k - 1]! : -1;
  const exampleStart = prev >= 0 && EXAMPLE_HEADING.test(nodes[prev]!.text) ? prev : -1;
  return { exampleStart, takeStart, takeEnd };
}

export const unitSectionsPlugin = defineHastPlugin({
  name: 'unit-sections',
  before(root, ctx) {
    const nodes = [...root.children];
    const plan = planUnitSections(
      nodes.map((n) => ({ h2: n.type === 'element' && n.tagName === 'h2', text: ctx.textContent(n) })),
    );
    if (!plan) return;
    const { exampleStart, takeStart, takeEnd } = plan;
    const wrap = (children: typeof nodes, properties: Record<string, unknown>) =>
      ({ type: 'element', tagName: 'section', properties, children }) as (typeof nodes)[number];
    const out = nodes.slice(0, exampleStart >= 0 ? exampleStart : takeStart);
    if (exampleStart >= 0) out.push(wrap(nodes.slice(exampleStart, takeStart), { className: ['unit-example'] }));
    out.push(wrap(nodes.slice(takeStart, takeEnd), { dataRecall: '' }), ...nodes.slice(takeEnd));
    ctx.setField(root, 'children', out);
  },
});
