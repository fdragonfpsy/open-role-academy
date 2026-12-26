import type { z } from 'zod';
import {
  EMBED_LICENSES,
  VIDEO_PLATFORM_HOSTS,
  competencySchema,
  itemFileSchema,
  resourceSchema,
  roleSchema,
  unitSchema,
  type Competency,
  type ItemFile,
  type Resource,
  type Role,
  type Unit,
} from '../content/schemas';
import { LEVELS, difficultyMatchesLevel, levelRank, type Level } from '../engine/levels';
import type { ContentBundle, Issue, RawFile } from './bundle';
import { TAKEAWAY_HEADINGS, findTakeawaySections } from '../lib/recall';

export const ROLE_COMPETENCIES_MIN = 8;
export const ROLE_COMPETENCIES_MAX = 12;
export const MIN_ITEMS_PER_COMPETENCY = 6;
export const MIN_ITEMS_PER_LEVEL = 2;
export const UNIT_WORDS_MIN = 300;
export const UNIT_WORDS_MAX = 800;
export const LICENSE_MAX_AGE_DAYS = 180;
/** Warn when more than this share of a competency's single-choice items has the correct option as the uniquely longest (checked per language, en and de). */
export const LONGEST_CORRECT_MAX_SHARE = 0.5;
export const LONGEST_CORRECT_MIN_ITEMS = 4;
/**
 * Absolute-word cue (weekly review 2026-11-28): test-wise learners rule out options with words like "always"/"never".
 * An item is cued when its correct option has no absolute word but at least ABSOLUTE_CUE_MIN_DISTRACTORS distractors do.
 * Warn when more than ABSOLUTE_CUE_MAX_SHARE of a competency's single-choice items are cued (per language).
 */
export const ABSOLUTE_CUE_MAX_SHARE = 0.5;
export const ABSOLUTE_CUE_MIN_DISTRACTORS = 2;
export const ABSOLUTE_WORDS: Record<'en' | 'de', RegExp> = {
  en: /\b(always|never|only|all|every|everyone|everything|none|nothing|nobody|no one|entirely|completely|guaranteed?|guarantees)\b/i,
  de: /(?<![\p{L}])(immer|nie|niemals|nur|alle|allen|alles|jede|jeder|jedes|jeden|jedem|keine|keiner|keines|keinen|keinem|nichts|niemand|ausschließlich|völlig|vollständig|stets|garantiert)(?![\p{L}])/iu,
};

/** True if the correct option has no absolute word while ≥2 distractors have one (single-choice items). */
export function correctAvoidsAbsoluteWords(
  options: readonly { en: string; de: string; correct: boolean }[],
  lang: 'en' | 'de' = 'en',
): boolean {
  const correct = options.filter((o) => o.correct);
  if (correct.length !== 1) return false;
  const re = ABSOLUTE_WORDS[lang];
  if (re.test(correct[0]![lang])) return false;
  return options.filter((o) => !o.correct && re.test(o[lang])).length >= ABSOLUTE_CUE_MIN_DISTRACTORS;
}

export interface ValidateOptions {
  /** ISO date used for "verified in the future" / "older than 180 days" checks. */
  today: string;
  /** Competency ids marked `done` in docs/QUALITY.md; their units and items must not narrate Wikipedia (qa #57). */
  qualityDone?: readonly string[];
}

/**
 * Phrases that narrate a Wikipedia article instead of explaining ("The English article says …",
 * "Der deutsche Artikel zur …"). qa issue #57; enforced for competencies marked done in the quality ledger.
 */
export const WIKIPEDIA_NARRATION: readonly RegExp[] = [
  /\bWikipedia[ -](?:article|Artikel)/i,
  /\bthe (?:English|German) article\b/i,
  /\b[Tt]he [A-Z][\w-]*(?: [\w-]+)? article (?:also )?(?:says|describes|credits|quotes|stresses|explains|treats|ties|notes|lists|defines|traces|calls|mentions)\b/,
  /\bDer (?:deutsche |englische )?Artikel (?:zu[mr]?|über)\b/,
  /\b(?:laut|according to|as summari[sz]ed (?:on|in)) Wikipedia\b/i,
];

/** Return the narration phrases found in a text (empty if none). */
export function findWikipediaNarration(text: string): string[] {
  const out: string[] = [];
  for (const re of WIKIPEDIA_NARRATION) {
    const m = re.exec(text);
    if (m) out.push(m[0]);
  }
  return out;
}

/** Count words of a unit body, ignoring MDX import/export lines, HTML/JSX tags and markdown syntax. */
export function countWords(body: string): number {
  const text = body
    .split('\n')
    .filter((l) => !/^\s*(import|export)\s/.test(l))
    .join(' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#*_>`|-]/g, ' ');
  return text.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
}

function parseAll<T>(files: RawFile[], schema: z.ZodType<T>, issues: Issue[]): { file: string; data: T }[] {
  const out: { file: string; data: T }[] = [];
  for (const f of files) {
    const res = schema.safeParse(f.data);
    if (res.success) out.push({ file: f.file, data: res.data });
    else
      for (const issue of res.error.issues)
        issues.push({ level: 'error', file: f.file, message: `schema: ${issue.path.join('.') || '(root)'}: ${issue.message}` });
  }
  return out;
}

/** True if the (single) correct option is strictly longer (en) than every incorrect option. */
export function correctIsUniquelyLongest(
  options: readonly { en: string; de: string; correct: boolean }[],
  lang: 'en' | 'de' = 'en',
): boolean {
  const correct = options.filter((o) => o.correct);
  if (correct.length !== 1) return false;
  const others = options.filter((o) => !o.correct).map((o) => o[lang].length);
  return others.length > 0 && correct[0]![lang].length > Math.max(...others);
}

/**
 * Padding cue (weekly review 2026-12-26): to avoid the "longest is correct" warning, distractors were padded with
 * redundant clauses, which made them ungrammatical and created the opposite cue ("the longest is wrong").
 * An item is padded when one distractor is uniquely longest and at least PADDED_DISTRACTOR_RATIO times the correct option.
 */
export const PADDED_DISTRACTOR_RATIO = 1.3;
export const PADDED_DISTRACTOR_MAX_SHARE = 0.5;

/** True if one distractor is uniquely longest and ≥ PADDED_DISTRACTOR_RATIO × the correct option (single-choice items). */
export function distractorIsPadded(
  options: readonly { en: string; de: string; correct: boolean }[],
  lang: 'en' | 'de' = 'en',
): boolean {
  const correct = options.filter((o) => o.correct);
  if (correct.length !== 1) return false;
  const others = options
    .filter((o) => !o.correct)
    .map((o) => o[lang].length)
    .sort((x, y) => y - x);
  if (others.length === 0) return false;
  const [longest, second = -1] = others;
  return longest! > second && longest! >= correct[0]![lang].length * PADDED_DISTRACTOR_RATIO;
}

function fileStem(file: string): string {
  const name = file.split('/').pop() ?? file;
  return name.replace(/\.(ya?ml|mdx)$/, '');
}

function daysBetween(a: string, b: string): number {
  return Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 86_400_000);
}

/** Validate a content bundle against CLAUDE.md §5/§6. Pure function: no I/O. */
export function validateContent(bundle: ContentBundle, opts: ValidateOptions): Issue[] {
  const issues: Issue[] = [];
  const err = (file: string, message: string) => issues.push({ level: 'error', file, message });
  const warn = (file: string, message: string) => issues.push({ level: 'warning', file, message });

  // 1. Schema validity
  const roles = parseAll<Role>(bundle.roles, roleSchema, issues);
  const competencies = parseAll<Competency>(bundle.competencies, competencySchema, issues);
  const itemFiles = parseAll<ItemFile>(bundle.items, itemFileSchema, issues);
  const resources = parseAll<Resource>(bundle.resources, resourceSchema, issues);
  const units: { file: string; data: Unit; lang: 'en' | 'de'; name: string; body: string }[] = [];
  for (const u of bundle.units) {
    const res = unitSchema.safeParse(u.data);
    if (res.success) units.push({ ...u, data: res.data });
    else
      for (const issue of res.error.issues)
        err(u.file, `schema: ${issue.path.join('.') || '(root)'}: ${issue.message}`);
  }

  // File names match ids; ids unique
  const checkIds = (list: { file: string; data: { id: string } }[], kind: string) => {
    const seen = new Set<string>();
    for (const { file, data } of list) {
      if (fileStem(file) !== data.id) err(file, `${kind} id "${data.id}" does not match file name`);
      if (seen.has(data.id)) err(file, `duplicate ${kind} id "${data.id}"`);
      seen.add(data.id);
    }
  };
  checkIds(roles, 'role');
  checkIds(competencies, 'competency');
  checkIds(resources, 'resource');

  const compById = new Map(competencies.map((c) => [c.data.id, c.data]));
  const resById = new Map(resources.map((r) => [r.data.id, r.data]));

  // 2. Dead references + prerequisite cycles
  for (const { file, data } of competencies) {
    if (data.frameworkRefs.length === 0) warn(file, 'no ESCO/DigComp frameworkRefs (CLAUDE.md §4.4)');
    for (const p of data.prerequisites) {
      if (!compById.has(p)) err(file, `unknown prerequisite "${p}"`);
      if (p === data.id) err(file, 'competency lists itself as prerequisite');
    }
  }
  const visiting = new Set<string>();
  const visited = new Set<string>();
  const cycleIn = (id: string): boolean => {
    if (visiting.has(id)) return true;
    if (visited.has(id)) return false;
    visiting.add(id);
    const hit = (compById.get(id)?.prerequisites ?? []).some((p) => compById.has(p) && cycleIn(p));
    visiting.delete(id);
    visited.add(id);
    return hit;
  };
  for (const { file, data } of competencies) if (cycleIn(data.id)) err(file, 'prerequisite cycle detected');

  for (const { file, data } of resources) {
    for (const c of data.competencies) if (!compById.has(c)) err(file, `unknown competency "${c}"`);
    // 3. License whitelist for embed
    if (data.mode === 'embed' && !EMBED_LICENSES.includes(data.license))
      err(file, `license ${data.license} does not allow mode: embed (link only)`);
    // Videos on platforms are linked, never embedded (§2), and marked as videos
    let host = '';
    try {
      host = new URL(data.url).hostname.replace(/^www\./, '').replace(/^m\./, '');
    } catch {
      /* schema already rejects invalid URLs */
    }
    if (VIDEO_PLATFORM_HOSTS.some((h) => host === h || host.endsWith(`.${h}`))) {
      if (data.mode !== 'link') err(file, 'video platform resources must use mode: link (no embedding, §2)');
      if (data.format !== 'video') err(file, 'video platform resources must use format: video');
      if (/[?&](si|feature|pp)=/.test(data.url)) warn(file, 'remove tracking parameters (si=, feature=, pp=) from the video URL');
    }
    // Papers need a DOI and a study type; preprints are never the only evidence (docs/SOURCES.md)
    if (data.format === 'paper') {
      if (!data.doi) err(file, 'format: paper needs a doi');
      if (!data.studyType) err(file, 'format: paper needs a studyType');
      if (!data.year) err(file, 'format: paper needs a year');
    }
    if (data.licenseVerifiedOn > opts.today) err(file, 'licenseVerifiedOn is in the future');
    else if (daysBetween(data.licenseVerifiedOn, opts.today) > LICENSE_MAX_AGE_DAYS)
      warn(file, `license verified more than ${LICENSE_MAX_AGE_DAYS} days ago — re-verify`);
  }

  // Items
  const itemsByComp = new Map<string, ItemFile['items']>();
  const itemIds = new Set<string>();
  for (const { file, data } of itemFiles) {
    if (fileStem(file) !== data.competency) err(file, `items file name must be "${data.competency}.yaml"`);
    if (!compById.has(data.competency)) err(file, `unknown competency "${data.competency}"`);
    itemsByComp.set(data.competency, [...(itemsByComp.get(data.competency) ?? []), ...data.items]);
    for (const item of data.items) {
      if (itemIds.has(item.id)) err(file, `duplicate item id "${item.id}"`);
      if (opts.qualityDone?.includes(data.competency)) {
        const texts = [item.stem, item.explanation, ...item.options].flatMap((t) => [t.en, t.de]);
        for (const phrase of texts.flatMap(findWikipediaNarration))
          err(file, `${item.id}: narrates Wikipedia ("${phrase}") although docs/QUALITY.md marks ${data.competency} done (qa #57)`);
      }
      itemIds.add(item.id);
      const correct = item.options.filter((o) => o.correct).length;
      if (item.type === 'single' && correct !== 1) err(file, `${item.id}: single-choice item needs exactly 1 correct option`);
      if (item.type === 'multi' && (correct < 1 || correct === item.options.length))
        err(file, `${item.id}: multi-choice item needs ≥1 correct and ≥1 incorrect option`);
      if (!difficultyMatchesLevel(item.difficulty, item.level))
        err(file, `${item.id}: difficulty ${item.difficulty} outside the ${item.level} range`);
    }
    // Answer cueing: test-wise learners pick the longest option. Warn (do not fail) when that wins too often.
    const singles = data.items.filter((i) => i.type === 'single');
    // Checked per language: learners see only one language, so padding only the English distractors leaves the cue in German.
    for (const lang of ['en', 'de'] as const) {
      const cued = singles.filter((i) => correctIsUniquelyLongest(i.options, lang)).length;
      if (singles.length >= LONGEST_CORRECT_MIN_ITEMS && cued / singles.length > LONGEST_CORRECT_MAX_SHARE)
        warn(
          file,
          `${cued}/${singles.length} single-choice items have the correct option as the uniquely longest (${lang}); ` +
            `rewrite options so length gives no clue (max ${Math.round(LONGEST_CORRECT_MAX_SHARE * 100)}%)`,
        );
      const padded = singles.filter((i) => distractorIsPadded(i.options, lang)).length;
      if (singles.length >= LONGEST_CORRECT_MIN_ITEMS && padded / singles.length > PADDED_DISTRACTOR_MAX_SHARE)
        warn(
          file,
          `${padded}/${singles.length} single-choice items have one distractor far longer than the correct option (${lang}); ` +
            `shorten padded distractors or the correct option instead of adding clauses (max ${Math.round(PADDED_DISTRACTOR_MAX_SHARE * 100)}%)`,
        );
      const absCued = singles.filter((i) => correctAvoidsAbsoluteWords(i.options, lang)).length;
      if (singles.length >= LONGEST_CORRECT_MIN_ITEMS && absCued / singles.length > ABSOLUTE_CUE_MAX_SHARE)
        warn(
          file,
          `${absCued}/${singles.length} single-choice items have absolute words (always, never, only …) in ≥${ABSOLUTE_CUE_MIN_DISTRACTORS} distractors but not in the correct option (${lang}); ` +
            `rewrite distractors as plausible misconceptions (max ${Math.round(ABSOLUTE_CUE_MAX_SHARE * 100)}%)`,
        );
    }
  }

  // Units: refs, en/de parity, attribution, length
  const unitKey = (u: { data: Unit }) => `${u.data.competency}/${u.data.level}`;
  const unitsByLang = { en: new Map<string, (typeof units)[number]>(), de: new Map<string, (typeof units)[number]>() };
  for (const u of units) {
    const { file, data } = u;
    if (u.name !== data.id) err(file, `unit id "${data.id}" does not match file name`);
    if (data.id !== `${data.competency}-${data.level}`) err(file, `unit id must be "<competency>-<level>"`);
    if (!compById.has(data.competency)) err(file, `unknown competency "${data.competency}"`);
    if (unitsByLang[u.lang].has(unitKey(u))) err(file, `duplicate unit for ${unitKey(u)} (${u.lang})`);
    unitsByLang[u.lang].set(unitKey(u), u);

    for (const r of data.resources) if (!resById.has(r)) err(file, `unknown resource "${r}"`);

    const embedded = data.resources.map((r) => resById.get(r)).filter((r): r is Resource => r?.mode === 'embed');
    for (const r of embedded) {
      if (!data.sources.some((s) => s.url === r.url && s.usage === 'embedded'))
        err(file, `embedded resource "${r.id}" needs a source entry with usage: embedded (attribution)`);
    }
    for (const s of data.sources) {
      if (s.usage === 'cited') continue;
      if (!s.author || !s.license || !s.licenseUrl)
        err(file, `source "${s.title}" is ${s.usage}: attribution needs title, author, url, license, licenseUrl`);
      if (s.license && !EMBED_LICENSES.includes(s.license))
        err(file, `source "${s.title}" has license ${s.license}, which may not be ${s.usage}`);
      if (s.usage === 'adapted' && !s.changes) err(file, `adapted source "${s.title}" must describe changes made`);
    }
    const words = countWords(u.body);
    if (words < UNIT_WORDS_MIN || words > UNIT_WORDS_MAX)
      err(file, `unit body has ${words} words (expected ${UNIT_WORDS_MIN}–${UNIT_WORDS_MAX})`);
    if (opts.qualityDone?.includes(u.data.competency))
      for (const phrase of findWikipediaNarration(u.body))
        err(file, `narrates Wikipedia ("${phrase}") although docs/QUALITY.md marks ${u.data.competency} done (qa #57): explain in your own words and cite the source`);
    // L1 recall-before-reveal needs exactly one key-takeaways section with a bullet list (docs/LEARNING-DESIGN.md).
    const takeaways = findTakeawaySections(u.body);
    const headings = TAKEAWAY_HEADINGS[u.lang] as readonly string[];
    if (takeaways.length !== 1)
      err(file, `unit needs exactly one key-takeaways section ("## ${headings[0]}"), found ${takeaways.length}`);
    for (const s of takeaways) {
      if (!headings.includes(s.heading)) err(file, `key-takeaways heading "${s.heading}" is not a ${u.lang} heading (${headings.join(', ')})`);
      if (s.bullets < 2) err(file, `key-takeaways section needs a bullet list with at least 2 points (found ${s.bullets})`);
    }
  }
  for (const [a, b] of [['en', 'de'], ['de', 'en']] as const) {
    for (const [key, u] of unitsByLang[a]) {
      const other = unitsByLang[b].get(key);
      if (!other) {
        err(u.file, `missing ${b} translation for unit ${key}`);
        continue;
      }
      if (a === 'en') {
        if (u.data.id !== other.data.id) err(other.file, `unit id differs from en version (${u.data.id})`);
        if (u.data.objectives.length !== other.data.objectives.length)
          err(other.file, 'number of objectives differs from en version');
      }
    }
  }

  // Roles: competency count, refs, targets, coverage
  for (const { file, data } of roles) {
    for (const rc of data.competencies) {
      const t = rc.targets;
      if (LEVELS.every((l) => t[l] === null)) err(file, `competency "${rc.id}" has no target at any role level`);
      // Targets must not decrease from foundation to advanced role level.
      if (levelRank(t.foundation) > levelRank(t.practitioner) || levelRank(t.practitioner) > levelRank(t.advanced))
        err(file, `competency "${rc.id}": targets must not decrease with the role level`);
    }
    const seen = new Set<string>();
    for (const rc of data.competencies) {
      if (seen.has(rc.id)) err(file, `competency "${rc.id}" listed twice`);
      seen.add(rc.id);
      if (!compById.has(rc.id)) err(file, `unknown competency "${rc.id}"`);
    }
    const roleSpecific = data.competencies.filter((rc) => compById.get(rc.id)?.track === 'role').length;
    if (data.kind === 'role' && (roleSpecific < ROLE_COMPETENCIES_MIN || roleSpecific > ROLE_COMPETENCIES_MAX))
      err(file, `role needs ${ROLE_COMPETENCIES_MIN}–${ROLE_COMPETENCIES_MAX} role-specific competencies (has ${roleSpecific})`);
    if (data.kind === 'core' && roleSpecific > 0) err(file, 'core track may only contain core competencies');

    if (data.status === 'draft') {
      warn(file, 'role is a draft: content coverage is not checked and the role is hidden in the UI');
      continue;
    }
    for (const rc of data.competencies) {
      if (!compById.has(rc.id)) continue;
      const maxRank = Math.max(...LEVELS.map((l) => levelRank(rc.targets[l])));
      const required: Level[] = LEVELS.slice(0, maxRank);
      for (const lvl of required) {
        for (const lang of ['en', 'de'] as const) {
          if (!unitsByLang[lang].has(`${rc.id}/${lvl}`))
            err(file, `competency "${rc.id}" has no ${lang} unit for level ${lvl}`);
        }
      }
      const items = itemsByComp.get(rc.id) ?? [];
      if (items.length < MIN_ITEMS_PER_COMPETENCY)
        err(file, `competency "${rc.id}" has ${items.length} items (needs ≥ ${MIN_ITEMS_PER_COMPETENCY})`);
      for (const lvl of required) {
        const n = items.filter((i) => i.level === lvl).length;
        if (n < MIN_ITEMS_PER_LEVEL) err(file, `competency "${rc.id}" has ${n} ${lvl} items (needs ≥ ${MIN_ITEMS_PER_LEVEL})`);
      }
    }
  }

  return issues;
}
