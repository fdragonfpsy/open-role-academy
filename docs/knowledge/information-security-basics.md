# information-security-basics — knowledge note
Last research: 2026-12-14 · next refresh: 2027-03-14 (fast field)

## Key findings (newest first)
- Annual phishing training showed no meaningful association with failing phishing tests (odds ratio 0.998 per 30 days since training, p = 0.06); embedded training shown after a failed simulation reduced failures slightly (odds ratio 0.905, roughly 1.7–2 percentage points). 8-month randomised trial plus observational analysis, 19,789 employees of one US health organisation; click-only metric, one organisation — Ho, Mirian, Luo et al. 2025, UC San Diego, PDF on authors' site (venue IEEE S&P 2025 inferred from a reference, not shown on the page), no DOI or licence seen, free-access, link only. No retraction seen. Used in: advanced unit (en/de), item `isb-a-awareness-evidence`.
- Cybersecurity training studies: 142 included studies, most report positive effects; median sample 96, many student samples, only 13 randomised, mostly knowledge/intention outcomes, no risk-of-bias assessment, search November 2021 — Prümmer, van Steen, van den Berg 2024, systematic review, Computers & Security 136:103585, doi:10.1016/j.cose.2023.103585, CC BY 4.0 (stated on the paper), OA: Leiden repository. First ~29% read verbatim, rest through a tool summary; counts of positive/mixed/negative studies not used because the figures could not be reconciled. Used in: advanced unit.
- Emerging (preprint, not peer-reviewed): Rozema & Davis 2025, arXiv 2506.19899, randomised study at a US fintech firm, 12,511 participants; click rate 10.4% (control 9.8%, trained 10.5%), training effect on clicks p = 0.450. Not used in units (preprint rule); listed here as supporting context.

## Official sources
- BSI, "Sichere Passwörter erstellen" (page updated 2025-12): short complex password ≥ 8 characters from 4 character types, long password ≥ 25 characters, passphrase of 5–6 random words, no names/birthdays/patterns/simple variants, password manager, 2FA. Used in: foundation units, items `isb-f-password-choice`, `isb-f-password-reuse`.
- BSI press release 30 Jan 2026: blanket routine password change is no longer a modern protective measure; recommends unique passwords, password manager, 2FA, passkeys. Used in: foundation units, item `isb-f-password-change`.
- BSI, "Wie sicher und einfach sind Verfahren der Zwei-Faktor-Authentisierung?" (updated 2026-07): e-mail TAN, SMS TAN and TOTP do not protect against real-time phishing; synced and device-bound passkeys resist common phishing; eID resists all considered scenarios; recovery should be checked at setup (backup codes, two-step recovery). Detailed rating tables in linked PDFs were not read. Used in: practitioner/advanced units, items `isb-p-2fa-realtime`, `isb-a-defense-in-depth`.
- BSI, "Social engineering" (EN, metadata 2024-08): definition (misleading people to disclose data, bypass security, install malware), exploits helpfulness, trust, fear, respect for authority; names phishing and CEO fraud; main organisational recommendation is awareness. Used in: foundation/practitioner units, item `isb-p-ceo-fraud`.
- BSI, "NIS-2-Pflichten" (updated 2025-12): about 29,500 regulated entities; management responsible for implementation and oversight; ten measure groups (§ 30(2) BSIG as summarised on the page: risk analysis, incident handling, business continuity incl. backup management, supply chain, effectiveness assessment, basic training, cryptography, personnel/access/asset, MFA etc.); reporting: early warning 24 h, notification 72 h, final report 30 days, via BSI portal; registration within three months. Used in: advanced unit, item `isb-a-nis2-reporting`.
- BSI press release 5 Dec 2025: NIS-2 implementation law promulgated 5 Dec 2025, in force the next day (reading of "ab morgen"); portal opened 6 Jan 2026. The units say "December 2025".
- NCSC (UK), "Phishing attacks: defending your organisation" (v2.0, reviewed 13 Feb 2024): four layers; do not punish staff for simulation failures; measure reports as well as clicks. Used in: advanced unit.
- NIST SP 1300, CSF 2.0 Small Business Quick-Start Guide (Feb 2024): only title/date/abstract confirmed, full PDF could not be opened → not used.
- BSI Maßnahmenkatalog Ransomware (2022): only the landing page opened, PDF content not read → backup advice is stated as common good practice plus the BSI NIS-2 mention of backup management.

## Videos checked
- "Animiertes Erklärvideo: Phishing" — BSI, de, page updated 2024-02, duration not shown, https://www.bsi.bund.de/SharedDocs/Videos/DE/BSI/VerbraucherInnen/Phishing.html: used (link, foundation; only the page, not the video file, was read).
- English: NCSC "Phishing Attacks" YouTube video (watch?v=kPte4kL182s) — could not be opened (rate limit) → not used. BSI "Passwörter verwalten mit dem Passwort-Manager" (YouTube 3VbIEE_WdW0) could not be opened → not used.

## Open questions for a human expert
- Confirm the German NIS-2 details against the BSIG text (§ 30 measures, § 32 reporting deadlines, thresholds for "wichtige/besonders wichtige Einrichtungen"); units rely on the BSI page, and the "in force December 2025" date rests on the press release wording.
- BSI password length examples are consumer guidance; check whether a workplace policy (e.g. a 12-character minimum) should be named.
- Backup claims (separated, tested) are general good practice, not taken from a source opened in this run.
- CIA triad definitions are textbook usage; no new standard text (ISO/IEC 27000) was read.
- Ho et al. 2025 venue and licence; Prümmer et al. rest partly on a summary of the full text.
