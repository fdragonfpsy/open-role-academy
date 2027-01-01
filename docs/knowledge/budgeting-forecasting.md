# budgeting-forecasting — knowledge note
Last research: 2027-01-01 · next refresh: 2027-07-01 (check the BDU guideline for a newer version, the OpenStax pages, and whether the Beyond Budgeting and slack reviews have open full text).

## Key findings (newest first)
- OpenStax *Principles of Data Science* 5.4 (stored copy of 2027-01-01, read in full): error = actual − predicted; MAE, RMSE (penalises large errors more), MAPE (relative; not for data with zeros or negative values); hold out data to test accuracy. Licence CC BY-NC-SA 4.0 (no LLM-training use without permission) → link. Used in: advanced (en/de), items `bf-a-bias`, `bf-a-mape`.
- Hewamalage, Ackermann, Bergmeir 2023, *Data Mining and Knowledge Discovery* 37(2):788–832, doi:10.1007/s10618-022-00894-5, CC BY 4.0 (PMC9718476). Review of forecast-evaluation practice (not a finance study). Read verbatim: about the first 40k of 209k characters (MAPE clearly inadequate for values in [−1, 1]; naive forecast as a simple, often competitive benchmark). The arXiv preprint text additionally covered data leakage and seasonal-naive benchmarks verbatim; bias and MASE statements are summary-only and **not used**. Used in: advanced, item `bf-a-naive`.
- Henttu-Aho 2018, *Journal of Management Control* 29:327–360, doi:10.1007/s00187-018-00273-6, qualitative multiple-case study of three Finnish paper-industry firms, 22 interviews with 24 persons; CC BY 4.0 per a model summary of the page (not verbatim). Used only as "one small case study describes reactive and proactive uses of rolling forecasts". Used in: practitioner, advanced (resource).
- Daumoser, Hirsch, Sohn 2018, *Journal of Management Control* 29:115–159, doi:10.1007/s00187-018-0267-z, literature review on budgetary slack. Open access not shown; **abstract only** (participative budgeting can create and reduce slack; truth-inducing pay schemes produce less slack). Not a learner resource. Used in: advanced.
- Nguyen, Weigel, Hiebl 2018, *Journal of Accounting & Organizational Change* 14(3):314–337, doi:10.1108/JAOC-03-2017-0028, systematic review of 32 papers on Beyond Budgeting; **abstract only** (many organisations studied would rather improve traditional budgeting than abandon it). Not a learner resource. Used in: advanced.
- OpenStax *Principles of Accounting Vol. 2* 8.2 (stored copy of 2026-12-31): price variance = (actual price − standard price) × actual quantity purchased; quantity variance = (actual quantity used − standard quantity for actual output) × standard price; worked examples label a negative cost variance favourable. 8.5 (stored copy of 2026-12-30): management must explain variances outside a range; some companies require only unfavourable ones, many both; standards can contain budget slack; managers may "manage to the variances". Both CC BY-NC-SA 4.0 → link. Used in: all three levels.
- BDU *Grundsätze ordnungsgemäßer Planung (GoP)* v3.0, Stand March 2022 (about 80k characters verbatim, last ~8k by summary): 7.1 an approved plan is not changed; 7.3 revolving planning replaces plan values with current actuals; 6.4 regular Soll-Ist comparison with tolerance ranges leads to cause analysis and first measures; 2.3.5 deviations are to be expected; 5.3 at least three scenarios for strategic planning; 6.2 operative planning period normally three years. Association guideline, not law; no licence line seen → link.
- IHK München "Geschäftsplan und Kennzahlenmanagement" (stored copy of 2026-12-03, no Stand line): monthly GuV Soll/Ist comparison, plan values from past actuals and changed conditions, actuals from the BWA, deviations recognised early. Middle of the page unread.
- StaRUG § 1 (see `docs/knowledge/cash-liquidity-management.md`): managing body monitors developments threatening survival continuously, takes countermeasures, reports to supervisory bodies; the text names no planning method.

## Research evidence
- No open, peer-reviewed meta-analysis on budgeting practice with full text was opened. A 2025 Zenodo "meta-analysis of budget participation and budget slack" (Journal of Economics, Finance and Management Studies) was **not used**: read from the record description only, venue quality unknown, number of studies not stated.
- Units therefore rest on textbook definitions (OpenStax), an association planning guideline (BDU), a chamber page and two abstracts.

## Videos checked
- TIB AV-Portal 56575 "Definition Budgetierungsbegriff" (CC BY 4.0, Osnabrück, 2021): about university resource allocation, not company budgeting → rejected. TIB 57742 "Lösung Fallstudie Controlling": controlling in university strategy → rejected. YouTube channel "Controlling verstehen" (FH OÖ): no specific budgeting video identified → not used. tutor2u and vendor videos: commercial revision or course pages → not used. No video added in either language.

## Not verified / carried over
- Wikipedia-derived definitions carried over from the earlier units and not re-read this run: budget as a calculation plan for a defined period (foundation), forecast versus budget (foundation), zero-based budgeting needing effort (practitioner), sensitivity analysis definition (advanced).
- The sales volume/price split, the mix effect and the reporting advice are standard practice, labelled in the units as not from a cited source. OpenStax 7.2 (operating budgets) could not be opened in this run; no claim rests on it.
- Company thresholds (10 % and 500), all amounts and the forecast examples are invented.

## Open questions for a human expert
- Confirm BDU GoP 7.1/7.3 wording for the statement that an approved plan is normally not changed and that the forecast runs alongside it (part of 7.3 was summary-only).
- Decide whether the Henttu-Aho case study should stay as a learner resource, and confirm its CC BY licence on the page.
- Check whether the German statement on zero-based budgeting should be backed by a textbook source.
