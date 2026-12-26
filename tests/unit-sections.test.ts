import { describe, expect, it } from 'vitest';
import { planUnitSections } from '../src/lib/unit-sections';
import { splitTitle } from '../src/lib/unit-title';

const h2 = (text: string) => ({ h2: true, text });
const other = (text = '') => ({ h2: false, text });

describe('planUnitSections (D3)', () => {
  it('wraps the takeaways and the example section before them', () => {
    const nodes = [h2('Why this matters'), other(), h2('Worked example'), other(), other(), h2('Key takeaways'), other(), other()];
    expect(planUnitSections(nodes)).toEqual({ exampleStart: 2, takeStart: 5, takeEnd: 8 });
  });
  it('knows the German headings', () => {
    const nodes = [h2('Warum das wichtig ist'), other(), h2('Beispiel aus der Praxis'), other(), h2('Das Wichtigste in Kürze'), other()];
    expect(planUnitSections(nodes)).toEqual({ exampleStart: 2, takeStart: 4, takeEnd: 6 });
  });
  it('wraps only the takeaways when the section before is not an example', () => {
    const nodes = [h2('Intro'), other(), h2('Reporting rules'), other(), h2('Key takeaways'), other()];
    expect(planUnitSections(nodes)).toEqual({ exampleStart: -1, takeStart: 4, takeEnd: 6 });
  });
  it('stops the takeaways at the next H2', () => {
    const nodes = [h2('Key takeaways'), other(), h2('Anything else'), other()];
    expect(planUnitSections(nodes)).toEqual({ exampleStart: -1, takeStart: 0, takeEnd: 2 });
  });
  it('does nothing without a takeaways heading', () => {
    expect(planUnitSections([h2('Intro'), other(), h2('Worked example'), other()])).toBeNull();
  });
  it('ignores non-H2 nodes whose text looks like a heading', () => {
    expect(planUnitSections([other('Key takeaways'), h2('Intro')])).toBeNull();
  });
});

describe('splitTitle (D3)', () => {
  it('splits at the first colon and keeps the colon with the main part', () => {
    expect(splitTitle('Information security basics: protecting information and accounts')).toEqual({
      main: 'Information security basics:',
      sub: 'protecting information and accounts',
    });
  });
  it('splits only at the first colon', () => {
    expect(splitTitle('A: b: c')).toEqual({ main: 'A:', sub: 'b: c' });
  });
  it('leaves titles without a colon alone', () => {
    expect(splitTitle('Working with data')).toEqual({ main: 'Working with data', sub: null });
  });
  it('does not split a trailing colon or a colon without a space (times, ratios)', () => {
    expect(splitTitle('Why: ')).toEqual({ main: 'Why: ', sub: null });
    expect(splitTitle('Ratio 3:1 explained')).toEqual({ main: 'Ratio 3:1 explained', sub: null });
  });
  it('rejoining the parts gives back the title', () => {
    const t = 'Plan versus actual: reading a variance';
    const { main, sub } = splitTitle(t);
    expect(`${main} ${sub}`).toBe(t);
  });
});
