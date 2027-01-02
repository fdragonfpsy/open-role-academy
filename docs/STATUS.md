# Status

## 2027-01-02 (quality agent, Sat evening) — discovery-needs-analysis

- Ledger row 54 done: units (en/de, three levels) rewritten on OpenStax 1.5 and 15.3, the Fanshawe open textbook (SPIN 6.3, Solving Not Selling 3.2) and § 201 StGB (recording and transcribing calls). Worked examples: bakery needs types, SPIN with a 4-hours-a-week impact, payback of about 10 months from the customer's own numbers, stakeholder conflict, recording policy. 18 items (6 per level; scenarios or calculations; 0 warnings).
- Not verified: Rackham's original study (cited by the chapter only), authorisation rules for recordings and video calls, Art. 5(1) GDPR (recorded 2026-11-17), Wikipedia pages (not re-read), any paper, any video (none searched).
- Counts: 14 roles, 130 competencies, 728 units, 1627 items, 1267 resources. Validator: 0 errors, 9 warnings (none for this competency).
- Stop reason: three competencies done in this run (rows 52, 53, 54), the per-run maximum of CLAUDE.md section 14. Next: row 55 (solution-presentation-demo).

## 2027-01-02 (quality agent, Sat evening) — prospecting-lead-qualification

- Ledger row 53 done: units (en/de, three levels) rewritten on OpenStax 15.3, Fanshawe 3.7 (MANA), § 7 UWG (consent levels by channel, e-mail exception with four conditions) and Art. 21 GDPR (objection to direct marketing incl. related profiling), with Wu et al. 2023 as the research reference. Worked examples: qualifying a café lead, bought list blocked by § 7 (2) Nr. 2, scoring table (threshold 45), band cost calculation (-4,000 EUR vs +20,000 EUR). 18 items (6 per level; scenarios or calculations; 0 warnings).
- Not verified: case law on presumed consent, Art. 21 revised text, Wu et al. tail and Table 4, Wikipedia pages (not re-read), any open-access qualification study, any video.
- Counts: 14 roles, 130 competencies, 728 units, 1627 items, 1264 resources. Validator: 0 errors, 9 warnings (none for this competency).
- Next: row 54 (discovery-needs-analysis).

## 2027-01-02 (quality agent, Sat evening) — sales-process-pipeline

- Ledger row 52 done (first Sales row): units (en/de, three levels) rewritten on OpenStax 15.3, the Fanshawe open textbook *Sales Leadership Management* 3.3, §§ 145, 146, 147 and 150 BGB (offer binds unless excluded; acceptance period; late or changed acceptance is a new offer, so not yet "won") and one lead-scoring systematic review (link only). Worked examples: exit criteria, backward planning (45,000 EUR → 36 qualified conversations), stage-to-stage rates, per-segment coverage (632,000 EUR), open offers against capacity. 18 items (6 per level; scenarios or calculations; 0 warnings).
- Not verified: OpenStax 4.4 (fetch refused; eight-stage and re-buy claims removed), Wu et al. 2023 last ~5,000 characters and its inconsistent Table 4, Wikipedia pages (not re-read), § 148 BGB (not covered), any open-access pipeline study (none found), any video (none verified).
- Counts: 14 roles, 130 competencies, 728 units, 1627 items, 1262 resources. Validator: 0 errors, 9 warnings (none for sales-process-pipeline).
- Stop reason: one competency finished; continuing with row 53 if time allows, otherwise next run.

## 2027-01-02 (design agent, Sat night) — D4 quiz and mastery check

- D4 done: shared answer rows (`.choice`), right/wrong/missed marked by icon plus words, calm verdict panel, completion panel with badge and the level track in the level-up box, primary-button hover, L3 pre-question panel restyled to match. Details in `docs/DESIGN.md` §6 and the log. No tokens added; contrast test +8 pairs; 3 new UI string pairs (en/de); 3 Lucide icons in `docs/ASSETS.md`.
- No behaviour, flow, engine or content change. Checks: lint, typecheck, 215 tests, validate:content (0 errors, 9 warnings in open rows), build, full e2e all green.
- Fixed in the screenshot script: it now stops the preview server it starts (a stale server made e2e time out twice during this run).
- Next: D5 dashboard. Stop reason: one slice per run.

## 2027-01-02 (weekly review, Sat night) — review #7

- Audited PRs #195–#215 (17 quality rows, L3, D3). Verdict good; report in `docs/WEEKLY.md`.
- Fixed: 3 items with straw-man distractors (`em-a-patch-evidence`, `itsm-a-evidence`, `bk-a-overtrust`), 1 explanation (`nf-a-evidence`); Dissanayake et al. relabelled as peer-reviewed (IST 2022). Prompt rule for evidence items. Phase Q Finance and IT ticked.
- Counts: 14 roles, 130 competencies, 728 units, 1621 items, 1258 resources. Phase Q 51/130. Validator: 0 errors, 9 warnings (open rows only).
- Next: quality agent continues with row 52.

## 2027-01-01 (quality agent, Fri evening) — financial-analysis-kpis

- Ledger row 51 done: units (en/de, three levels) rewritten on OpenStax 6.1/6.3/6.4, § 266 HGB, the Bundesbank ratio notes, one review abstract on performance-measurement side effects and one preprint on truncated axes; carried-over Wikipedia definitions labelled. Worked examples: margins, current/quick/cash ratios, debt ratios, ROE variants and decomposition, so-what report, chart check. 19 items (6 foundation, 6 practitioner, 7 advanced) rewritten as calculations or scenarios (0 warnings). 6 new resources, 1 refreshed, knowledge note `docs/knowledge/financial-analysis-kpis.md`, human-review row (risk medium).
- Not verified: OpenStax profitability page (not found), the Lancaster review beyond its abstract, the preprint's peer-review status and licence, Wikipedia-derived definitions, any video (none searched).
- Stop reason: three competencies done in this run (rows 49, 50, 51), the per-run maximum of CLAUDE.md section 14.

## 2027-01-01 (quality agent, Fri evening) — cost-accounting

- Ledger row 50 done: units (en/de, three levels) rewritten on OpenStax 2.2, 3.2, 4.2, 10.1 and 10.3, § 255 HGB, a CC BY-SA Kostenstellen OER, and two ABC review abstracts; practice statements labelled. Worked examples: per-unit cost and volume, two allocation keys, unit cost, break-even and target profit, make-or-buy with opportunity cost, special order, CVP test. 19 items (6 foundation, 6 practitioner, 7 advanced) rewritten as scenarios or calculations (0 warnings). 5 new resources, 3 existing tagged, knowledge note `docs/knowledge/cost-accounting.md`, human-review row (risk medium).
- Not verified: OpenStax 2.2 tail and 3.2 footer (summary), ABC reviews beyond abstracts, § 255 HGB beyond a stored copy, the BAB description beyond slides, any video (none found).

## 2027-01-01 (quality agent, Fri evening) — budgeting-forecasting

- Ledger row 49 done: units (en/de, three levels) rewritten on OpenStax 8.2 and 8.5 (price and quantity variances, sign convention, explanation range, budget slack), BDU GoP 2022 (approved plan not changed, revolving planning, tolerance ranges, three scenarios), IHK München monthly Soll/Ist, StaRUG § 1 (Germany), OpenStax 5.4 and a CC BY review on forecast evaluation (MAPE limits, naive benchmark), one CC BY case study on rolling forecasts; slack and Beyond Budgeting reviews used from abstracts only. Worked examples: sign labels, explanation threshold, forecast update, material price/quantity split, sales split, sensitivity, bias versus MAE. 20 items (6 foundation, 6 practitioner, 8 advanced) rewritten as scenarios or calculations (0 warnings). 7 new resources, 1 existing tagged, knowledge note `docs/knowledge/budgeting-forecasting.md`, human-review row (risk medium).
- Not verified: BDU GoP last ~8k characters (summary), Henttu-Aho licence and findings (summary), full text of Daumoser et al. and Nguyen et al., OpenStax 7.2 (could not be opened), Wikipedia-derived definitions carried over, any video (none suitable found).
- Counts: 14 roles, 130 competencies, 728 units, 1607 items, 1248 resources. Validator: 0 errors, 9 warnings (none for budgeting-forecasting).

## 2026-12-31 (quality agent, Thu evening) — cash-liquidity-management

- Ledger row 48 done: units (en/de, three levels) rewritten on InsO §§ 17 and 15a, StaRUG § 1, UStG § 18 (carried over), IHK Hannover and IHK Regensburg liquidity-planning pages, OpenStax 19.1, Europol, NCA and NCSC Ireland payment-fraud guidance, and one preprint (labelled, not peer reviewed). Worked examples: daily cash table, VAT as cash item, lowest balance of a week, cash conversion cycle and freed cash, annualised Skonto, forecast bias versus absolute error, cost of a longer term, minimum-balance decision. 16 items (5 foundation, 6 practitioner, 5 advanced) rewritten as scenarios or calculations (0 warnings). 6 new resources, 4 existing resources tagged, knowledge note `docs/knowledge/cash-liquidity-management.md`, human-review row (risk high).
- Not verified: §§ 15a and 17 InsO and § 1 StaRUG beyond stored copies, § 15b InsO (not covered), the OpenStax licence statement, the preprint's licence and peer-review status, any video, any peer-reviewed paper (none found).
- Counts: 14 roles, 130 competencies, 728 units, 1599 items, 1241 resources. Validator: 0 errors, 9 warnings (none for cash-liquidity-management).
- Stop reason: three competencies done in this run (rows 46, 47, 48), the per-run maximum of CLAUDE.md section 14.

## 2026-12-31 (quality agent, Thu evening) — reconciliation-closing

- Ledger row 47 done: units (en/de, three levels) rewritten on HGB §§ 249, 250, 252, 253 and 264, HGB § 238 (carried over), EStG § 7 and the OpenStax bank-reconciliation page. Worked examples: bank reconciliation, prepaid insurance, first-year depreciation with monthly pro-rating, control-account difference, multi-item reconciliation, root-cause counting, impairment, reversing entry. 18 items (6 per level) rewritten as scenarios or calculations (0 warnings). 4 new resources, 4 existing resources tagged, knowledge note `docs/knowledge/reconciliation-closing.md`, human-review row (risk high).
- Not verified: HGB § 253 (stored copy of Dec 2025), later amendments to EStG § 7 (2), German practice for accrued liability versus provision, GoBD rules on closing, any video, any paper (none found).
- Counts: 14 roles, 130 competencies, 728 units, 1595 items, 1235 resources. Validator: 0 errors, warnings none for reconciliation-closing.

## 2026-12-31 (quality agent, Thu evening) — accounts-receivable

- Ledger row 46 done: units (en/de, three levels) rewritten on BGB §§ 271a, 286, 288 and 199, the IHK Braunschweig limitation guide, ZPO § 688, UStG §§ 14 and 17, HGB §§ 252 and 253, the Commission page on the Late Payment Directive (with the directive text from the UK National Archives copy, EUR-Lex returned empty pages), the IHK München receivables guide and a CC BY open-textbook page on allowance methods. Worked examples: due-date counting, entries with VAT, credit note after a short delivery, default interest plus the 40 euro lump sum, limitation date, DSO gross versus net, cost of a longer payment term, aging allowance, VAT correction, credit-limit decision. 19 items (6 foundation, 7 practitioner, 6 advanced; 1 multi-select) rewritten as scenarios or calculations (0 warnings). 9 new resources, 4 existing resources tagged, knowledge note `docs/knowledge/accounts-receivable.md`, human-review row (risk high).
- Not verified: § 195, §§ 204 and 212 BGB on the official site, Directive Art. 3 and 6 on EUR-Lex, current status of the Late Payment Regulation (stored page of Nov 2026 shows ongoing), group allowances under HGB, when a claim is uncollectible for § 17 UStG, any receivables video (none suitable found), any open-access paper (none usable found).
- Counts: 14 roles, 130 competencies, 728 units, 1589 items, 1231 resources. Validator: 0 errors, 10 warnings (none for accounts-receivable).

## 2026-12-30 (quality agent, Wed evening) — accounts-payable

- Ledger row 45 done: units (en/de, three levels) rewritten on UStG § 14, BGB §§ 286 and 288, Microsoft Learn on three-way matching, Europol, NCA and NCSC Ireland on invoice fraud, the Washington State Auditor and Journal of Accountancy on segregation of duties and vendor controls, the ACFE 2026 report and an IHK Köln e-invoice summary. Worked examples: default interest and lump sum, matching with a quantity gap, Skonto annualised, call-back verification. 18 items (6 per level) rewritten as scenarios or calculations (0 warnings). 10 new resources, knowledge note `docs/knowledge/accounts-payable.md`, human-review row (risk high).
- Not verified: BMF letter original and § 27 UStG transition rules, base rate § 247 BGB, § 271a BGB, the unread parts of the ACFE report, GR/IR accrual practice (no source), any video (none verifiable); no systematic review on AP controls found.
- Counts: 14 roles, 130 competencies, 728 units, 1582 items, 1222 resources. Validator: 0 errors, 10 warnings (none for accounts-payable; all in other competencies).
- Stop reason: three competencies done in this run (rows 43, 44, 45), the per-run maximum of CLAUDE.md section 14.

## 2026-12-30 (quality agent, Wed evening) — bookkeeping-fundamentals

- Ledger row 44 done: units (en/de, three levels) rewritten on the statute texts (HGB §§ 238, 239, 257; AO § 146), an IHK retention leaflet, the existing IHK GoBD summary, DATEV's SKR page and two OpenStax sections; retention table with a date calculation, reversal rule, VAT split example, accrual/deferral arithmetic, trial-balance limits and control accounts. 18 items (6 per level) rewritten as scenarios or calculations (0 warnings). 7 new resources plus one lecture-video page; knowledge note `docs/knowledge/bookkeeping-fundamentals.md`; human-review row (risk high).
- Not verified: Stand lines of the statute extracts, § 241a HGB, AO § 147 text, the GoBD letter and its timing rules, UStG § 12 (carried over), the second half of OpenStax 3.5, the Mannheim videos themselves; three candidate papers were read in part and not used (no evidence on bookkeeping effects found).
- Counts: 14 roles, 130 competencies, 728 units, 1576 items, 1212 resources. Validator: 0 errors, 10 warnings (all in open ledger rows).

## 2026-12-30 (quality agent, Wed evening) — scripting-automation

- Ledger row 43 done: units (en/de, three levels) rewritten and re-sourced on the GNU Bash manual 5.3 (exit statuses, pipeline status, `set -e` exceptions, pipefail, `set -u`, `trap`), Microsoft Learn PowerShell pages (-WhatIf, -Confirm, -ErrorAction, ShouldProcess), the Google SRE book chapter on toil (link only; the 50 % rule labelled as one team's), the OWASP secrets cheat sheet (least privilege, dynamic credentials, rotation, revocation) and Dong et al. 2022 (ShellCheck results on 1.35 million public Bash scripts). Break-even arithmetic and a shell sketch added; two units shortened to the 800-word limit. 19 items (7 foundation, 6 practitioner, 6 advanced) rewritten as scenarios or calculations; length and absolute-word cues fixed (0 warnings for this competency). 8 new resources; knowledge note `docs/knowledge/scripting-automation.md`; human-review row added.
- Not verified: BSI ORP.4 requirements (PDF could not be opened), the GNU Bash manual licence line and the part after about 45 %, the OWASP sheet beyond about 60 % and its licence footer in this run, the second half of Dong et al. (bug analysis, limitations), NIST SP 800-53 AC-6 (not opened); the Rahman et al. 2018 preprint was read only in part and not used; no video added (the TIB FrOSCon talk's duration is unknown; no English video found).
- Counts: 14 roles, 130 competencies, 728 units, 1570 items, 1205 resources. Validator: 0 errors, warnings in open ledger rows only.
- Stop reason: this slice finished; the run continued with rows 44 and 45 (see the entries above).

## 2026-12-29 (quality agent, Tue evening) — change-asset-management

- Ledger row 42 done: units (en/de, three levels) rewritten with the unsourced "most outages come from changes" claim removed; change control fitted to risk using DORA's finding of no evidence that external approval lowers failure rates (software-delivery scope stated), standard/normal/emergency types, impact and likelihood, rollback and canary (Google SRE), CMDB relationships and data quality, licence reconciliation (GSA draft, Queensland policy), sanitisation before retirement (NIST SP 800-88), a hedged base-rate example from one bank's change data (Kapel et al. 2026). 18 items rewritten as scenarios or calculations (0 validator warnings). New: 7 resources (DORA, NIST SP 800-128, Kapel paper, Google SRE, GSA draft, Queensland policy, CIS Control 1), knowledge note, human-review entry.
- Not verified: NIST SP 800-128 and CIS safeguards 1.1 to 1.5 (partial or summary only), the Kapel results section (not read), NIST SP 800-88 beyond the FAQ, the GSA draft beyond about two thirds; Queensland page metadata lists a passed expiry date; no video searched.
- Counts: 14 roles, 130 competencies, 728 units, 1563 items, 1197 resources. Validator: 0 errors, 10 warnings (all in open ledger rows).
- Stop reason: three competencies done this run (rows 40, 41, 42), the per-run maximum of CLAUDE.md section 14.

## 2026-12-29 (quality agent, Tue evening) — backup-recovery

- Ledger row 41 done: units (en/de, three levels) re-sourced on the NCSC backup principles and guidance, the CISA #StopRansomware guide, GDPR Art. 32(1)(c) and the EDPB 2026 erasure report; 3-2-1 with its limit against ransomware, RPO/RTO arithmetic, retention by period, separate credentials, offline and immutable copies (one layer, with caution), scanning and clean restore, erasure in backups as an open question, a hedged preprint on "backup over-trust". 17 items rewritten as scenarios or calculations (0 validator warnings). New: 9 resources (3 NCSC, CISA, EDPB report, a CC BY practice guide, IHK leaflet, a German TIB video, one preprint), knowledge note, human-review entry.
- Not verified: the NCSC cloud principles, the CISA response/restore part (summary only), the EDPB backup section (summary only), the Chiu preprint beyond ~40k characters, the Puls guide beyond ~40k characters, the TIB video itself (page only), GDPR Art. 32 wording on EUR-Lex (read on gdpr-info.eu), BSI CON.3 (not re-read); the Belgian CCB immutable-backups PDF was not used (TLP:AMBER marking, no licence); no English video found.
- Counts: 14 roles, 130 competencies, 728 units, 1557 items, 1190 resources. Validator: 0 errors, 10 warnings (all in open ledger rows).

## 2026-12-29 (quality agent, Tue evening) — networking-fundamentals

- Ledger row 40 done: units (en/de, three levels) re-sourced and Wikipedia-only sourcing replaced; private ranges (RFC 1918), 169.254 self-assigned addresses (RFC 3927) and DNS cache lifetime (RFC 1034 TTL) added with worked calculations; firewall rule order, deny-all and allow lists tied to the NCSC page; zero trust rebuilt on NIST SP 800-207 (principles, not a product; hybrid; incremental) with the limits of a 2025 review preprint; availability arithmetic, DNS cut-over and address-overlap planning, packet-capture minimisation. 18 items rewritten as scenarios or calculations (0 validator warnings). New: 9 resources (7 official or standards pages, 1 preprint, 1 German video from the TIB AV-Portal, 1 MDN page), knowledge note, human-review entry.
- Not verified: NIST SP 800-207 after the first quarter, RFC 3927 and RFC 1034 beyond the first third, the NIST SP 800-77 and SP 800-41 bodies (landing pages only; the SP 800-41 PDF could not be opened), the preprint beyond its method section (study count not stated), the TIB video itself (page only), the licence of the MDN page and of the NCSC page; no English video found; PMC10892953 and the ASD segmentation page could not be opened.
- Counts: 14 roles, 130 competencies, 728 units, 1552 items, 1181 resources. Validator: 0 errors, 10 warnings (all in open ledger rows).
- Stop reason (run): see the end of the run below.

## 2026-12-28 (quality agent, Mon evening) — it-service-management

- Ledger row 39 done: units (en/de, three levels) re-sourced and Wikipedia narration removed; SLA content tied to the Ontario GO-ITS 41 standard, ITIL 4 structure from a University of Utah summary, ISO/IEC 20000-1 described from the catalogue page, PeopleCert wording corrected to "custodian", an evidence section on two ITSM literature reviews (47 and 37 studies), problem-vs-incident and change-request practice, major-incident roles, SLA breach analysis. 16 items (was 12), 0 warnings for this competency; knowledge note and human-review row (risk medium) added; 5 new resources.
- Not verified: ISO/IEC 20000-1 text and the ITIL manuals (paywalled), GO-ITS 41 after the first ~40k characters, Cabinet Office and SRE guides (not re-read), Iden and Eikebrokk beyond ~57 % (no DOI), no video searched.
- Counts: 14 roles, 130 competencies, 728 units, 1546 items, 1172 resources. Validator: 0 errors, 10 warnings (all in open ledger rows).
- Stop reason (run): three competencies done (rows 37, 38, 39), the per-run maximum of CLAUDE.md §14; time window respected.

## 2026-12-28 (quality agent, Mon evening) — endpoint-management

- Ledger row 38 done: units (en/de, three levels) re-sourced on NIST SP 800-40 Rev. 4, CISA BOD 22-01 and the KEV catalogue, Microsoft's end-of-support page and ring guidance, NIST SP 800-88 Rev. 2 (landing page and FAQ) and a 2021 systematic-review preprint on patch management; new content: end of support, exploited-first prioritisation, unpatchable assets, sanitisation methods and the conditions for cryptographic erase. 17 items (was 12), 0 warnings for this competency; knowledge note and human-review row (risk medium) added; 6 new resources.
- Not verified: the SP 800-88 Rev. 2 guideline body (FAQ only), SP 800-40 Rev. 4 after section 3.1, business ESU terms, the BSI blocks (not re-read), publication venue of the preprint; no video searched.
- Counts: 14 roles, 130 competencies, 728 units, 1541 items, 1167 resources. Validator: 0 errors, 10 warnings (all in open ledger rows).

## 2026-12-28 (quality agent, Mon evening) — user-support-communication

- Ledger row 37 done: units (en/de, three levels) re-sourced and shortened to the 800-word limit; added a verification-before-sensitive-requests section (NCSC New Zealand helpdesk page), "trust runs both ways" (users can check you), plain-language advice tied to the Digital.gov guide and a 2025 readability review (abstract only, health materials), frustrated-user advice tied to a complaint-handling meta-analysis (87 studies) and a 2026 customer-incivility systematic review (112 studies; no effect sizes for de-escalation seen), major-incident stages tied to the GOV.UK status-page runbook (OGL), knowledge-article advice tied to the KCS guide (CC BY-NC, method not research), coaching tied to a 30-sample meta-analysis (weak effects). 18 items (was 12), 0 warnings for this competency; knowledge note and human-review row (risk medium) added; 8 new resources.
- Not verified: FTC tech-support-scam page (fetch failed, not used), publisher pages and retraction status of the two consumer-service meta-analyses, results section of the incivility review, rule content of the BMAS Leichte-Sprache guide (page description only); no suitable video found in either language.
- Counts: 14 roles, 130 competencies, 728 units, 1536 items, 1161 resources. Validator: 0 errors, 10 warnings (all in open ledger rows).
- Stop reason (run): see the it-service-management entry above (run ended after three competencies).

## 2026-12-27 (learning-design agent, Sun night) — L3 Pre-question at the start of a unit

- Every unit page now opens with "Quick guess before you start" (one item of the unit's competency and level, no score, nothing stored); the answer, the learner's guess and the explanation appear after the unit text. Skippable; no change to θ, mastery, path or review. The pre-question is left out of the mastery check when the level keeps at least 4 other items, otherwise it is repeated on purpose (docs/DECISIONS.md). Evidence check: St. Hilaire et al. 2024 abstract confirms g = 0.54 for pre-questioned content and g = 0.04 for other content; §1 row updated. Backlog, log and roadmap updated.
- Checks: lint, typecheck, 207 tests, validate:content (0 errors, 10 warnings as before), build and the full e2e suite (including the new `prequestion.e2e.mjs`, en/de) green.
- Counts unchanged: 14 roles, 130 competencies, 728 units, 1530 items, 1153 resources.
- Stop reason (run): one element per run. Next element: L4 Confidence rating with hypercorrection feedback.

## 2026-12-26 (quality agent, Sat evening) — troubleshooting-methods

- Ledger row 36 done: units (en/de, three levels) re-sourced on NIST SP 800-92, the Git bisect documentation, the NHS QSIR fishbone tool, a systematic review of cognitive biases in medical decisions (with its limits), the two BMJ Quality & Safety critiques of root cause analysis and the Google SRE/Cabinet Office review guidance; 16 items (was 12), 0 warnings for this competency; knowledge note and human-review row (risk low) added.
- Not verified: the Taymor video itself (description page only), a primary source for the symptomatic/topographic and top-down/bottom-up labels, Section 5 of NIST SP 800-92; no German video found; no systematic review of IT troubleshooting methods found.
- Counts: 14 roles, 130 competencies, 728 units, 1530 items, 1153 resources. Validator: 0 errors, 10 warnings (all in open ledger rows).
- Stop reason (run): two competencies done (rows 35 and 36); stopping here to keep the run's depth and usage steady. Next open row: 37 `user-support-communication`.

## 2026-12-26 (quality agent, Sat evening) — incident-request-handling

- Ledger row 35 done: units (en/de, 3 levels) rewritten on Cabinet Office incident guidance, a Boston University priority matrix, the Oldenburg IT services process page, NIST SP 800-61 Rev. 3, ENISA/IHK on NIS 2 reporting and two BMJ Quality & Safety critiques of root cause analysis; GDPR Art. 33 and NIS 2 clocks added as "route at once" guidance for the desk. 19 items (was 12), 0 validator warnings for this competency. Knowledge note `docs/knowledge/incident-request-handling.md`; human-review row added (risk medium).
- Not verified (listed in the note): EUR-Lex text of NIS 2 Art. 23 (robots unreachable; Springlex and ENISA used), German BSIG reporting wording, BU grid cell positions; no video found; no systematic review of service desk practice found.
- Counts: 14 roles, 130 competencies, 728 units, 1526 items, 1148 resources. Validator: 0 errors, 10 warnings (all in open ledger rows).
- Stop reason (run): one competency done; next open row is 36 `troubleshooting-methods`.

## 2026-12-26 (design agent, Sat night) — D3 Unit reading experience

- Unit page: reading column of about 65–70 characters (was about 105), 17 px text, h2/h3 rhythm with a hairline, long titles split into main line and subtitle (same text), level chip with the level-track glyph, minutes and the AI-draft label in one row, two calm panel types (objectives and key takeaways tinted; worked example white), table and resource list restyle. Worked example and takeaways are wrapped at build time (Sätteri hast plugin). L2 pass: status chips on the mastery map no longer wrap. Details in `docs/DESIGN.md` §6 and log, decision in `docs/DECISIONS.md`.
- Checks: lint, typecheck, 193 tests, validate:content (0 errors, 10 warnings as before), build, e2e all green. One e2e assertion updated for the new DOM (same intent). Screenshots before/after in en/de at 1280 and 390 px reviewed.
- Counts unchanged: 14 roles, 130 competencies, 728 units, 1519 items, 1138 resources.
- Stop reason (run): one slice (D3) plus the small L2 fix done; one slice per run. Next: D4 Quiz and mastery check.

## 2026-12-26 (weekly review, Sat night) — review #6, padded-distractor check

- Weekly review of #181–#192 (report in `docs/WEEKLY.md`). Facts in the sample were correct; padded, partly ungrammatical distractors fixed in `diversity-inclusion` and `employee-relations-conflict`; 3 implausible distractors replaced (`identity-access-management`, `secure-coding-basics`); Devine & Ash year fixed (en/de, wording only).
- New validator warning for padded distractors (+1 test); `prompts/QUALITY.md` sharpened (no padding; real stop reason). Phase Q Human Resources ticked in the roadmap (10/10 rows done).
- Counts: 14 roles, 130 competencies, 728 units, 1519 items, 1138 resources. Validator: 0 errors, 10 warnings (all in open ledger rows).
- Next: quality agent continues with ledger row 35, `incident-request-handling`.

## 2026-12-25 (quality agent, Fri evening, second slice) — row 34 done: diversity-inclusion

- Fact-check and rewrite of 6 units (en/de; previously Wikipedia narration plus "no legal duties" disclaimers): AGG scope and grounds (§§ 1, 2, 5, 6, 7, 8, 10, 11), burden of proof and compensation cap (§§ 22, 15), disability duties (SGB IX §§ 154, 164, 167), EU duty of appropriate measures (Directive 2000/78/EC Art. 5), and the evidence on diversity training (a narrative review and a meta-review abstract, with their limits). No case law stated on purpose.
- Research base: 5 new resources (SGB IX §§ 154 and 164, Commission directive page, Commission accommodation guide, Devine & Ash review), 5 existing linked. Two candidate papers were not usable (manuscript without authors/licence; abstract-only record kept as citation only). No verified video. `docs/knowledge/diversity-inclusion.md` written.
- Items: 14 (all rewritten as scenarios or calculations, 2 new), 0 validator warnings for this competency. Human-review row added (risk: high).
- Counts: 14 roles, 130 competencies, 728 units, 1519 items, 1138 resources.
- Stop reason (run): two competencies done in this run; ledger row 35, `incident-request-handling`, is next.

## 2026-12-25 (quality agent, Fri evening) — row 33 done: employee-relations-conflict

- Fact-check and rewrite of 6 units (en/de, previously Wikipedia narration plus a "no legal specifics" disclaimer): employee complaint rights (§§ 84, 85 BetrVG, §§ 13, 16 AGG), AGG harassment and employer duties (§§ 3, 12, 14, 15 AGG, two-month claim deadline), mediation under MediationsG §§ 2/4 and its limits for bullying, dismissal gates (§ 626 BGB, § 1 KSchG, § 102 BetrVG), works council cooperation (§§ 74, 85, 104 BetrVG), prevention via ArbSchG § 5 and evidence from two meta-analyses (with caveats). No case law stated on purpose.
- Research base: 19 new resources (14 statute pages, 3 papers, ILO news item, Acas blog), 3 existing linked. No verified video in either language. `docs/knowledge/employee-relations-conflict.md` written. § 14 AGG was read on a law-firm site only; § 1 MediationsG could not be opened (both listed for the human expert).
- Items: 14 (all rewritten as scenarios or judgement questions, 2 new), 0 validator warnings for this competency. Human-review row added (risk: high).
- Counts: 14 roles, 130 competencies, 728 units, 1517 items, 1133 resources.
- Stop reason (run): one competency done after a long research pass; ledger row 34, `diversity-inclusion`, is next.

## 2026-12-24 (quality agent, Thu evening) — row 32 done: data-governance-privacy-analytics

- Fact-check and rewrite of 6 units (en/de, previously Wikipedia and the GDPR link only): personal data per Art. 4(1) with the EDPB test; owner/steward labelled as common practice, not GDPR terms; pseudonymisation per Art. 4(5) and EDPB 01/2025 (still personal if linkable by anyone), key-table separation; anonymity judged with the EDPB 02/2026 draft (likelihood insignificant in reality, isolation/linkage/inference, aggregates, re-assessment, anonymisation as processing) and WP216; CJEU C-413/23 P (4 Sep 2025) explained as "depends on the circumstances", explicitly not a shortcut; small-cell difference attack; re-identification evidence (Rocher 2019, one study); provenance via W3C PROV; Digital Omnibus hedged as a proposal.
- Research base: 9 new resources (EDPB ×2, WP29, Curia press release, Rocher 2019 paper, W3C PROV, 2 German university explainers, 1 systematic review of data governance), 2 existing linked (BSI ORP.4 2020, GDPR). Many sources were read only in part (EDPB 02/2026 first ~40 %, WP216 first ~40 %, review first ~17 %); only the verbatim parts are used, and the gaps are listed in the knowledge note. The CJEU judgment text, the EDPB pseudonymisation PDF and the Parliament Legislative Train page could not be read. No video found in either language.
- Items: 18 (all rewritten or new, scenarios and judgement at practitioner/advanced), 0 validator warnings for this competency. Human-review row added (risk: high).
- Counts: 14 roles, 130 competencies, 728 units, 1515 items, 1114 resources.
- Stop reason (run): one competency done after a long research pass; ledger row 33, `employee-relations-conflict`, is next.

## 2026-12-23 (quality agent, Wed evening) — row 31 done: customer-data-privacy-service

- Fact-check and rewrite of 6 units (en/de): identity checks now rest on EDPB Guidelines 01/2022 v2.1 (no more data than needed, no routine ID copy, one-month period counted from receipt through a company channel and suspended while identity information is awaited, a request that reaches a service agent must be passed on); Art. 21(2)/(3) objection to direct marketing; Art. 17(3) exceptions; breach triage with Art. 4(12), 33 and 34 and the EDPB reading of "aware"; recording limited to the duty to inform on the call (EDPB SME FAQ, BayLDA 2019) plus § 201 StGB, with the legal basis left to the privacy team (no source found that states it). The wrong claim that every company has a data protection officer is replaced by "privacy contact" and the § 38 BDSG threshold.
- Research base: 7 new resources (4 EDPB/BayLDA documents, StGB § 201, Art. 21 copy, 1 preprint), 5 existing linked. A 2022 PoPETs paper is cited for its abstract only. No verified video in either language (3 candidates rejected). The EDPB breach paragraphs come from the 2022 consultation version, and the 2024 EDPB access-right enforcement report was not used (only one national section readable); both noted in the knowledge note and the human-review row.
- Items: 15 (all rewritten as scenarios), 0 validator warnings for this competency. Human-review row added (risk: high).
- Counts: 14 roles, 130 competencies, 728 units, 1509 items, 1105 resources.
- Stop reason (run): one competency done after a long research pass; ledger row 32, `data-governance-privacy-analytics`, is next.

## 2026-12-22 (quality agent, Tue evening) — row 30 done: secure-coding-basics

- Fact-check and rewrite of 6 units (previously Wikipedia only). Now: OWASP cheat sheets for SQL injection (parameterised queries first, allow-list for column names, manual escaping discouraged, stored procedures not automatically safe, no admin rights for application accounts), XSS (framework encoding, raw-HTML escape hatches, safe sinks, sanitiser, CSP as extra layer), CSRF (tokens, no GET, SameSite as extra layer, XSS defeats CSRF defences) and password storage (Argon2id first, PBKDF2 for FIPS, bcrypt 72-byte limit); NIST SSDF PW.4/5/7/8, PS.3; the 2025 CWE Top 25 with its caveats; research limits (SAST review abstract, a 57-study vulnerability-management preprint). Advanced units were above the 800-word limit after the first draft and were cut.
- Research base: 9 new resources (4 OWASP, NIST SSDF, MITRE, 2 arXiv preprints, 1 SEI video page), existing Wikipedia links kept. No verified German video. OWASP Top 10:2025 (top10.owasp.org redirect blocked) and the Cyber Resilience Act body text could not be read; the units do not state them beyond title and entry into force (knowledge note, human-review row).
- Items: 16 (all rewritten as scenarios), 0 validator warnings for this competency. Human-review row added (risk: medium).
- Also fixed: the units `identity-access-management-advanced` and `financial-statements-reporting-{practitioner,advanced}` (en and de) had one objective repeated 7 times in the frontmatter (and duplicated resource ids); duplicates removed, no wording changed.
- Counts: 14 roles, 130 competencies, 728 units, 1506 items, 1098 resources.
- Stop reason (run): one competency done after a long research pass; ledger row 31, `customer-data-privacy-service`, is next. Time check at start 20:07 Berlin (Tuesday, allowed).

## 2026-12-21 (quality agent, Mon evening) — row 29 done: identity-access-management

- Fact-check and rewrite of 6 units (previously Wikipedia and one BSI page only): password advice (BSI 2026, NIST SP 800-63B-4), MFA types and attacks (BSI, LSI Bayern guide v1.2, NCSC), joiner/mover/leaver and review/separation-of-duties points (BSI ORP.4 2020 Umsetzungshinweise, NIST CSF 2.0 PR.AA-05), privileged access, recovery design (Blessing et al. 2025) and the thin evidence base (Das et al. 2019).
- Research base: 8 new resources (2 papers), 4 existing linked; no video verified. The current BSI ORP.4 PDF and the CISA fact sheet could not be read; the NIST CSF subcategory wording and parts of SP 800-63B-4 came from summaries (flagged in the knowledge note and the human-review row).
- Items: 17 (all rewritten as scenarios), 0 validator warnings for this competency. Human-review row added (risk: high).
- Counts: 14 roles, 130 competencies, 728 units, 1498 items, 1089 resources.
- Stop reason (run): two competencies done (rows 28 and 29); stopping to keep weekly usage steady. Next: ledger row 30, `secure-coding-basics`.

## 2026-12-21 (quality agent, Mon evening) — row 28 done: financial-statements-reporting

- Fact-check and rewrite of 6 units: removed Wikipedia-only claims that primary sources do not support (HGB = creditor protection / IFRS = information, "IAS 1 prefers the cost-of-sales method", third balance sheet). Now: HGB § 264 (components, deadlines, true and fair view, cash flow statement duty for capital-market-oriented corporations), § 267 (size classes), § 265 (consistency, comparatives), § 246 (completeness, no netting, pension exception), § 275 (two GuV methods), § 289 (Lagebericht), § 325 (disclosure within one year / four months); IFRS 18 (replaces IAS 1 for periods from 1 January 2027; Regulation (EU) 2026/338; ESMA statement; management-defined performance measures); readability evidence (Efretuei & Hussainey 2023, 126 studies).
- Research base: 12 new resources (7 HGB pages, IFRS Foundation, EUR-Lex, ESMA, 1 paper, 1 German university video page), 3 existing linked. No verified English video; 2 candidate papers and 2 candidate videos rejected (knowledge note). Open questions (thresholds Stand, § 326, § 297, IFRS 18 transition text) in `docs/knowledge/financial-statements-reporting.md`.
- Items: 18 (all rewritten as scenarios or calculations), 0 validator warnings for this competency. Human-review row added (risk: high).
- Counts: 14 roles, 130 competencies, 728 units, 1493 items, 1081 resources.
- Stop reason (run): one competency done after a long research pass; next ledger row 29, `identity-access-management`, left for the next run to keep usage steady.

## 2026-12-20 (learning-design agent, Sun night) — L2 Mastery map with level-ups and "Hide game elements"

- Done (PR #185): dashboard competency list is now a mastery map (status words, accessible meters, "Builds on" links to prerequisites, "X of Y targets reached"), a level-up message in the mastery-check result (once per level, `seenLevels` in the local state and in export/import), and the dashboard setting "Hide game elements / Spielelemente ausblenden". θ, mastery, path and review are unchanged. All 14 roles and the core track; en/de, du-form.
- Checks: lint, typecheck, 180 unit tests (13 new), validate:content, build, and the full e2e suite (new `tests-e2e/mastery-map.e2e.mjs`: keyboard path, setting persists, level-up once, hidden mode, no animation under reduced motion) all green.
- Evidence check: 2 of 5 searches; nothing contradicts the design (details and the weak evidence rating in the playbook log). No new dependency.
- Counts unchanged: 14 roles, 130 competencies, 728 units, 1487 items, 1069 resources.
- Stop reason (run): one element per run. Next: L3 pre-question at the start of a unit (next Sunday).

## 2026-12-19 (quality agent, Sat evening) — row 27 done: tax-basics

- Fact-check and rewrite of 6 units: the old units named no rates, thresholds, deadlines or section numbers and rested on Wikipedia. Now: UStG rates and invoice rules, deduction condition (§ 15), advance return deadline and periods (§ 18), small-business limits (§ 19), reverse charge (§ 13b), intra-Community supply conditions and proof (§ 6a), e-invoice definition and transition (§ 14, § 27(38)), ViDA and the VAT gap (Commission).
- Research base: 11 new resources, 3 existing linked; no paper opened and no video checked (BMF FAQ, BMF letters and three candidate papers could not be read). Details and open questions in `docs/knowledge/tax-basics.md`.
- Items: 17 (all rewritten as calculations or scenarios), 0 validator warnings for this competency. Human-review row added (risk: high).
- Counts: 14 roles, 130 competencies, 728 units, 1487 items, 1069 resources.
- Stop reason (run): 2 competencies done (rows 26 and 27); stopping to keep usage steady. Next: ledger row 28, `financial-statements-reporting`.

## 2026-12-19 (quality agent, Sat evening) — row 26 done: health-safety-wellbeing

- Fact-check and rewrite of 6 units: the old units declared "no laws, duties or deadlines" and rested on Wikipedia. Now: employer duties and employee duties/rights (ArbSchG §§ 3, 9, 12, 15–17), the legal order of priority (§ 4, Directive Art. 6(2)), the assessment duty incl. psychological strain (§ 5), documentation (§ 6), roles (ASiG §§ 2, 5, 8, 9, 11; § 87(1) no. 7 BetrVG), accident report (§ 193 SGB VII), BEM (§ 167 SGB IX), and evidence on wellbeing programmes (Illinois trial, 2023 health-care review) with limits.
- Research base: 10 new resources, 1 existing linked; no video verified. Details and open questions (BAuA/GDA page unreadable, § 87 BetrVG summary only) in `docs/knowledge/health-safety-wellbeing.md`.
- Items: 18 (all rewritten as scenarios), 0 validator warnings for this competency. Human-review row added (risk: high).
- Counts: 14 roles, 130 competencies, 728 units, 1482 items, 1059 resources.
- Stop reason (run): one competency done; the evening's research (six official sources, two papers) used the budget. Next: ledger row 27, `tax-basics`.

## 2026-12-19 (design agent, Sat night) — D2 Home page

- Done: home page redesigned around the level-track figure (hero, two buttons, privacy line), a real four-step "How it works", and the role list with Lucide icons, core track first, then the CLAUDE.md §4.3 order, two columns, 3-line summaries. No behaviour or content facts changed; one new UI string pair (`home.browse`, `home.levelsCaption`) in en and de. Mobile home page 5060 → 3780 px.
- Checks: lint, typecheck, 167 tests (contrast pair added), validate:content (0 errors), build and e2e (mobile overflow and 24 px target checks on all pages, en and de) all green. No third-party requests in `dist/`.
- Assets: 14 Lucide icons (ISC) in `docs/ASSETS.md`. Screenshots before and after were taken at 1280 and 390 px, en and de.
- Open qa issues #136 and #57 are content issues (quality agent), not design. L1 (recall) looked fine in the weekly review; its styling is part of D3/D4.
- Next: D3 Unit reading experience.

## 2026-12-19 (weekly review #5) — QA fixes, ledger order, narration check

- QA fixes: Wikipedia narration removed from 12 units of `performance-feedback` and `learning-development` (en/de, wording only, no fact changes). In `employment-law-basics`, the option and explanation of `elb-a-counsel-triggers` were fixed: a dismissal letter need not state its reason, but the dismissal needs social justification after 6 months (§§ 1, 23 KSchG), and the works council must hear the reasons (§ 102 BetrVG).
- Checks: the validator fails on Wikipedia narration in competencies marked `done` (qa #57). The link check moves hosts that are unreachable from the runner to the manual list.
- **Quality agent: the ledger order changed.** The next row is 26, `health-safety-wellbeing` (not `employee-relations-conflict`). Then come `tax-basics`, `financial-statements-reporting` and the four security and data-protection rows. See DECISIONS 2026-12-19.
- Roadmap: ticked L1, Phase Q "Legal & Compliance" and "Core track". The Phase D header now says Saturday night.
- Counts: 14 roles, 130 competencies, 728 units, 1476 items, 1049 resources. Tests: 166.

## 2026-12-18 (quality agent, Fri evening) — row 25 done: learning-development

- Fact-check and rewrite of 6 units: the old units declared "no legal specifics" and rested on Wikipedia. Now: needs analysis, objectives, formats and four-level evaluation, the works council's rights on training (§§ 96–98 BetrVG), state educational leave (Bavaria and Saxony have no law), 70:20:10 hedged with a critical 2018 review, training and retention evidence stated as low quality, and learning-platform data rules. #136 and #57 addressed for this competency.
- Research base: 5 new resources, 3 existing linked; no video checked. Details and open questions in `docs/knowledge/learning-development.md`.
- Items: 15 (all rewritten; advanced items are scenarios), 0 validator warnings for this competency.
- Counts: 14 roles, 130 competencies, 728 units, 1468 items, 1049 resources.
- Stop reason (run): 2 competencies done (rows 24 and 25); stopping to keep usage steady. Next: ledger row 26, `employee-relations-conflict`.

## 2026-12-18 (quality agent, Fri evening) — row 24 done: performance-feedback

- Fact-check and rewrite of 6 units: the old units narrated Wikipedia and declared "no legal specifics". Now: appraisal and goal basics, feedback evidence with its limits (meta-analysis of 24 studies, CIPD rapid evidence assessment, educational meta-analysis), rating errors, employee and works council rights in Germany (§§ 82, 83, 87, 94 BetrVG), and rules for automated appraisal tools (Art. 22 GDPR, AI Act Annex III 4(b)). #136 and #57 addressed for this competency.
- Research base: 6 new resources, 6 existing linked; no verifiable video in either language. Details and open questions in `docs/knowledge/performance-feedback.md`.
- Items: 15 (all rewritten; advanced items are scenarios), 0 validator warnings for this competency.
- Counts: 14 roles, 130 competencies, 728 units, 1465 items, 1044 resources.

## 2026-12-17 (quality agent, Thu evening) — follow-up: § 26 BDSG caveat

- While checking row 21 the run found that, since CJEU C-34/21, the authorities of Baden-Württemberg and Hessen doubt that § 26(1) sentence 1 BDSG can be relied on. The foundation units (en/de) and one item explanation each in `recruitment-selection` and `personnel-administration` stated it as the basis; they now name the GDPR basis. No other change.

## 2026-12-17 (quality agent, Thu evening) — row 23 done: payroll-compensation

- Fact-check and rewrite of 6 units: the old units narrated Wikipedia and withheld every rate and deadline. Now: gross to net with official sources, payslip rules, 2026/2027 minimum wage, monthly deadlines for wage tax and contributions, right to pay information, Directive (EU) 2023/970 duties and Germany's open transposition (private source, hedged), research on transparency and variable pay with its strength. #136 and #57 addressed for this competency.
- Research base: 14 new resources, 3 existing ones linked; no current video in either language. Details in `docs/knowledge/payroll-compensation.md`. Re-check minimum wage and contribution facts in January 2027.
- Items: 15 (all rewritten; advanced items are scenarios or calculations), 0 validator warnings for this competency.
- Stop reason (run): 3 competencies done, the cap per run (CLAUDE.md §14). Next: ledger row 24, `performance-feedback`.

## 2026-12-17 (quality agent, Thu evening) — row 22 done: onboarding-offboarding

- Fact-check and rewrite of 6 units: the old units narrated Wikipedia and withheld legal detail. Now: duties at the start (instruction, information, written terms), planning and hand-offs, exit duties (jobseeker registration, leave, reference), dismissal form and works council hearing, and onboarding and exit-interview evidence stated with its strength. #136 and #57 addressed for this competency.
- Research base: 10 new resources, 5 existing ones linked; German video (Studyflix), no suitable English video. Details in `docs/knowledge/onboarding-offboarding.md`.
- Items: 14 (all rewritten; advanced items are scenarios), 0 validator warnings for this competency.

## 2026-12-17 (quality agent, Thu evening) — row 21 done: hr-data-protection

- Fact-check and rewrite of 6 units: the old units rested on Wikipedia and withheld legal detail. Now: GDPR basics with article numbers, legal bases in employment after CJEU C-34/21 (§ 26(1) BDSG hedged, authority view), consent, special categories, data subject requests with the one-month period, privacy by design, processors, records, impact assessments, breaches, works agreements (CJEU C-65/23) and people analytics. #136 and #57 addressed for this competency.
- Research base: 6 new resources and 9 existing ones linked; English video (EDPS), no suitable German video. Details in `docs/knowledge/hr-data-protection.md`.
- Items: 15 (all rewritten; advanced items are scenarios), 0 validator warnings for this competency.

## 2026-12-16 (quality agent, Wed evening) — row 20 done: personnel-administration

- Fact-check and rewrite of 6 units (en/de): the old units narrated Wikipedia and withheld legal detail. Now: personnel file and inspection right, lifecycle and notice of changes, sickness and leave, time recording, monitoring, references, retention periods, data-subject requests and access design, with Germany labelled. #136 and #57 addressed for this competency.
- Research base: statutes, BAG and BMAS sources, one meta-analysis on electronic monitoring, one English video (EDPS); no suitable German video. Details in `docs/knowledge/personnel-administration.md`.
- Items: 16 (all rewritten; advanced items are scenarios or calculations), 0 validator warnings for this competency.
- Counts: 14 roles, 130 competencies, 728 units, 1462 items, 1008 resources.
- Stop reason: 3 competencies done in this run, the cap (CLAUDE.md §14). Next: ledger row 21, `hr-data-protection`.

## 2026-12-16 (quality agent, Wed evening) — row 19 done: recruitment-selection

- Fact-check and rewrite of 6 units: the old units rested on Wikipedia and narrated it, and withheld legal detail. Now: AGG and § 26 BDSG basics, job-ad neutrality (ADS guide), structured interviews (OPM, Sackett 2022, Huffcutt & Murphy 2023), pay information for applicants (Directive (EU) 2023/970, not yet transposed), discrimination evidence, claim deadlines, retention (no fixed statutory period) and AI tools as a high-risk area. #136 and #57 addressed for this competency.
- Research base: 13 new resources and 3 existing ones linked; German video (bpb), no verified English video. Details in `docs/knowledge/recruitment-selection.md`.
- Items: 15 (all rewritten; advanced items are scenarios), 0 validator warnings for this competency.
- Next: ledger row 20, `personnel-administration`.

## 2026-12-16 (quality agent, Wed evening) — row 18 done: business-finance-fundamentals

- Resumed the slice whose heartbeat was pushed on 2026-12-15 (no content had been written yet).
- Fact-check and rewrite of 6 units (3 levels × en/de): Wikipedia-only sourcing replaced by HGB §§ 242 and 252 (Germany), OpenStax managerial accounting (link only), an IHK liquidity guide, the federal start-up portal, the UK Green Book and a rapid review on unintended effects of performance measurement (health care, hedged). Added: relevant range of fixed costs, break-even assumptions, avoidable fixed costs, switching value.
- Research base: 10 new resources and 5 existing ones linked; one video per language (link only; neither watched). Details in `docs/knowledge/business-finance-fundamentals.md`.
- Items: 15 (all rewritten; advanced items are scenarios or calculations), 0 validator warnings for this competency.
- Counts: roles 14 · competencies 130 · units 728 · items 1455 · resources 984
- Next: ledger row 19, `recruitment-selection`.

## 2026-12-15 (quality agent, Tue evening) — row 17 done: self-organisation-project-basics

- Fact-check and rewrite of 6 units (3 levels × en/de): Wikipedia-only sourcing replaced. Project definition, phases, risk log and lessons learned now follow the Commission's PM² material; prioritising and planning follow a University of Vienna guide; goal setting is tied to a meta-analysis of group goals (abstract only, hedged); interruption estimates are described as varying (no single number); Kanban and agile claims are hedged with a 2018 synthesis (20 studies, thin evidence) and a 2024 systematic review (80 papers; no success-rate comparison). Rules of thumb (scope/time/cost trade-off, one "A" per task) are labelled as practice, not research.
- Research base: 5 new resources (3 papers: dos Santos CC BY 4.0, Dong CC BY-NC, Stangl & Riedl; PM² Essentials; Uni Wien guide) and 2 existing ones linked. No video found suitable in two searches. Details in `docs/knowledge/self-organisation-project-basics.md`.
- Items: 15 (12 reworked, 3 new: buffer planning, one-page plan, evidence-aware agile-vs-plan scenario), 0 validator warnings for this competency.
- Counts: roles 14 · competencies 130 · units 728 · items 1452 · resources 975
- Next: ledger row 18, `business-finance-fundamentals`.

## 2026-12-15 (quality agent, Tue evening) — row 16 done: working-with-data

- Fact-check and rewrite of 6 units (3 levels × en/de): the old units rested on OpenStax and Wikipedia only. Added sourced statements on spreadsheet layout (Broman & Woo 2018), silent type conversion by spreadsheet software (Ziemann et al. 2016, CC BY 4.0: 704 of 3,597 papers with gene lists, 19.6 %, 18 journals 2005–2015), tidy data (Wickham 2014), median vs. mean (Amt für Statistik Berlin-Brandenburg, CC BY 3.0 DE), percentage change (Eurostat formula) with percentage points, correlation vs. causation (Statistics Canada criteria), truncated axes (Yang et al. 2021, abstract only, hedged) and spreadsheet review (Panko 2000, hedged: old and inconsistent numbers). Arithmetic checked by hand. DigComp 3.0 area 1.3 "Managing information" confirmed against the JRC page, so the competency's frameworkRefs label stays.
- Research base: 8 new resources (3 papers CC BY, Panko article free-access, Eurostat glossary, statistics-office page, Statistics Canada video (en), TIB lecture video (de, CC BY-SA 4.0)). Videos are link-only. Candidates not used (TED-Ed, second TIB video, Correll et al. 2020, Rho et al. 2024) are in `docs/knowledge/working-with-data.md`; no systematic review on the topic was found open-access in two searches.
- Items: 16 (11 reworked, 5 new: import conversion, percentage points, tidy layout, causal design, spreadsheet review; advanced items are scenarios or calculations), 0 validator warnings for this competency.
- Human review row added (risk low). Open `qa` issues #136 and #57 concern other competencies' wording; not touched in this slice.
- Counts: roles 14 · competencies 130 · units 728 · items 1450 · resources 970
- Next: ledger row 17, `self-organisation-project-basics`.

## 2026-12-14 (quality agent, Mon evening) — row 15 done: communication-collaboration

- Units (6): removed the Wikipedia "Feedback" article (cybernetics, wrong topic) as a source; added evidence for feedback (meta-analysis of 435 studies), psychological safety (concept analysis of 88 studies) and hybrid meetings (systematic review, hedged); meeting and feedback formats labelled as common practice. #57 narration removed.
- Research base: 3 new resources (Wisniewski et al. 2020 CC BY; Ito et al. 2022 link-only; Neumayr et al. 2021 preprint). No video. Unverified candidates (perceived-listening meta-analysis, Frazier et al. 2017, CIPD summary) are in the knowledge note.
- Items: 15 (11 reworked, 4 new; advanced items are scenarios), 0 validator warnings for this competency.
- Counts: roles 14 · competencies 130 · units 728 · items 1445 · resources 962
- Stop reason (run): 3 competencies done, the cap per run (CLAUDE.md §14). Next: ledger row 16, `working-with-data`.

## 2026-12-14 (quality agent, Mon evening) — row 14 done: digital-ai-literacy

- Fact-check and rewrite of 6 units: DigComp 3.0 facts (published 27 November 2025; 5 areas, 21 competences, 4 levels, AI in all competences), Article 4 AI Act (AI literacy duty, no certificate, risk-based; amended by the 2026 AI Omnibus, hedged), data-protection wording, hallucination definition, and a human-oversight section built on automation-bias evidence. Wikipedia narration removed (#57).
- Research base: 7 new resources (Commission AI literacy FAQ, DigComp 3.0 page, DSK press release, Elements of AI, three papers: Biagini 2025 CC BY, Romeo & Conti 2026, Huang et al. survey). No video (YouTube pages not reachable in this run).
- Items: 15 (8 reworked, 3 new, 4 kept), 0 validator warnings for this competency.
- Counts: roles 14 · competencies 130 · units 728 · items 1442 · resources 959

## 2026-12-14 (quality agent, Mon evening) — row 13 done: information-security-basics

- Fact-check and rewrite of 6 units (3 levels × en/de): password guidance now follows the BSI (5–6 word passphrases, length examples, no blanket routine changes since the January 2026 press release); 2FA statement made precise (SMS, e-mail and app codes do not stop real-time phishing, passkeys do); social engineering and CEO fraud tied to the BSI page; advanced unit adds NIS-2 duties in Germany (24 h / 72 h / 30 days, BSI pages) and an evidence section on awareness training. #57 narration removed.
- Research base: 7 new resources (BSI ×4, NCSC, UCSD health-system phishing study, BSI explainer video) plus Prümmer et al. 2024 (systematic review, CC BY 4.0). Rozema & Davis 2025 preprint only in the knowledge note. Not usable this run: NIST SP 1300 full text, BSI ransomware catalogue PDF, two YouTube videos (see `docs/knowledge/information-security-basics.md`).
- Items: 15 (12 reworked, 3 new; advanced items are scenarios), 0 validator warnings for this competency (4 older warnings remain in other competencies).
- Counts: roles 14 · competencies 130 · units 728 · items 1439 · resources 952

## 2026-12-09 (quality agent, Wed evening) — row 12 done: legal-operations-documentation

- Fact-check and rewrite of 4 units: retention periods (§ 257 HGB, § 147 AO), GDPR storage limitation and the Art. 17(3) exceptions, GoBD principles for unalterable records. #136/#57 done for this competency.
- Research base: 2 new resources (IHK München GoBD summary, Bizi et al. 2025 systematic review) plus the § 257 HGB, § 147 AO and GDPR resources linked to this competency. No video this slice.
- Items: 8 (6 rewritten, 2 new), 0 validator warnings for this competency (4 older warnings remain in other competencies).
- Counts: roles 14 · competencies 130 · units 728 · items 1436 · resources 944
- Stop reason: 3 competencies done, the cap per run (CLAUDE.md §14). Next: ledger row 13, `information-security-basics`.

## 2026-12-09 (quality agent, Wed evening) — row 11 done: ai-regulation-digital-law

- Fact-check against the Commission's AI Act page (updated 27 November 2026), the consolidated AI Act and the Bundesnetzagentur: units now state the post-Omnibus timeline (high-risk duties from 2 December 2027 / 2 August 2028), the nine bans, transparency since August 2026, AI literacy and provider/deployer roles. #136/#57 done for this competency.
- Research base: 6 new non-Wikipedia resources, including 1 systematic review (Batool et al. 2025). No current video in either language (one pre-Omnibus English video rejected).
- Items: 8 (6 rewritten, 2 new), 0 validator warnings for this competency; total warnings down from 6 to 4.
- Counts: roles 14 · competencies 130 · units 728 · items 1434 · resources 942

## 2026-12-09 (quality agent, Wed evening, 22:07 fallback firing) — row 10 done: internal-controls-audit

- The 20:07 firing left no branch or PR, so the fallback firing ran (retry guard clear).
- Fact-check and rewrite of 6 units: the "check your country's rules" hedges now state the verified German retention periods (§ 257 HGB, § 147 AO: 10 / 8 / 6 years, BEG IV change from 2025, start at the end of the calendar year), COSO 2013 components and the IIA Global Internal Audit Standards (2024). #136/#57 done for this competency.
- Research base: 6 new non-Wikipedia resources, including 1 systematic review (Henk 2020, 135 studies). No verifiable video in either language (a YouTube page could not be opened in this run; see knowledge note).
- Items: 12 rewritten as scenarios, 0 validator warnings for this competency (6 older warnings remain in other competencies).
- Counts: roles 14 · competencies 130 · units 728 · items 1432 · resources 936

## 2026-12-08 (quality agent, Tue evening) — row 9 done: risk-issue-management

- Fact-check and rewrite of 6 units against the UK government's Orange Book and OpenStax; unconfirmed Wikipedia-based claims removed.
- Research base: 6 new non-Wikipedia resources, including 2 open-access reviews (2024 systematic review, 2021 narrative review) and 1 German video (link only). No suitable English video.
- Items: 12 rewritten, 0 validator warnings for this competency (6 older warnings remain in other competencies).
- Counts: roles 14 · competencies 130 · units 728 · items 1432 · resources 930
- Stop reason: 3 competencies done, the cap per run (CLAUDE.md §14). Next: ledger row 10, `internal-controls-audit`.

## 2026-12-08 (quality agent, Tue evening) — row 8 done: regulatory-monitoring-legal-research

- Fact-check against EUR-Lex, gesetze-im-internet.de, the Bundestag and European Parliament pages. New and important: the Commission's April 2026 changes mean consultation periods can be shorter than 12 weeks. #136/#57 done for this competency.
- Research base: 10 new non-Wikipedia resources, including 1 open-access study (CC BY-NC, 2025) and 1 English video (link only). No verified German video.
- Items: 9 (6 rewritten, 3 new), 0 validator warnings for this competency (6 older warnings remain in other competencies).
- Counts: roles 14 · competencies 130 · units 728 · items 1432 · resources 924

## 2026-12-08 (quality agent, Tue evening) — row 7 done: intellectual-property-copyright-basics

- Fact-check against UrhG, ArbnErfG, GeschGehG, MarkenG § 4 and the DPMA overview of protection rights; employee software and inventions are now covered. #136/#57 done for this competency.
- Research base: 11 new non-Wikipedia resources, including an EPO/EUIPO study (2025) and one video per language (TIB, link only). No suitable peer-reviewed review.
- Items: 9 (6 rewritten, 3 new), 0 validator warnings for this competency (6 older warnings remain in other competencies).
- Counts: roles 14 · competencies 130 · units 728 · items 1429 · resources 914

## 2026-12-07 (quality agent, Mon evening) — row 6 done: employment-law-basics

- Fact-check against the German statutes on gesetze-im-internet.de and EU pages; pending reforms are labelled as not yet law. #136/#57 done for this competency.
- Research base: 15 new non-Wikipedia resources, including 1 English video (Court of Justice, link only). No suitable German video; no paper listed (see knowledge note).
- Items: 12 rewritten, 0 validator warnings for this competency (6 older warnings remain in other competencies).
- Counts: roles 14 · competencies 130 · units 728 · items 1426 · resources 903
- Stop reason: 3 competencies done, the cap per run (CLAUDE.md §14). Next: ledger row 7.

## 2026-12-07 (quality agent, Mon evening) — row 5 done: anti-corruption-whistleblower-protection

- GitHub Actions recovered at 21:13 Berlin and PR #157 (row 4) merged at 21:25, so the run continued.
- Fact-check against §§ 299 and 333 StGB and the HinSchG; Directive (EU) 2026/1021 via secondary sources. #136/#57 done for this competency.
- Research base: 9 new non-Wikipedia resources, including 1 open-access review (CC BY-NC, 2022, link only). No suitable video.
- Items: 9 (6 rewritten, 3 new), 0 validator warnings for this competency.
- Counts: roles 14 · competencies 130 · units 728 · items 1426 · resources 888

## 2026-12-07 (quality agent, Mon evening) — waiting on GitHub Actions

- 21:14 Berlin: PR #157 (row 4) is not merged because GitHub Actions has not started a check since two `startup_failure` runs at 20:23–20:25 Berlin. A push at 20:29 created no run. Local checks pass.
- Stop reason: the run does not start the next competency before #157 is merged. Rows 5 and 6 stay `open`. A newer entry above this one replaces it if CI recovered.

## 2026-12-07 (quality agent, Mon evening) — row 4 done: compliance-management-governance

- Fact-check against AktG § 91, OWiG §§ 30 and 130, the Corporate Governance Code 2022 and the IIA's 2026 Three Lines Model statement; BGH 1 StR 265/16 via two law-firm summaries. #136/#57 done for this competency. The old "three lines of defence" framing is updated.
- Watch: a revised Governance Code (published 10 Nov 2026) is expected to apply from early 2027; the units say so, and the knowledge note sets the refresh to 2027-02-01.
- Research base: 7 new non-Wikipedia resources, including 1 open-access study (CC BY, 2025). No suitable video.
- Items: 9 (6 rewritten, 3 new), 0 validator warnings for this competency.
- Counts: roles 14 · competencies 130 · units 728 · items 1423 · resources 879

## 2026-12-07 (owner session, Mon) — check-up: no failing checks; item cue warnings 22 → 8

- Check-up: lint, typecheck, 164 tests, validate:content, build and e2e green locally; CI, Cloudflare and all scheduled runs since 4 Dec succeeded; live site without console errors; `npm audit` 0 vulnerabilities.
- Fixed: absolute-word answer cues in 11 non-legal item files (business-intelligence-reporting, ci-cd-devops-basics, data-quality-cleaning, delegation-accountability, digital-ai-literacy, goal-setting-team-planning, leadership-fundamentals-role-transition, meetings-decision-making, motivation-engagement-wellbeing, quality-change-management, team-building-psychological-safety). Only distractors and explanations changed, en and de; correct options, stems, ids, difficulty and sources unchanged; no new facts. Three distractors that could be argued correct or were absurd were replaced (`mdm-p-consent`, `qcm-a-tradeoff`, `da-f-resp`).
- Weekly-review nit fixed: `lf-p-subsumption` now cites a ZJS article on subsumption instead of the hierarchy-of-norms page.
- Left for the quality agent on purpose: the remaining 8 warnings are in legal and tax files (employment-law-basics, ai-regulation-digital-law, consumer-rights-basics, sales-ethics-compliance, tax-basics). They need the fact-checked §14 rewrite, and rewording legal distractors without sources risks new errors (weekly review 2026-12-05).
- Quality agent: when you reach the 11 competencies above, treat the item cue work as done; still check the items against the sources.
- Counts: roles 14 · competencies 130 · units 728 · items 1420 · resources 872

## 2026-12-06 (builder, Sun evening) — maintenance: dependency update

- No open `qa` issues for the builder (#136 and #57 are in the quality agent's per-competency work). Phases Q, L, D belong to other agents; Phase 5 is paused. Stale branch `claude/admiring-mayer-dn6uyq` (Nov 11, superseded by merged #13/#14) was left on the remote because the delete did not take effect.
- Done: minor/patch dependency update (astro 7.4.14, preact 11.3.0, eslint 10.16, supabase-js 2.120 and others; TypeScript stays on 6, the 7 major is not taken). License re-verification: no resource is older than 180 days (oldest 2026-11-11).
- Checks: lint, typecheck, 164 tests, validate:content (0 errors, 22 warnings), build green. e2e not run (no UI change).
- Next: builder has no open roadmap task; the other agents continue their phases.
- Counts: roles 14 · competencies 130 · units 728 · items 1420 · resources 872

## 2026-12-06 (learning-design agent, Sun 02:07) — L1 recall before reveal

- Done: on every unit page the key-takeaways list starts hidden behind a recall prompt. It offers an optional notes field (not saved), "Show takeaways" / "Skip and show", and after the reveal a self-check with a score that only the learner sees. Logic is in `src/lib/recall.ts`, the page script in `src/lib/recall-ui.ts`, en/de strings are under `recall.*`. The validator now requires exactly one takeaways section per unit (all 728 pass). Tests: `tests/recall.test.ts`, `tests-e2e/recall.e2e.mjs` (keyboard, skip, no-JS, reduced motion, target size).
- Evidence check: 2 searches. Added a §1 row on written vs. silent retrieval; the prompt now asks learners to write first. No θ change, no stored data, no new dependency (the rehype route would have needed `@astrojs/markdown-remark`; see DECISIONS).
- Checks: lint, typecheck, 164 tests, validate:content (0 errors, 22 pre-existing warnings), build, e2e all green.
- Next: L2 mastery map with level-ups and the "hide game elements" setting (next Sunday).
- Stop reason: one element per run (L1 done).
- Counts: roles 14 · competencies 130 · units 728 · items 1420 · resources 872

## 2026-12-05 (quality agent, Sat evening) — row 3 done: gdpr-data-protection-compliance

- Fact-check against the GDPR as adopted (legislation.gov.uk copy; EUR-Lex pages give agents navigation only) and BDSG § 38. #136/#57 done for this competency: the units now state Art. 6 bases, Art. 12(3) one month + two, Art. 28, Art. 30(5), Art. 33 72 hours, Art. 34, Art. 35/36, Art. 37–39, § 38 BDSG and the Art. 83 fine tiers.
- Research base: 6 new non-Wikipedia resources, including the first video (EDPS "Data Protection ExPLAINed", en). The 2024 IEEE Access systematic review is not used yet (metadata unconfirmed). Knowledge note added (3-month refresh); human-review row (high).
- Items: all 9 rewritten (en/de) as scenarios; validator warnings now 22 (the absolute-word warning for this competency is gone).
- Counts: roles 14 · competencies 130 · units 728 · items 1420 · resources 872
- Stop reason: 3 competencies done (CLAUDE.md §14 cap of 3 per run).

## 2026-12-05 (quality agent, Sat evening) — row 2 done: contract-law-basics

- Fact-check against gesetze-im-internet.de (BGB §§ 150, 305, 305b, 307, 309, 310, 437), buzer.de (§ 125), Rome I as adopted text, and the EUR-Lex summary of Brussels Ia. #136 and #57 are done for this competency: the disclaimer and the Wikipedia narration are gone, and the verified rules are stated and cited.
- Correction: the practitioner unit implied the AGB control mostly protects consumers. Now it says that § 307 BGB also applies between businesses, while §§ 308–309 do not apply directly (§ 310(1)).
- Research base: 12 new non-Wikipedia resources, including 1 open-access systematic review (Kelly & Chicksand 2024). No usable video: a DGS-only bpb clip was rejected and the English options are UK/US law. Knowledge note added; human-review row (high).
- Items: all 9 rewritten (en/de). They are now scenarios with plausible distractors and explanations that teach why the wrong options are wrong. 0 validator warnings for this competency.
- Counts: roles 14 · competencies 130 · units 728 · items 1420 · resources 866

## 2026-12-05 (quality agent, Sat evening) — row 1 done: legal-foundations-sources-of-law

- Fact-check against official texts (TFEU Art. 288/267, GG Art. 20(3)/31/72(3)/80(1), BGB § 134, BVerfGG § 31; Art. 288/267 and Art. 31 read via legislation.gov.uk and bpb copies because EUR-Lex/gesetze pages were thin or blocked). #136 done for this competency: verified articles now stated and cited.
- Units (en/de): Art. 288 wording incl. decisions/opinions; ordinances issued by government/minister under Art. 80 GG; Art. 72(3) GG exception; primacy of EU law from case law (Costa v ENEL, Declaration 17) with "set aside, not void"; advanced: Art. 267 TFEU, § 31 BVerfGG, PSPP 2020 as a risk pointer.
- Research base: 12 new non-Wikipedia resources (1 open-access paper, 1 EPRS report); no suitable video found (knowledge note lists the rejected candidates). Knowledge note `docs/knowledge/legal-foundations-sources-of-law.md`; human-review row (medium).
- Items: 4 explanations/sources updated (lf-f-regdir, lf-f-rank, lf-p-directive source, lf-a-caselaw source); weekly-review fixes kept.
- Checks: lint, typecheck, 155 tests, validate:content (0 errors, 23 pre-existing warnings), build green.
- Counts: roles 14 · competencies 130 · units 728 · items 1420 · resources 855

## 2026-12-05 (design agent, Sat 02:37) — D1 design foundation

- Done: design direction and tokens (`docs/DESIGN.md` §6), default Tailwind palette removed and all components migrated to tokens, self-hosted Atkinson Hyperlegible Next (OFL, 2 woff2), new header (level-track mark, current-page bar, three-item mobile strip), footer, focus ring, dashboard level-track blocks, AI-draft label in violet `note`. New: `scripts/screenshots.mjs`, `tests/contrast.test.ts`, `docs/ASSETS.md`. No behaviour or content changes.
- Checks: lint, typecheck, 155 tests, validate:content (0 errors, 23 pre-existing warnings), build, e2e (238 checks) all green.
- Next: D2 home page (next Saturday), after styling Sunday's first learning-design element if needed.
- Stop reason: one slice per run (D1 merged).
- Counts: roles 14 · competencies 130 · units 728 · items 1420 · resources 843

## 2026-12-05 (weekly review #4) — QA fixes in legal-foundations-sources-of-law

- Report in `docs/WEEKLY.md`. Item fixes (en+de): `lf-p-conflict` (Art. 72(3) GG exception; new distractor; source gesetze-im-internet.de), `lf-p-directive` (2 strawman distractors replaced), `lf-a-caselaw` (§ 31 BVerfGG hedge). Quality agent: keep these when finishing row 1.
- Next: quality agent finishes row 1, then rows 2–3 (Sat 20:07).
- Counts: roles 14 · competencies 130 · units 728 · items 1420 · resources 843

## 2026-12-04 (owner session, 21:00) — web access fixed for scheduled agents

- Cause of the quality agent's "no web access": WebFetch accepts only URLs that a WebSearch (or a fetched page) returned in the same run; hand-built API URLs and URLs copied from repo files are refused (`PROVENANCE_REQUIRED`). Tested and confirmed.
- Fix: search-then-fetch rule in `docs/SOURCES.md` §0, CLAUDE.md §10.9 and the quality, learning-design and design prompts (repo and live tasks). Paper, retraction and video checks no longer use APIs.
- Next: the quality agent finishes row 1 (`legal-foundations-sources-of-law`, fact-check and research) on Saturday 20:07; the 22:07 fallback tonight stops at the retry guard as intended.
- Counts unchanged: 14 roles, 130 competencies, 728 units, 1420 items, 843 resources.

## 2026-12-04 (quality agent, Fri evening) — partial slice: legal-foundations-sources-of-law; stopped (no web access)

**Done**
- `legal-foundations-sources-of-law` (en/de, 3 units, 9 items), editorial and item work only, no new facts:
  - #136: removed the "no section numbers, deadlines or amounts" sentence and the duplicate disclaimer in the takeaways; one short "education, not legal advice" note stays.
  - #57: Wikipedia narration rewritten in the teaching voice.
  - de foundation: a regulation is "anzuwenden", not "umzusetzen" (matches en and the cited EU portal).
  - 6 items reworked: plausible misconceptions instead of absurd distractors; the three advanced items are now review/judgement scenarios; explanations say why each wrong option is wrong; 0 validator warnings for this competency.
- Ledger row 1 stays `open` (partial). No human-review entry yet: no claims were added.

**Stop reason:** the fact-check and research steps of §14 need web pages, and none could be read in this unattended run: WebFetch needs an approval nobody can give (PROVENANCE_REQUIRED), the shell proxy refuses eur-lex.europa.eu, gesetze-im-internet.de and api.crossref.org, and WebSearch returns titles and links only. Without reading the official texts no article numbers (#136 point 1), licences, retractions or videos can be confirmed, so the run stopped after one partial slice instead of spending usage on work it cannot finish. Logged in `docs/BLOCKERS.md`.

**Next:** once web access works, finish row 1 (fact-check against TFEU Art. 288/267, GG Art. 20/31/80, BGB § 134, BVerfGG § 31; research base; knowledge note; human-review entry), then rows 2–3.

**Counts:** roles 14 · competencies 130 · units 728 · items 1420 · resources 843

## 2026-12-04 (owner session) — four agents set up, e2e runner fixed

**Done**
- Agents and their scheduled tasks (Europe/Berlin):
  - quality agent (§14), Mon–Sat 20:07, fallback 22:07;
  - learning-design agent (§15), Sun 02:07, fallback 04:07;
  - design agent (§16), Sat 02:37, fallback 04:37 (after the weekly review);
  - weekly review (§13), Sat 02:07;
  - builder, Sundays only per §14. Its schedule still fires daily; it stops itself on other days.
  - Quality, learning-design and design agents run on sonnet; the weekly review on opus.
- Playbooks:
  - `docs/LEARNING-DESIGN.md`: evidence base and backlog L1–L12;
  - `docs/DESIGN.md`: evidence, brief and backlog D1–D10;
  - `docs/SOURCES.md`: research base with open-access papers, videos (link only) and the source catalogue;
  - `docs/knowledge/` for knowledge notes.
- Schema: `paper`/`report`, `doi`, `year`, `studyType`, new licence ids. The validator enforces link-only videos.
- e2e runner works in agent sessions (system Chrome fallback, self-starting preview).
- Roadmap phases are now owned by their agents.
- #137 (fixed in #140) and #138 (quality agent now scheduled) are closed.

**Known risk:** runs fail when the Pro plan's 5-hour or weekly limit is exhausted at start time; fallback firings with a retry guard (CLAUDE.md §11) now catch the 5-hour case. The builder failed this way on 12, 14 and 19 Nov and on 1 Dec ("monthly spend limit" on extra usage, deliberately left low). A missed run is not retried.

**Next:** quality agent starts with Legal & Compliance (`legal-foundations-sources-of-law`; also covers #136). Design D1 on Saturday 5 Dec (02:37), learning-design L1 on Sunday 6 Dec (02:07).

**Counts:** roles 14 · competencies 130 · units 728 · items 1420 · resources 843

## 2026-11-29 — QA #137 fixed (focus before paint, e2e without retries)

**Done**
- Focus effects in QuizItemView/Onboarding/MasteryCheck now `useLayoutEffect`; unit e2e uses deterministic waits, no retries, 4x CPU throttling (3 repeated runs and full `npm run e2e` green). Decision logged.

**Next:** #136 (legal units withhold verifiable facts) belongs to the quality agent; #138 is an owner issue (quality agent schedule). Roadmap has no open builder tasks (Phase 5 owner-gated). Counts unchanged: 14 roles · 130 competencies · 728 units · 1420 items · 843 resources.

## 2026-11-26 — QA nit #107; no open roadmap tasks left

**Done**
- Removed authoring-process sentences ("could not be checked for this course") from 9 units (consumer-rights-basics, email-marketing-automation, en+de); replaced by neutral hedges ("national law adds details; ask legal counsel"). Fixes #107 (item stems that quote sources remain, to be changed when next edited). All checks green.

**Stopped because:** nothing actionable left. Roadmap open items are Phase 5 (owner-gated, needs privacy update) and Maintenance (no licenses older than 180 days; no weak-explanation list defined). Open `qa` nits: #57.

## 2026-11-25 (o) — Dependency updates, roadmap tidy

**Done**
- Minor/patch updates in the lockfile (astro 7.4.13, @astrojs/mdx 8.1.6, @astrojs/preact 6.1.6, supabase-js 2.119.2, vitest 5.1.2, eslint 10.15, typescript-eslint 8.74, @types/node). TypeScript 7 (major) deliberately not taken; needs its own decision. lint/typecheck/test/validate/build green locally.
- Ticked the German answer-length-cue task: `validate:content` shows no `(de)` warnings.

**Next:** remaining Phase 6 items (license re-verification when resources reach 180 days, weakest-explanation items, en/de wording quality); Phase 5 is optional and needs a privacy-policy update first; open `qa` nits #57, #107.

## 2026-11-25 (n) — People Leadership complete and published; Phase 4 content done; run summary

**Done**
- meetings-decision-making and leading-change (foundation, practitioner): 4 units per language (en+de, `ai-draft`), 12 items, 18 new link-only resources (verified 2026-11-25). Quality pass: every role competency has a non-Wikipedia and a German resource (delegation-accountability got OpenStax PoM 10.1, only a partial fit and not yet linked from a unit). People Leadership set to `status: published`; FRAMEWORK.md regenerated. Validator 0 errors/0 warnings; all checks green.
- This run (PRs #119-#131): Software Development finished + published; Controlling, Legal & Compliance and People Leadership built from framework to published; e2e hardening (catalog level-filter count waits for re-render; unit e2e retries keyboard navigation to the dashboard link).
- All 13 roles of CLAUDE.md §4.3 now have a framework and published content.

**Reviewer to-dos:** "decision log" / "write your view down before speaking" tips are common practice, not sourced; async vs sync cited to the Wikipedia computer-mediated-communication section; Wikipedia "Change management" has an LLM-text maintenance banner (only model descriptions cited); works-council paragraph topic level only; link OpenStax PoM 10.1 from the delegation unit or drop it; German wording not human-reviewed; all legal/leadership claims still `ai-draft`.

**Counts:** roles 14 role files · competencies 130 · units 728 (364 per language) · items 1420 · resources 843

**Next:** Phase 4 follow-ups and Phase 6 maintenance items in ROADMAP (German answer-length cue rewrite batches #105/#106, license re-verification, weakest-explanation items, dependency updates); open `qa` nits #57, #107; Phase 5 stays paused/owner-gated.

## 2026-11-25 (m) — People Leadership content batch 2

**Done**
- one-to-one-coaching, team-building-psychological-safety, motivation-engagement-wellbeing (3 levels each): 9 units per language (en+de, `ai-draft`), 18 items, 23 new link-only resources (Wikipedia en/de + four OpenStax Organizational Behavior chapters, NC-SA link-only); 13 existing resources re-tagged. Role stays `draft`. All checks green.
- Also this evening: e2e hardening in #130 (retrying keyboard navigation to the dashboard link in unit.e2e; the step failed on two different PRs).

**Reviewer to-dos:** OpenStax chapters verified by URL/keyword only; Edmondson, Tuckman (1965, Adjourning, "50%" conflict-stage remark) and burnout/WHO wording come from Wikipedia articles, not primary sources; lead-behaviour lists are practical suggestions, not research results; Germany/EU employer-duty lines (Arbeitszeitgesetz, Arbeitsschutz, psychische Belastung) must stay topic level; German Mitarbeitergespräch and Gruppennorm articles carry quality/neutrality banners; no German non-Wikipedia source; German wording not human-reviewed.

**Next:** People Leadership batch 3 (meetings-decision-making, leading-change), publish, quality pass.

## 2026-11-25 (l) — People Leadership content batch 1

**Done**
- leadership-fundamentals-role-transition, delegation-accountability, goal-setting-team-planning (3 levels each): 9 units per language (en+de, `ai-draft`), 18 items, 22 new link-only resources (Wikipedia en/de + OpenStax Principles of Management 13.1, NC-SA link-only); 10 existing resources re-tagged. Role stays `draft`. All checks green.

**Reviewer to-dos:** Wikipedia API rate-limited, so German articles (situatives Führen, Delegation, Mikromanagement, RACI-Matrix, Rollenkonflikt) and English SMART/goal-setting/time-management pages not read in full; OpenStax 13.1 cited from summary only; the 1-5 delegation "freedom ladder" and reverse-delegation definition are original wording, not sourced; some distractors lengthened (slightly wordy); delegation-accountability has Wikipedia sources only; no German non-Wikipedia source; German wording not human-reviewed.

**Next:** People Leadership batch 2 (one-to-one-coaching, team-building-psychological-safety, motivation-engagement-wellbeing).

## 2026-11-25 (k) — People Leadership framework

**Done**
- Role `people-leadership` (status `draft`): 12 role competencies (4 reused: performance-feedback, employee-relations-conflict, employment-law-basics, diversity-inclusion; 8 new with en/de texts and ESCO refs from the ESCO API) + 6 core. FRAMEWORK.md regenerated. All checks green.

**Notes:** the 12-competency cap left out recruitment-selection, onboarding-offboarding and health-safety-wellbeing (wellbeing folded into motivation-engagement-wellbeing; logged in DECISIONS.md). Labour-law/works-council basics represented by employment-law-basics.

**Next:** People Leadership content batches 1-3, publish, quality pass. This is the last Phase 4 role.

## 2026-11-25 (j) — Legal & Compliance complete and published

**Done**
- regulatory-monitoring-legal-research (3 levels), ai-regulation-digital-law and legal-operations-documentation (foundation, practitioner): 7 units per language (en+de, `ai-draft`, "not legal advice" note), 18 items, 26 new link-only resources (verified 2026-11-25). Legal & Compliance set to `status: published`; FRAMEWORK.md regenerated. Validator 0 errors/0 warnings; all checks green.
- AI Act risk tiers named only as read on the Commission AI Act page; DSA/DMA described as on the Commission DSA page; no article numbers, deadlines, fines.
- Earlier in this run: Software Development finished and published (#119, #120), Controlling framework + content + publish (#121-#124), Legal & Compliance framework + batches 1-2 (#125-#127), plus an e2e race fix in #123.

**Reviewer to-dos:** check AI Act/DSA wording against live Commission pages; "legal hold" mention and BSI IT-Grundschutz reference in legal-operations-documentation-practitioner; all legal concept-level claims from batches 1-3 need a human/legal review before `reviewed`; German wording not human-reviewed.

**Gaps:** German non-Wikipedia resources missing for compliance-management-governance, anti-corruption-whistleblower-protection, employment-law-basics, intellectual-property-copyright-basics, risk-issue-management, internal-controls-audit, legal-operations-documentation and some core competencies (German federal domains unreachable through the proxy; they have German Wikipedia only).

**Counts:** roles 12 (0 draft) · competencies 122 · units 684 · items 1372 · resources 781

**Next:** People Leadership framework (last role of Phase 4), then content batches.

## 2026-11-25 (i) — Legal & Compliance content batch 2

**Done**
- compliance-management-governance (3 levels), anti-corruption-whistleblower-protection (3), intellectual-property-copyright-basics (foundation, practitioner): 8 units per language (en+de, `ai-draft`, "not legal advice" note), 18 items, 30 new link-only resources (HTTP 200, verified 2026-11-25). Role stays `draft`. All checks green.
- Verified from fetched sources: Directive (EU) 2019/1937 at concept level (Commission page), HinSchG has internal/external reporting offices (de.wikipedia), German copyright not transferable / rights of use granted, trade-secret definition. No article numbers, fines, deadlines, case names.

**Reviewer to-dos:** patent/trade mark/design descriptions, CC condition summaries, "copyright exceptions narrow in DE/EU", facilitation-payment wording, three-lines wording (en.wikipedia only); gesetze-im-internet.de, bundesjustizamt.de, wipo.int, dpma.de unreachable, so German sources are Wikipedia only and non-Wikipedia ones are English; German wording not human-reviewed.

**Counts:** roles 12 (1 draft) · competencies 122 · units 670 · items 1354 · resources 755

**Next:** Legal & Compliance batch 3 (regulatory-monitoring-legal-research, ai-regulation-digital-law, legal-operations-documentation), publish, quality pass.

## 2026-11-25 (h) — Legal & Compliance content batch 1

**Done**
- legal-foundations-sources-of-law, contract-law-basics, gdpr-data-protection-compliance (3 levels each): 9 units per language (en+de, `ai-draft`, with "education, not legal advice" note), 27 items, 15 new link-only resources (HTTP 200, verified 2026-11-25); 15 existing resources re-tagged. Role stays `draft`. All checks green.

**Reviewer to-dos (legal, concept level only, no article numbers/fines/deadlines):** federal vs state law and EU precedence; six GDPR lawful bases and data subject rights lists; processor contract requirements, DPIA content, breach-handling stages, DPO role; German AGB content-control statements; "changed terms in reply = new offer"; Wikipedia articles not read in full; gesetze-im-internet.de, bfdi.bund.de, EDPB overview unreachable from here (no German statute source for contract law); German wording not human-reviewed.

**Counts:** roles 12 (1 draft) · competencies 122 · units 654 · items 1336 · resources 725

**Next:** Legal & Compliance batch 2 (compliance-management-governance, anti-corruption-whistleblower-protection, intellectual-property-copyright-basics).

## 2026-11-25 (g) — Legal & Compliance framework

**Done**
- Role `legal-compliance` (status `draft`): 12 role competencies (3 reused, 9 new with en/de texts and ESCO refs from the ESCO API) + 6 core. FRAMEWORK.md regenerated. All checks green.

**Notes:** ESCO has no whistleblowing skill, so that competency uses ethics refs; corporate governance/ethics folded into compliance-management-governance; ESCO URIs not re-fetched individually; laws described at topic level only (EU/Germany labelled).

**Next:** Legal & Compliance content batches 1-3, publish, quality pass.

## 2026-11-25 (f) — Controlling complete and published

**Done**
- business-partnering-decision-support (foundation, practitioner): 2 units per language (en+de, `ai-draft`), 9 items, 4 new link-only Wikipedia resources; 6 existing resources re-tagged. Publishing the role made the validator demand an advanced business-intelligence-reporting unit: added (en+de). Controlling set to `status: published`; FRAMEWORK.md regenerated. Validator 0 errors/0 warnings; all checks green.
- Earlier in this run: #119/#120 Software Development batches 3-4 and publish, #121 Controlling framework, #122/#123 Controlling batches 1-2 (incl. an e2e race fix: catalog level-filter count now waits for re-render).

**Reviewer to-dos:** OpenStax bounded-rationality / escalation-of-commitment and Wikipedia conflict-of-interest claims not checked against pages; a few items may still have a uniquely longest correct option in one language (validator silent); only 1 advanced item for business-partnering; cost-accounting, variance-analysis, investment-appraisal, controlling-processes-systems have just 1 non-Wikipedia resource (OpenStax NC links); German wording not human-reviewed; re-tagged resources not re-fetched.

**Counts:** roles 12 (1 draft) · competencies 113 · units 636 · items 1309 · resources 710

**Next:** Legal & Compliance framework (Phase 4).

## 2026-11-25 (e) — Controlling content batch 2

**Done**
- profitability-pricing-analysis and controlling-processes-systems (3 levels each): 6 units per language (en+de, `ai-draft`), 16 items, 22 new link-only resources (HTTP 200, verified 2026-11-25). Role stays `draft`. All checks green.

**Reviewer to-dos:** pages checked by HTTP 200/licence only, not read against the text; GDPR / works-council remark in the advanced processes unit is general, no statute cited; monthly-close calendar days are invented illustrations; textbook formulas (contribution margin, break-even, margin vs markup) should be spot-checked; units/items were generated by a script (not in repo), so check for template-like wording; German wording not human-reviewed.

**Counts:** roles 12 (2 draft) · competencies 113 · units 630 · items 1300 · resources 706

**Next:** Controlling batch 3 (business-partnering-decision-support), publish, quality pass.

## 2026-11-25 (d) — Controlling content batch 1

**Done**
- variance-analysis-performance-management (3 levels) and investment-appraisal-capital-budgeting (foundation, practitioner): 5 units per language (en+de, `ai-draft`), 15 items, 14 new link-only resources (HTTP 200, verified 2026-11-25). Role stays `draft`. All checks green.

**Reviewer to-dos:** textbook definitions only, cited pages not read in full; NPV/payback/IRR example arithmetic and "10.4 % break-even" are invented illustrations; OpenStax 11.5 is CC BY-NC-SA (link only); no non-Wikipedia German source yet; NPV unit has no Germany/EU label for taxes; German wording not human-reviewed.

**Counts:** roles 12 (2 draft) · competencies 113 · units 618 · items 1283 · resources 685

**Next:** Controlling batch 2 (profitability-pricing-analysis, controlling-processes-systems).

## 2026-11-25 (c) — Controlling framework

**Done**
- Role `controlling` (status `draft`): 11 role competencies (6 reused from other roles, 5 new with en/de texts and ESCO refs from the ESCO API) + 6 core. FRAMEWORK.md regenerated. All checks green.

**Notes:** reused `cost-accounting` has prerequisite `bookkeeping-fundamentals`, which is not in the Controlling role (validator accepts it). Some competencies have no foundation target, as in earlier roles.

**Counts:** roles 12 (2 draft) · competencies 113 · units 608 · items 1267 · resources 671

**Next:** Controlling content batches 1-3, publish, quality pass.

## 2026-11-25 (b) — Software Development complete and published

**Done**
- agile-delivery-code-review (3 levels): 6 units (en+de, `ai-draft`), 12 items, 14 link-only resources (HTTP 200, verified 2026-11-25). Quality pass: 3 Wikibooks resources added (CI, relational DB design, web app security); every role competency has a non-Wikipedia and a German resource. Software Development set to `status: published`; FRAMEWORK.md updated. Validator 0 errors/0 warnings; all checks green.

**Reviewer to-dos:** INVEST, user-story template, driver/navigator roles, technical-debt "interest" metaphor from general knowledge; Wikibooks pages confirmed by title/HTTP 200 only; google eng-practices, agilemanifesto.org, scrumguides.org, OWASP unreachable from here (no primary-source links); databases' German non-Wikipedia resource is only the SQL Wikibook; German wording not human-reviewed.

**Next:** Controlling framework (Phase 4).

## 2026-11-25 — Software Development content batch 3

**Done**
- databases-data-modelling-basics (2 levels), secure-coding-basics (3), ci-cd-devops-basics (2): 7 units per language (en+de, `ai-draft`), 21 items, 47 link-only Wikipedia resources (HTTP 200, verified 2026-11-25). Role stays `draft`. All checks green.

**Reviewer to-dos:** written from general knowledge, cited pages not read in full: ACID descriptions, twelve-factor config in env vars, SameSite vs CSRF, blue-green/feature toggles, "merge often, e.g. daily" for CI, invented "5 percent of users" example; German wording not human-reviewed; verify `sources` titles/URLs.

**Next:** Software Development batch 4 (agile-delivery-code-review), then publish and quality pass.

## 2026-11-24 (b) — Software Development content batch 2

**Done**
- software-testing-quality, software-debugging, apis-integration: 9 units per language (en+de, `ai-draft`), 27 items, 36 link-only resources (HTTP 200, verified 2026-11-24). Role stays `draft`. All checks green.

**Reviewer to-dos:** facts rest on cited Wikipedia/Wikibooks plus general knowledge (test double definitions, red-green-refactor, HTTP method idempotency, 401 vs 403, 429/backoff, idempotency keys, observability); MDN unreachable; German resources are de.wikipedia only; German wording not human-reviewed.

**Next:** Software Development batch 3 (databases-data-modelling-basics, secure-coding-basics, ci-cd-devops-basics).

## 2026-11-24 — Software Development content batch 1

**Done**
- programming-fundamentals-problem-solving, version-control-collaboration, software-design-architecture-basics: 18 units (en+de, `ai-draft`), 18 items, 26 new link-only resources (HTTP 200, verified 2026-11-24). Role stays `draft`. Closed QA #106 (fixed by #110). Stale branch `claude/admiring-mayer-dn6uyq` (pre-rewrite history) could not be deleted from here; owner may delete it. All checks green.

**Reviewer to-dos:** unit text paraphrases Wikipedia (layered architecture, trunk-based development, SOLID, microservices, merge vs rebase) without live re-check; git-scm.com, MDN, docs.github.com unreachable from here; no German non-Wikipedia source for version control/design; worked examples invented (labelled); German wording not human-reviewed.

**Next:** Software Development batch 2 (software-testing-quality, software-debugging, apis-integration).

## 2026-11-23 — Software Development framework

**Done**
- Role `software-development` (status `draft`): 10 role-specific competencies + 6 core, en/de texts, ESCO refs (looked up via ESCO API).

**Next:** Software Development content batches 1-3, then publish and quality pass.

## 2026-11-22 (f) — Data & Analytics complete and published; run summary

**Done**
- machine-learning-basics-ai-analytics (foundation+practitioner, en+de, `ai-draft`), 12 items, 3 new link-only resources. Quality pass: all 10 role competencies have a non-Wikipedia and a German resource (storytelling uses an OpenStax NC managerial-communication page, not data-specific). Data & Analytics set to `status: published`; FRAMEWORK.md regenerated. Validator: 0 errors, 0 warnings.
- This run (4 PRs and more): #110 QA #106 resources (#105 closed), #111 e2e job in CI (+ test timing fixes: hydration, selection, focus races on slow runners), #112/#113/#114 Data & Analytics batches 1–3, plus this PR (batch 4 + publish).
- Stopped: all window time not used up, run kept to a sensible slice count; next role is a fresh, larger task.

**Reviewer to-dos:** ML/AI units mention the EU AI Act at topic level only; Google ML Crash Course and Elements of AI unreachable from here; storytelling would benefit from a data-specific open source; German wording not human-reviewed.

**Counts:** roles 10 (0 draft) · competencies 98 · units 552 · items 1180 · resources 538

**Next:** Software Development framework (Phase 4).

## 2026-11-22 (e) — Data & Analytics content batch 3

**Done**
- business-intelligence-reporting (foundation+practitioner), analytical-problem-framing-storytelling and data-governance-privacy-analytics (3 levels): 16 units per language set (8 en + 8 de, `ai-draft`), 36 items, 8 new link-only resources; 11 existing resources re-tagged. Role stays `draft`. lint/typecheck/test/validate/build all green.

**Reviewer to-dos:** two GDPR statements rest on general knowledge, not a fetched source (pseudonymised data remains personal data; anonymisation needs no reasonably likely re-identification) — no article numbers, fines or deadlines used; storytelling has no non-Wikipedia resource beyond reused OpenStax NC pages; Wikipedia pages were confirmed to load, not read in full; German wording/gender-inclusion not human-reviewed.

**Next:** Data & Analytics batch 4 (machine-learning-basics-ai-analytics), publish role, quality pass (storytelling non-Wikipedia resource).

## 2026-11-22 (d) — Data & Analytics content batch 2

**Done**
- sql-data-querying, statistics-fundamentals, data-visualization-dashboards: 18 units (en+de, `ai-draft`), 36 items, 10 new link-only resources (HTTP 200, verified 2026-11-22). Role stays `draft`. Validator: 0 errors. Also in this run: PR #110 (QA #106 resources), #111 (e2e job in CI, plus several e2e timing fixes for slow runners), #112 (batch 1).

**Reviewer to-dos:** non-Wikipedia resources are Wikibooks/OpenStax only (postgresql.org, w3.org unreachable from here); viz has no German non-Wikipedia source; some German distractors lengthened (slightly padded); check invented A/B-test numbers (5,000 visitors, p = 0.36) and German wording ("Datenverantwortliche").

**Counts:** roles 10 (1 draft) · competencies 98 · units 532 · items 1132 · resources 527

**Next:** Data & Analytics batch 3 (business-intelligence-reporting, analytical-problem-framing-storytelling, data-governance-privacy-analytics), then batch 4, publish, quality pass.

## 2026-11-22 (c) — Data & Analytics content batch 1

**Done**
- data-analytics-fundamentals, data-sourcing-collection, data-quality-cleaning: 18 units (en+de, `ai-draft`), 36 items, 10 new link-only resources (`licenseVerifiedOn` 2026-11-22, HTTP 200). Role stays `draft`. Validator: 0 errors, 0 length warnings. Stopped: window end approaching for a full batch / run kept lean.

**Reviewer to-dos:** several facts rest on page intros (Wikipedia data collection/quality/integration; 5 quality dimensions labelled "our own"); German govdata/destatis unreachable, so data.europa.eu used (`free-access`); outlier and data-type statements are general knowledge, not from the linked pages; German wording not human-reviewed.

**Counts:** roles 10 (1 draft) · competencies 98 · units 514 · items 1096 · resources 517

**Next:** Data & Analytics batch 2 (sql-data-querying, statistics-fundamentals, data-visualization-dashboards).

## 2026-11-22 (b) — CI runs the browser e2e suite

**Done**
- `ci.yml`: new `e2e` job (build, install Playwright 1.49.1 with `--no-save`, serve `astro preview`, `npm run e2e`; 10-min timeout). Locally 238 checks pass in ~30 s. Stopped: run kept to two slices (window not exhausted).

**Next:** Data & Analytics content batches 1–3.

## 2026-11-22 — QA #106: non-Wikipedia resources for 8 competencies

**Done**
- 10 new link-only resources (`licenseVerifiedOn: 2026-11-22`, HTTP 200): OpenStax accounting/finance/managerial/OB chapters, EUR-Lex VAT directive 2006/112. it-service-management reuses BSI OPS.1.1.3 (German only; no open ITSM page was reachable). Resource ids added to the en/de units. Validator: 0 errors. Closed #105.
- Stopped after one slice: run kept lean; next slice is CI e2e job.

**Reviewer to-dos:** EUR-Lex page content was not read (bot check); gesetze-im-internet.de unreachable, so tax-basics has no German statute link. Confirm OpenStax license text on the resource notes.

**Counts:** roles 10 (1 draft) · competencies 98 · units 496 · items 1060 · resources 507

**Next:** CI e2e job; Data & Analytics content.

## 2026-11-21 — QA #105: German answer-length cues removed

**Done**
- Rewrote German distractors (de text only, en/flags unchanged) in 24 competencies; `validate:content` shows no `(de)` length warning anymore (0 errors). Roadmap length batches ticked.

**Reviewer to-dos:** skim German wording of lengthened distractors (done by subagents, not human-reviewed).

**Next:** #106 non-Wikipedia resources for 8 published competencies; then Data & Analytics content.

## 2026-11-20 — QA issues closed; Data & Analytics framework

**Done**
- Closed qa issues #53, #54, #55, #56, #58 (already fixed by merged PRs #60–#65). #57 (nit) stays open.
- Role `data-analytics` (status `draft`): 10 role-specific competencies + 6 core, en/de texts, ESCO refs.
- Stale branch `claude/admiring-mayer-dn6uyq` is superseded by merged PRs; owner may delete it.

**Next:** Data & Analytics content batches 1–3, then publish and quality pass.

## 2026-11-18 — Phase 4: Procurement content batch 4 (supply-chain-risk-sustainability), Procurement published; run summary

**Done**
- 4 unit files (2 en + 2 de, `status: ai-draft`, foundation and practitioner = required levels), invented example labelled (arithmetic: 36,000 € × 4 % = 1,440 €; 3 days × 30,000 € = 90,000 €). 12 items (4 per level, 5 multi).
- 4 new link-only resources (`licenseVerifiedOn: 2026-11-18`, HTTP 200): Wikipedia supply chain risk management (en) and Lieferkettensorgfaltspflichtengesetz (de) (CC BY-SA); EUR-Lex Directive (EU) 2024/1760 en/de (free-access). ESCO refs added: corporate social responsibility, supply chain management; strategic-sourcing got "analyse supply chain strategies" (fits reasonably, not exactly), which clears the earlier warning.
- Quality pass: every Procurement competency has a non-Wikipedia and a German-language resource. Procurement & Supply Chain set to `status: published`; `docs/FRAMEWORK.md` regenerated. Validator: 0 errors, 0 warnings.
- Run summary (this evening): Marketing (batches 3-4) and Customer Service (framework + 4 batches) and Project Management (framework + 4 batches) and Procurement (framework + 4 batches) done and published; 14 PRs merged. Older open QA issues #53/#55/#56/#57 were not re-worked (#54, #58 already fixed by PRs #60/#61); #56 (Wikipedia-heavy resources) still applies, since gesetze-im-internet.de, BME and similar German sites are often unreachable from this environment.

**Reviewer to-dos**
- Legal wording rests on the Wikipedia LkSG article and only the title/status line of Directive 2024/1760; units state that the laws exist, that scope has been changing, and to ask Legal/Compliance, with no thresholds or duties. Confirm that is acceptable; add a primary LkSG link when reachable.
- Check practitioner example arithmetic; deliberately long distractors' wording; German wording of the 2 DE units.

**Counts:** roles 9 (0 draft) · competencies 88 · units 496 · items 1060 · resources 497

**Next:** Data & Analytics role framework (Phase 4).

## 2026-11-18 — Phase 4: Procurement content batch 3 (inventory-warehouse-management, logistics-transport-planning, supply-chain-planning-demand)

**Done**
- 14 unit files (7 en + 7 de, `status: ai-draft`): inventory at all three levels, logistics and planning at foundation/practitioner (role targets). Formulas, checklists and thresholds labelled "our own"; EOQ described in words only; Incoterms named at topic level; examples invented and labelled.
- 36 items (12 per competency, 4 per level, 1-2 multi per level).
- 19 new link-only resources (`licenseVerifiedOn: 2026-11-18`, HTTP 200): 13 Wikipedia (en/de, CC BY-SA), OpenStax Introduction to Business 10.4, and HGB §240 and §407 on gesetze-im-internet.de (`free-access`, licence terms not assessed). 5 existing resources re-tagged.
- Role stays `status: draft`; the missing-ESCO warning on strategic-sourcing remains.

**Reviewer to-dos**
- Facts rest on page intros: Incoterms, bill of lading, EOQ, S&OP (en Wikipedia). The bullwhip "price fluctuations" cause comes from a truncated passage on the German page and its wording was inferred.
- German Meldebestand/Sicherheitsbestand/Lagerhaltung pages have a redundancy banner and were not used.
- Supply-chain planning has no German non-Wikipedia source; 3 EN-only distractors were padded to defeat the longest-option check; German wording of the 7 DE units.

**Counts:** roles 9 (1 draft) · competencies 88 · units 492 · items 1048 · resources 493

**Next:** Procurement content: supply-chain-risk-sustainability; then publish and quality pass.

## 2026-11-18 — Phase 4: Procurement content batch 2 (tendering-rfx-contracting, negotiation-supplier-relationships, purchase-order-invoice-management)

**Done**
- 16 unit files (8 en + 8 de, `status: ai-draft`): tendering at foundation/practitioner, negotiation and PO/invoice at all three levels (role targets). Own methods (three-way match, tolerance/KPI/escalation rules) labelled "our own"; examples and figures (incl. 6% interest rate) invented and labelled; arithmetic hand-checked. No thresholds or section numbers in the units.
- 36 items (12 per competency, 4 per level, 3 multi each); longest-option check clean.
- 14 new link-only resources (`licenseVerifiedOn: 2026-11-18`, HTTP 200): 11 Wikipedia (en RFP, en Tendering, 9 de; CC BY-SA), EUR-Lex Directive 2014/24/EU en/de (free-access), OpenStax Organizational Behavior 14.3 and Financial Accounting 8.2 (CC BY-NC-SA). 14 existing resources re-tagged (plus one unrequested tag on an internal-controls resource).
- Role stays `status: draft`; the missing-ESCO warning on strategic-sourcing remains.

**Reviewer to-dos**
- German EUR-Lex text: only the most-economically-advantageous-tender recital checked in German; equal treatment, procedure choice, life-cycle costing rest on the English text.
- Own methods with no source read: three-way match definition, tolerance, KPI and escalation rules. Check against pages: Harvard principles/BATNA (de), OpenStax OB 14.3/14.4, Skonto and Zahlungsbedingungen wording, Bestellung as an offer, Kaufvertrag formfree (intros only read).
- Judgement items: tr-a-keep, tr-a-tie. German wording of the 8 DE units.
- OpenStax Business Law contract chapters are US-law only and were skipped.

**Counts:** roles 9 (1 draft) · competencies 88 · units 478 · items 1012 · resources 474

**Next:** Procurement content: inventory-warehouse-management, logistics-transport-planning, supply-chain-planning-demand.

## 2026-11-18 — Phase 4: Procurement content batch 1 (procurement-fundamentals-p2p, strategic-sourcing-category-management, supplier-selection-evaluation)

**Done**
- 18 unit files (9 en + 9 de, `status: ai-draft`), all three levels. Own methods (seven-step purchase-to-pay cycle, three-way match, invoice-exception rules, ABC limits, scorecard KPI definitions, escalation ladder) labelled "our own"; examples invented and labelled, arithmetic hand-checked.
- 36 items (12 per competency, 4 per level, 3 multi each); correct option uniquely longest in at most 4 of 9 singles.
- 12 new link-only resources (`licenseVerifiedOn: 2026-11-18`, HTTP 200): 10 Wikipedia (CC BY-SA; 7 German), OpenStax Introduction to Business 12.4 (CC BY) and Managerial Accounting 10.3 (CC BY-NC-SA). 5 existing resources re-tagged.
- Role stays `status: draft`. No fitting verified ESCO skill for strategic-sourcing-category-management, so that validator warning remains.

**Reviewer to-dos**
- Check against sources: direct/indirect spend (en Procurement); Kraljič four fields (de page reads like machine translation); de Lieferantenbewertung criteria and ppm; B2B buying stages and rebuy types; make-or-buy factors. No source was read for three-way matching.
- Supplier advanced unit mentions the Lieferkettensorgfaltspflichtengesetz and says to ask legal counsel. German wording of the 9 DE units.
- BME, BMWK and gesetze-im-internet were unreachable, so German-language resources are de.Wikipedia only (see QA #56).

**Counts:** roles 9 (1 draft) · competencies 88 · units 462 · items 976 · resources 462

**Next:** Procurement content: tendering-rfx-contracting, negotiation-supplier-relationships, purchase-order-invoice-management.

## 2026-11-18 — Phase 4: Procurement & Supply Chain framework (draft, no content yet)

**Done**
- `src/content/roles/procurement-supply-chain.yaml` (`status: draft`, en/de) with 10 role competencies plus the 6 core-track ones; 10 new competency files (en/de, `track: role`, acyclic prerequisites on existing ids). Negotiation does not reuse the sales-only objection-handling competency.
- 18 ESCO refs verified against the ESCO API (HTTP 200, label equals stored label); `strategic-sourcing-category-management` has no ESCO ref (no fitting skill found), which gives one validator warning. EU public procurement, Incoterms and supply-chain due diligence are at topic level only.
- `docs/FRAMEWORK.md` regenerated; decision logged. lint, typecheck, tests, validate:content (0 errors; draft-role and missing-ESCO warnings) and build pass.

**Counts:** roles 9 (1 draft) · competencies 88 · units 444 · items 940 · resources 450

**Next:** Procurement content in batches of 3 competencies, then publish.

## 2026-11-18 — Phase 4: Project Management content batch 4 (project-closure-lessons-learned), Project Management published

**Done**
- 4 unit files (2 en + 2 de, `status: ai-draft`, foundation and practitioner = required levels); own methods (90-minute agenda, "five questions", ERP example) labelled/invented. 12 items (4 per level, 3 multi).
- 5 new link-only resources (`licenseVerifiedOn: 2026-11-18`, HTTP 200): en/de Wikipedia Lessons learned, en After-action review, de Projektabschluss (CC BY-SA), Wikibooks PMBOK Integration Management (CC BY-SA, linked only).
- Quality pass: every Project Management competency has a non-Wikipedia and a German-language resource. Project Management set to `status: published`; `docs/FRAMEWORK.md` regenerated. Validator: 0 errors, 0 warnings.
- Open QA issues #53/#55/#56/#57 (older, broad) were not re-worked this run; #54 and #58 were already fixed by merged PRs.

**Reviewer to-dos**
- Check against `sources[]`: NASA/OECD lesson definitions, after-action review points (intended vs actual, no blame), de Projektabschluss steps.
- The only non-Wikipedia source for closure is a 2018 PMBOK-vocabulary Wikibooks page (OpenStax has no closure page). Item `pcl-a-timing` is judgement. German wording of the 2 DE units; en distractors were adjusted for the length check.

**Counts:** roles 8 (0 draft) · competencies 78 · units 444 · items 940 · resources 450

**Next:** Procurement & Supply Chain role framework (Phase 4).

## 2026-11-18 — Phase 4: Project Management content batch 3 (resource-team-coordination, agile-hybrid-delivery, quality-change-management)

**Done**
- 14 unit files (7 en + 7 de, `status: ai-draft`): team coordination at all three levels, agile and quality at foundation/practitioner (role targets). Own methods labelled "our own"; examples invented and labelled.
- 36 items (12 per competency, 4 per level, multi mixed in); longest-option check clean.
- 16 new link-only resources (`licenseVerifiedOn: 2026-11-18`, HTTP 200): 5 OpenStax pages (4 CC BY-NC-SA, Introduction to Business 10.6 CC BY) and 11 Wikipedia (en/de). 3 existing resources re-tagged. Pages with maintenance banners or disambiguation were dropped.
- Role stays `status: draft`.

**Reviewer to-dos**
- Check facts against `sources[]`: Tuckman stages and regression, resource leveling, Scrum sprint rules, QA vs QC, six-step change control, change requests in contracts, OpenStax 17.8.
- Item `ahd-a-lead` (eight-week lead time) and the quality "late inspection" explanation are own reasoning. Only the introductions of the Wikipedia articles were read.
- agilemanifesto.org and scrumguides.org were unreachable, so neither is cited; no non-Wikipedia agile source except OpenStax 17.8 as background.
- German wording of the 7 DE units.

**Counts:** roles 8 (1 draft) · competencies 78 · units 440 · items 928 · resources 445

**Next:** Project Management content: project-closure-lessons-learned; then publish and quality pass.

## 2026-11-18 — Phase 4: Project Management content batch 2 (project-budget-cost-control, risk-issue-management, stakeholder-management-communication)

**Done**
- 16 unit files (8 en + 8 de, `status: ai-draft`): budget at foundation/practitioner, risk and stakeholder at all three levels. Methodology-neutral; own methods labelled "our own"; examples invented and labelled; CV/SV/CPI formulas and figures are our own and hand-checked.
- 36 items (12 per competency, 3 multi per file); the longest-option check is clean.
- 15 new link-only resources (`licenseVerifiedOn: 2026-11-18`, HTTP 200): 6 OpenStax CC BY-NC-SA pages (Managerial Accounting 7.1, 7.5; Principles of Management 2.4, 16.1; Organizational Behavior 14.4; Business Ethics 3.2) and 9 Wikipedia pages (6 German). 4 existing resources re-tagged.
- Role stays `status: draft`.

**Reviewer to-dos**
- DIN 69901 wording and earned-value terms against de.wikipedia Projektcontrolling; risk-register facts (NCVO impact-weighting remark, Toyota criticism) from Wikipedia only; stakeholder salience types from en.wikipedia (German terms "schlafend", "fordernd", "nachrangig").
- No primary standard (ISO 31000, DIN 69901) was read; OpenStax pages are general and only partly read (OB 14.4 up to the influence stage).
- Judgement items: pbc-a-sunk, pbc-a-favourable, rim-a-aggregate, rim-a-commit, smc-a-claims, smc-a-culture. German wording of the 8 DE units.

**Counts:** roles 8 (1 draft) · competencies 78 · units 426 · items 892 · resources 429

**Next:** Project Management content: resource-team-coordination, agile-hybrid-delivery, quality-change-management.

## 2026-11-18 — Phase 4: Project Management content batch 1 (project-initiation-business-case, scope-requirements-management, work-breakdown-scheduling)

**Done**
- 18 unit files (9 en + 9 de, `status: ai-draft`), all three levels; methodology-neutral, own methods (one-page business case, feasibility checks, requirement format, change-request steps, buffer and re-plan rules, one-to-two-week work-package size) labelled "our own"; all figures in examples invented and labelled.
- 36 items (12 per competency, 4 per level, 6 multi-select in total per file at most; correct option uniquely longest in at most 4 of 9 singles).
- 22 new link-only resources (`licenseVerifiedOn: 2026-11-18`, HTTP 200): 17 Wikipedia (12 German, CC BY-SA), OpenStax Principles of Management 17.2 and 17.4 (CC BY-NC-SA), 2 Wikibooks PMBOK Scope/Time pages (CC BY-SA, linked only, nothing copied).
- Role stays `status: draft`.

**Reviewer to-dos**
- Spot-check: PERT "late 1950s" origin, Bundeshaushaltsordnung §7 mention, MoSCoW "Won't have" wording.
- OpenStax has no project-management chapter, so it only supports the initiation units; German resources are all de.Wikipedia (CIO Bund, German Wikibooks, OpenLearn unreachable). Preferred open sources are thin here (see QA #56).
- German wording of the 9 DE units; en distractors were lengthened to satisfy the length validator.

**Counts:** roles 8 (1 draft) · competencies 78 · units 410 · items 856 · resources 414

**Next:** Project Management content: project-budget-cost-control, risk-issue-management, stakeholder-management-communication.

## 2026-11-18 — Phase 4: Project Management framework (draft, no content yet)

**Done**
- `src/content/roles/project-management.yaml` (`status: draft`, en/de) with 10 role competencies plus the 6 core-track ones; 10 new competency files (en/de, `track: role`, acyclic prerequisites chaining from `self-organisation-project-basics`). Descriptions are original and methodology-neutral (no PMBOK/PRINCE2 text).
- 16 ESCO refs verified against the ESCO API (HTTP 200, label equals stored label); no DigComp refs.
- `docs/FRAMEWORK.md` regenerated; decision logged. lint, typecheck, tests, validate:content (0 errors; draft-role warning) and build pass.

**Counts:** roles 8 (1 draft) · competencies 78 · units 392 · items 820 · resources 392

**Next:** Project Management content in batches of 3 competencies, then publish.

## 2026-11-18 — Phase 4: Customer Service content batch 4 (consumer-rights-basics), Customer Service published

**Done**
- 4 unit files (2 en + 2 de, `status: ai-draft`, foundation and practitioner = the required levels), EU/Germany labelled, topic level; invented example labelled. 12 items (4 per level, 3 multi).
- 4 new link-only EUR-Lex resources (free-access, `licenseVerifiedOn: 2026-11-18`, HTTP 200): Consumer Rights Directive 2011/83/EU and Directive (EU) 2019/771, en and de.
- Quality pass: every Customer Service competency has a non-Wikipedia and a German-language resource; Customer Service set to `status: published`; `docs/FRAMEWORK.md` regenerated. Validator: 0 errors, 0 warnings.
- Open QA issues #53/#55/#56/#57 (older, broad) were not re-worked this run; #54 and #58 were already fixed by merged PRs.

**Reviewer to-dos**
- Check units against EUR-Lex: CRD Art. 6(1), 9-14, 16; Directive 2019/771 Art. 2, 3, 10-14, 17 (13(4)(c) was cut off in reading, so only (a) and (b) are cited).
- "Gewährleistung"/"Garantie" are labelled as German terms; the directives say "Vertragswidrigkeit"/"gewerbliche Garantie".
- gesetze-im-internet.de unreachable: units give no BGB sections or national deadlines and say "ask legal counsel". UCPD not cited.
- Judgement items: crb-a-late, crb-a-old, crb-a-ad. German wording of the DE units.

**Counts:** roles 7 (0 draft) · competencies 68 · units 392 · items 820 · resources 392

**Next:** Project Management role framework (Phase 4).

## 2026-11-18 — Phase 4: Customer Service content batch 3 (service-level-quality-management, customer-data-privacy-service, customer-retention-feedback-voc)

**Done**
- 14 unit files (7 en + 7 de, `status: ai-draft`): SLQM and retention at foundation/practitioner, privacy at all three levels (role targets). Own methods (first-contact resolution definition, scorecard and coaching, five-fact breach note, proportionate identity checks, theme tagging, insight note) labelled "our own"; examples invented and labelled.
- 36 items (12 per competency, 3 multi each).
- 4 new link-only resources (`licenseVerifiedOn: 2026-11-18`, HTTP 200): OpenStax Marketing 2.4 (CC BY-NC-SA), en/de Wikipedia Net Promoter Score (CC BY-SA), EUR-Lex GDPR German text (free-access). 13 existing resources re-tagged.
- Role stays `status: draft`. Privacy units at topic level (GDPR Art. 5, 12, 15, 17, 21, 25, 28, 33, 34) and point to the data protection officer; national rules and call-recording legality are left to the DPO.

**Reviewer to-dos**
- GDPR: Art. 5(1) and Art. 12 checked against EUR-Lex; Art. 25, 28, 34 read only briefly.
- NPS definition (promoters 9-10, detractors 0-6) rests on Wikipedia (citation-needed tags, no banner).
- German wording and gender-inclusive phrasing of the 7 DE units; check "our own" methods read as such.

**Counts:** roles 7 (1 draft) · competencies 68 · units 388 · items 808 · resources 388

**Next:** Customer Service content: consumer-rights-basics; then publish and quality pass.

## 2026-11-18 — Phase 4: Customer Service content batch 2 (complaint-handling-de-escalation, omnichannel-support, ticketing-knowledge-base)

**Done**
- 18 unit files (9 en + 9 de, `status: ai-draft`), all three levels; own methods (4-step reply, 3-part reply, channel routing criteria, ticket fields/statuses, 4-line case notes, article template, knowledge lifecycle) labelled "our own". Customer-facing example dialogues use "Sie" deliberately (company voice).
- 36 items (12 per competency, 3 multi each); correct option uniquely longest in at most 4 of 9 singles.
- 4 new link-only resources (`licenseVerifiedOn: 2026-11-18`, HTTP 200): de.wikipedia Beschwerdemanagement, Callcenter, Netiquette, Frequently Asked Questions (CC BY-SA). Existing OpenStax 1.6/11.3/13.2/16.2 and Wikipedia Deeskalation, SLA, Customer support re-tagged.
- Role stays `status: draft`. Legal points topic-level only.

**Reviewer to-dos**
- Check: complaint-management process and ISO 10002 mention; de-escalation techniques and conflict styles; Callcenter definitions; netiquette; FAQ origin; SLA contents; OpenStax CRM/social statements.
- Ticket fields, statuses and the omnichannel definition are own/common practice (Wikipedia pages with maintenance banners were skipped). Escalation thresholds rest on en Customer support ("needs citations" banner). Response-time targets in examples are invented.
- Judgement items: chd-a-goodwill, chd-a-escalate, oc-a-route, oc-a-staff, tkb-a-lifecycle, tkb-a-gaming. German wording of the 9 DE units.

**Counts:** roles 7 (1 draft) · competencies 68 · units 374 · items 772 · resources 384

**Next:** Customer Service content: service-level-quality-management, customer-data-privacy-service, customer-retention-feedback-voc.

## 2026-11-18 — Phase 4: Customer Service content batch 1 (fundamentals, communication-empathy, needs-problem-solving)

**Done**
- 18 unit files (9 en + 9 de, `status: ai-draft`), all three levels; own methods (first-contact resolution definition, 4 habits, 5-step cycle, handover template, empowerment limits, follow-up) labelled "our own". Identical headings/list counts en/de.
- 36 items (12 per competency, 3 multi each).
- 9 new link-only resources (`licenseVerifiedOn: 2026-11-18`, HTTP 200): OpenStax Marketing 11.2, 11.3, 13.2 (CC BY-NC-SA); en Customer service; de Kundendienst, Kundenzufriedenheit, Vier-Seiten-Modell, Problemlösen (CC BY-SA). Four existing Wikipedia resources re-tagged. Every competency has an OpenStax and a German-language resource.
- Customer Service stays `status: draft`. No legal sources used ("ask legal counsel").

**Reviewer to-dos**
- OpenStax 11.2 (service-profit chain, empowerment, services triangle), 11.3 (five gaps, RATER), 13.2 (communication, noise, feedback).
- Wikipedia-only claims: Rogers' attitudes, echo vs paraphrase, four sides of a message, problem-solving gap; "escalation at defined thresholds" seen only as a search snippet of en Customer_support.
- German RATER terms ("Souveränität", "Reaktionsfähigkeit") are own translations; German wording of the 9 DE units.
- Judgement items: csf-a-empower, csf-a-causes, cce-a-first, cce-a-close, cnp-a-limit, cnp-a-goodwill.

**Counts:** roles 7 (1 draft) · competencies 68 · units 356 · items 736 · resources 380

**Next:** Customer Service content: complaint-handling-de-escalation, omnichannel-support, ticketing-knowledge-base.

## 2026-11-18 — Phase 4: Customer Service framework (draft, no content yet)

**Done**
- `src/content/roles/customer-service.yaml` (`status: draft`, en/de) with 10 role competencies plus the 6 core-track ones; 10 new competency files (en/de, `track: role`, acyclic prerequisites on existing ids). `active-listening-empathy` merged into `customer-communication-empathy` (overlap with core communication-collaboration).
- 19 ESCO refs verified against the ESCO API (HTTP 200, label equals stored label); no DigComp refs. Privacy and consumer-rights competencies are labelled EU/Germany, topic level only.
- `docs/FRAMEWORK.md` regenerated. lint, typecheck, tests, validate:content (0 errors; draft-role warning) and build pass.

**Counts:** roles 7 (1 draft) · competencies 68 · units 338 · items 700 · resources 372

**Next:** Customer Service content in batches of 3 competencies, then publish.

## 2026-11-18 — Phase 4: Marketing content batch 4 (marketing-analytics-attribution), Marketing published

**Done**
- 6 unit files (3 en + 3 de, `status: ai-draft`): KPIs vs vanity metrics, funnel/conversion, attribution models and limits, holdout/incrementality (own method, labelled), consent-aware measurement at topic level. 12 items (4 per level, 3 multi).
- 2 new resources (link-only, `licenseVerifiedOn: 2026-11-18`, HTTP 200): EDPB Guidelines 05/2020 on consent (German PDF, free-access), de.wikipedia Konversion (Marketing). OpenStax 16.3 and GDPR re-tagged.
- Quality pass: every Marketing competency has a non-Wikipedia and a German-language resource. Marketing set to `status: published`; `docs/FRAMEWORK.md` regenerated. Validator: 0 errors, 0 warnings.
- Subagent saw one unexplained test failure on a first chained run, then 109/109 on four reruns (possibly flaky).
- Open QA issues #53/#55/#56/#57 (older, broad) not re-worked this run.

**Reviewer to-dos**
- OpenStax 16.3 metric definitions; EDPB consent statements (freely given, specific, informed, unambiguous; no pre-ticked boxes; withdrawal as easy as giving); German wording of the 3 DE units.
- UTM is concept-level and unsourced (common practice); cookie/ePrivacy device-access rules are "ask legal counsel".
- Own methods ("if doubled" KPI test, UTM naming rules, holdout design, report rules). Judgement items: maa-p-report, maa-a-report, maa-a-consent.

**Counts:** roles 6 (0 draft) · competencies 58 · units 338 · items 700 · resources 372

**Next:** Customer Service role framework (Phase 4).

## 2026-11-18 — Phase 4: Marketing content batch 3 (social-media-community, email-marketing-automation, campaign-planning-budgeting)

**Done**
- 14 unit files (7 en + 7 de, `status: ai-draft`): social and campaign at foundation/practitioner, email at all three levels (role targets). Own methods (reply protocol, holdout group, flow spec, agency brief, phased budget) labelled as such. Worked examples are invented illustrations.
- 36 items, 12 per competency (4 per level, 3 multi per competency); correct option uniquely longest in at most 4 of 9 single items.
- 5 new resources (`mode: link`, `licenseVerifiedOn: 2026-11-18`, HTTP 200): OpenStax 16.2 (CC BY-NC-SA), EUR-Lex ePrivacy 2002/58 en/de (free-access), de.wikipedia Opt-in and Social Media Marketing. Existing OpenStax 2.3/13.3/16.3, Budgetierung, GDPR, UCPD re-tagged.
- Marketing stays `status: draft`. QA issues: #54 and #58 were already fixed by merged PRs #60/#61; #53/#55/#56/#57 are older broad findings, not re-worked this run.

**Reviewer to-dos**
- de Opt-in claims (double opt-in not mandatory but expected by courts; BGH as proof; consent not resellable) and the fake-followers statement come from Wikipedia only.
- Check ePrivacy Art. 13(1),(2),(4),(5), GDPR Art. 5, 7(3), 21(2)-(3), UCPD Annex I point 11 and Art. 7.
- UWG is cited via Wikipedia only (gesetze-im-internet.de unreachable); units say "ask legal counsel".
- Items em-a-stop and cp-a-over cite sources for own-method points. Judgement items: sm-p-influ, sm-a-report, sm-a-imprint, em-p-exception, cp-a-over, cp-a-dep.
- German wording of the 7 DE units.

**Counts:** roles 6 (1 draft) · competencies 58 · units 332 · items 688 · resources 370

**Next:** Marketing content: marketing-analytics-attribution; then publish Marketing and run the quality pass.

## 2026-11-17 — Phase 4: Marketing content batch 2 (brand-messaging, content-marketing-copywriting, digital-channels-seo-sem)

**Done**
- 18 unit files (9 en + 9 de, `status: ai-draft`): the three competencies at foundation, practitioner and advanced (all targets require advanced). Original text, worked example labelled as invented illustration, key takeaways, `sources[]`. Own working methods (message hierarchy, funnel mapping, intent types, "remove the brand name" test, claims register) are labelled as such in the text. SEO is kept to stable principles (relevance, crawlability, intent); no ranking-factor claims.
- 36 items, 12 per competency (4 per level; multi-select: 4 brand, 3 content, 3 digital); distractors written as plausible misconceptions; no `uniquely longest` warning.
- 7 new resources (all `mode: link`, `licenseVerifiedOn: 2026-11-17`, HTTP 200): OpenStax Principles of Marketing 9.5, 9.6, 13.3, 16.3 (CC BY-NC-SA); Wikipedia en Brand, de Content-Marketing, de Suchmaschinenoptimierung (CC BY-SA footer checked). Re-tagged existing: EUR-Lex UCPD en/de (brand-messaging, content-marketing-copywriting), EUR-Lex GDPR (digital-channels-seo-sem), de Positionierung (brand-messaging). Every competency has an OpenStax or EUR-Lex (non-Wikipedia) and a German-language resource.
- Marketing stays `status: draft`.

**Reviewer to-dos**
- Check OpenStax claims: 9.5 (brand definition, Keller's four levels, positioning bases, name criteria), 9.6 (page only opened, loyalty/metrics not used in detail), 13.3 (IMC), 16.3 (traffic sources, paid/organic search, conversions, bounce rate; the page's "40 percent" target was deliberately not used).
- Check UCPD statements: Annex I point 11 (advertorial) and Art. 7(2) (commercial intent) were read on EUR-Lex; Art. 6 is cited only generally. The German UWG could not be fetched; units refer to it only via the German Wikipedia Content-Marketing article and say "ask legal counsel".
- The SEO units rely on the German Wikipedia SEO article (crawler/indexer, SEM as superset, on-/off-page, search-engine spamming, markets differ). The on-/off-page definitions in the practitioner unit paraphrase the section structure; verify. Google's own SEO guide could not be reached through the proxy, so no vendor source is cited.
- GDPR Art. 5 principles used at topic level in the digital units (lawfulness, purpose limitation, data minimisation); no ePrivacy/cookie-law detail written.
- Judgement items worth a second opinion: bm-a-claims, cm-a-disclose, cm-a-test, dc-a-attrib, dc-a-mix.
- German wording of all 9 DE units (du-form, gender-inclusive where natural).

**Counts:** roles 6 (1 draft) · competencies 58 · units 318 · items 652 · resources 365

**Next:** Marketing content: social-media-community, email-marketing-automation, campaign-planning-budgeting.

## 2026-11-17 — Phase 4: Marketing content batch 1 (fundamentals-strategy, market-customer-research, segmentation-targeting-positioning)

**Done**
- 18 unit files (9 en + 9 de, `status: ai-draft`): the three competencies at foundation, practitioner and advanced (all three role targets require advanced). Original text, worked example labelled as invented illustration, key takeaways, `sources[]`, EU/Germany context labelled (GDPR Art. 5(1) principles only at topic level in the research units; no invented laws or figures).
- 37 items: marketing-fundamentals-strategy 13, market-customer-research 12, segmentation-targeting-positioning 12 (4 per level, 5 at advanced for fundamentals; 5 multi-select items in total; distractors written as plausible misconceptions, no `uniquely longest` warning).
- 22 new resources (all `mode: link`, `licenseVerifiedOn: 2026-11-17`, HTTP 200 checked): 9 OpenStax Principles of Marketing chapters (1.2, 2.2, 2.3, 5.1, 5.4, 5.5, 5.6, 6.2, 6.3; CC BY-NC-SA, link only; URLs from the TOC embedded in the openstax.org page) and 13 Wikipedia pages (8 en, 5 de, CC BY-SA footer checked, no "insufficiently sourced" banner). Existing OpenStax 1.5 and the EUR-Lex GDPR resource now also tagged for market-customer-research. Every competency has OpenStax (non-Wikipedia) and German-language Wikipedia resources.
- Marketing stays `status: draft`. Checks: lint, typecheck, tests, validate:content (0 errors; only the draft-role warning), build pass.

**Reviewer to-dos**
- Check OpenStax claims against the chapters: 1.2 (4Ps), 2.2 (SWOT, SBUs), 2.3 (no agreed plan structure, 12 elements), 5.4 (ADAMS), 5.5 (four target strategies, personas), 5.6 (head-to-head vs differentiation, statements), 6.3 (primary/secondary, four research types).
- Wikipedia claims are general (survey methodology, persona origin in UX, SWOT); spot-check them and the German Marktforschung and Marketingstrategie wording used in the units.
- Judgement items worth a second opinion: mfs-a-coherence, mfs-a-units, mcr-a-causal, stp-a-veto, stp-a-micro, stp-p-statement (correct option is the longest there).
- The units mention the OpenStax chapter 2.4 (metrics) and 5.7 (ethics) by title only; not read in full. No resource entries for them yet.
- German wording of all 9 DE units (du-form, gender-inclusive where natural).

**Counts:** roles 6 (1 draft) · competencies 58 · units 300 · items 615 · resources 358

**Next:** Marketing content: brand-messaging, content-marketing-copywriting, digital-channels-seo-sem.

## 2026-11-17 — Phase 4: Marketing framework (draft, no content yet)

**Done**
- `src/content/roles/marketing.yaml` (`status: draft`, en/de) with 10 role competencies plus the 6 core-track ones; 10 new `src/content/competencies/*.yaml` (en/de, `track: role`, prerequisites acyclic, existing ids only). Campaign-planning-budgeting starts at practitioner/foundation; social media caps at practitioner.
- 19 ESCO refs, each verified against the ESCO API (HTTP 200, preferred label equals stored label); no DigComp refs. Email-marketing consent (GDPR/ePrivacy/UWG) described at topic level only.
- `docs/FRAMEWORK.md` regenerated. lint, typecheck, tests, validate:content (0 errors; draft-role warning as designed) and build pass.

**Counts:** roles 6 (1 draft) · competencies 58 · units 282 · items 578 · resources 336

**Next:** this run's window ends here; Marketing content in batches of 3 competencies (see ROADMAP), then publish.

## 2026-11-17 — Phase 4: Sales content batch 4 (sales-ethics-compliance), quality pass, Sales published

**Done**
- 6 unit files (3 en + 3 de, `status: ai-draft`, EU/Germany labelled, worked example, takeaways, `sources[]`): sales-ethics-compliance at foundation/practitioner/advanced. 13 items (4 foundation, 5 practitioner, 4 advanced; one multi), distractors as plausible misconceptions, no `uniquely longest` warning.
- 6 new ethics/pricing resources (all `mode: link`, `licenseVerifiedOn: 2026-11-17`, HTTP 200 checked): EUR-Lex Directive 2005/29/EC (en and de, free-access), OpenStax 4.5 Ethical Issues in B2B Marketing and 12.3 Pricing Policy (CC BY-NC-SA), German Wikipedia UWG and Korruption (CC BY-SA). Existing GDPR and OpenStax 15.4 resources now also tagged for the ethics competency.
- Legal statements: only EUR-Lex texts actually read via curl: UCPD Art. 3, 5-9 and Annex I points 5-7, GDPR Art. 21(2)-(4) (Art. 15 only as right named). gesetze-im-internet.de (UWG, StGB) was still unreachable via the proxy, so the UWG and German criminal-law bribery offences are mentioned at topic level only, citing the German Wikipedia overviews; no section numbers stated in learner-facing text. The UCPD applies to consumers only, which units and items say.
- Quality pass Sales: the OpenStax pricing chapter was found via the page's embedded TOC (12.3) and added to both proposals units, so every Sales competency now has a non-Wikipedia resource. German-language resources added where the German units had none (Wikipedia de: Customer-Relationship-Management, Kundenbindung, Verhandlung, Verkaufsgespräch; all CC BY-SA footer verified) for solution-presentation-demo, closing foundation, objection-handling foundation, account-management and CRM units.
- Reviewer-flagged items rewritten with plausible misconceptions (en+de): crm-p-error, crm-f-notes, crm-p-weight, dna-p-impact, dna-a-conflict, spp-a-standard.
- Sales set to `status: published`; `validate:content` passes with 0 errors and 0 warnings with coverage rules enforced. `docs/FRAMEWORK.md` regenerated.
- Checks: lint, typecheck, tests, validate:content, build all pass.

**Reviewer to-dos**
- Check the UCPD summaries against Art. 5-9 / Annex I and the German wording of the DE units.
- Confirm items sec-a-pilot and sec-a-claim have exactly one defensible best answer (judgement items).
- When gesetze-im-internet.de is reachable, add UWG sections and the business-dealing bribery offence from the primary source.
- Sanity-check difficulty ordering of the new items.

**Counts:** roles 5 (0 draft) · competencies 48 · units 282 · items 578 · resources 336

**Next:** next unchecked Phase 4 role in `docs/ROADMAP.md`.

## 2026-11-17 — Phase 4: Sales content batch 3 (closing-contract-handover, account-management-upselling, crm-sales-data-forecasting)

**Done**
- 14 unit files (7 en + 7 de, `status: ai-draft`, original text with worked example, takeaways, `sources[]`): closing-contract-handover at foundation/practitioner/advanced; account-management-upselling and crm-sales-data-forecasting at foundation/practitioner only (role targets stop there). 36 items (12 per competency, 4 per level for closing, 6 per level for the other two; single and multi, difficulty per section 7.2, no `uniquely longest` warning, distractors written as plausible misconceptions).
- 10 new resources (all `mode: link`, `licenseVerifiedOn: 2026-11-17`, HTTP 200 checked): OpenStax Principles of Marketing 1.6 (CRM) and 15.4 (sales force management), both CC BY-NC-SA (link only); Wikipedia pages on contract (en, de Vertrag), CRM, sales operations, upselling, cross-selling, customer retention. Existing `openstax-marketing-selling-process`, `wikipedia-forecasting` and the EUR-Lex GDPR resource now also tagged for the new competencies.
- Legal statements: GDPR Art. 5(1) principles (read on EUR-Lex via curl; Art. 15 and 17 only as rights named at topic level). Contract law stays at topic level (EU/Germany labelled, referred to legal teams); no paragraphs, deadlines or rates stated. Numbers in worked examples are invented and labelled.
- Open limitation: German CRM and Key-Account Wikipedia pages are flagged as poorly sourced, so they were not used; German units rely on the English resources plus de Vertrag. Sales role stays `status: draft`.
- Checks: lint, typecheck, tests, validate:content (0 errors), build.

**Counts:** roles 5 (1 draft) · competencies 48 · units 276 · items 565 · resources 326

**Next:** Sales content: sales-ethics-compliance; then publish the role and run the content quality pass for Sales.

## 2026-11-17 — Phase 4: Sales content batch 2 (solution-presentation-demo, objection-handling-negotiation, proposals-quoting-pricing-basics)

**Done**
- 16 unit files (8 en + 8 de, `status: ai-draft`, original text with worked example, takeaways, `sources[]`): foundation/practitioner/advanced for presentation and negotiation; foundation/practitioner only for proposals-quoting-pricing-basics (role targets stop at practitioner). 37 items (12 + 12 + 13), single and multi, difficulty per section 7.2, no `uniquely longest` warning, distractors written as plausible misconceptions.
- 8 new resources (all `mode: link`, `licenseVerifiedOn: 2026-11-17`, HTTP 200 checked): Wikipedia pages on negotiation, BATNA, product demonstration, value-based pricing, cost-plus pricing, request for quotation, plus German Harvard-Konzept and Preispolitik. `openstax-marketing-selling-process` (15.3, CC BY-NC-SA, link) now also tagged for the two new competencies.
- Pricing is at topic level only: VAT is mentioned as a separate quote line with rate and mandatory details deferred to finance/legal; no rates, paragraphs or deadlines. Numbers in examples are invented and labelled.
- Open limitation: the OpenStax pricing chapter pages could not be resolved (404 on guessed URLs), so pricing has no non-Wikipedia resource. Sales role stays `status: draft`.
- Checks: lint, typecheck, tests (109), validate:content (0 errors), build all pass.

**Counts:** roles 5 (1 draft) · competencies 48 · units 262 · items 529 · resources 317 · tests 109

**Next:** Sales content batch 3 (closing-contract-handover, account-management-upselling, crm-sales-data-forecasting).

## 2026-11-17 — Phase 4: Sales content batch 1 (sales-process-pipeline, prospecting-lead-qualification, discovery-needs-analysis)

**Done**
- 3 competencies x 3 levels, en and de: 18 unit files (`status: ai-draft`, original text with worked example and takeaways, `sources[]`), 36 items (12 per competency, 4 per level, single and multi, difficulty per section 7.2, correct option position varied, no `uniquely longest` warning), 12 new resources (all `mode: link`, `licenseVerifiedOn: 2026-11-17`).
- Non-Wikipedia resources: OpenStax Principles of Marketing (15.3, 1.5, 4.4; CC BY-NC-SA, link only) and the GDPR text on EUR-Lex (`free-access`, link only; Art. 21(2)-(4) and recital 47 read on the page). Existing active-listening resources (en/de) now also tagged `discovery-needs-analysis`.
- Legal statements: only GDPR Art. 21 (cited from EUR-Lex). Germany's UWG rules on unsolicited advertising are only named and referred to legal advice because gesetze-im-internet.de was unreachable from the build proxy; no UWG details stated.
- Sales role stays `status: draft`. Checks: lint, typecheck, tests (109), validate:content (0 errors), build all pass.

**Counts:** roles 5 (1 draft) · competencies 48 · units 246 · items 492 · resources 309 · tests 109

**Next:** Sales content batch 2 (solution-presentation-demo, objection-handling-negotiation, proposals-quoting-pricing-basics).

## 2026-11-17 — Phase 4: Sales framework (draft, no content yet)

**Done**
- `src/content/roles/sales.yaml` (`status: draft`, en/de) with 10 role competencies plus the 6 core-track competencies; 10 new `src/content/competencies/*.yaml` (en/de, prerequisites acyclic, `track: role`). Targets progress foundation -> advanced; account-management and proposals/pricing start at practitioner/foundation.
- ESCO refs only where verified against the ESCO API (URI resolves, label matches); no DigComp refs added. Legal topics (UWG, consumer protection, GDPR contact data) described at topic level only.
- `docs/FRAMEWORK.md` regenerated. Validator: 0 errors; the draft role gives a warning (coverage not checked, hidden in UI) as designed.
- Merged two competencies planned separately (CRM data hygiene and forecasting/metrics) into `crm-sales-data-forecasting` to stay at 10.
- Roadmap: Brevo/spam-hint/magic-link line ticked (done in the auth UI; SMTP owner-managed).

**Counts:** roles 5 (1 draft) · competencies 48 · units 228 · items 456 · resources 297 · tests 109

**Next:** Sales content in batches of 3 competencies (see ROADMAP), then publish.

## 2026-11-17 — Phase 3b: Privacy policy for accounts (behind flag, off)

**Done**
- `src/components/pages/PrivacyAccounts.astro` (en/de): full account privacy text, rendered by `PrivacyPage.astro` only when `accountsEnabled` is true. Covers data processed (credentials/hash, optional profile, progress, item responses, completed units, session token and sync marker in localStorage, no cookies), purposes and legal bases (Art. 6(1)(b), 6(1)(f)), processors (Cloudflare, Supabase EU, Brevo), cautious transfer wording (Art. 44 ff.), retention, rights (Art. 15-21, 77) with in-app export/delete, no profiling/automated decisions/AI at runtime.
- Default build: privacy pages byte-identical to before (verified by diff); flag-on build shows the account sections. Home page privacy line has a flag-on variant (`home.privacyAccounts`) because "no account" would be wrong with accounts on.
- Imprint unchanged (see DECISIONS). `docs/LAUNCH.md`: new section "Before enabling accounts".
- Still a draft: a lawyer/DPO should review it (processor roles, DPAs, transfer mechanisms, email-log retention, whether the sign-up checkbox wording is right). Not verified against the real providers' current documents.

**Next:** Brevo/magic-link verification with the real project (owner), then Phase 4 roles.

## 2026-11-17 — Phase 3b: Dashboard sync (behind flag, off)

**Done**
- One storage path for all islands: `useProgress` -> `src/lib/progress-store.ts`. Anonymous (no stored session, or flag off): localStorage exactly as before, no network, no metadata. Signed in: localStorage is the cache, account rows (profile, progress, item_responses, completed_units) are read and merged on load, every change is written through (debounced, only changed rows upserted, never deletes). Wired into Dashboard (incl. review answers, import), MasteryCheck and Onboarding/placement.
- Pure logic with tests (`src/lib/progress-merge.ts`, `tests/progress-sync.test.ts`; tests now 109): merge policy (see DECISIONS), row diff, error classification, store controller with a fake account (offline, rejection, pending-after-reload, other-account cache, clear).
- Non-blocking status (en/de, `role=status`): synced / syncing / "will sync later" (offline) / "sync failed", with a retry button; retried automatically on `online`. Shown on dashboard, after the mastery check and after placement; hidden for anonymous learners.
- Default build unchanged: remote code sits behind the vite constant `__ACCOUNTS_ENABLED__` (no sync chunk, no supabase-js in `dist/`; default-build assertions pass).
- `tests-e2e/auth.e2e.mjs` extended (en + de, fake backend): anonymous dashboard/mastery make no Supabase request, signed-in dashboard loads remote progress, mastery check upserts, offline shows the status and falls back to the local copy then retries, server rejection shows "failed". All checks, `npm run e2e` and the auth e2e pass locally.
- **Not verified against a real Supabase project** (fake backend only; real PostgREST paging/row limits, upsert conflict behaviour and RLS are untested). Flag stays off; privacy policy not yet updated.
- Known limits: local-only progress is uploaded on the next change, not on sign-in (the account page's import offer remains); role switch keeps other competencies' progress from the account (union); `item_responses.correct` is still best effort; the dashboard reset only clears this browser.

**Counts:** roles 4 · competencies 38 · units 228 · items 456 · resources 297 · tests 109

**Next:** privacy policy and imprint for accounts, magic-link/spam notes (already in UI), then Phase 4 roles.

## 2026-11-17 — Phase 3b: Profile onboarding (behind flag, off)

**Done**
- Account island (`/account`, `/de/account`): after sign-in, if the account has no `profiles` row, a short skippable profile form is shown; afterwards a summary with "Edit profile". Fields (all optional): role family (select of published roles, passed from content), experience level (radio, same labels/hints as onboarding), learning goal (textarea, max 500 chars, live counter), weekly minutes (number 0-10080 + presets 30/60/120/300), preferred language (en/de radio). Visible note on what is stored and why (no name/employer/birth date). Save = one upsert on `profiles` (RLS own row); clearing a field writes null. `placement_done` is never part of the payload.
- Pure logic in `src/lib/profile.ts` (validate, form <-> row, column whitelist `PROFILE_COLUMNS`); tests in `tests/auth.test.ts` (tests now 88). Strings `profile.*` en/de (parity tested). a11y: labels, fieldset/legend, per-field errors with `aria-invalid` + focus on first invalid field, status region announces "saved", focus returns to the profile heading, 44px targets.
- `tests-e2e/auth.e2e.mjs` extended (en + de, fake backend): form shown on first sign-in, validation sends nothing, skip writes nothing, save payload has exactly the 6 allowed keys, edit prefill, clear -> nulls, existing profile -> summary only. Default build still free of account code (checks pass). All checks, `npm run e2e` and the auth e2e pass locally.
- **Not verified against a real Supabase project** (fake backend only). Flag stays off; privacy policy not yet updated.
- Known limits: if a learner saves a profile before using the "import local progress" offer, the offer no longer applies (the import only runs for accounts without a profile row). Skipping is remembered per browser (localStorage), not in the account. `npm run lint` also scans a leftover `dist-auth-test/` after a flag-on build (delete it first; pre-existing, gitignored).

**Counts:** roles 4 · competencies 38 · units 228 · items 456 · resources 297 · tests 88

**Next:** dashboard sync with Supabase, privacy/imprint for accounts, magic-link/spam notes.

## 2026-11-17 — Phase 3b: Auth UI (behind flag, off)

**Done**
- `/account` and `/de/account` (Preact island `AccountPanel`): sign up (consent note + checkbox, min 10 chars), "check your inbox - also check your spam folder" on every waiting screen (sign-up, magic link, reset), password sign-in, magic-link sign-in, forgot/set-new-password (recovery redirect handled on the same page), sign out, export my data (`export_my_data` -> JSON), delete account (typed word DELETE/LÖSCHEN, `delete_my_account`), offer to import local progress (one-time upsert via `stateToRows`; skipped if a profile already exists). Dashboard reads/writes are NOT wired (next task).
- Flag: `accountsEnabled` stays false; build-time override `PUBLIC_ACCOUNTS_ENABLED=true`. When off, the account routes are not injected (`astro.config.mjs`), no header link, no supabase-js chunk in `dist/`. supabase-js 2.119.0 is loaded dynamically only inside the island and only when a session/email-link is present or a form is submitted.
- Pure helpers `src/lib/auth.ts` (validation, error mapping, hints) and `src/lib/progress-rows.ts` (state <-> rows), tests in `tests/auth.test.ts`. E2E `tests-e2e/auth.e2e.mjs` (fake Supabase via Playwright routes; not in CI, not in `npm run e2e`).
- **Not verified against a real Supabase project** (no real calls by design): real email links, real error codes/shapes, RLS on the import upserts, SMTP/spam behaviour. Privacy policy is NOT updated (separate roadmap task); keep the flag off until it is.
- Note: auth UI strings are part of the shared i18n tables and therefore appear in the default JS bundle (unused when disabled).

**Next:** profile onboarding, dashboard sync, privacy/imprint for accounts.

## 2026-11-17 — Fix flaky dashboard e2e

**Done**
- Root cause: test race. `QuizItemView` focuses the question stem in a mount effect; Tab pressed before it ran got pulled back to the stem. Test now waits for focus on the stem. 12 consecutive loops of all 5 e2e scripts pass. App unchanged.
- Possible follow-up: `placement.e2e.mjs` (~line 108) has the same pattern (did not fail).

**Next:** Auth UI (en/de) behind `accountsEnabled: false`.

## 2026-11-17 — Phase 3b: Supabase schema migration

**Done**
- `supabase/migrations/20261117210000_init_profiles_progress.sql`: `profiles`, `progress`, `item_responses`, `completed_units`; RLS on all tables, policies `to authenticated` with `(select auth.uid())`, explicit grants (none to anon), `export_my_data()` (GDPR Art. 15/20) and `delete_my_account()` (Art. 17, cascade). No employer/name/birth date. `supabase/README.md` + RLS checklist; static test `tests/supabase-migrations.test.ts` (tests now 66).
- **PENDING (owner):** migration `20261117210000_init_profiles_progress.sql` is not applied. Apply via Supabase SQL editor or GitHub integration. SQL was never run against a database; run `supabase/tests/rls_checklist.md` after applying.

**Next:** fix flaky dashboard e2e; Auth UI behind `accountsEnabled` flag.

## 2026-11-17 — Phase 3b: catalog + Pagefind search

**Done**
- `/catalog` and `/de/catalog`: published roles, competencies and units with role/level filters (labelled selects, live count) and Pagefind full-text search (same-origin, no third-party requests). Pagefind 1.6.0 added as devDependency (build = `astro build && pagefind --site dist`); header nav link; e2e `tests-e2e/catalog.e2e.mjs`; mobile e2e covers catalog.
- Caveats: search needs a built site (not in `astro dev`); without JS the filters/search do nothing; no Pagefind filters/sorts yet.
- **Flaky test:** `tests-e2e/dashboard.e2e.mjs` failed in 3 of 5 runs at the review-flow `waitForSelector('[role=status][aria-live=polite]')` (passed earlier today in PR #68). Not in CI; investigate next (possible race in Dashboard review status).

**Counts:** roles 4 · competencies 38 · units 228 · items 456 · resources 297 · tests 59

**Next:** fix the flaky dashboard e2e, then Supabase schema migrations (Phase 3b).

## 2026-11-17 — Phase 3 complete: launch checklist

**Done**
- `docs/LAUNCH.md`: owner steps (Impressum/privacy placeholders, Cloudflare Pages setup), pre-launch verification list, known limits. Phase 3 is complete; the site is ready except for the owner-only steps.
- Run summary: quality batches IT/Finance/HR (#63–#65), onboarding+placement e2e (#66), unit page (#67), dashboard (#68), accessibility (#69), mobile (#70).

**Counts:** roles 4 · competencies 38 · units 228 · items 456 · resources 297 · tests 59

**Next:** Phase 3b — catalog with Pagefind search.

## 2026-11-17 — Phase 3: mobile layout pass

**Done**
- Checked home, start, placement, dashboard, unit, privacy, imprint (en + de) at 320px, iPhone 13, Pixel 5. Fixed: German unit h1 overflow (47px sideways scroll), footer link height, button min height 44px, table/pre overflow in unit body.
- New `tests-e2e/mobile.e2e.mjs` (overflow + target sizes), part of `npm run e2e`.

**Unverified:** real devices, landscape, 200% zoom, post-answer placement states, other unit pages.

**Next:** launch checklist `docs/LAUNCH.md` (last Phase 3 item), then Phase 3b catalog (Pagefind).

## 2026-11-17 — Phase 3: accessibility pass + Lighthouse

**Done**
- Lighthouse 12.8.2 (run outside the repo) on 12 pages (home, start, dashboard, unit, privacy, imprint; en + de): a11y 100, best-practices 100, SEO 100, performance 98–100. Before: SEO 90 (hreflang, label-content-name-mismatch).
- Fixes: absolute canonical + hreflang (self + alternate) in `BaseLayout.astro`; language-switch `aria-label` now starts with its visible text (en/de).
- e2e scripts (placement, unit, dashboard) still pass.

**Not covered:** dynamic island states (Lighthouse audits initial load only), manual screen-reader test, WCAG 2.2 target size / focus appearance beyond radios, other unit pages.

**Next:** mobile layout pass, then launch checklist (`docs/LAUNCH.md`), then Phase 3b catalog (Pagefind).

## 2026-11-17 — Phase 3: dashboard

**Done**
- Dashboard already had bars (role=meter, text values), next unit, path, Leitner review queue, export/import, reset. Added: localized import errors (invalid JSON, wrong format, unknown role) with progress untouched on failure; "Targets reached X / Y" summary; status messages after review/reset.
- New keyboard-only e2e `tests-e2e/dashboard.e2e.mjs` (en + de): accessible bars, review practice, export/import round-trip, invalid import errors.
- Ticked: dashboard. Bars chosen over radar (see roadmap wording "radar or bars").

**Gaps:** reset uses `window.confirm` and is not covered by e2e; review items with unknown ids are silently skipped; Supabase sync is Phase 3b.

**Next:** accessibility pass (contrast, screen reader, Lighthouse ≥ 90) and mobile layout pass.

## 2026-11-17 — Phase 3: learning path + unit page

**Done**
- Unit page resources now show type, format, language, minutes, provider (as author), source host, license link and "changes made"; source blocks show author/changes. No iframes (link-only everywhere).
- `MasteryCheck` result panel takes focus; new keyboard-only e2e `tests-e2e/unit.e2e.mjs` (en + de): skip placement → recommended unit → attribution + AI-draft label → mastery check → ratings updated on dashboard.
- Learning path stays on the dashboard (no separate page); see DECISIONS.

**Gaps:** mastery result has no link to the next unit; resources lack a real `author` field; embed rendering untested (no open-licensed embed resources yet); e2e checks rating change, not path recomputation (covered by engine tests).

**Next:** Dashboard task (radar/bars, review queue, export/import verification), then accessibility and mobile passes.

## 2026-11-17 — Phase 3: onboarding + placement verified in browser

**Done**
- Playwright run (keyboard only, en + de): role/level selection, placement ends at exactly 15 questions, result → dashboard, no console errors, no cross-language strings. Script: `tests-e2e/placement.e2e.mjs` (`npm run e2e`, not in CI; needs a running preview server).
- Fixed focus loss in `QuizItemView` (after checking an answer) and `Onboarding` (result panel).
- Not covered: skip-placement path, multi-select items, `MasteryCheck` result focus, contrast audit, screen reader.
- Decision: language is chosen through the header switcher (route-based i18n), not inside the onboarding form.

**Next:** learning path view + unit page with mastery check (verify `MasteryCheck` in browser, add focus handling), then dashboard.

## 2026-11-17 — Content quality pass: Human Resources (batch complete)

**Done**
- HR items (11 files): options rewritten en/de; `uniquely longest` warnings now 0 across the project.
- 9 new OpenStax (Organizational Behavior / Principles of Management) resources, CC BY-NC-SA, link only, verified 2026-11-17. Chapter bodies are JS-rendered, so topic fit rests on titles/slugs; a human should spot-check `openstax-pom-hrm-introduction` and `openstax-ob-reward-systems` (US-centric).
- Earlier today: IT (#63) and Finance (#64) batches merged.
- Known gaps: no German/EU primary source added for employment-law-basics, health-safety-wellbeing, hr-data-protection; Finance/IT gaps listed in the entries below. New resources not yet in unit `resources[]`.

**Counts:** roles 4 · competencies 38 · units 228 · items 456 · resources 297 · tests 59

**Next:** list the new resources in unit `resources[]` frontmatter, re-sample unit voice (#57); then Phase 3 UI verification (onboarding + placement in Playwright). Issues #53/#56/#57 can be closed once the above gaps are accepted.

## 2026-11-17 — Content quality pass: Finance & Accounting

**Done**
- Finance items (9 files): options rewritten en/de; `uniquely longest` warnings gone for all Finance competencies (20 → 11, only HR left).
- 5 new OpenStax Principles of Accounting resources (CC BY-NC-SA, link only, verified 2026-11-17).
- Gaps: no non-Wikipedia resource yet for accounts-payable, tax-basics, cash-liquidity-management, budgeting-forecasting, financial-statements-reporting, financial-analysis-kpis (gesetze-im-internet.de unreachable via proxy). German wording of shortened correct answers may be slightly longer than English: worth a de review. New resources not yet in unit `resources[]`.

**Counts:** roles 4 · competencies 38 · units 228 · items 456 · resources 288 · tests 59

**Next:** HR (11) quality batch.

## 2026-11-17 — Content quality pass: IT Support & Operations

**Done**
- IT items (10 files): options rewritten en/de; `uniquely longest` warnings gone for all 10 IT competencies (30 → 20 warnings overall).
- 9 new resources (BSI IT-Grundschutz modules, Wikibooks Bash scripting / technical writing, MS Learn Windows troubleshooting; all link-only, verified 2026-11-17).
- Gap: `it-service-management` still has no non-Wikipedia resource (no verifiable open one reachable). New resources are not yet listed in unit `resources[]` frontmatter.

**Counts:** roles 4 · competencies 38 · units 228 · items 456 · resources 283 · tests 59

**Next:** Finance (11) quality batch, then HR (11); close #53/#56/#57 afterwards.

## 2026-11-16 — Content quality pass: core track

**Done**
- Core track items (5 files): options rewritten (en/de) so the correct answer is no longer the uniquely longest in most items; `uniquely longest` warnings gone for the core track (35 → 30 warnings overall).
- `self-organisation-project-basics` was the only core competency without a non-Wikipedia resource: added `wikibooks-project-management` (CC BY-SA 4.0, link only, verified 2026-11-16).
- Roadmap: core-track quality batch ticked. Issues #53/#56/#57 stay open until the IT, Finance and HR batches are done. #54, #55, #58 were already fixed by merged PRs (#60, #61); not closed here (no issue-write step in this run).

**Counts:** roles 3 (+draft IT) · resources 274 · tests 59

**Next:** quality batch IT Support & Operations (10), then Finance (11), HR (11).

## 2026-11-15 — QA fixes (#58, #55)

**Done**
- #58: removed the unverified "except small businesses" detail from the e-invoice receiving rule (en/de accounts-payable-advanced); text now points to current BMF guidance. Adding the BMF page as a resource is still open (host not reachable for verification).
- #55 parts 1-2: German "Mischung der Indikatorarten" section added, takeaways aligned, financial-analysis-kpis-foundation (de) brought to parity (863 vs 858 words).

**Next:** content quality pass (#53, #56, #57), starting with the Core track batch; Phase 3 UI verification.

**Counts:** roles 4 · competencies 38 · units 228 · items 456 · resources 273

## 2026-11-13 — Phase 3: landing page ticked

**Done**
- Landing page (en/de) already implemented in `HomePage.astro` (intro, how it works, privacy note, published roles list, AI-draft transparency note); ticked in ROADMAP after all checks passed.
- Run summary: HR content finished and role published (#48–#51); stale branch `claude/admiring-mayer-dn6uyq` is superseded and can be deleted.

**Next:** Phase 3 — verify/finish onboarding + placement UI, learning path view, dashboard (these exist as islands; need browser verification and gap review), then accessibility and mobile passes.

## 2026-11-13 — Phase 2: Human Resources complete and published

**Done**
- `diversity-inclusion`: 6 units (en/de, ai-draft), 12 items, 8 new link-only Wikipedia resources (URLs verified 200); AGG mentioned only generally (based on the German Wikipedia intro); 4 existing resources tagged.
- Role `human-resources` set to `published` (coverage now enforced, 0 errors); `docs/FRAMEWORK.md` regenerated.
- Earlier this run: learning-development (#48), employee-relations-conflict (#49), health-safety-wellbeing (#50).

**Counts:** roles 4 (4 published) · competencies 38 · units 228 · items 456 · resources 273

**Next:** Phase 2 roadmap item after HR (see ROADMAP).

## 2026-11-13 — Phase 2: Human Resources content for health-safety-wellbeing

**Done**
- `health-safety-wellbeing`: 6 units (en/de, ai-draft), 12 items, 8 new link-only Wikipedia resources (URLs verified 200).
- Review note: definitions attributed to articles (hazard, risk, stress factors, hazard controls, return-to-work support) were written without fetching the pages; QA should check them.

**Next:** HR `diversity-inclusion`, then publish the role.

## 2026-11-13 — Phase 2: Human Resources content for employee-relations-conflict

**Done**
- `employee-relations-conflict`: 6 units (en/de, ai-draft), 12 items, 7 new link-only Wikipedia resources (3 existing reused and tagged); German Wikipedia "Mediation" URL 404, dropped.

**Next:** HR `health-safety-wellbeing`, `diversity-inclusion`, then publish the role.

## 2026-11-13 — Phase 2: Human Resources content for learning-development

**Done**
- `learning-development`: 6 units (3 levels x en/de, ai-draft), 12 items (4 per level), 7 new link-only resources (Wikipedia en/de, CC BY-SA 4.0, verified 2026-11-13).
- Kirkpatrick Wikipedia URL returned 404 and was left out; Kirkpatrick levels and 70:20:10 appear only as labelled practice insight (70:20:10 as a rule of thumb, not a finding).
- Stale branch `claude/admiring-mayer-dn6uyq` (troubleshooting-methods) is superseded by main and can be deleted.

**Counts:** roles 4 (3 published, 1 draft) · competencies 38 · units 210 · items 420 · resources 250

**Next:** HR `employee-relations-conflict`, `health-safety-wellbeing`, `diversity-inclusion`, then publish the role.

## 2026-11-12 — Phase 2: Human Resources content for performance-feedback

**Done**
- `payroll-compensation` merged ([#46](https://github.com/fdragonfpsy/open-role-academy/pull/46)).
- `performance-feedback`: 6 units (3 levels x en/de, bodies 585-713 words), 12 items, 7 new link-only resources (Wikipedia, CC BY-SA 4.0). No statistics or study claims.
- Levels: foundation = purpose, goals vs tasks, useful feedback, check-ins, fairness; practitioner = supporting goal setting, appraisal steps and documentation, coaching managers, difficult conversations; advanced = rating biases and how to reduce them, consistency across teams, development vs pay talks, appraisal data protection, process improvement.
- Review notes for humans: the situation-behaviour-impact model, calibration/evidence as bias reducers, "keep development talks separate from pay" and data-minimisation advice are labelled "practice insight" without a source; the English foundation and practitioner units cite the German feedback article (English "Feedback" page covers system feedback loops); recency bias is cited only in the German units; three reused resources were not tagged with this competency.

**Counts:** roles 4 (3 published, 1 draft) · competencies 38 · units 204 · items 408 · resources 243

**Next:** `learning-development`, `employee-relations-conflict`, `health-safety-wellbeing`, `diversity-inclusion`, then publish the Human Resources role.

## 2026-11-12 — Phase 2: Human Resources content for payroll-compensation

**Done**
- `onboarding-offboarding` merged ([#45](https://github.com/fdragonfpsy/open-role-academy/pull/45)).
- `payroll-compensation` (Germany): 6 units (3 levels x en/de), 12 items, 7 new link-only resources (Wikipedia en/de, CC BY-SA 4.0), several reused. No tax or contribution rates, ceilings, deadlines or § numbers; worked examples use invented round figures and "example amount" labels; statutory deductions are only named.
- Levels: foundation = gross to net, payslip sections, payroll data needs, confidentiality; practitioner = HR-to-payroll data flow, cut-off discipline, common errors, benefits and variable pay, corrections; advanced = reconciling payroll with HR and finance, pay structures and grading, pay transparency principles, providers and tax advisors, controls, pay-data protection.
- Review notes for humans (payroll is high-risk, needs human payroll/tax review before leaving `ai-draft`): collective agreement, four-eyes, audit trail, access control, DPO and GDPR pages were cited generically for definitions without being read in full (rate-limited); the English unit bodies run about 807-823 words including example, takeaways and resources (guideline is 800, not enforced by the validator) — trim in review.

**Counts:** roles 4 (3 published, 1 draft) · competencies 38 · units 198 · items 396 · resources 236

**Next:** `performance-feedback`, then `learning-development`, `employee-relations-conflict`, `health-safety-wellbeing`, `diversity-inclusion`, then publish the Human Resources role.

## 2026-11-12 — Phase 2: Human Resources content for onboarding-offboarding

**Done**
- `hr-data-protection` merged ([#44](https://github.com/fdragonfpsy/open-role-academy/pull/44)).
- `onboarding-offboarding`: 6 units (3 levels x en/de), 12 items, 7 new link-only resources (Wikipedia en/de, CC BY-SA 4.0), several reused. No legal numbers or statistics (Wikipedia figures deliberately left out).
- Levels: foundation = onboarding vs offboarding, preboarding and first-day checklist, buddy idea, respectful exits; practitioner = first-weeks plan, coordinating IT/facilities/manager, feedback loops, exit process (handover, access removal, equipment, reference concept, exit interview); advanced = improving the journey, knowledge transfer, difficult exits (involve legal/works council), data protection in onboarding/exit data, remote and multi-site consistency.
- Review note for humans: keeping exit-interview notes out of the personnel file, remote-joiner tips, the self-measurement questions and "never share logins" are practitioner advice, not from a cited page. The reused resources' `competencies` lists were not extended to this competency.

**Counts:** roles 4 (3 published, 1 draft) · competencies 38 · units 192 · items 384 · resources 229

**Next:** `payroll-compensation`, then the remaining Human Resources competencies in roadmap order.

## 2026-11-12 — Phase 2: Human Resources content for hr-data-protection

**Done**
- `personnel-administration` merged ([#43](https://github.com/fdragonfpsy/open-role-academy/pull/43)).
- `hr-data-protection` (EU/Germany, GDPR): 6 units (3 levels x en/de), 12 items, 7 new link-only resources (Wikipedia en/de, CC BY-SA 4.0), 5 reused. Concepts only: no deadlines, retention periods, article or § numbers, or fine amounts; breach handling is described as internal escalation to the DPO.
- Levels: foundation = personal data, why HR data is sensitive, principles, need-to-know, DPO; practitioner = legal bases and purpose limitation (concept), minimisation, special categories, access requests (route to DPO), secure files, retention concept; advanced = privacy by design, processors, breach process, monitoring caution, documentation, keeping up with guidance.
- Review note for humans (legal content, needs human legal review before leaving `ai-draft`): the Betriebsrat description relies on an earlier resource; German units attribute some points to the German DSGVO page that were read on the English GDPR page; German DPO tasks come from the English DPO page.

**Counts:** roles 4 (3 published, 1 draft) · competencies 38 · units 186 · items 372 · resources 222

**Next:** `onboarding-offboarding`, then the remaining Human Resources competencies in roadmap order.

## 2026-11-12 — Phase 2: Human Resources content for personnel-administration

**Done**
- `recruitment-selection` merged ([#42](https://github.com/fdragonfpsy/open-role-academy/pull/42)).
- `personnel-administration`: 6 units (3 levels x en/de), 12 items, 7 new link-only resources (Wikipedia en/de, CC BY-SA 4.0), 3 reused. No retention periods, leave entitlements, notice periods or section numbers.
- Levels: foundation = personnel records, lifecycle documents, accuracy and confidentiality, absence types; practitioner = contract changes, leave/absence workflows, time recording, certificates, HR system hygiene; advanced = retention/deletion concept (check rules/DPO), audit-ready files, need-to-know access, automation, data corrections, HR/payroll reconciliation.
- Review note for humans: worked scenarios and the six-step contract-change routine are illustrations, not from a cited page. Several units sit near the 800-word limit.

**Counts:** roles 4 (3 published, 1 draft) · competencies 38 · units 180 · items 360 · resources 215

**Next:** `hr-data-protection`, then the remaining Human Resources competencies in roadmap order.

## 2026-11-12 — Phase 2: Human Resources content for recruitment-selection

**Done**
- `employment-law-basics` merged ([#41](https://github.com/fdragonfpsy/open-role-academy/pull/41)).
- `recruitment-selection`: 6 units (3 levels x en/de), 12 items, 7 new link-only resources (Wikipedia en/de, CC BY-SA 4.0). No legal numbers (no § or Art., retention periods or statistics); retention and data handling say to check current law, the DPO or legal counsel.
- Levels: foundation = hiring process, requirement profile vs job ad, documenting; practitioner = inclusive job ads, sourcing, fair screening, structured interviews with a rubric; advanced = bias and structure, documented decisions, hiring managers, applicant data (concept), process measurement, candidate experience.
- Review note for humans: "score before group discussion", the time-to-hire definition, inclusive-ad advice and the rubric tip are general practice or own wording, not from a cited page.

**Counts:** roles 4 (3 published, 1 draft) · competencies 38 · units 174 · items 348 · resources 208

**Next:** `personnel-administration`, then the remaining Human Resources competencies in roadmap order.

## 2026-11-12 — Phase 2: Human Resources started (employment-law-basics)

**Done**
- Finance & Accounting published ([#40](https://github.com/fdragonfpsy/open-role-academy/pull/40)).
- Split "Human Resources content complete" into 11 per-competency sub-tasks (ROADMAP). The role stays `draft` until all are done.
- `employment-law-basics` (Germany/EU): 6 units (3 levels x en/de), 12 items, 7 new link-only resources (Wikipedia en/de, CC BY-SA 4.0). Concepts only: no day counts, § or Art. numbers, thresholds or court decisions; every unit says HR staff do not give legal advice.
- Review note for humans (legal content, needs human legal review before leaving `ai-draft`): the "when to involve counsel" list is a rule of thumb, labelled "not a legal test"; "write terms down and check current documentation duties" is advice; Kündigungsschutz and AGG are only named as listed on the Arbeitsrecht page.

**Counts:** roles 4 (3 published, 1 draft) · competencies 38 · units 168 · items 336 · resources 201

**Next:** `recruitment-selection`, then the remaining Human Resources competencies in roadmap order.

## 2026-11-12 — Phase 2: Finance & Accounting complete and published

**Done**
- `cost-accounting` merged ([#39](https://github.com/fdragonfpsy/open-role-academy/pull/39)).
- `financial-analysis-kpis`: 6 units (3 levels x en/de), 12 items (arithmetic checked, formulas stated in stems), 7 new link-only resources (Wikipedia en/de, CC BY-SA 4.0). No benchmark thresholds (a quoted ROE range was removed). Amounts invented and labelled as illustration.
- All 11 role-specific Finance & Accounting competencies now have units for all 3 levels (en/de), 12 items each and verified resources. Role `finance-accounting` is published (removed `status: draft`). Published roles: core-track, it-support-operations, finance-accounting.
- Review note for humans: German Rohertragsmarge and Liquiditätsgrad 2/3 formulas (page not available), chart-truncation remark and ROE averaging advice are general knowledge without a cited page. Tax content (`tax-basics`) needs human tax review.

**Counts:** roles 4 (3 published, 1 draft) · competencies 38 · units 162 · items 324 · resources 194

**Next:** Human Resources content (split into per-competency sub-tasks first), then Phase 3 learner experience.

## 2026-11-12 — Phase 2: Finance & Accounting content for cost-accounting

**Done**
- `internal-controls-audit` merged ([#38](https://github.com/fdragonfpsy/open-role-academy/pull/38)).
- `cost-accounting`: 6 units (3 levels x en/de), 12 items (calculation items re-checked by hand), 7 new link-only resources (Wikipedia en/de, CC BY-SA 4.0), 3 reused. All amounts invented and labelled as illustration.
- Levels: foundation = cost types, fixed/variable, direct/indirect, cost centres and objects; practitioner = overhead allocation, unit cost, contribution margin, break-even, cost reports; advanced = pricing support and its limits, make-or-buy with relevant vs sunk costs, activity-based costing concept, CVP limits.
- Review note for humans: the cost-plus formula, CVP simplifications and cost-report contents are general definitions without a dedicated cited page.

**Counts:** roles 4 (2 published, 2 draft) · competencies 38 · units 156 · items 312 · resources 187

**Next:** `financial-analysis-kpis`, then publish the Finance & Accounting role.

## 2026-11-12 — Phase 2: Finance & Accounting content for internal-controls-audit

**Done**
- `budgeting-forecasting` merged ([#37](https://github.com/fdragonfpsy/open-role-academy/pull/37)).
- `internal-controls-audit`: 6 units (3 levels x en/de), 12 items, 7 new link-only resources (Wikipedia en/de, CC BY-SA 4.0), 5 reused. No retention periods, § numbers or thresholds; retention text names only HGB and AO as the cited German page does; examples use invented amounts.
- Levels: foundation = internal controls, segregation of duties, four-eyes, documentation; practitioner = preventive vs detective controls, control matrix idea, approval limits, retention concept, audit requests; advanced = control design/testing, internal vs external audit, findings and remediation, evidence quality, IT/access controls, fraud-risk awareness.
- Review note for humans: fraud warning signs, control-matrix columns, audit-request steps and "never split a payment to stay under a limit" are general practice without a cited page.

**Counts:** roles 4 (2 published, 2 draft) · competencies 38 · units 150 · items 300 · resources 180

**Next:** `cost-accounting`, `financial-analysis-kpis`, then publish the Finance & Accounting role.

## 2026-11-12 — Phase 2: Finance & Accounting content for budgeting-forecasting

**Done**
- `cash-liquidity-management` merged ([#36](https://github.com/fdragonfpsy/open-role-academy/pull/36)).
- `budgeting-forecasting`: 6 units (3 levels x en/de), 12 items, 7 new link-only resources (Wikipedia en/de, CC BY-SA 4.0), 4 reused. Amounts invented and labelled as illustration.
- Levels: foundation = budget vs forecast, plan vs actual; practitioner = budgets with owners, assumptions, variances, rolling forecast idea, spreadsheet hygiene; advanced = variance drivers, scenarios/sensitivity, forecast accuracy, process design side effects, communicating variances.
- Review note for humans: rolling forecast definition, price/volume/mix for sales, top-down/bottom-up steps in the en units, sign-convention advice and the "practice insight" on sandbagging are general knowledge without a dedicated cited page.

**Counts:** roles 4 (2 published, 2 draft) · competencies 38 · units 144 · items 288 · resources 173

**Next:** `internal-controls-audit`, then `cost-accounting`, `financial-analysis-kpis`, then publish the Finance & Accounting role.

## 2026-11-12 — Phase 2: Finance & Accounting content for cash-liquidity-management

**Done**
- `tax-basics` merged ([#35](https://github.com/fdragonfpsy/open-role-academy/pull/35)).
- `cash-liquidity-management`: 6 units (3 levels x en/de), 12 items, 7 new link-only resources (Wikipedia en/de, CC BY-SA 4.0). Amounts invented and labelled as illustration; no SEPA or EU-specific claims (pages could not be read).
- Levels: foundation = cash vs profit, balance monitoring, daily cash position; practitioner = weekly rolling liquidity plan, payment timing, working capital, payment runs; advanced = forecast variance, working-capital levers, payment fraud controls, contingencies.
- Review note for humans: the cash conversion cycle formula is inferred from the cited page's definitions; contingency options and bank/management communication advice are practice guidance without a source.

**Counts:** roles 4 (2 published, 2 draft) · competencies 38 · units 138 · items 276 · resources 166

**Next:** `budgeting-forecasting`, then the remaining Finance & Accounting competencies in roadmap order.

## 2026-11-12 — Phase 2: Finance & Accounting content for tax-basics

**Done**
- `financial-statements-reporting` merged ([#34](https://github.com/fdragonfpsy/open-role-academy/pull/34)).
- `tax-basics` (Germany/EU): 6 units (3 levels x en/de), 12 items, 7 new link-only resources (Wikipedia en/de, CC BY-SA 4.0). Concepts only: no rates, thresholds, deadlines, section or form numbers; worked examples use invented amounts.
- Levels: foundation = VAT as a chain, input vs output tax, invoices; practitioner = net/gross, VAT in the booking flow, intra-EU vs domestic overview, filing duty exists, business tax types; advanced = reverse charge concept, cross-border pitfalls, VAT control in AP/AR, tax advisors, keeping up with law changes.
- Review note for humans (tax is high-risk): general-practice statements without a dedicated source: AP/AR control suggestions, net vs gross definitions, "retention periods are set by law", profit-based tax wording. The German Umsatzsteuer Wikipedia page is flagged as partly outdated and was used for concepts only. Needs human tax review before leaving `ai-draft`.

**Counts:** roles 4 (2 published, 2 draft) · competencies 38 · units 132 · items 264 · resources 159

**Next:** `cash-liquidity-management`, then the remaining Finance & Accounting competencies in roadmap order.

## 2026-11-12 — Phase 2: Finance & Accounting content for financial-statements-reporting

**Done**
- `reconciliation-closing` merged ([#33](https://github.com/fdragonfpsy/open-role-academy/pull/33)).
- `financial-statements-reporting`: 6 units (3 levels x en/de), 12 items, 7 new link-only resources (Wikipedia en/de, CC BY-SA 4.0), 6 reused. HGB vs IFRS kept to what the cited pages state; amounts invented and labelled as illustration.
- Levels: foundation = balance sheet, income statement, notes and how they relate; practitioner = reading statements, cash flow idea, HGB vs IFRS overview, basic management report; advanced = consistency and period comparison, reports for non-finance readers, disclosures, limits, review before release.

**Counts:** roles 4 (2 published, 2 draft) · competencies 38 · units 126 · items 252 · resources 152

**Next:** `tax-basics`, then the remaining Finance & Accounting competencies in roadmap order.

## 2026-11-12 — Phase 2: Finance & Accounting content for reconciliation-closing

**Done**
- `accounts-receivable` merged ([#32](https://github.com/fdragonfpsy/open-role-academy/pull/32)).
- `reconciliation-closing`: 6 units (3 levels x en/de), 12 items, 7 new link-only resources (Wikipedia en/de, CC BY-SA 4.0), 4 reused. Amounts invented and labelled as illustration; no depreciation rates or deadlines.
- Levels: foundation = bank reconciliation, accrual/deferral meaning, closing checklist; practitioner = sub-ledger reconciliation, accruals/deferrals, straight-line depreciation, closing calendar; advanced = root causes, materiality, review/sign-off, reversing entries, audit-ready documentation.
- Review note for humans: the materiality paragraph and reversing-entry details are general definitions without a dedicated cited page.

**Counts:** roles 4 (2 published, 2 draft) · competencies 38 · units 120 · items 240 · resources 145

**Next:** `financial-statements-reporting`, then the remaining Finance & Accounting competencies in roadmap order.

## 2026-11-12 — Phase 2: Finance & Accounting content for accounts-receivable

**Done**
- `accounts-payable` merged ([#31](https://github.com/fdragonfpsy/open-role-academy/pull/31)).
- `accounts-receivable`: 6 units (3 levels x en/de), 12 items, 7 new link-only resources (Wikipedia en/de, CC BY-SA 4.0), 3 reused. Amounts invented and labelled as illustration; no rates or statutory deadlines (units say "check your country's rules").
- Levels: foundation = order-to-cash, correct invoices, posting payments, open items; practitioner = payment matching, aging list, dunning tone, disputes/credit notes; advanced = credit limits and risk, DSO, bad-debt allowance concept, collections handoff, fraud.

**Counts:** roles 4 (2 published, 2 draft) · competencies 38 · units 114 · items 228 · resources 138

**Next:** `reconciliation-closing`, then the remaining Finance & Accounting competencies in roadmap order.

## 2026-11-12 — Phase 2: Finance & Accounting content for accounts-payable

**Done**
- `bookkeeping-fundamentals` merged ([#30](https://github.com/fdragonfpsy/open-role-academy/pull/30)).
- `accounts-payable`: 6 units (3 levels x en/de), 12 items, 7 new link-only resources (Wikipedia en/de, CC BY-SA 4.0). Amounts are invented and labelled as illustration; country rules (Germany/EU) are labelled and kept general.
- Levels: foundation = invoice-to-payment flow, formal vs factual check; practitioner = matching, approval limits, payment runs, discounts, disputes; advanced = fraud red flags and callbacks, segregation of duties, accruals, KPIs, e-invoicing concept.

**Counts:** roles 4 (2 published, 2 draft) · competencies 38 · units 108 · items 216 · resources 131

**Next:** `accounts-receivable`, then the remaining Finance & Accounting competencies in roadmap order.

## 2026-11-12 — Phase 2: Finance & Accounting started (bookkeeping-fundamentals)

**Done**
- IT Support & Operations published ([#29](https://github.com/fdragonfpsy/open-role-academy/pull/29)).
- Split "Finance & Accounting content complete" into 11 per-competency sub-tasks (ROADMAP). The role stays `draft` until all are done.
- `bookkeeping-fundamentals`: 6 units (3 levels x en/de), 12 items, 7 new link-only resources (Wikipedia en/de, CC BY-SA 4.0). Examples use invented amounts, labelled as illustration; German specifics (GoB, SKR03/SKR04) are labelled and kept general.

**Counts:** roles 4 (2 published, 2 draft) · competencies 38 · units 102 · items 204 · resources 124

**Next:** `accounts-payable`, then the remaining Finance & Accounting competencies in roadmap order.

## 2026-11-12 — Phase 2: IT Support & Operations complete and published

**Done**
- `change-asset-management` merged ([#28](https://github.com/fdragonfpsy/open-role-academy/pull/28)).
- `scripting-automation`: 6 units (3 levels x en/de), 12 items, 7 new link-only resources (Wikipedia en/de, CC BY-SA 4.0).
- All 10 role-specific IT Support competencies now have units for all 3 levels (en/de), 12 items each and verified resources. Role `it-support-operations` is published (removed `status: draft`).

**Counts:** roles 4 (2 published, 2 draft) · competencies 38 · units 96 · items 192 · resources 117

**Next:** Finance & Accounting content (split into per-competency sub-tasks first), then Human Resources.

## 2026-11-12 — Phase 2: IT Support content for change-asset-management

**Done**
- `backup-recovery` merged ([#27](https://github.com/fdragonfpsy/open-role-academy/pull/27)).
- `change-asset-management`: 6 units (3 levels x en/de), 12 items, 7 new link-only resources (Wikipedia en/de, CC BY-SA 4.0) plus 2 shared. ITIL is described only via Wikipedia.
- Levels: foundation = controlled change flow, asset inventory and lifecycle; practitioner = change types, risk/impact, rollback, CMDB basics, licence tracking; advanced = approval governance, change calendars, post-implementation review, audit readiness, CMDB data quality.

**Counts:** roles 4 (1 published, 3 draft) · competencies 38 · units 90 · items 180 · resources 110

**Next:** `scripting-automation`, then publish the IT Support role.

## 2026-11-12 — Phase 2: IT Support content for backup-recovery

**Done**
- `networking-fundamentals` merged ([#26](https://github.com/fdragonfpsy/open-role-academy/pull/26)).
- `backup-recovery`: 6 units (3 levels x en/de), 12 items, 7 new link-only resources (Wikipedia en/de, CC BY-SA 4.0) plus shared BSI IT-Grundschutz.
- Levels: foundation = why backups, full/incremental/differential, 3-2-1, restore as the real test; practitioner = RPO/RTO, retention, monitoring, restore tests, offsite, encryption; advanced = disaster recovery plans, immutable/offline copies, business-impact priorities, runbooks and exercises.

**Counts:** roles 4 (1 published, 3 draft) · competencies 38 · units 84 · items 168 · resources 103

**Next:** `change-asset-management`, `scripting-automation`, then publish the IT Support role.

## 2026-11-12 — Phase 2: IT Support content for networking-fundamentals

**Done**
- `identity-access-management` merged ([#25](https://github.com/fdragonfpsy/open-role-academy/pull/25)).
- `networking-fundamentals`: 6 units (3 levels x en/de), 12 items, 7 new link-only resources (Wikipedia en/de, CC BY-SA 4.0).
- Levels: foundation = LAN/WAN, devices, IP/DHCP/DNS in plain terms, basic connectivity checks; practitioner = subnets/gateways, DNS troubleshooting, VPN, firewalls and ports, Wi-Fi problems; advanced = segmentation and zero trust, monitoring, redundancy, documentation and change impact.
- Note: in the item YAML the correct option is authored first; the site shuffles options deterministically per item id (`src/lib/shuffle.ts`), so learners do not see this.

**Counts:** roles 4 (1 published, 3 draft) · competencies 38 · units 78 · items 156 · resources 96

**Next:** `backup-recovery`, then `change-asset-management`, `scripting-automation`, then publish the IT Support role.

## 2026-11-12 — Phase 2: IT Support content for identity-access-management

**Done**
- `endpoint-management` merged ([#24](https://github.com/fdragonfpsy/open-role-academy/pull/24)).
- `identity-access-management`: 6 units (3 levels x en/de), 12 items, 7 new link-only resources (Wikipedia en/de, CC BY-SA 4.0) plus 2 shared (BSI).
- Levels: foundation = accounts, passwords, MFA, joiner/mover/leaver, verified resets; practitioner = RBAC, least privilege, access requests, SSO, lockouts; advanced = access reviews, privileged access, directory services, federation, segregation of duties, audit trails.

**Counts:** roles 4 (1 published, 3 draft) · competencies 38 · units 72 · items 144 · resources 89

**Next:** `networking-fundamentals`, then the remaining IT Support competencies in roadmap order.

## 2026-11-12 — Phase 2: IT Support content for endpoint-management

**Done**
- `user-support-communication` merged ([#23](https://github.com/fdragonfpsy/open-role-academy/pull/23)).
- `endpoint-management`: 6 units (3 levels x en/de), 12 items, 7 new link-only resources (Wikipedia en/de, CC BY-SA 4.0) plus 1 shared (BSI IT-Grundschutz).
- Levels: foundation = OS basics, software install/updates, setup checklist; practitioner = patch cycles, standard images, security baselines, device onboarding/offboarding; advanced = centralised management (MDM), rollout rings, compliance/drift, lifecycle and secure retirement.

**Counts:** roles 4 (1 published, 3 draft) · competencies 38 · units 66 · items 132 · resources 82

**Next:** `identity-access-management`, then the remaining IT Support competencies in roadmap order.

## 2026-11-12 — Phase 2: IT Support content for user-support-communication

**Done**
- `user-support-communication`: 6 units (3 levels x en/de), 12 items, 7 new link-only resources (Wikipedia en/de, CC BY-SA 4.0) plus 4 shared resources.
- Levels: foundation = good questions, plain language, polite ticket updates; practitioner = remote guidance, expectation management, frustrated users, how-to writing; advanced = escalation and major-incident communication, coaching, knowledge articles, feedback loops.

**Counts:** roles 4 (1 published, 3 draft) · competencies 38 · units 60 · items 120 · resources 75

**Next:** `endpoint-management`, then the remaining IT Support competencies in roadmap order.

## 2026-11-11 — Phase 2: IT Support content for troubleshooting-methods

**Done**
- `incident-request-handling` content merged ([#14](https://github.com/fdragonfpsy/open-role-academy/pull/14)).
- `troubleshooting-methods`: 6 units (3 levels × en/de), 12 items, 7 new link-only resources (Wikipedia en/de, CC BY-SA 4.0: Troubleshooting, Logging, OSI model, Ishikawa diagram; Logdatei, OSI-Modell, Ursache-Wirkungs-Diagramm) plus 3 shared resources (root cause analysis, five whys, 5-Why-Methode).
- Levels: foundation = systematic sequence (describe, reproduce, simple checks, one change at a time, logs, verify); practitioner = hypotheses, layer isolation and half-splitting, known-good comparison, log analysis; advanced = root causes, five whys/Ishikawa, bisection, reasoning traps, blameless reviews.

**Counts:** roles 4 (1 published, 3 draft) · competencies 38 · units 54 · items 108 · resources 68

**Next:** `user-support-communication`, then the remaining IT Support competencies in roadmap order.

## 2026-11-11 — Phase 2: IT Support content for incident-request-handling

**Done**
- `it-service-management` content merged ([#13](https://github.com/fdragonfpsy/open-role-academy/pull/13)).
- `incident-request-handling`: 6 units (3 levels × en/de), 12 items, 7 new link-only resources (Wikipedia en/de, CC BY-SA 4.0) plus 3 shared resources from `it-service-management`.

**Counts:** roles 4 (1 published, 3 draft) · competencies 38 · units 48 · items 96 · resources 61

**Next:** `troubleshooting-methods`, then the remaining IT Support competencies in roadmap order.

## 2026-11-11 — Phase 2: IT Support & Operations content started (it-service-management)

**Done**
- Placement budget merged ([#12](https://github.com/fdragonfpsy/open-role-academy/pull/12)).
- Split "IT Support & Operations content complete" into one sub-task per role-specific competency (ROADMAP). The role stays `draft` (hidden) until all ten are done.
- `it-service-management`: 6 units (3 levels × en/de), 12 items, 8 new link-only resources (Wikipedia en/de, CC BY-SA 4.0). ITIL is described only via Wikipedia; no proprietary ITIL text is used.

**Counts:** roles 4 (1 published, 3 draft) · competencies 38 · units 42 · items 84 · resources 54

**Next:** `incident-request-handling`, then the remaining IT Support competencies in roadmap order.

## 2026-11-11 — Engine: placement question budget

**Done**
- Core track content complete, merged ([#11](https://github.com/fdragonfpsy/open-role-academy/pull/11)).
- Placement check limited to 15 questions in total (`planPlacement`): competencies are placed in priority order, 3–5 items each; the rest keep the prior. With the full core track the placement now asks 15 instead of 24 questions (checked in the browser).
- Dashboard label "Not yet placed" → "Not yet mastered" (en/de), which is accurate for placed-but-not-mastered competencies.

**Counts:** roles 4 (1 published, 3 draft) · competencies 38 · units 36 · items 72 · resources 46 · tests 58

**Next:** Phase 2 — IT Support & Operations content (split into per-competency sub-tasks), then publish the role.

## 2026-11-11 — Phase 2: core track content complete (business-finance-fundamentals)

**Done**
- `self-organisation-project-basics` content merged ([#10](https://github.com/fdragonfpsy/open-role-academy/pull/10)).
- `business-finance-fundamentals`: 6 units (3 levels × en/de), 12 items, 9 new link-only resources (Wikipedia en/de CC BY-SA 4.0; OpenStax *Principles of Accounting, Vol. 1* ch. 2, CC BY-NC-SA → link only). Added to the published `core-track` role (priority 3).
- **Core track content complete:** all 6 core competencies have units for all 3 levels in en/de, 12 items each and 6–9 verified resources.

**Counts:** roles 4 (1 published, 3 draft) · competencies 38 · units 36 · items 72 · resources 46

**Next:** Phase 2 — IT Support & Operations content (10 role-specific competencies; split into per-competency sub-tasks), then publish the role.

## 2026-11-11 — Phase 2: core track content for self-organisation-project-basics

**Done**
- `working-with-data` content merged ([#9](https://github.com/fdragonfpsy/open-role-academy/pull/9)).
- `self-organisation-project-basics`: 6 units (3 levels × en/de), 12 items, 9 new link-only resources (Wikipedia en/de, CC BY-SA 4.0). Added to the published `core-track` role (priority 2). Items are generated in YAML block style with quoted strings.

**Counts:** roles 4 (1 published, 3 draft) · competencies 38 · units 30 · items 60 · resources 37

**Next:** core track content for `business-finance-fundamentals` (last core sub-task), then IT Support & Operations content.

## 2026-11-11 — Phase 2: core track content for working-with-data

**Done**
- Fix for truncated answer options merged ([#8](https://github.com/fdragonfpsy/open-role-academy/pull/8)).
- `working-with-data`: 6 units (3 levels × en/de), 12 items, 8 new link-only resources (Wikipedia en/de CC BY-SA 4.0; OpenStax *Introductory Statistics 2e* ch. 2, page footer states CC BY-NC-SA → link only). Added to the published `core-track` role (priority 2).

**Counts:** roles 4 (1 published, 3 draft) · competencies 38 · units 24 · items 48 · resources 28

**Next:** core track content for `self-organisation-project-basics` and `business-finance-fundamentals`.

## 2026-11-11 — Fix: truncated answer options in items

**Done**
- `communication-collaboration` content merged ([#7](https://github.com/fdragonfpsy/open-role-academy/pull/7)).
- Found and fixed a content bug: unquoted commas in one-line YAML option mappings cut option texts short (22 options in 3 item files). Options are now written in block style, and item/option schemas are strict, so this fails validation from now on.

**Counts:** roles 4 (1 published, 3 draft) · competencies 38 · units 18 · items 36 · resources 20

**Next:** core track content for `working-with-data`.

## 2026-11-11 — Phase 2: core track content for communication-collaboration

**Done**
- `digital-ai-literacy` content merged ([#6](https://github.com/fdragonfpsy/open-role-academy/pull/6)).
- `communication-collaboration`: 6 units (3 levels × en/de), 12 items, 6 new link-only resources (Wikipedia en/de CC BY-SA 4.0; OpenStax *Organizational Behavior* chapters 9 and 11, CC BY-NC-SA → link only). Added to the published `core-track` role.

**Counts:** roles 4 (1 published, 3 draft) · competencies 38 · units 18 · items 36 · resources 20

**Next:** core track content for `working-with-data`, `self-organisation-project-basics`, `business-finance-fundamentals`.

## 2026-11-11 — Phase 2 started: core track content for digital-ai-literacy

**Done**
- Phase 1 complete: HR framework and generated `docs/FRAMEWORK.md` merged ([#5](https://github.com/fdragonfpsy/open-role-academy/pull/5)).
- Split "Core track content complete" into one sub-task per competency (ROADMAP).
- `digital-ai-literacy`: 6 units (3 levels × en/de), 12 items (4 per level), 7 resources (Wikipedia en/de, BSI, JRC DigComp — all link only, licenses checked 2026-11-11). Added to the published `core-track` role.

**Counts:** roles 4 (1 published, 3 draft) · competencies 38 · units 12 · items 24 · resources 14

**Next:** core track content for `communication-collaboration`, then `working-with-data`, `self-organisation-project-basics`, `business-finance-fundamentals`.

## 2026-11-11 — Phase 1 complete: Human Resources framework + FRAMEWORK.md

**Done**
- Finance & Accounting framework merged ([#4](https://github.com/fdragonfpsy/open-role-academy/pull/4)).
- Role `human-resources` (status `draft`): 11 role-specific competencies + 6 core competencies with targets and priorities; en/de texts, prerequisites, ESCO references.
- `docs/FRAMEWORK.md` generated from the YAML (`npm run docs:framework`); a test keeps it in sync.

**Counts:** roles 4 (1 published, 3 draft) · competencies 38 (6 core, 32 role) · units 6 · items 12 · resources 7

**Next:** Phase 2 — core track content (units en/de, ≥ 6 items and 2–4 verified resources per competency), starting with `digital-ai-literacy`.

## 2026-11-11 — Phase 1: Finance & Accounting framework

**Done**
- IT Support & Operations framework merged ([#3](https://github.com/fdragonfpsy/open-role-academy/pull/3)).
- Role `finance-accounting` (status `draft`): 11 role-specific competencies + 6 core competencies with targets and priorities; en/de texts, prerequisites, ESCO references.

**Counts:** roles 3 (1 published, 2 draft) · competencies 27 · units 6 · items 12 · resources 7

**Next:** Human Resources framework, then `docs/FRAMEWORK.md` generator.

## 2026-11-11 — Phase 1: IT Support & Operations framework

**Done**
- Core track competencies merged ([#2](https://github.com/fdragonfpsy/open-role-academy/pull/2)) — first PR merged by the automerge workflow.
- Role `it-support-operations` (status `draft`): 10 role-specific competencies + 6 core competencies with targets and priorities; all with en/de texts, prerequisites and ESCO references.
- Roles can be `draft` (hidden in UI, coverage not enforced) or `published`. Validator checks targets (none empty, non-decreasing).

**Counts:** roles 2 (1 published, 1 draft) · competencies 16 · units 6 · items 12 · resources 7

**Next:** Role Finance & Accounting framework, then Human Resources, then `docs/FRAMEWORK.md` generator.

## 2026-11-11 — Phase 1: core track competencies defined

**Done**
- Phase 0 merged ([#1](https://github.com/fdragonfpsy/open-role-academy/pull/1)).
- All 6 core-track competencies defined (en/de titles and descriptions, prerequisites, ESCO + DigComp references). `information-security-basics` now also references ESCO "cyber security" / "protect ICT devices" and requires `digital-ai-literacy`.
- Validator warns about competencies without framework references.

**Counts:** roles 1 · competencies 6 · units 6 · items 12 · resources 7

**Next:** Role IT Support & Operations (8–12 competencies with targets per level).

## 2026-11-11 — Phase 0 complete (rebuilt from scratch)

**Done**
- Astro 7 + TypeScript strict + Tailwind 4 + Preact islands, static output; npm scripts `dev`, `build`, `preview`, `lint`, `typecheck`, `test`, `validate:content`.
- i18n: English at `/`, German at `/de/`, language switcher, UI strings in `src/i18n/{en,de}.ts` with a parity test.
- Content collections + Zod schemas (`src/content/schemas.ts`, `src/content.config.ts`).
- Content validator (`npm run validate:content`): schemas, en/de parity, embed license whitelist, attribution, coverage (units per required level, ≥ 6 items, ≥ 2 per level, difficulty ranges), dead references, prerequisite cycles, unit length, license age. Tests in `tests/validator.test.ts`.
- Adaptive engine in `src/engine/` (Elo, path ordering, mastery, Leitner reviews, placement/mastery item selection, export/import) with tests and `docs/ENGINE.md`.
- GitHub Actions: `ci.yml`, `automerge.yml`, `link-check.yml` (weekly).
- `LICENSE` (MIT), `LICENSE-CONTENT` (CC BY-SA 4.0), `README.md`, `README.de.md`, `CONTRIBUTING.md`, docs (STATUS, DECISIONS, BLOCKERS, ENGINE, SOURCES).
- Legal page templates (imprint, privacy; en/de) with placeholders.
- Demo slice `information-security-basics` (core track): 3 levels × en/de units, 12 items, 7 verified resources; tested end to end in a browser (onboarding → placement → dashboard → unit → mastery check → dashboard → export).

**Counts:** roles 1 (core-track) · competencies 1 · units 6 (3 en + 3 de) · items 12 · resources 7 · tests 48

**Next:** Phase 1 — define all 6 core-track competencies (en/de, prerequisites, ESCO/DigComp refs), then the IT Support & Operations role.

**One-time settings the owner still has to make**
1. GitHub → Settings → Actions → General → Workflow permissions: "Read and write permissions" (needed by `automerge.yml` to merge and by `link-check.yml` to open issues).
2. GitHub → Settings → General: enable "Automatically delete head branches" (optional; the workflow deletes branches anyway).
3. Cloudflare Pages: create a project connected to this repository — framework preset Astro, build command `npm run build`, output directory `dist`, environment variable `NODE_VERSION=22`.
4. Fill in `{{OWNER_NAME}}`, `{{OWNER_ADDRESS}}`, `{{CONTACT_EMAIL}}` in `src/components/pages/ImprintPage.astro` and `PrivacyPage.astro` before the public launch, and have the legal templates checked.
