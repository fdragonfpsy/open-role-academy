/** CLI: `npm run validate:content`. Exits 1 on any error; warnings are printed but do not fail. */
import { loadContent } from '../src/validator/load';
import { validateContent } from '../src/validator/validate';
import { readFileSync, existsSync } from 'node:fs';

const bundle = loadContent(process.cwd());
const today = new Date().toISOString().slice(0, 10);
// Competencies the quality agent marked done (docs/QUALITY.md rows "| n | role | `id` | done |").
const ledger = existsSync('docs/QUALITY.md') ? readFileSync('docs/QUALITY.md', 'utf8') : '';
const qualityDone = [...ledger.matchAll(/^\|\s*\d+\s*\|[^|]*\|\s*`([a-z0-9-]+)`\s*\|\s*done\s*\|/gm)].map((m) => m[1]!);
const issues = validateContent(bundle, { today, qualityDone });
const errors = issues.filter((i) => i.level === 'error');
const warnings = issues.filter((i) => i.level === 'warning');

for (const i of issues) console.log(`${i.level === 'error' ? 'ERROR' : 'warn '}  ${i.file}: ${i.message}`);
console.log(
  `\nContent: ${bundle.roles.length} roles, ${bundle.competencies.length} competencies, ` +
    `${bundle.units.length} units, ${bundle.items.reduce((n, f) => n + (((f.data as { items?: unknown[] })?.items?.length) ?? 0), 0)} items, ` +
    `${bundle.resources.length} resources`,
);
console.log(`${errors.length} error(s), ${warnings.length} warning(s)`);
process.exit(errors.length > 0 ? 1 : 0);
