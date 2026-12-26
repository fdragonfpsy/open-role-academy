import { describe, expect, it } from 'vitest';
import type { ContentBundle } from '../src/validator/bundle';
import { countWords, findWikipediaNarration, validateContent } from '../src/validator/validate';
import { loadContent, splitFrontmatter } from '../src/validator/load';

const TODAY = '2026-01-10';
const words = (n: number) => Array.from({ length: n }, (_, i) => `word${i}`).join(' ');
const L = (s: string) => ({ en: s, de: `${s} (de)` });

const levels = ['foundation', 'practitioner', 'advanced'] as const;
const centre = { foundation: 950, practitioner: 1250, advanced: 1550 };

function validBundle(): ContentBundle {
  const unit = (lang: 'en' | 'de', level: (typeof levels)[number]) => ({
    file: `src/content/units/${lang}/sec-${level}.mdx`,
    lang,
    name: `sec-${level}`,
    body: `${words(350)}\n\n## ${lang === 'en' ? 'Key takeaways' : 'Das Wichtigste in Kürze'}\n\n- One point.\n- Another point.\n- A third point.\n`,
    data: {
      id: `sec-${level}`,
      competency: 'sec',
      level,
      title: 'Security',
      objectives: ['Know things'],
      minutes: 15,
      resources: ['res-link'],
      status: 'ai-draft',
      sources: [],
    },
  });
  return {
    roles: [
      {
        file: 'src/content/roles/core-track.yaml',
        data: {
          id: 'core-track',
          kind: 'core',
          title: L('Core'),
          summary: L('Core track'),
          competencies: [
            { id: 'sec', priority: 1, targets: { foundation: 'foundation', practitioner: 'practitioner', advanced: 'advanced' } },
          ],
        },
      },
    ],
    competencies: [
      {
        file: 'src/content/competencies/sec.yaml',
        data: { id: 'sec', title: L('Sec'), description: L('Security'), prerequisites: [], track: 'core', frameworkRefs: [] },
      },
    ],
    units: levels.flatMap((l) => [unit('en', l), unit('de', l)]),
    items: [
      {
        file: 'src/content/items/sec.yaml',
        data: {
          competency: 'sec',
          items: levels.flatMap((l) =>
            [0, 1].map((n) => ({
              id: `sec-${l}-${n}`,
              level: l,
              difficulty: centre[l] + (n === 0 ? -50 : 50),
              type: 'single',
              stem: L('Question?'),
              options: [
                { en: 'Yes', de: 'Ja', correct: true },
                { en: 'No', de: 'Nein', correct: false },
              ],
              explanation: L('Because.'),
              source: 'https://example.org',
            })),
          ),
        },
      },
    ],
    resources: [
      {
        file: 'src/content/resources/res-link.yaml',
        data: {
          id: 'res-link',
          url: 'https://example.org/a',
          title: 'A',
          provider: 'Example',
          language: 'en',
          format: 'article',
          minutes: 10,
          license: 'free-access',
          licenseUrl: 'https://example.org/terms',
          licenseVerifiedOn: '2026-01-01',
          mode: 'link',
          competencies: ['sec'],
          levels: ['foundation'],
        },
      },
    ],
  };
}

const errors = (b: ContentBundle) => validateContent(b, { today: TODAY }).filter((i) => i.level === 'error');
const messages = (b: ContentBundle) => errors(b).map((e) => e.message).join('\n');
// Helper to mutate nested unknown data in tests.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const d = (x: unknown) => x as any;

describe('content validator', () => {
  it('accepts a valid bundle', () => {
    expect(errors(validBundle())).toEqual([]);
  });

  it('reports schema errors, including missing translations of strings', () => {
    const b = validBundle();
    d(b.competencies[0]!.data).title = { en: 'Only English' };
    expect(messages(b)).toMatch(/schema: title.de/);
  });

  it('enforces en/de unit parity', () => {
    const b = validBundle();
    b.units = b.units.filter((u) => !(u.lang === 'de' && u.name === 'sec-advanced'));
    expect(messages(b)).toMatch(/missing de translation for unit sec\/advanced/);
  });

  it('rejects mode: embed for non-whitelisted licenses', () => {
    const b = validBundle();
    d(b.resources[0]!.data).mode = 'embed';
    d(b.resources[0]!.data).license = 'CC-BY-NC-4.0';
    expect(messages(b)).toMatch(/does not allow mode: embed/);
  });

  it('requires attribution for embedded resources and adapted sources', () => {
    const b = validBundle();
    d(b.resources[0]!.data).mode = 'embed';
    d(b.resources[0]!.data).license = 'CC-BY-4.0';
    expect(messages(b)).toMatch(/needs a source entry with usage: embedded/);

    const b2 = validBundle();
    d(b2.units[0]!.data).sources = [{ title: 'X', url: 'https://example.org/x', usage: 'adapted' }];
    const m = messages(b2);
    expect(m).toMatch(/attribution needs title, author/);
    expect(m).toMatch(/must describe changes made/);
  });

  it('forbids adapting non-open sources', () => {
    const b = validBundle();
    d(b.units[0]!.data).sources = [
      { title: 'X', author: 'Y', url: 'https://example.org/x', license: 'CC-BY-ND-4.0', licenseUrl: 'https://example.org/l', usage: 'adapted', changes: 'translated' },
    ];
    expect(messages(b)).toMatch(/may not be adapted/);
  });

  it('requires units for every required level and ≥ 6 items', () => {
    const b = validBundle();
    b.units = b.units.filter((u) => u.name !== 'sec-practitioner');
    d(b.items[0]!.data).items = d(b.items[0]!.data).items.slice(0, 4);
    const m = messages(b);
    expect(m).toMatch(/no en unit for level practitioner/);
    expect(m).toMatch(/has 4 items/);
    expect(m).toMatch(/has 0 advanced items/);
  });

  it('detects dead internal references', () => {
    const b = validBundle();
    d(b.units[0]!.data).resources = ['does-not-exist'];
    d(b.competencies[0]!.data).prerequisites = ['ghost'];
    d(b.roles[0]!.data).competencies.push({ id: 'nope', priority: 2, targets: { foundation: null, practitioner: null, advanced: null } });
    const m = messages(b);
    expect(m).toMatch(/unknown resource "does-not-exist"/);
    expect(m).toMatch(/unknown prerequisite "ghost"/);
    expect(m).toMatch(/unknown competency "nope"/);
  });

  it('rejects unknown option keys (e.g. text truncated by an unquoted comma in YAML)', () => {
    const b = validBundle();
    d(b.items[0]!.data).items[0].options[0] = { en: 'Yes', de: 'Ja', correct: true, 'and more text': null };
    expect(messages(b)).toMatch(/Unrecognized key/);
  });

  it('checks item correctness rules and difficulty ranges', () => {
    const b = validBundle();
    const items = d(b.items[0]!.data).items;
    items[0].options[1].correct = true;
    items[1].difficulty = 1500;
    const m = messages(b);
    expect(m).toMatch(/exactly 1 correct option/);
    expect(m).toMatch(/outside the foundation range/);
  });

  it('enforces 8–12 role-specific competencies for role families', () => {
    const b = validBundle();
    d(b.roles[0]!.data).kind = 'role';
    expect(messages(b)).toMatch(/role needs 8–12 role-specific competencies \(has 0\)/);
  });

  it('skips coverage for draft roles but still checks references and counts', () => {
    const b = validBundle();
    d(b.roles[0]!.data).status = 'draft';
    b.units = [];
    d(b.roles[0]!.data).competencies.push({ id: 'ghost', priority: 1, targets: { foundation: 'foundation', practitioner: 'foundation', advanced: 'foundation' } });
    const m = messages(b);
    expect(m).not.toMatch(/no en unit/);
    expect(m).toMatch(/unknown competency "ghost"/);
  });

  it('rejects decreasing or empty targets', () => {
    const b = validBundle();
    d(b.roles[0]!.data).competencies[0].targets = { foundation: 'advanced', practitioner: 'foundation', advanced: 'foundation' };
    expect(messages(b)).toMatch(/must not decrease/);
    d(b.roles[0]!.data).competencies[0].targets = { foundation: null, practitioner: null, advanced: null };
    expect(messages(b)).toMatch(/no target at any role level/);
  });

  it('enforces unit length', () => {
    const b = validBundle();
    b.units[0]!.body = words(100);
    expect(messages(b)).toMatch(/100 words/);
  });

  it('requires exactly one key-takeaways section with a list in the unit language', () => {
    const b = validBundle();
    const en = b.units.find((u) => u.lang === 'en')!;
    const de = b.units.find((u) => u.lang === 'de')!;
    en.body = words(350);
    expect(messages(b)).toMatch(/exactly one key-takeaways section .*found 0/);
    en.body = `${words(350)}\n\n## Key takeaways\n\n- a\n- b\n\n## Key takeaways\n\n- c\n- d\n`;
    expect(messages(b)).toMatch(/found 2/);
    en.body = `${words(350)}\n\n## Key takeaways\n\nJust a paragraph.\n`;
    expect(messages(b)).toMatch(/at least 2 points \(found 0\)/);
    en.body = `${words(350)}\n\n## Key takeaways\n\n- a\n- b\n`;
    de.body = `${words(350)}\n\n## Key takeaways\n\n- a\n- b\n`;
    expect(messages(b)).toMatch(/"Key takeaways" is not a de heading/);
    de.body = `${words(350)}\n\n## Kernpunkte\n\n- a\n- b\n`;
    expect(messages(b)).not.toMatch(/key-takeaways/);
  });

  it('warns about stale license verification and errors on future dates', () => {
    const b = validBundle();
    d(b.resources[0]!.data).licenseVerifiedOn = '2025-01-01';
    expect(validateContent(b, { today: TODAY }).some((i) => i.level === 'warning')).toBe(true);
    d(b.resources[0]!.data).licenseVerifiedOn = '2027-01-01';
    expect(messages(b)).toMatch(/in the future/);
  });

  it('warns when the correct option is too often the uniquely longest', () => {
    const cueWarnings = (b: ContentBundle) =>
      validateContent(b, { today: TODAY }).filter((i) => i.level === 'warning' && /uniquely longest/.test(i.message));
    const b = validBundle();
    for (const item of d(b.items[0]!.data).items) item.options = [
      { en: 'The correct and much longer answer', de: 'x', correct: true },
      { en: 'Short', de: 'y', correct: false },
    ];
    expect(cueWarnings(b)).toHaveLength(1);
    for (const item of d(b.items[0]!.data).items) item.options[1].en = 'An incorrect answer of greater length';
    expect(cueWarnings(b)).toHaveLength(0);
  });

  it('checks the answer-length cue in German too, not only in English', () => {
    const cueWarnings = (b: ContentBundle) =>
      validateContent(b, { today: TODAY }).filter((i) => i.level === 'warning' && /uniquely longest/.test(i.message));
    const b = validBundle();
    for (const item of d(b.items[0]!.data).items) item.options = [
      { en: 'Correct', de: 'Die richtige und deutlich längere Antwort', correct: true },
      { en: 'An incorrect answer of greater length', de: 'Kurz', correct: false },
    ];
    const warnings = cueWarnings(b);
    expect(warnings).toHaveLength(1);
    expect(warnings[0]!.message).toMatch(/\(de\)/);
    for (const item of d(b.items[0]!.data).items) item.options[1].de = 'Eine falsche Antwort, die noch länger ist als die richtige';
    expect(cueWarnings(b)).toHaveLength(0);
  });

  it('warns when distractors are padded far beyond the correct option (per language)', () => {
    const padWarnings = (b: ContentBundle) =>
      validateContent(b, { today: TODAY }).filter((i) => i.level === 'warning' && /far longer/.test(i.message));
    const b = validBundle();
    for (const item of d(b.items[0]!.data).items) item.options = [
      { en: 'Correct answer', de: 'Richtige Antwort', correct: true },
      { en: 'A wrong answer, padded with clause after clause so that it is long', de: 'Falsch', correct: false },
      { en: 'Wrong', de: 'Auch falsch', correct: false },
    ];
    const warnings = padWarnings(b);
    expect(warnings).toHaveLength(1);
    expect(warnings[0]!.message).toMatch(/\(en\)/);
    // Similar lengths are fine.
    for (const item of d(b.items[0]!.data).items) item.options[1]!.en = 'A wrong answer';
    expect(padWarnings(b)).toHaveLength(0);
  });

  it('warns when absolute words mark the distractors but not the correct option (per language)', () => {
    const absWarnings = (b: ContentBundle) =>
      validateContent(b, { today: TODAY }).filter((i) => i.level === 'warning' && /absolute words/.test(i.message));
    const b = validBundle();
    for (const item of d(b.items[0]!.data).items) item.options = [
      { en: 'Check the version first', de: 'Zuerst die Version prüfen', correct: true },
      { en: 'Always update at once', de: 'Sofort aktualisieren', correct: false },
      { en: 'Never update a library', de: 'Eine Bibliothek prüfen', correct: false },
      { en: 'Ask a colleague', de: 'Eine Kollegin fragen', correct: false },
    ];
    const en = absWarnings(b);
    expect(en).toHaveLength(1);
    expect(en[0]!.message).toMatch(/\(en\)/);
    for (const item of d(b.items[0]!.data).items) {
      item.options[1].en = 'Update at once';
      item.options[1].de = 'Immer sofort aktualisieren';
      item.options[2].de = 'Nie eine Bibliothek aktualisieren';
    }
    const de = absWarnings(b);
    expect(de).toHaveLength(1);
    expect(de[0]!.message).toMatch(/\(de\)/);
    // An absolute word in the correct option too removes the cue.
    for (const item of d(b.items[0]!.data).items) item.options[0].de = 'Immer zuerst die Version prüfen';
    expect(absWarnings(b)).toHaveLength(0);
    // Words that merely contain an absolute word (e.g. "allein", "Niere") do not count.
    for (const item of d(b.items[0]!.data).items) {
      item.options[0].de = 'Zuerst die Version prüfen';
      item.options[1].de = 'Allein aktualisieren';
      item.options[2].de = 'Nieren prüfen';
    }
    expect(absWarnings(b)).toHaveLength(0);
  });

  it('warns when a competency has no framework reference', () => {
    const b = validBundle();
    const warnings = validateContent(b, { today: TODAY }).filter((i) => i.level === 'warning');
    expect(warnings.map((w) => w.message).join()).toMatch(/frameworkRefs/);
  });

  it('detects prerequisite cycles', () => {
    const b = validBundle();
    b.competencies.push({
      file: 'src/content/competencies/other.yaml',
      data: { id: 'other', title: L('O'), description: L('O'), prerequisites: ['sec'], track: 'core' },
    });
    d(b.competencies[0]!.data).prerequisites = ['other'];
    expect(messages(b)).toMatch(/prerequisite cycle/);
  });
});

describe('helpers', () => {
  it('counts words without markup', () => {
    expect(countWords('## Title\n\nSome **bold** [link](https://x.y) text.\nimport X from "y";')).toBe(5);
  });
  it('splits frontmatter', () => {
    expect(splitFrontmatter('---\na: 1\n---\nbody')).toEqual({ data: { a: 1 }, body: 'body' });
  });
});

describe('repository content', () => {
  it('passes validation without errors', () => {
    const bundle = loadContent(process.cwd());
    const today = new Date().toISOString().slice(0, 10);
    expect(validateContent(bundle, { today }).filter((i) => i.level === 'error')).toEqual([]);
  });
});

describe('papers and videos (docs/SOURCES.md)', () => {
  it('keeps video platform links as link-only videos', () => {
    const b = validBundle();
    const r = d(b.resources[0]!.data);
    r.url = 'https://www.youtube.com/watch?v=abc123';
    r.format = 'video';
    r.license = 'CC-BY-4.0';
    r.mode = 'embed';
    expect(messages(b)).toMatch(/must use mode: link/);
    r.mode = 'link';
    r.format = 'article';
    expect(messages(b)).toMatch(/must use format: video/);
    r.format = 'video';
    expect(messages(b)).not.toMatch(/video platform/);
  });

  it('warns about tracking parameters in video URLs', () => {
    const b = validBundle();
    const r = d(b.resources[0]!.data);
    r.url = 'https://youtu.be/abc123?si=XYZ';
    r.format = 'video';
    const w = validateContent(b, { today: TODAY }).filter((e) => e.level === 'warning');
    expect(w.map((e) => e.message).join('\n')).toMatch(/tracking parameters/);
  });

  it('requires doi, studyType and year for papers', () => {
    const b = validBundle();
    const r = d(b.resources[0]!.data);
    r.format = 'paper';
    const m = messages(b);
    expect(m).toMatch(/needs a doi/);
    expect(m).toMatch(/needs a studyType/);
    expect(m).toMatch(/needs a year/);
    r.doi = '10.1007/s10648-019-09498-w';
    r.studyType = 'meta-analysis';
    r.year = 2020;
    expect(messages(b)).not.toMatch(/format: paper/);
  });
});

describe('Wikipedia narration (qa #57)', () => {
  it('finds narration phrases in en and de', () => {
    expect(findWikipediaNarration('The Wikipedia article says that X.')).not.toEqual([]);
    expect(findWikipediaNarration('The German article on Personalentwicklung describes Y.')).not.toEqual([]);
    expect(findWikipediaNarration('The Halo effect article credits Thorndike.')).not.toEqual([]);
    expect(findWikipediaNarration('Der deutsche Artikel zur Personalentwicklung bindet Z.')).not.toEqual([]);
    expect(findWikipediaNarration('Laut Wikipedia kann Feedback helfen.')).not.toEqual([]);
  });
  it('does not flag ordinary text or legal articles', () => {
    expect(findWikipediaNarration('Article 5 GDPR sets out the principles.')).toEqual([]);
    expect(findWikipediaNarration('Ein Überblick über 116 Artikel zum Projektrisikomanagement.')).toEqual([]);
    expect(findWikipediaNarration('Nach Artikel 22 DSGVO gilt Folgendes.')).toEqual([]);
  });
});
