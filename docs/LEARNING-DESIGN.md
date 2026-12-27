# Learning design playbook

This is the working base for the **learning-design agent** (CLAUDE.md §15). It says what research shows about how adults learn and stay motivated, what that means for this platform, and which interactive elements to build next, in order.

Owner request (2026-12-04): reading text and then answering a quiz is boring. Make learning interactive and engaging, based on what research shows. Include gamification. Add **one element per week** that improves learning for **every role and the core track**.

## 1. What research shows (verified 2026-12-04)

Each row has the evidence strength as this project rates it: **strong** means several meta-analyses or a major review agree; **moderate** means one meta-analysis, or results that depend a lot on the setting; **practice** means design guidance plus case studies, with no meta-analysis. When you build an element, use the strength given here. Never claim more in UI copy or docs.

| Principle | What the evidence says | Strength | Source |
|---|---|---|---|
| Retrieval practice (testing effect) | Practice tests helped learning more than restudying and more than every other comparison condition (118 articles, 272 effect sizes). Dunlosky et al. rate practice testing as "high utility"; rereading and highlighting score low. Low-stakes quizzing tends to *reduce* test anxiety (g = −0.54). | strong | Adesope, Trevisan & Sundararajan 2017, *Rev. Educ. Res.* 87(3) [doi](https://doi.org/10.3102/0034654316689306); Dunlosky et al. 2013, *PSPI* 14(1) [doi](https://doi.org/10.1177/1529100612453266); test-anxiety meta-analysis, *Educ. Psychol. Rev.* 2023 [link](https://link.springer.com/article/10.1007/s10648-023-09801-w) |
| Written vs. silent retrieval | For simple material (word pairs, lists), thinking the answer silently helps about as much as writing it, with at most a small edge for overt answers (Sundqvist et al. 2017, four experiments). For complex material, written retrieval gave better final performance, and its edge was larger for key-term definitions than for terms; silent retrieval took less time (Rivers, Northern & Tauber 2025, two experiments). Prompts for statement-level content should ask learners to write first. | moderate (few experiments, lab materials) | Sundqvist, Mäntylä & Jönsson 2017, *Front. Psychol.* 8:1018 [PMC5478738](https://pmc.ncbi.nlm.nih.gov/articles/PMC5478738/); Rivers, Northern & Tauber 2025, *Educ. Psychol. Rev.* 37:61 [doi](https://doi.org/10.1007/s10648-025-10040-4) (author list and volume read from a summary; human to confirm) |
| Spacing | Dunlosky rates distributed practice "high utility". Spaced vs. massed retrieval practice: g = 0.74 (Latimier et al. 2021, as summarised in the review linked here). | strong | Dunlosky et al. 2013; review with summary [PMC10950551](https://pmc.ncbi.nlm.nih.gov/articles/PMC10950551) |
| Generative and constructive activity (ICAP) | Interactive > Constructive > Active > Passive. Reading alone is passive, highlighting is active, explaining in your own words is constructive. Replications are mixed: one experiment found passive best when cognitive load was high, and teachers struggle to design truly interactive tasks. | moderate | Chi & Wylie 2014, *Educ. Psychol.* 49(4) [pdf](https://csi.asu.edu/wp-content/uploads/2018/01/ChiWylie2014ICAP.pdf); Chi et al. 2018 [pdf](https://education.asu.edu/sites/default/files/lcl/chi_et_al-2018-cognitive_science.pdf) |
| Self-explanation prompts | Prompting learners to explain why: g = 0.55 (64 reports, 69 effect sizes), stable across settings. | strong (one large meta-analysis, consistent with Dunlosky's "moderate utility") | Bisra et al. 2018, *Educ. Psychol. Rev.* 30 [doi](https://doi.org/10.1007/s10648-018-9434-x) |
| Pre-questions (pretesting) | Guessing before learning helps when the correct answer is studied afterwards. Benefit for the pre-questioned content: g = 0.54 (k = 97); for other content of the same text almost none: g = 0.04 (k = 91) (preregistered meta-analysis, verified against the abstract on 2026-12-27). Pre-questions must therefore target the unit's key points. Further moderator results come from a machine summary of the full text and are **not verified**: guessing beat reading the answer (g = 0.65 vs 0.22), adults gained more than grade-school children, short-answer tests more than multiple choice (0.67 vs 0.42), heterogeneity is high (I² about 80 %). The meta-analysis covers independent pre-study questions, not questions embedded in the text. | moderate–strong | St. Hilaire, Chan & Ahn 2024, *Psychon. Bull. Rev.* 31:411–441 [doi](https://doi.org/10.3758/s13423-023-02353-8); Pan & Carpenter 2023, *Educ. Psychol. Rev.* 35:97 [doi](https://doi.org/10.1007/s10648-023-09814-5) (page not opened in the 2026-12-27 run; human to confirm) |
| Feedback | Mean d = 0.48 with large heterogeneity. Feedback that carries more information works better (why, not only right/wrong). Effects are larger on cognitive than on motivational outcomes. | strong | Wisniewski, Zierer & Hattie 2020, *Front. Psychol.* 10:3087 [doi](https://doi.org/10.3389/fpsyg.2019.03087) |
| Confidence and hypercorrection | Errors made with high confidence are corrected more often after feedback than low-confidence errors. The effect holds for a week, but some high-confidence errors come back, so they belong in review. | moderate (robust lab effect, little field data) | Butterfield & Metcalfe 2001; Metcalfe & Finn 2011 [PMC3079415](https://pmc.ncbi.nlm.nih.gov/articles/PMC3079415); Butler, Fazio & Marsh 2011 [PubMed](https://pubmed.ncbi.nlm.nih.gov/21989771/) |
| Interleaving | Mixed practice beats blocked practice: g = 0.42 overall, but heterogeneity is very high. The benefit is largest when categories are similar and must be told apart; be cautious with expository text. | moderate | Brunmair & Richter 2019, *Psychol. Bull.* 145(11) [PubMed](https://pubmed.ncbi.nlm.nih.gov/31556629/) |
| Expertise reversal | What helps novices (full worked examples, heavy guidance) can hurt experienced learners, who do better solving first. Adapt guidance to the level. | strong (many experiments, cognitive load theory) | Kalyuga et al. 2003, *Educ. Psychol.* 38; Kalyuga 2007, *Educ. Psychol. Rev.* 19 [pdf](https://www.uky.edu/~gmswan3/EDC608/Kalyuga2007_Article_ExpertiseReversalEffectAndItsI.pdf) |
| If-then plans (transfer to work) | Implementation intentions ("If situation X, then I do Y") improved goal attainment: d = .65 (94 tests). The outcome is behaviour, not test scores, so use them for applying learning at work. | strong for behaviour | Gollwitzer & Sheeran 2006, *Adv. Exp. Soc. Psychol.* 38 [doi](https://doi.org/10.1016/S0065-2601(06)38002-1) |
| Scenario-based learning | Realistic job decisions with consequences and feedback are recommended for workforce learning. In a workplace case study, engagement was highest when scenarios mirrored real tasks and allowed "safe failure", and it dropped when scenarios were repetitive or overloaded. | practice | Clark 2013, *Scenario-Based e-Learning* (Wiley/Pfeiffer); workplace branching-scenario case study, *IJOTB* 29(1) [link](https://www.emerald.com/ijotb/article/29/1/110/1297056/Enhancing-workplace-e-learning-with-branching) |

### Gamification: what the evidence supports

- **Effects are real but mostly small.** Sailer & Homner 2020 (*Educ. Psychol. Rev.* 32, [doi](https://doi.org/10.1007/s10648-019-09498-w)) found cognitive g = .49, motivational g = .36 and behavioural g = .25. Only the cognitive effect held in the rigorous studies. **Game fiction** (narrative) and **social interaction** moderated behavioural outcomes; competition worked best when combined with collaboration.
- Bai, Hew & Huang 2020 (*Educ. Res. Rev.* 30) found g = 0.504 on performance across 30 interventions. Learners enjoyed gamification for feedback, recognition and goal-setting.
- **Intrinsic motivation:** Li, Hew & Du 2024 (*ETR&D* 72, [doi](https://doi.org/10.1007/s11423-023-10337-7)) found only g = 0.257. Autonomy and relatedness rose, but the feeling of competence barely did. Points and badges do not build competence; real mastery and informative feedback do.
- **Element choice matters.** Huang et al. 2020 (*ETR&D* 68, [doi](https://doi.org/10.1007/s11423-020-09807-z)) found different effects for 14 different elements.
- **Novelty fades.** Rodrigues et al. 2022 (*IJETHE* 19:13, [doi](https://doi.org/10.1186/s41239-021-00314-6)) saw the effect drop after about 4 weeks and partly recover after 6–10 weeks. Design for the long run, not for a first-week wow.
- **It can backfire.** In a semester-long course with a leaderboard and badges (Hanus & Fox 2015, *Comput. Educ.* 80), learners became less motivated and less satisfied over time, and they scored lower on the final exam through lower intrinsic motivation.
- Larger pooled estimates exist (Li, Ma & Shi 2023: g = 0.822; a 2026 SAGE Open meta-analysis: d = 1.12). Their heterogeneity is high and quality is mixed. Plan with **small-to-moderate** effects.

**Consequence for this platform:** gamification is a frame around good learning tasks, not a replacement for them. The biggest lever against "boring" is to move learners from passive reading to retrieval, generation, decisions and application (ICAP). Game elements then make progress and mastery visible (competence), offer choice (autonomy) and add story and characters (fiction and relatedness, since we have no social features).

## 2. Design rules for every element

1. **Name the learning process** the element triggers (retrieval, generation, self-explanation, spacing, feedback, transfer or motivation) and the ICAP mode it moves the learner to. If you can't name one, don't build it.
2. **Evidence:** link the row in §1. If a needed claim is not in §1, verify it (max 5 searches) and add it with source and strength, or drop it.
3. **Cheap for the learner:** at most about 2 extra minutes per unit, always skippable, never blocks reading or the mastery check.
4. **For everyone:** the element works for every published role and the core track. Either it is generic (uses objectives, sections, worked example, key takeaways and items, which every unit has), or the run ships the component, schema, authoring guide and one example per role family, and adds rollout tasks to `docs/ROADMAP.md` (Phase L) for the builder.
5. **Level-aware** where expertise reversal applies: foundation gets more guidance, advanced gets "try first".
6. **en/de:** every string in `src/i18n/en.ts` and `de.ts`. German uses du-form and inclusive wording where it reads naturally. The i18n test must pass.
7. **WCAG 2.2 AA:**
   - Full keyboard path, visible focus, `aria-live` for feedback.
   - No colour-only cues.
   - **No time limits.**
   - Honour `prefers-reduced-motion` (no animation, no confetti).
   - Targets at least 24 px.
8. **Data:**
   - New learner data lives only in `localStorage` through the existing progress store, as optional fields or a versioned migration.
   - It is included in JSON export/import, with a round-trip test.
   - Free text (notes, plans) never leaves the browser and is **not** synced to Supabase. Syncing anything new needs an owner decision and a privacy-policy update (CLAUDE.md §2, §9).
9. **Engine:** sequencing and mastery stay as in CLAUDE.md §7. Pre-questions, confidence ratings and self-checks must not change θ unless §7 is changed on purpose, with tests and an update to `docs/ENGINE.md`.
10. **Tests:** unit tests for any logic; an e2e test (in `tests-e2e/`) for the keyboard path of the new interaction; the full check command must be green.

### Forbidden patterns (dark patterns and myths)

- Leaderboards or any ranking against other people. There are no accounts for most learners, and the evidence shows harm (Hanus & Fox 2015).
- Points or rewards for time on page, clicks or logins. Reward mastery and real practice only.
- Timers, countdowns, "only X minutes left".
- Loss-framed daily streaks, guilt messages, "you'll lose your progress".
- Random or variable rewards (loot), fake scarcity, artificial locks on content.
- Celebration animations without a reduced-motion fallback.
- Any tracking, analytics or third-party embed (CLAUDE.md §2).
- **Learning-styles** matching ("visual learner"). There is no adequate evidence for it (Pashler et al. 2008, *PSPI* 9(3), [doi](https://doi.org/10.1111/j.1539-6053.2009.01038.x)). Also no "learning pyramid" percentages and no "attention span" claims.
- A runtime LLM (CLAUDE.md §7.3).

**Opt-out:** the first game-like element also adds one setting, "Hide game elements / Spielelemente ausblenden" (stored locally). Every later game-like element respects it. Learning elements (retrieval, self-explanation) are not game elements and stay on.

## 3. Element backlog (one per weekly run, top to bottom)

Status: `open` · `in-progress` · `done (date, PR)`. The agent may swap two neighbouring elements if a dependency requires it, and must log why.

| # | Element | Learning process | Needs new content? | Status |
|---|---|---|---|---|
| L1 | Recall before reveal: key takeaways | retrieval (free recall), generation | no | done (2026-12-06, PR #153) |
| L2 | Mastery map with level-ups + "hide game elements" setting | competence feedback, progress (gamification) | no | done (2026-12-20, PR #185) |
| L3 | Pre-question at the start of a unit | pretesting, curiosity | no (uses items) | done (2026-12-27, PR #199) |
| L4 | Confidence rating with hypercorrection feedback | metacognition, feedback | no | open |
| L5 | Decision scenarios ("What would you do?") | application, transfer, safe failure | yes: component + 1 per role + rollout tasks | open |
| L6 | Transfer plan (if-then) | implementation intention, relevance | no | open |
| L7 | Level-adapted worked example + self-explanation prompt | self-explanation, expertise reversal | no | open |
| L8 | Role missions (story frame) | game fiction, relevance | small: 1 line per competency en/de | open |
| L9 | Mixed review sessions | interleaving, spacing | no | open |
| L10 | Personal weekly goal (no streak pressure) | goal setting, spacing behaviour | no | open |
| L11 | Step mode for long units | segmenting, cognitive load | no | open |
| L12 | Milestone badges for real mastery | recognition (informational) | no | open |

### L1 — Recall before reveal: key takeaways
- **Why:** retrieval practice and generation (§1, strong). It turns the end of every unit from passive into constructive.
- **What:**
  - The "Key takeaways" / "Das Wichtigste in Kürze" section starts collapsed, with the prompt "Before you look: which N points matter most in this unit? Write them down, or at least think them through." (N is the number of takeaways, 3–7. "Write" comes first since 2026-12-06: see the written-vs-silent row in §1.)
  - An optional textarea (local only, not stored by default).
  - A "Show takeaways" button.
  - After the reveal: "Which points did you have?" A checkbox per takeaway gives a self-score that is shown to the learner and not used by the engine.
  - A "Skip" link opens the section at once.
- **How for all units:** a remark/rehype plugin or a wrapper finds the H2 whose text matches the takeaways heading in either language. The validator gets a check that every unit has exactly one such section. No content edits.
- **Built (2026-12-06):** a page script (`src/lib/recall-ui.ts`, logic in `src/lib/recall.ts`) wraps the section in the browser, because Astro 7's default Markdown processor does not run rehype plugins (docs/DECISIONS.md). Nothing is stored. The validator requires exactly one takeaways section per unit with a heading in the unit's language and at least 2 bullets. e2e: `tests-e2e/recall.e2e.mjs`.
- **Accept:**
  - Works on all 728 units; without JS the section shows normally (progressive enhancement).
  - Keyboard e2e: reach the prompt, reveal, check items, continue to the mastery check.
  - The reveal moves focus to the list.
  - Reduced motion is respected.

### L2 — Mastery map with level-ups
- **Why:** informational competence feedback (SDT). Gamification that rewards real mastery; competence is the need points don't meet (Li, Hew & Du 2024).
- **What:**
  - On the dashboard, the role's competencies appear as a map or grid: current level against target, using the existing engine mastery.
  - Prerequisites are shown as links between them.
  - When a mastery check lifts a competency to a new level: a short "Level up" moment naming the competency and level, with a static version under reduced motion.
  - Role progress is "X of Y targets reached", never points.
  - Adds the global "Hide game elements" setting.
- **Accept:**
  - Uses only the existing `LearnerState`.
  - Map readable as a list for screen readers.
  - Level-up shown once per level (stored flag), included in export/import.
  - The setting hides the map styling and level-up moments but keeps plain progress text.

- **Built (2026-12-20):**
  - Dashboard: the competency list is now `MasteryMap` (`src/components/islands/MasteryMap.tsx`, logic in `src/engine/levelup.ts`). Each competency shows current level against target, a status word (Target reached / In progress / Not started yet; never colour only), the existing accessible meter, and "Builds on" in-page links to prerequisites that are on the role's map. Role progress reads "X of Y targets reached"; no points anywhere.
  - Level-up: after a mastery check, if the mastered level rose above the level at the start of the check **and** above the level already celebrated, the result panel shows "Level up: you reached … in …". The flag is `seenLevels` (optional field of `LearnerState`, local only, in export/import, kept by the account merge, not sent to Supabase). Level-ups come only from mastery checks, not from placement or review. A CSS fade-in runs only under `prefers-reduced-motion: no-preference`.
  - Setting "Hide game elements / Spielelemente ausblenden" on the dashboard (key `open-role-academy.settings.v1`, device preference, not part of the progress export). Hidden: plain list, no status words or prerequisite links, no level-up box; one plain line "Your level in … is now …" remains.
  - Tests: `tests/levelup.test.ts` (level-up rule, once per level, round trip, merge, map, settings, copy), `tests-e2e/mastery-map.e2e.mjs` (keyboard path en/de: map, prerequisite link, setting persists, level-up once, hidden mode, reduced motion), progress-text assertion in `dashboard.e2e.mjs` updated to the new wording.

### L3 — Pre-question at the start of a unit
- **Why:** pretesting (§1). The item must target the unit's objectives.
- **What:**
  - Before the text: "Quick guess before you start: no score." One item of the unit's competency and level, with feedback shown only after the learner has read on (it is revealed at the end, or a "see answer" link jumps there).
  - The item is excluded from the mastery check of that unit, or repeated there on purpose. Pick one, document the choice and the reason.
- **Accept:**
  - No θ change.
  - Deterministic item choice (testable).
  - Skippable.
  - Works for every unit. If there is no item at the unit's level, use the nearest level; the validator already guarantees ≥ 6 items per competency.

- **Built (2026-12-27):**
  - Every unit page (728 units, all roles and the core track) with at least one item of its competency gets a panel before the text, "Quick guess before you start" / "Kurz raten, bevor du startest". It shows one item (single or multi) with the line "No score, nothing is saved". Buttons: "Lock in my guess" (disabled until an option is chosen) and "Skip".
  - After locking, a status message says that the answer comes after the text and offers "See the answer now" (moves focus to the answer panel). The answer panel sits after the unit text, before the resources: the question, the learner's guess, the correct answer and the explanation, with the verdict in words.
  - Nothing is stored (like L1, so no export/import or sync change) and θ, `answeredItems`, mastery, path and review are untouched. Logic: `src/lib/prequestion.ts`; page script: `src/lib/prequestion-ui.ts`; data embedded at build time in `UnitPage.astro`. Without JavaScript the page is unchanged.
  - **Item choice:** among the competency's items at the unit's level (nearest level, lower first on a tie, if there are none), ordered by difficulty then id, the lower median. Deterministic and the same in en and de.
  - **Mastery check:** the pre-question is left out of the check's pool if the unit's level keeps at least 4 other items (the check keeps its full length, and nobody is assessed on an answer shown minutes earlier). Where the level has 4 or fewer items (most units), it stays in the pool and is repeated on purpose, and the answer panel says so ("This question can come up again in the mastery check below"). Reason and alternatives: `docs/DECISIONS.md` 2026-12-27.
  - Tests: `tests/prequestion.test.ts` (choice, tie-breaks, fallback level, pool rule, mastery length unchanged for all 728 units' competency/level pairs, answer marking, copy has no pressure or game wording, en/de parity), `tests-e2e/prequestion.e2e.mjs` (keyboard guess path, skip path, no-JS, targets, no storage, en/de; added to `scripts/e2e.sh`).

### L4 — Confidence rating with hypercorrection feedback
- **Why:** metacognition plus attention to surprising errors (§1).
- **What:**
  - In `QuizItemView`, after choosing an answer: "How sure are you?" Options: guess / fairly sure / sure.
  - A confident error gets a feedback line: "You were sure, so this is worth remembering."
  - The dashboard shows a simple calibration line ("When you were sure, you were right X of Y times").
  - Confident errors go into review even outside mastered competencies, if the engine change is small and tested. Otherwise list it as a follow-up.
- **Accept:**
  - Optional (one click, can be skipped).
  - No θ change.
  - Stored locally, round-trip tested.

### L5 — Decision scenarios
- **Why:** application and transfer with safe failure (practice evidence). It is the strongest answer to "boring" for workplace learners.
- **What:**
  - New content type `scenarios/<competency>.yaml` (Zod schema, en/de parity in the validator): setting, 2–3 decision points with 3 options each, consequence text and an explanation for each option.
  - Each scenario cites its unit's sources: no new facts.
  - A `Scenario` island in the unit page before the mastery check.
- **This run:**
  - The component, the schema, the validator rule and `docs/SCENARIOS.md` (authoring guide: realistic, no trick choices, Germany/EU label for legal topics).
  - One scenario per published role family plus one for the core track.
  - Rollout tasks in `docs/ROADMAP.md` Phase L, one per role, for the builder's Sunday runs.
- **Accept:**
  - Keyboard path in e2e.
  - Units without a scenario render unchanged.

### L6 — Transfer plan (if-then)
- **Why:** implementation intentions for applying learning at work (§1, strong for behaviour).
- **What:**
  - After a passed mastery check: "When will you use this? If … then I will …", with two short inputs.
  - Saved locally and listed on the dashboard under "My plans".
  - On the next visit after 7 days: "Did you try it?" Options: yes / not yet / not relevant. No nagging.
- **Accept:**
  - Free text local only, in export/import.
  - Can be deleted.
  - Never sent anywhere.

### L7 — Level-adapted worked example + self-explanation
- **Why:** expertise reversal plus self-explanation (§1).
- **What:**
  - Foundation: the worked example is shown in full, followed by one prompt, "Why does step … work? Explain it to yourself in one sentence", with an optional textarea.
  - Advanced: "Try first". The example's result and table are collapsed behind "Show the solution" after a short "How would you handle it?" prompt.
  - Practitioner: as foundation, with the prompt before the solution.
- **How:** generic, using the existing "Worked example" / "Beispiel" heading, like L1.
- **Accept:** works on all units with that heading; the validator reports units without one.

### L8 — Role missions (story frame)
- **Why:** game fiction moderates behavioural outcomes (Sailer & Homner 2020). It also adds relevance.
- **What:**
  - The learning path is framed as "Your first months as …" for each role.
  - Each competency is a mission with a one-line in-world brief (en/de). The brief is written from the competency description: no new facts, no fake people presented as real.
  - Respects "Hide game elements".
- **Accept:**
  - One brief per competency of every published role and the core track, validated for parity.
  - Plain path view unchanged when hidden.

### L9 — Mixed review sessions
- **Why:** spacing plus interleaving (§1). Interleave mainly across related competencies of the same role.
- **What:** a "Mixed review (10 min)" session that draws due cards from the Leitner queue and orders them so the same competency never comes twice in a row. The order is deterministic.
- **Accept:** a pure engine function with unit tests; `docs/ENGINE.md` updated; §7 boxes unchanged.

### L10 — Personal weekly goal
- **Why:** goals plus distributed practice. Gamified goal-setting was liked by learners (Bai et al. 2020).
- **What:**
  - The learner sets "units per week" (1–5) or "no goal".
  - The dashboard shows this week's progress and a count of **weeks** with the goal met.
  - A missed week resets nothing. No reminders or notifications.
- **Accept:** stored locally; respects "Hide game elements"; no loss framing in en or de copy.

### L11 — Step mode for long units
- **Why:** segmenting long expository text lowers cognitive load (Mayer's segmenting principle, *Multimedia Learning*, 3rd ed., 2020). **Verify** this before building and add it to §1.
- **What:**
  - An optional "Step through" toggle shows one H2 section at a time, with a progress bar and "Next".
  - The default stays the full page, which is better for searching and skimming.
- **Accept:** toggle remembered locally; full page without JS; keyboard e2e.

### L12 — Milestone badges for real mastery
- **Why:** recognition that informs. The evidence is weakest here (§1, gamification), so it comes last.
- **What:** a few badges for real milestones only, such as "all foundation targets of your role reached" or "core track at practitioner". They come as an unexpected acknowledgement with no badge catalogue to grind.
- **Accept:** no badges for activity; respects "Hide game elements".

## 4. What we cannot measure (owner decision needed)

The platform has no analytics (CLAUDE.md §2), so we cannot see whether an element increases engagement or learning. The weekly review can only judge design quality against this playbook. Options that would need an owner decision and a privacy-policy update:

1. A local, opt-in "Was this helpful?" signal, aggregated only on the learner's device, which has no value for the project.
2. For signed-in Supabase users, aggregate counts with consent.
3. A small, voluntary feedback form that links out.

The agent does not build any of these. It may propose them in an `owner` issue.

## 5. Log

Newest first. One entry per run: date, element, PR, evidence check result, what was deferred.

### 2026-12-27 — L3 Pre-question at the start of a unit (PR #199)
- **Built:** see "Built (2026-12-27)" under L3. Works for all 14 roles and the core track because it uses only the unit's competency, level and items. θ, mastery, path and review are unchanged.
- **§2 self-review:**
  - Process: pretesting (a committed guess before the text, feedback after it). ICAP: active (choosing an answer); the answer panel is a feedback display. The panel is a learning element, not a game element, so it stays on when game elements are hidden.
  - Extra time: about 1 minute per unit. Skippable in one step; it never blocks reading or the mastery check.
  - Access: native radio or checkbox inputs in a labelled group (`role="radiogroup"` / `group`), full keyboard path, `role="status"` message with focus, verdict as words, targets of at least 44 px, no time limit, no animation.
  - Dark patterns: no points, streak, timer, ranking, loot or loss wording (a unit test scans the new strings). Nothing stored, nothing locked.
- **Evidence check (3 of 5 searches, 1 page-reading agent):**
  - The St. Hilaire, Chan & Ahn (2024) abstract was read and confirms the §1 row (g = 0.54, k = 97 for pre-questioned content; g = 0.04, k = 91 for other content). No newer review found that contradicts it. Spec change: none to the flow; the §1 row now states the g = 0.04 for non-pretested content and marks the unverified moderators.
  - Moderators read only from a machine summary (adults more than children, committed guess more than reading, short answer more than multiple choice): consistent with asking for a committed guess from adult learners, but unverified. Our items are multiple choice, the smaller-effect format; a free-text guess is a possible later variant (deferred, because it needs a scoring rule and changes the time cost).
  - Not opened: the Pan & Carpenter 2023 page (the link returned the St. Hilaire paper) and a 2025 PMC paper on feedback and final-test timing (redirect blocked by the fetch rule). Feedback timing is therefore not evidence-based here: the answer comes after the text, as in the spec.
  - Evidence strength for this element: **moderate–strong** for recall of the pre-questioned point, none shown for transfer.
- **Deferred:**
  - Free-text guess variant; more than one pre-question per unit (the meta-analysis shows gains only on the asked content, so more questions could be added later if the time cost allows).
  - Showing the pre-question verdict on the dashboard (would need storage).
  - A recorded learner signal (see §4; needs an owner decision).
- **For the design agent:** the panel and the answer panel use existing tokens only (`border-line bg-surface`, `text-muted`). The panel moves the unit text down by about one screen on a phone; a visual pass may want a more compact layout, for example a collapsed state. Do not add decoration or motion.

### 2026-12-20 — L2 Mastery map with level-ups and "Hide game elements" (PR #185)
- **Built:** see "Built (2026-12-20)" under L2. Works for all 14 roles and the core track because it uses only `LearnerState`, the role's targets and the competency prerequisites. θ, mastery, path and review are unchanged (`levelUp` and `buildMasteryMap` are pure reads; tested).
- **§2 self-review:**
  - Process: competence feedback and progress visibility (SDT). ICAP: not applicable; this is a feedback display, not a learning task, so it is a game element and respects the new setting.
  - Extra time: none. Nothing to click; the level-up box is part of the result panel.
  - Skippable and optional: yes; one checkbox hides it all.
  - Access: native checkbox with label and hint; status as words; map is a list with `role="meter"` bars as before; the result panel keeps focus and `role="status"`; no time limit; reduced motion has no animation; targets at least 24 px (checkbox 20 px inside a 44 px row).
  - Dark patterns: no points, streak, timer, ranking, loot or loss wording (a unit test scans the new strings). Nothing is locked: "Builds on" is information only. No storage beyond localStorage.
- **Evidence check (2 of 5 searches):**
  - Nothing found that contradicts the design. The 2026 *Educ. Psychol. Rev.* 38 meta-analysis of gamification in mathematics (secondary and higher education; 11 studies in the meta-analysis, motivation g = .383, I² about 81 %) is a narrow domain and not significant once low-quality studies are excluded (g = 0.107). Its authors discuss, without testing it, that badges work best as informative feedback and that hard badges can reduce engagement. Not added to §1 (domain too narrow, details read from a summary); it supports keeping the map informational and the setting.
  - A second search for 2025 reviews on game elements and competence returned only secondary pages (ResearchGate, journals not opened). §1 (Li, Hew & Du 2024; Sailer & Homner 2020; Hanus & Fox 2015) stays the basis. Evidence strength for this element: **practice / weak** (competence feedback is supported by SDT reasoning, not by a meta-analysis of level-up moments).
- **Deferred:**
  - Level-ups from placement or review answers (only mastery checks now).
  - A drawn graph of prerequisites (the in-page links are the accessible version; a diagram is a design task).
  - Syncing `seenLevels` or the setting to accounts (needs an owner decision and a privacy-policy update).
  - Hiding game elements in the unit page's own sections (none exist yet; L8 and L10 must check the setting).
- **For the design agent:** the map cards (`rounded-lg border`, status word chip, 2 columns from `sm`) and the level-up box (`border-signal bg-signal-soft`) use existing tokens only and need a visual pass. Do not add decoration or motion beyond the existing fade-in.

### 2026-12-06 — L1 Recall before reveal (PR #153)
- **Built:** on every unit page (728 units, all roles and the core track), the key-takeaways list starts hidden behind a prompt that names the number of points. Learners get an optional notes field, "Show takeaways" and "Skip and show". After the reveal, a checkbox per point gives a self-score ("You had X of Y points"), with the notes still visible for comparison. en/de with du-form. Nothing is stored, and θ is unchanged. Without JS the section renders as authored.
- **§2 self-review:**
  - Process: retrieval (free recall) and generation. ICAP moves from passive reading to constructive when the learner writes, or active when they only think and tick.
  - Extra time: about 1–2 minutes per unit, and it is skippable in one step.
  - Access: full keyboard path; focus moves to the self-check (or to the list after skipping); the score is an `aria-live` region; labelled notes field; targets of at least 24 px (buttons 44 px, checkbox rows 26 px).
  - No colour-only cues, no time limit, no motion (checked under reduced motion).
  - No dark pattern: no points, no streak, no storage, no game element. So the "hide game elements" setting is not needed yet; it comes with L2.
- **Evidence check (2 of 5 searches):**
  - Retrieval practice is still supported. A 2025 review chapter (Karpicke, *Learning and Memory: A Comprehensive Reference*, 3rd ed.) reports that initial free recall tends to give larger gains than recognition.
  - A 2025 meta-analysis on mathematics learning (Murray, Horner & Göbel, *Educ. Psychol. Rev.* 37) found a non-robust testing effect for maths (g = 0.18, 7 studies, CI crosses zero). Maths problem-solving is not this element's content, so no change.
  - Spec change: the prompt now says "write" first, because written retrieval beat silent retrieval for complex material (new §1 row). The original Smith, Roediger & Karpicke 2013 PDF was not opened in this run; it is cited only second-hand in the new row's sources.
- **Deferred:**
  - Storing the self-score, for example for a dashboard line: revisit with L2 or L4 if useful.
  - The seven German takeaway headings stay as authored. The validator accepts exactly these seven.
- **For the design agent:** the panel uses existing tokens (surface, line, brand). The styling of the self-check list may need a pass.

