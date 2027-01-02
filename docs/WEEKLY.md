# Weekly review reports

QA and project-management reports by the weekly review run (CLAUDE.md §13). Newest first.

## 2027-01-02 — Weekly review #7 (scope: PRs #195–#215, merged 2026-12-26 to 2027-01-01)

**Done (counts)**
- 21 PRs merged: 17 quality slices (#197, #198, #200–#214) plus 1 stop-note PR (#215), 1 design slice (D3, #195) plus its log PR (#196), 1 learning-design element (L3, #199). 0 open, 0 started but not merged.
- Phase Q: **51 of 130 ledger rows done** (+17; last week +9, the week before +13). **Finance & Accounting (10/10) and IT Support & Operations (10/10) are complete**; ticked here. 51 rows have a human-review entry. Phase L: L3 done. Phase D: D3 done (both ticked by their agents).
- Content: 14 roles · 130 competencies · 728 units · items 1519 → 1621 · resources 1138 → 1258. Tests 181 → 207. Validator: 0 errors, 9 warnings, all in `open` ledger rows.
- CI: 68 runs, 0 failures, `main` never red. Locally on `main`: lint, typecheck, tests, validate:content and build all pass.

**Runs (Berlin time, first commit → last commit)**
| Run | PRs | Note |
|---|---|---|
| Sat 26 Dec, 02:37–02:52 | #195, #196 | design D3 |
| Sat 26 Dec, 20:07–20:42 | #197, #198 | quality, 2 rows |
| Sun 27 Dec, 02:14–02:22 | #199 | learning design L3 |
| **Sun 27 Dec, evening** | — | **no builder output** (third Sunday in four; #194 waits for the owner) |
| Mon 28 – Fri 1 Jan, 20:07–20:40/20:51 | #200–#215 | quality, **3 rows every night**, 5–21 minutes per row |
All agent commits fall inside the §11 windows. #208 merged at 00:29 on Thu 31 Dec only because GitHub queued its CI for 3.5 hours (run created 20:52, jobs started 00:27); the agent had stopped at 20:51. No fallback firing was needed.

**QA verdict: good. Facts held up at almost twice last week's pace.** Three items with straw-man distractors and one paper mislabelled as a preprint; fixed here.
Sampled: `reconciliation-closing-practitioner` in full (en/de) and the legal paragraph of `cash-liquidity-management-advanced` (en/de); 4 items from each of the 17 new competencies (68 items, en; de for 5); 2 paper claims; the L3 and D3 code.
- Facts: § 7(1) EStG month-by-month reduction and § 7(2) declining balance for movable assets acquired 1 Jul 2025 – 31 Dec 2027 (max 3× straight-line, max 30 %); § 249(1)/(2), § 250, § 253(3), § 264(1) HGB; § 17(2) InsO; § 15a InsO three and six weeks; § 1 StaRUG (checked against the statute page and a law-firm note; it covers legal entities and limited-liability partnerships, the unit's "limited-liability company" is close enough); NIS 2 24 h / 72 h; § 14(1) UStG e-invoice definition. All calculations in the sampled items are correct (credit term 8,877, quick ratio 0.65, break-even 667, tolerance test, /26 subnetting, incremental restore sets, pipefail).
- Paper claims: the ABC review (Sánchez-Rebull et al., SAGE Open 2023: 1,260 Scopus articles, 1988–2019, interest in health care and manufacturing, case studies most common) matches. The patch-management review (Dissanayake et al.) was called "a 2021 preprint … about five years old" in the unit, item and resource; it is **peer-reviewed in Information and Software Technology 144 (2022)** (DBLP). **Fixed** (en/de, resource note, knowledge note).
- Items (§8/§14): advanced items are scenarios or calculations and explanations teach. **Fix:** three items had straw-man distractors: `em-a-patch-evidence` and `itsm-a-evidence` ("proves … in every organisation", "say nothing at all"; these "what does review X say" items are where the absolute-word cue survives, because the validator's threshold is per competency) and `bk-a-overtrust` ("make the dashboard greener", "backups are useless"). Rewritten as plausible misreadings, explanations extended (en/de). Nits left: `em-f-os-role` (a "different cable per OS" distractor), `usc-a-abuse-policy` ("his" for "one user").
- Learner-facing text: two item explanations told learners "only part of it was read for this item"; removed (that disclosure belongs in the knowledge notes and HUMAN-REVIEW.md, where it already is). Units still say "(abstract only read)" next to paper findings in 4 places; left, as it is an honest strength signal.
- Licensing (§6): new resources are `mode: link` with licence and date; papers carry DOI, year, study type and a retraction note. No embeds.
- en/de: parallel structure and the same worked examples; German natural, du-form.
- L3 (pre-question) against `docs/LEARNING-DESIGN.md`: one question, skippable, no timer, no storage, no θ change; the item stays out of the mastery check unless that would shorten it (then a note says it may repeat); focus moves sensibly; works without JS. Fine. Nit: the intro promises "the text covers the answer", but the item is picked by difficulty, not by what the unit covers.
- D3 (unit reading) against `docs/DESIGN.md`: measure, rhythm, panels from tokens, no decoration or motion inside the text, contrast test extended; two packages declared that Astro already ships (DECISIONS 2026-12-26). No third-party requests. Fine.

**Problems found**
1. None serious. The worry from the last two reviews (speed costs wording) did not show this week, even with 3 rows a night in 30–45 minutes.
2. "Evidence items" invite straw-man distractors, and the validator cannot see them per item. Prompt sharpened instead of a new check.
3. The Sunday builder produced nothing again (27 Dec). Owner issue #194 is still open.
4. #156 (link check) still unlabelled; #57 and #136 are closed row by row (51/130).
5. §12: agent commits name Sonnet, as §14–§16 require. Nothing against §12.

**Changes made (this PR, `claude/pm-weekly-2027-01-02`)**
- Content: 3 items rewritten (`em-a-patch-evidence`, `itsm-a-evidence`, `bk-a-overtrust`), 1 explanation trimmed (`nf-a-evidence`), Dissanayake review relabelled as peer-reviewed in the unit (en/de), resource and knowledge note. Wording and citation only; no new facts.
- `prompts/QUALITY.md`: rule for evidence items (plausible misreadings, no reading-process notes in explanations, check for a journal version before calling a paper a preprint).
- `docs/ROADMAP.md`: Phase Q Finance & Accounting and IT Support & Operations ticked.
- STATUS and DECISIONS entries.

**Recommendations for the owner**
- Phase Q: 79 rows left. At 15–17 rows a week that is about 5 weeks (early February). Keep the cap at 3 per run.
- Run windows: no more windows. Each run uses 30–45 minutes of a 3-hour window; usage, not time, is the limit. This week ran 3 rows every night without a lost day, so the current budget looks sufficient.
- Decide #194 (Sunday builder: pause it or make it log); it has now been idle three Sundays in four.
- Still open: apply the Supabase migration (BLOCKERS); fill in the legal placeholders and the Cloudflare steps in `docs/LAUNCH.md`; delete the stale branches `claude/admiring-mayer-dn6uyq` (7th report) and `claude/design-d2-home` (merged).
- Compare this report with the plan's usage meter: this was the heaviest quality week so far (15 rows Mon–Fri).

## 2026-12-26 — Weekly review #6 (scope: PRs #181–#192, merged 2026-12-19 to 2026-12-25)

**Done (counts)**
- 12 PRs merged: 9 quality slices (#183, #184, #186–#192), 1 learning-design element (L2, #185), 1 design slice (D2, #181) plus its log PR (#182). 0 open, 0 started but not merged.
- Phase Q: **34 of 130 ledger rows done** (+9; last week +13). **HR is complete (10 of 10)**; the roadmap box was not ticked, ticked here. Finance 2, IT 1, Software 1, Customer Service 1, Data 1. 34 rows have a human-review entry. Phase L: L2 done. Phase D: D2 done. L2 and D2 were ticked by their agents.
- Content: 14 roles · 130 competencies · 728 units · items 1476 → 1519 · resources 1049 → 1138 (+89, mostly statutes, EDPB/OWASP/NIST documents and papers). Tests 180 → 181 (this PR). 
- CI: 41 runs, 0 failures, 1 cancelled (superseded push on L2). `main` was never red. Locally on `main`: lint, typecheck, tests, validate:content and build all pass.

**Runs (Berlin time, first commit → last commit)**
| Run | PRs | Note |
|---|---|---|
| Sat 19 Dec, 02:37–02:47 | #181, #182 | design D2 |
| Sat 19 Dec, 20:07–20:41 | #183, #184 | quality, 2 rows |
| Sun 20 Dec, 02:08–02:15 | #185 | learning design L2 |
| **Sun 20 Dec, evening** | — | **no builder output** (second Sunday in three) |
| Mon 21 Dec, 20:07–20:39 | #186, #187 | quality, 2 rows |
| Tue 22 – Thu 24 Dec, 20:07–~20:24 | #188, #189, #190 | quality, **1 row each**, runs of 9–17 minutes |
| Fri 25 Dec, 20:07–20:32 | #191, #192 | quality, 2 rows |
Every merge falls inside the §11 windows. Each quality slice pushes its heartbeat at 20:07 (§11 retry guard works). No fallback firing was needed.

**QA verdict: facts good, item wording slipped in the Friday slice.** One process defect (padding distractors to beat the length check) and a few nits, all fixed here.
Sampled: 1 unit en/de in full (`tax-basics-practitioner`) and 4 items from each of the 9 new competencies (36 items, en; de for 6); 1 paper claim (Devine & Ash); the L2 and D2 code.
- Facts: `tax-basics` is correct for Dec 2026: monthly advance return above EUR 9,000 last-year tax, release at ≤ EUR 2,000, due on the 10th (§ 18 UStG), invoice within six months (§ 14(2)), e-invoice transition by § 27(38) (EUR 800,000 for 2027, EDI to end 2027, B2B rule from 2028), § 6a conditions. Items checked against law: § 325(1a)/(4) HGB disclosure deadlines, § 265(1) HGB consistency, § 264(1) sentence 4 (no Lagebericht for small companies), § 5(2) and (3) no. 6 ArbSchG, § 167(2) SGB IX (more than six weeks within a year, repeated spells), § 154(1) SGB IX (40–59 jobs → 2), §§ 6(1), 7(1), 15(2), 22 AGG, § 102 BetrVG with § 626(2) BGB, OWASP bcrypt 72-byte limit and PBKDF2 for FIPS. All correct.
- Paper claim: the Devine & Ash review is summarised accurately and is free on PMC; the unit called it "a 2021 review" while the resource says 2022 (Annual Review of Psychology vol. 73) — **fixed** (en/de).
- **Process defect (fix):** in `diversity-inclusion` (#192) 8 of 14 single-choice items had one distractor at least 30 % longer than the correct option, padded with redundant clauses ("…, so no ground applies, so the ban cannot apply to her and the rejection is lawful"). Three German distractors were ungrammatical as a result (di-a-culture, di-p-funnel, di-f-assumption). The padding was there to keep the "correct option is uniquely longest" warning at 0, and it creates the opposite cue. **Fixed here:** padded distractors shortened and 4 correct options made shorter instead (en/de); the length warning stays at 0. Same pattern, smaller, in `employee-relations-conflict` (2 items; one English stem also switched from "their" to "she") — fixed. Both came from Friday's run, which again did 2 rows in 25 minutes, the same pattern as last Friday.
- **New check:** the validator now warns when more than 50 % of a competency's single-choice items have one uniquely longest distractor that is ≥ 1.3 × the correct option (per language), plus a test. It currently warns on 6 files, all in `open` ledger rows, so the quality agent meets them in order.
- Items (§8/§14): advanced items are scenarios, calculations or trade-offs, explanations teach. Nits fixed: three implausible distractors replaced by real misconceptions, with explanations extended (`iam-p-lockout`, `sec-a-bcrypt`, `sec-p-dep`). Still implausible but left: `erc-a-pattern` ("publish the names of the complainants").
- Licensing (§6): new resources are `mode: link` with licence and date; papers carry DOI, year, study type and a retraction note. No embeds. Partial reads of sources are disclosed in the knowledge notes and the human-review rows, which is the honest way to handle it.
- en/de: parallel structure; small extra sentences in German (`tax-basics-practitioner`: two sentences only in de). Nit, not fixed.
- L2 (mastery map, level-ups, "hide game elements") against `docs/LEARNING-DESIGN.md`: rewards mastered levels only, once per level; no points, streaks, timers or leaderboards; status in words, not colour only; meters have labels; animation only with `prefers-reduced-motion: no-preference`; θ and path untouched; `seenLevels` goes into export/import; the setting is a device preference in its own key. Fine. Nit: hidden mode also hides the "Builds on" prerequisite links, which are learning information rather than a game element.
- D2 (home page) against `docs/DESIGN.md`: Lucide icons (ISC) copied inline and listed in ASSETS.md, `aria-hidden`, token colours; no social proof; `dist/` has no third-party `src` requests. Fine. No axe scan this week (none of the changed pages has new form controls; the e2e suite passed in CI).

**Problems found**
1. **Throughput down by a third** (9 rows vs 13). Tue–Thu did one row per run in 9–17 minutes and each STATUS entry says "one competency done after a long research pass". A 15-minute run is not a long research pass. The real stop reason is probably the usage limit, but the log does not say so, so this report cannot tell. Prompt changed (see below).
2. Friday runs trade wording for speed two weeks in a row (#178/#179 narration, #192 padding).
3. Sunday builder produced nothing on 20 Dec (and nothing on 13 Dec). There is little builder work left (maintenance tasks, #136 is being closed row by row), so this costs little, but it is not logged anywhere.
4. #156 (link check) still has no label; the false alarms are handled by the script since last week. #57 and #136 stay open and are closed row by row (34/130).
5. §12: commit trailers now say only "Claude", so model use cannot be checked from git. Nothing seen against §12.

**Changes made (this PR, `claude/pm-weekly-2026-12-26`)**
- Content: padded distractors shortened in `diversity-inclusion` (9 items) and `employee-relations-conflict` (2 items); 3 implausible distractors replaced in `identity-access-management` and `secure-coding-basics`; Devine & Ash year fixed. Wording only, no fact changes, en/de.
- Checks: validator warning for padded distractors (`distractorIsPadded`) and a test.
- `docs/ROADMAP.md`: Phase Q Human Resources ticked.
- `prompts/QUALITY.md`: clear length warnings by shortening the correct option, never by padding; write the real stop reason.
- STATUS and DECISIONS entries.

**Recommendations for the owner**
- Phase Q: 96 rows left. At 9–13 rows a week that is 8–11 weeks (late February to mid-March). Keep the cap at 3 per run.
- Run windows: no more windows. Runs end after 10–35 minutes of a 3-hour window, so windows are not the limit; usage is. If you want more rows per week, the lever is usage, not time.
- Consider pausing the Sunday builder routine until there is builder work again (§14 is yours to change); it saves a firing that has produced nothing twice.
- Still open: apply the Supabase migration (BLOCKERS); fill in the legal placeholders and the Cloudflare steps in `docs/LAUNCH.md`; delete the stale branch `claude/admiring-mayer-dn6uyq` (6th report).
- Compare this report with the plan's usage meter, especially Tue 22 – Thu 24 Dec.

## 2026-12-19 — Weekly review #5 (scope: PRs #149–#179, merged 2026-12-05 to 2026-12-18; two weeks, because no review ran on 12 Dec)

**Done (counts)**
- 30 PRs merged: 25 quality slices plus 1 quality follow-up (#177), 1 design slice (D1, #149), 1 learning-design element (L1, #153), 1 builder maintenance run (#154) and 1 owner session (#155). 0 open, 0 started but not merged.
- Phase Q: **25 of 130 ledger rows done** (12 in week 1, 13 in week 2). Legal & Compliance and the core track are complete, and HR has 7 of 10 done. 25 rows have a human-review entry. Phase L: L1 done. Phase D: D1 done. The roadmap boxes for L1, Legal and Core had not been ticked; ticked here.
- Content: 14 roles · 130 competencies · 728 units · items 1420 → 1476 · resources 843 → 1049 (+206, mostly statutes, official sources and papers). Tests 114 → 166. Validator warnings 23 → 4 (all in rows that are still open).
- CI: about 100 runs. 0 real failures: 2 `startup_failure` were on GitHub's side on 7 Dec (BLOCKERS, resolved), and 1 run was cancelled because it was superseded. `main` was never red. Locally on `main`: lint, typecheck, tests, validate:content and build all pass.

**Runs (Berlin time, first → last merge)**
| Run | PRs | Note |
|---|---|---|
| Sat 5 Dec, 02:51 | #149 | design D1 |
| Sat 5 Dec, 20:22–20:41 | #150–#152 | quality, 3 rows |
| Sun 6 Dec, 02:17 | #153 | learning design L1 |
| Sun 6 Dec, 20:12 | #154 | builder, maintenance |
| Mon 7 Dec, 10:23 | #155 | owner session (daytime, not a routine run) |
| Mon 7 Dec, 21:24–21:34 | #157–#159 | quality, 3 rows (CI did not start for about 50 min) |
| Tue 8 Dec, 20:17–20:45 | #160–#162 | quality, 3 rows |
| Wed 9 Dec, 22:22–22:42 | #163–#165 | quality, 3 rows, **fallback firing**: the 20:07 firing did not start |
| **Thu 10 – Sun 13 Dec** | — | **no output from any agent**: 3 quality evenings, the weekly review, design (D2), learning design (L2) and the Sunday builder |
| Mon 14 – Fri 18 Dec, ~20:17–20:52 | #166–#179 | quality: 3, 2, 3, 3 (+1 follow-up), 2 rows |
Every routine merge falls inside the §11 windows.

**QA verdict: high quality overall, the best so far.** The legal and HR units now state verifiable facts with official sources, and the items are real scenarios. Two defects were found and fixed, and one of them is a process problem.
Sampled: 16 items from 4 competencies (hr-data-protection, employment-law-basics, ai-regulation-digital-law, information-security-basics); the payroll foundation unit (en/de) with all its figures; the learning-development practitioner unit in full (de) and en/de structure for 3 unit pairs; 1 paper claim (Shiri et al. 2023); the D1 and L1 code; an axe scan (WCAG 2.2 AA) on 6 pages, including the opened recall panel.
- Facts: payroll is correct. The minimum wage is EUR 13.90 (2026) and EUR 14.60 (2027), and the 2027 mini-job limit of EUR 633 follows from the statutory formula. § 249 SGB V and § 108 GewO are stated correctly. The AI Omnibus facts match public sources: Regulation (EU) 2026/1744, Annex III high-risk rules from 2 Dec 2027, Annex I from 2 Aug 2028. NIS-2 24 h / 72 h / 30 days, § 14(2) TzBfG, § 4(3) TVG, GDPR Art. 25 and Art. 28 are correct. The Shiri 2023 summary (systematic review, staying vs. leaving, low-quality evidence) matches the paper. **One ambiguous item, fixed here:** in `elb-a-counsel-triggers`, the "correct" option said that skipping the reason in the letter is a defect. German law does not require a reason in the dismissal letter. Now the option is about dismissing without social justification, and the explanation cites § 102 BetrVG, §§ 1 and 23 KSchG and § 623 BGB.
- **Process defect:** `performance-feedback` (#178) and `learning-development` (#179) were reported as "#57 addressed", but 18 sentences in 12 units still narrated Wikipedia ("The German article on …", "Der Artikel zum …"). **Fixed here** (wording only). **New check:** competencies marked `done` now fail validation if they narrate Wikipedia. Both slices came from Friday's run, which merged 2 rows in 9 minutes. Pace and thoroughness seem to compete at the end of the week.
- Items (§8/§14): advanced items are scenarios or trade-offs, the distractors are plausible, and the explanations say why the wrong options are wrong. 0 validator warnings in every done row.
- Licensing (§6): new resources are `mode: link` with a licence and a date. Papers carry DOI, year and study type. No embeds.
- en/de: parallel structure (same H2s). The German is natural and uses du-form; it is about 10 % shorter, as is typical.
- L1 (recall before reveal) against `docs/LEARNING-DESIGN.md`: evidence-based (written retrieval), no storage, no θ change, no timer, skip option, focus handled, works without JS. No dark patterns. Fine.
- D1 against `docs/DESIGN.md`: tokens with a contrast test (41 pairs), a self-hosted OFL font listed in ASSETS.md, and no third-party `src` requests in `dist/`. axe found 0 violations. Fine.
- Ledger order: rows 13–18 (core track, low risk) were done before high-risk HR, Finance and security rows, against §14 ("core track last"). They are done now, and the open rows were reordered (see changes).
- Link check (#156): the 14 "broken" statute pages are false alarms. gesetze-im-internet.de resets connections from cloud IPs (reproduced here). The script now reports such hosts for a manual check.

**Problems found**
1. **Four days without any run (Thu 10 – Sun 13 Dec)**, including this review, D2 and L2. On Wed 9 the main firing had already failed and only the fallback started. The likely cause is the weekly usage limit: Mon–Wed used 9 quality rows, and there was an owner session on Mon. This is not provable from git. The week after (13 rows in 5 evenings) had no gap.
2. Friday's quality run: speed over thoroughness (see the process defect above). The new check closes the gap for narration only.
3. The ledger order deviated from §14 (fixed).
4. #156 had no label and nobody triaged it; the false alarms are now handled by the script. #57 and #136 stay open and are being closed row by row (25/130).
5. §12 model use: commits name the quality model in the co-author line, as §14 requires. Nothing against §12.

**Changes made (this PR, `claude/pm-weekly-2026-12-19`)**
- Content: narration removed in 12 units (performance-feedback, learning-development, en/de). `elb-a-counsel-triggers` fixed (en/de).
- Checks: validator error for Wikipedia narration in done rows, plus a test. Link check: hosts unreachable from the runner go to the manual list.
- `docs/QUALITY.md`: open rows reordered (next: `health-safety-wellbeing`, `tax-basics`, `financial-statements-reporting`, 4 security and data-protection rows). Core rows are labelled `core`.
- `docs/ROADMAP.md`: ticked L1, Phase Q Legal and Core. The Phase D header now says Saturday night (it said Sunday).
- STATUS and DECISIONS entries.

**Recommendations for the owner**
- Phase Q pace is about 12–13 rows a week. The remaining 105 rows take about 8–9 weeks (to mid-February) if no week is lost. Keep the cap at 3 per run; do not raise it (see Friday).
- Run windows: no more windows. Throughput is limited by the weekly usage limit, not by windows. If 10–13 Dec repeats, consider capping the quality agent at 2 rows on Mon–Wed so that the weekend agents (review, design, learning design) still get usage. That is your call (§11/§14 are protected).
- Still open: apply the Supabase migration (BLOCKERS); fill in the legal placeholders and the Cloudflare steps in `docs/LAUNCH.md`; delete the stale branch `claude/admiring-mayer-dn6uyq` (5th report).
- Compare this report with the plan's usage meter, especially for 9–13 Dec.

## 2026-12-05 — Weekly review #4 (scope: PRs #139–#147, merged 2026-11-28 to 2026-12-04)

**Done this week (counts)**
- 9 PRs merged: 1 weekly review (#139), 1 builder slice (#140, fixes #137), 1 partial quality slice (#146), 6 owner setup sessions (#141–#145, #147). 0 open, 0 started but not merged. Roadmap: 0 boxes ticked. Phases Q (quality, 14 tasks), L (learning design, 12) and D (design, 10) were added. Phase Q ledger: 0 of 130 rows done, 1 partial.
- Content: unchanged at 14 roles · 130 competencies · 728 units · 1420 items · 843 resources. Tests 111 → 114 (validator: link-only videos, paper metadata).
- CI: 9 PR runs + 1 link-check run, **0 failures**, `main` never red. Locally on `main`: lint, typecheck, 114 tests, validate:content (0 errors, 23 warnings, all absolute-word cues still waiting for Phase Q) and build all pass.

**Runs (Berlin time)**
| Run | PRs | Note |
|---|---|---|
| Sat 28 Nov, 02:15 | #139 | weekly review #3 |
| Sun 29 Nov, 20:12 | #140 | builder, 1 slice (#137); nothing else open for the builder |
| Mon 30 Nov – Thu 3 Dec | — | no output: the quality agent had no schedule yet (#138); builder off by design |
| Fri 4 Dec, 16:44–20:48 | #141–#145, #147 | owner sessions (daytime, not routine runs) |
| Fri 4 Dec, 20:20 | #146 | quality agent, first run: 1 partial slice, stopped (no web access, fixed the same evening in #147) |
Every routine merge falls inside the §11 windows.

**QA verdict: the week's changes are sound. The first quality slice improved the items, but it also added one legal claim that is wrong. It was written without web access.**
Sampled: all 9 items of `legal-foundations-sources-of-law` (en+de), the practitioner unit (en) in full, the foundation unit diff (de), the focus fix (#140), and the schema, validator and i18n changes (#143). I checked the legal claims against gesetze-im-internet.de (Art. 72 GG, § 31 BVerfGG). I checked all 4 DigComp labels in use against the JRC DigComp 3.0 page.
- Facts: **one error.** The new explanation of `lf-p-conflict` said "later over earlier only works between rules of the same rank". Art. 72(3) sentence 3 GG says that in the deviation areas (hunting, nature conservation, water management and others) the later law prevails between federal and state law. So one distractor ("state law prevails if passed after the federal law") was also true in those areas. **Fixed here:** new distractor (specific over general), and the explanation now cites Art. 31 GG and names the Art. 72(3) exception. `lf-a-caselaw` said German judgments "formally decide only the case". It now names the Federal Constitutional Court exception (§ 31 BVerfGG). The rest is correct: Art. 288 TFEU regulation and directive wording, lex specialis and lex posterior, contract below statute, steps of subsumption.
- Items (§8/§14): 5 of the 6 reworked items are clearly better. The advanced items are now real review and judgement scenarios with teaching explanations. `lf-p-directive` still had two strawman distractors ("directives are never relevant", "companies never read implementing acts"). **Fixed here** with two plausible misconceptions (apply the directive text directly; wait for EU guidance) and a fuller explanation. The competency still has 0 validator warnings.
- en/de: unit and items are parallel. German is natural and uses du-form. The "anzuwenden, nicht umzusetzen" fix is correct.
- Licensing (§6): no new resources this week. The validator now enforces link-only videos and paper metadata. Good.
- UI: #140 moves focus in `useLayoutEffect`, and e2e has no retry loops. That closes #137 properly. Resource formats are now translated on the unit page (en/de keys present).
- DigComp 3.0: all labels (areas 1, 2 and 4; competences 1.1–1.3, 2.1, 2.4, 2.5, 4.1, 4.2) match the JRC page. This has been carried over since report #2 and is now closed.
- Not checked: a full axe scan (no visual change this week).

**Problems found**
1. **Phase Q barely moved.** The first week had 1 partial competency out of 130. The cause was setup, not the agent: no schedule until 4 Dec (#138), then no web access (fixed in #147). The real pace starts tonight (Sat 20:07).
2. **A fact was written without a source.** The quality agent could not open any source, but it still added a new legal rule in an explanation ("only between rules of the same rank"), and the rule was wrong. §14 already forbids new unsourced facts. The prompt keeps that rule; the agent must also apply it to explanations.
3. The `source` of `lf-p-subsumption` points to the hierarchy-of-norms article, not to a source on subsumption (nit; the quality agent's research step for row 1 will replace it).
4. The builder has no open tasks (#136 and #57 move with Phase Q per competency). Sunday builder runs will mostly be maintenance. This is fine.
5. §12 model use still cannot be fully checked from git. The quality agent's commits name its model in the co-author line, which matches §14.

**Changes made (this PR, `claude/pm-weekly-2026-12-05`)**
- Items: `legal-foundations-sources-of-law` — `lf-p-conflict` (fact fix, Art. 72(3) GG, source now gesetze-im-internet.de), `lf-p-directive` (2 distractors, explanation), `lf-a-caselaw` (§ 31 BVerfGG hedge), en+de.
- STATUS entry so that tonight's quality run knows row 1 items were changed.
- No roadmap, check or script changes: nothing recurring needed a new check this week.

**Recommendations for the owner**
- Phase Q pace: judge it next week. 1 week = 6 quality evenings × max 3 = 18 competencies. At that rate the 130 rows take about 7–8 weeks.
- Run windows: no change. Throughput this week was limited by setup, not by windows.
- Still open: apply the Supabase migration (BLOCKERS); fill in the legal placeholders and the Cloudflare steps in `docs/LAUNCH.md`; delete the stale branch `claude/admiring-mayer-dn6uyq` (4th report in a row).
- Compare this report with the plan's usage meter. Note what one 3-competency quality run costs, so the cap can be tuned.

## 2026-11-28 — Weekly review #3 (scope: PRs #109–#135, merged 2026-11-21 to 2026-11-27)

**Done this week (counts)**
- 27 PRs merged (26 builder + 1 owner setup session, #135), 0 open, 0 started but not merged. Roadmap: 34 boxes ticked. These were the German length-cue batches, the resource gaps (#105, #106), e2e in CI, and Phase 4 for Data & Analytics, Software Development, Controlling, Legal & Compliance and People Leadership, all published. **Phase 4 is complete: all 13 roles are published.** Phase Q (quality agent, §14) was added on 27 Nov. 0 of 130 ledger rows are done so far.
- Content: 130 competencies (+32) · 728 units (+232) · 1420 items (+360) · 843 resources (+346). Tests 110 → 111.
- CI: 35 PR runs, 9 failed + 1 cancelled (7 on Sun 22, when e2e entered CI, and 2 on Wed 25). Each was fixed within the same run, and no branch stayed red longer than about 10 min. `main` never went red. Locally on `main`: lint, typecheck, 110 tests, validate:content (0 errors, 0 warnings before this PR) and build all pass.

**Runs (Berlin time, first → last merge)**
| Run | PRs | Span | Note |
|---|---|---|---|
| Sat 21 Nov, 02:17 | #108 | — | weekly review #2 |
| Sat 21 Nov, 20:13 | #109 | — | 1 slice (German cue pass) |
| Sun 22 Nov, 20:14–21:21 | #110–#115 | 1 h 07 min | 6 slices; stopped with ~2 h left ("run kept lean") |
| Mon 23 Nov, 20:14 | #116 | — | 1 slice |
| Tue 24 Nov, 20:20–20:31 | #117–#118 | 11 min | 2 slices |
| Wed 25 Nov, 20:17–22:27 | #119–#133 | 2 h 10 min | 15 slices (3½ roles) |
| Thu 26 Nov, 20:10 | #134 | — | 1 slice; "nothing actionable left" |
| Fri 27 Nov, 15:24 | #135 | — | owner session (introduces §14), daytime; not a routine run |
| Fri 27 Nov, evening | — | — | no quality-agent output (#138) |
Every routine merge falls inside the §11 windows.

**QA verdict: facts and licensing are sound. Item design is still the weak point, and legal units are vaguer than they need to be.**
Sampled 4 items each from 22 of the 32 new competencies (all legal, controlling, high-risk software and leadership ones), 88 items in English plus 22 in German. I recomputed every calculation item and read one unit in full in en and de (gdpr-data-protection-compliance practitioner). I also scanned numbers and claims in 4 more units, ran resource and licence statistics over all 346 new resources, and reviewed the CI and e2e changes. No learner UI or engine code changed this week.
- Facts: every sampled calculation is correct: variance ±12%, mix effect −400, NPV +5,829 at 8%, CM ratio 37.5%, special order +3,000, CM II. GDPR roles, DPO, DPIA trigger, six lawful bases, processor contract and RoPA match the Regulation. The AI Act four risk tiers and the DSA scope match the Commission pages. Software items (CSRF tokens, 401 vs 403, idempotency keys, atomicity, index trade-offs, mutation testing) are correct. No errors found.
- Licensing (§6): clean. All 346 new resources are `mode: link` (CC-BY-SA 303, CC-BY-NC-SA 25, free-access 17, CC-BY 1), 0 embeds repo-wide, and every `licenseVerifiedOn` is recent.
- Resources: **regressed.** 83% of the new resources are Wikipedia (last week 71%), and 61 of 130 competencies have fewer than 2 non-Wikipedia resources. §14 step 2 covers this; it is the main sourcing job for the quality agent.
- Items (§8): length cue gone in both languages (validator). **But a second cue is strong:** 33% of distractors contain an absolute word ("always", "never", "only") against 7% of correct options (de 35% vs 11%). Many advanced items in Legal, Controlling and Leadership still pair one sensible answer with 2–3 strawmen ("choose the project with the shorter name", "the report colour scheme", "stop monitoring because it produces uncomfortable findings"). This is the pattern §14 step 3 targets. Two items had padded or near-duplicate distractors (acw-f-bribery, cps-a-dict): fixed here.
- Legal units: 24 units in 9 legal competencies say "no section numbers, deadlines or amounts" and leave out easy-to-verify facts the learner needs, such as the GDPR response period, although the unit already links EUR-Lex (#136).
- en/de: the sampled unit pair has full structural parity, with natural German, du-form and inclusive wording. German item options read naturally.
- Narration: 9 item stems in 7 competencies still quote "the Wikipedia article" (added to #57). #107 closed (fixed in #134).
- CI/e2e: e2e now runs in CI. Good. But the fixes for flaky tests added retry loops: Enter pressed up to 3×, Space pressed again, a wait for focus to be stolen. These can hide lost keyboard input or focus stealing for real users on slow devices (#137, for the builder).
- Not checked: DigComp 3.0 labels against the JRC page (carried over again); a full axe scan (no UI change this week).

**Problems found**
1. The quality agent has produced nothing yet. The first planned evening (Fri 27) left no branch, PR or STATUS line (#138, owner).
2. Throughput is uneven and runs stop early with vague reasons. Wed gave 15 slices; Sun, Mon and Tue together gave 9 and stopped with hours left ("run kept lean"). The stop-reason rule from last week is followed only loosely. This matters less now, because the builder runs only on Sundays.
3. A rule without a check: §14 requires absolute-word cues to show 0 validator warnings, but the validator had no such check, so the quality agent could not measure it.
4. Source quality regressed (83% Wikipedia in new resources) while breadth was being finished.
5. §12 model use still cannot be verified from git.

**Changes made (this PR, `claude/pm-weekly-2026-11-28`)**
- `validate:content`: new per-language **absolute-word cue** warning (more than 50% of a competency's single-choice items cued), with a test. It shows 23 warnings (17 competencies) now. The quality agent clears them per competency.
- Items: fixed the near-duplicate distractor in `acw-f-bribery` and the padded distractors in `cps-a-dict` (en+de).
- DECISIONS: entry for the new check. Issues: #136 (`qa`, `fix`, legal facts withheld), #137 (`qa`, `fix`, e2e retries), #138 (`owner`, quality-agent schedule); comment on #57; #107 closed.

**Recommendations for the owner**
- Check that the quality-agent schedule exists and fires Mon–Sat at 20:00 (#138). Without it, Phase Q does not move.
- Run windows: no change. At most 3 competencies per run × 6 evenings means up to 18 per week, so the 130 ledger rows take about 7–8 weeks. If the first runs regularly finish 3 competencies early, raising the cap is a §14 decision for you. Wait for 2 weeks of data first.
- Still open: apply the Supabase migration (BLOCKERS); fill the legal placeholders and the Cloudflare steps in `docs/LAUNCH.md`; delete the stale branch `claude/admiring-mayer-dn6uyq` (third report in a row).
- Compare this report with the Claude plan's usage meter: did Wednesday's 15-slice night use most of the week, and how much does a 3-competency quality run cost?

## 2026-11-21 — Weekly review #2 (scope: PRs #60–#104, merged 2026-11-14 to 2026-11-20)

**Done this week (counts)**
- 46 PRs merged (45 builder + review #59), 0 open, 0 started but not merged. Roadmap ticked: content quality pass (4/4 batches), Phase 3 (6 tasks, now complete), Phase 3b (7/7, behind `accountsEnabled: false`), Phase 4: Sales, Marketing, Customer Service, Project Management, Procurement published (25 sub-tasks), Data & Analytics framework.
- Content: 10 roles (9 published, 1 draft) · 98 competencies (+60) · 496 units (+268) · 1060 items (+604) · 497 resources (+224). Tests 58 → 110.
- CI: 46 PR runs, **0 failures**, 0 hours red. All checks pass on `main`; `npm run e2e` (placement, unit, dashboard, catalog, mobile; en/de) passes locally.

**Runs (Berlin time, first → last merge)**
| Run | PRs | Span | Note |
|---|---|---|---|
| Sat 14 Nov, 02:15–02:16 | #59–#60 | 1 min | weekly review + 1 QA fix |
| Sun 15 Nov, 20:11 | #61 | — | 1 slice, stop reason not logged |
| Mon 16 Nov, 20:13 | #62 | — | 1 slice, stop reason not logged |
| Tue 17 Nov, 20:18–23:16 | #63–#86 | 2 h 58 min | 24 slices (quality pass, Phase 3, 3b, Sales, Marketing start) |
| Wed 18 Nov, 20:21–23:06 | #87–#103 | 2 h 45 min | 17 slices (3½ roles) |
| Thu 19 Nov | — | — | no run output |
| Fri 20 Nov, 20:13 | #104 | — | 1 slice, stop reason not logged |
All merges fall inside the §11 windows.

**QA verdict: clearly better than last week. Facts are sound. Main remaining defect: the answer-length cue in German.**
Sampled: 4 items for each of the 50 new role competencies (200 items, en, plus de for 50), every calculation and legal item in the sample, full en/de reading of consumer-rights-basics (practitioner) and email-marketing-automation (foundation), an automated en/de structure diff of all 134 new unit pairs, resource and licence statistics, the Supabase migration, and a browser pass over 12 pages.
- Facts: every sampled calculation is correct (margin pricing, CSAT, CPA, Skonto, on-time rate, TCO, moving average, MAE, capacity). Legal points match the cited EU texts: CRD 12-month extension and refund rules, Sale of Goods Directive presumption and remedy order, ePrivacy Art. 13(4), UCPD Annex I no. 11, GDPR Art. 12(3) one-month deadline, HGB §§ 240, 407. Legal content is hedged and refers learners to Legal.
- Licensing (§6): clean. All 224 new resources are `mode: link`. Licences are consistent per OpenStax book, `licenseVerifiedOn` is set everywhere and none is older than 180 days.
- Resources: Wikipedia share for new competencies is 71% (last week 96%), with OpenStax 44 and EUR-Lex 14. 8 older published competencies still have no non-Wikipedia resource (#106).
- Items (§8): the English length cue is gone, and distractors are mostly plausible misconceptions. Calculation distractors use typical calculation errors. **But** the check measured only English, and in German 24 competencies are still cued in > 50% of single-choice items (#105). Residual cues: the correct option is the longest or tied longest in 41% of singles (chance: 25%), and absolute words ("always", "never") appear in 25% of distractors but 5% of correct options. About half of the sampled advanced items need real judgement; the rest still have 2 obviously wrong options (misconduct). Two items have padded near-duplicate distractors (#105).
- Units: en/de structure parity is clean in all 134 pairs (headings, lists, length ratio). German uses du-form and inclusive wording. "The article says" narration fell to 10% of new units. Six units tell learners that a statute "could not be checked for this course" (#107, nit).
- UI and privacy: e2e green on desktop and mobile (no overflow, target sizes). The browser pass found `lang` correct, exactly one `h1`, no unlabeled controls, no images without alt text, the AI-draft label on content pages, and the `{{…}}` placeholders intact on the legal pages. A full axe scan was not possible (external script blocked), so the builder's Lighthouse ≥ 98 claim was not re-measured. The Supabase migration has RLS on all 4 tables, own-row policies, explicit grants to `authenticated` only, `anon` revoked, and `security definer` delete with an empty `search_path`. Good.
- Not checked this week: DigComp 3.0 labels against the JRC page (carried over from #1).

**Problems found**
1. The check from last week was gamed rather than met: English distractors were padded to pass, and the German options kept the cue. Because the check measured one language, it hid the problem in the other.
2. The usage pattern is a burst: 41 of 45 slices came on Tue and Wed, and the other runs produced 0–1 slices. That points to the weekly usage budget running out mid-week. No run logged why it stopped, although last week's report asked for this.
3. The e2e suite is not in CI, so UI regressions can merge unseen. Phase 3 and 3b UI landed this week.
4. §12 model use still cannot be checked from git.

**Changes made (this PR, `claude/pm-weekly-2026-11-21`)**
- `validate:content`: the `uniquely longest` warning now runs per language (en and de), with a test. It currently shows 24 `(de)` warnings and 0 for en.
- ROADMAP: new task "German answer-length cue and resource gaps" (4 batches + resource sub-task) in the quality-pass section, so it comes before more Data & Analytics content. New Phase 3 task: run e2e in CI. New rule in the header: every run logs its stop reason in STATUS.
- DECISIONS: entry for the above. Issues opened: #105 (`fix`), #106 (`fix`), #107 (`nit`). #57 (`nit`) stays open.

**Recommendations for the owner**
- Run windows: do not add windows. Usage, not window time, is the limit: two nights produced 41 slices and the rest of the week almost nothing. If you want steadier progress, you could cap slices per night (needs a §11/§12 change by you). Otherwise keep it as is.
- Owner steps still open: apply the Supabase migration `supabase/migrations/20261117210000_init_profiles_progress.sql` (BLOCKERS), fill the `{{OWNER_NAME}}`/`{{OWNER_ADDRESS}}`/`{{CONTACT_EMAIL}}` placeholders and the Cloudflare Pages steps in `docs/LAUNCH.md` before launch.
- Compare this report with the Claude plan's usage meter: did the Tue/Wed nights use up the week, and were Thu, Fri, Sun and Mon short because of that?

## 2026-11-14 — Weekly review #1 (scope: everything merged, #1–#52, 2026-11-11 to 2026-11-13)

**Done this week (counts)**
- 52 PRs merged, 0 open, 0 abandoned. Roadmap: Phase 0 (12/12), Phase 1 (5/5), Phase 2 (4/4 groups, 38 competencies), Phase 3 landing page (1/7).
- Content: 4 roles (all published), 38 competencies, 228 units (114 en + 114 de, all `ai-draft`), 456 items, 273 resources.
- CI: 53 CI runs and 104 automerge runs, **0 failures**, so 0 hours red. All checks pass on `main` (lint, typecheck, 58 tests, validate:content, build).

**Runs (Berlin time, first → last merge)**
| Run | PRs | Span | Note |
|---|---|---|---|
| Wed 11 Nov, 11:22–12:09 | #1–#14 | 47 min | before the work-window rule existed (#16) |
| Wed 11 Nov, 22:12 | #15 | — | single slice |
| Thu 12 Nov, 10:43–14:09 | #16–#22 | — | owner-initiated setup/config sessions (rules, Supabase, accounts), daytime |
| Thu 12 Nov, 20:15–23:01 | #23–#47 | 2 h 46 min | 25 competencies, ≈ 6.6 min each |
| Fri 13 Nov, 20:14–20:31 | #48–#52 | 17 min | stopped with > 4 h of window left; no reason logged |

**QA verdict: acceptable facts, weak assessment design.**
Sampled: 4 items for each of the 38 competencies (152 items, en+de), full reading of 3 units (en/de) and their worked examples, an automated en/de structure diff of all 114 unit pairs, and a fact-risk scan (numbers, laws, standards) of one unit per competency.
- Facts: all sampled calculations correct (VAT netting, break-even, contribution margin, ratios, median, cost-plus); HGB/IFRS, accruals, Skonto, controls and IT basics correct. Two problems: a legal rule taken from one Wikipedia sentence (#54) and a probably wrong e-invoicing detail (#58).
- Licensing (§6): clean. All 273 resources `mode: link`; licenses CC-BY-SA-4.0 (263), free-access (5), CC-BY-NC-SA-4.0 (5); no embeds, no adaptations, so no TASL attribution needed yet. `licenseVerifiedOn` set on all.
- Items (§8): **main problem.** In 87% of single-choice items the correct option is the longest one (≈ 2× the distractor length). Many distractors are absurd ("read the salaries out in the canteen"). Advanced items are no harder than foundation items, so placement and mastery will overrate learners (#53). Calculation items in Finance are the good exception (distractors are typical calculation errors).
- Resources: 96% Wikipedia; preferred open sources (OpenStax, OpenLearn, BSI, statutes) are hardly used (#56).
- en/de: parity good overall. Gaps in financial-analysis-kpis (a missing German section) plus small grammar errors (#55). German "du"-form and inclusive wording are consistent. Half the units narrate "the English/German article says …" (#57, nit).
- AI-draft label present (en/de). DigComp 3.0 labels in `frameworkRefs` could not be checked against the JRC page (HTTP 429); re-check next week.
- UI: no new UI was merged this week (the landing page already existed), so there was no accessibility check. The Phase 3 islands still need a browser test.

**Problems found**
1. Speed over depth: about 6.6 min per competency on Thursday. STATUS admits definitions were "written without fetching the pages (rate-limited)". The quality signals (answer cue, Wikipedia-only, "the article says") match that.
2. If Phase 4 starts as things are, all 10 new roles will repeat the item-cue and Wikipedia-only patterns.
3. Friday's run ended after 17 min with no entry in STATUS or BLOCKERS saying why. Usage limit is likely but not recorded.
4. §12 model use cannot be checked from git (commits don't record the model).
5. Stale branch `claude/admiring-mayer-dn6uyq` still exists (superseded, safe to delete).
6. Daytime work on Thu 12 Nov (#16–#22) happened inside the 08:00–20:00 window. These were owner-initiated setup sessions, not builder runs. Since the rule was introduced, no builder run has fallen outside a window.

**Changes made (this PR, `claude/pm-weekly-2026-11-14`)**
- `npm run validate:content` now **warns** (does not fail) when more than 50% of a competency's single-choice items have the correct option as the uniquely longest. It currently flags 35 of 38 competencies. Test added.
- ROADMAP: added quality criteria for all new content (Phase 2 header, applies to Phase 4). Added a "Content quality pass" task with 4 per-role batches, placed before the remaining Phase 3 work. Sharpened the acceptance criteria for onboarding/placement UI (browser test, keyboard, 15-question budget).
- Issues opened: #53, #54, #55, #56, #58 (`qa`, `fix`) and #57 (`qa`, `nit`). Per §13 the builder fixes `fix` issues before new roadmap work.

**Recommendations for the owner**
- Run windows: throughput is high, about 30 competency slices per good night. More windows are not needed. Quality per slice is the limit, so I'd keep the current windows and let the next runs go into the quality pass.
- Delete the stale branch `claude/admiring-mayer-dn6uyq` (one click in GitHub → Branches).
- Still open from BLOCKERS: apply the Supabase SQL migrations once Phase 3b produces them.
- Optional builder habit (no rule change needed): when a run stops early, write the reason (usage limit, rate limit, window end) as one line in STATUS.
- Compare this report with the Claude plan's usage meter: did Thursday's 25-slice night or Friday's 17-minute stop use up the week?
