# Assets and licences

Every font, icon and image in the site, with its licence. Rules: `docs/DESIGN.md` §1 (asset licences) and §3. Self-hosted only; no request to a third-party host. Add a row before adding an asset.

| Asset | Path | Source | Licence | Checked | Notes |
|---|---|---|---|---|---|
| Atkinson Hyperlegible Next, variable 200–800, normal, latin subset | `public/fonts/atkinson-hyperlegible-next-wght.woff2` | npm `@fontsource-variable/atkinson-hyperlegible-next` 5.3.0 (Fontsource build of the Braille Institute font, github.com/googlefonts/atkinson-hyperlegible-next) | SIL OFL 1.1, `public/fonts/OFL-atkinson-hyperlegible-next.txt` | 2026-12-05 | 34 KB. Latin subset U+0000–00FF and punctuation (covers ä ö ü ß „ “ €). Preloaded. Unmodified. |
| Atkinson Hyperlegible Next, variable 200–800, italic, latin subset | `public/fonts/atkinson-hyperlegible-next-wght-italic.woff2` | same | SIL OFL 1.1 | 2026-12-05 | 38 KB. Loaded only when italic text appears. |
| Level-track logo mark (three steps) | inline SVG in `src/layouts/BaseLayout.astro` | own work | CC BY-SA 4.0 (project content licence) | 2026-12-05 | Decorative, `aria-hidden`. Colours from tokens. |
| Favicon (level-track mark on petrol) | `public/favicon.svg` | own work | CC BY-SA 4.0 | 2026-12-05 | Replaces the earlier "OR" text favicon. |
| Role icons (14): layers, headset, calculator, users, handshake, megaphone, messages-square, kanban, truck, chart-column, code-xml, gauge, scale, compass | inner SVG markup in `src/lib/role-icons.ts` | Lucide, npm `lucide-static` 1.94.0 (lucide.dev) | ISC (https://lucide.dev/license) | 2026-12-19 | Copied unmodified as path data; stroke 2, round caps; rendered inline, `aria-hidden`, colour from tokens. No runtime icon library. |
| UI state icons (3): check, x, book-open | inner SVG markup in `src/lib/ui-icons.ts` | Lucide, npm `lucide-static` 1.94.0 (lucide.dev) | ISC (https://lucide.dev/license) | 2027-01-02 | Copied unmodified as path data (compared with the package files); stroke 2, round caps; always `aria-hidden`, next to words; colour from tokens. Used in quiz feedback, the completion panel and the L3 answer panel. |
