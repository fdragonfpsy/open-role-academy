# Sources, research base and videos

This is the binding playbook for finding material (CLAUDE.md §6 and §14). The **quality agent** follows it for every competency. Licences decide *how* a source may be used (§6); this file decides *which* sources to look for and how to judge them.

**Owner request (2026-12-04):**
- Use the newest openly accessible scientific papers in every field as a knowledge base.
- Link good YouTube videos.
- Draw on other public sources of knowledge.

**Starting point (2026-12-04):**
- 843 resources: 710 are CC BY-SA (almost all Wikipedia), 0 are videos, 0 are papers.
- Learners are mostly sent to Wikipedia.

## 0. Web access in scheduled runs (binding, learned 2026-12-04)

Scheduled runs are unattended, so nobody can approve a tool request. Two limits follow:

- **WebFetch only opens URLs that a WebSearch in this run returned, or that a page fetched in this run links to.** A URL typed from memory, built from a pattern (API endpoints, oEmbed, `doi.org/<doi>`) or copied from a repository file fails with `PROVENANCE_REQUIRED`. Do not retry it; search for it instead. Tested on 2026-12-04: a search result's EUR-Lex URL opened; a hand-built `api.crossref.org` URL was refused.
- **The shell cannot reach most websites.** The egress proxy allows package registries and GitHub, but answers 403 for EUR-Lex, gesetze-im-internet.de, Crossref and similar sites. Never use `curl` or scripts to fetch sources.

**Working pattern:**
1. **Search with the source in the query.** Examples: `site:gesetze-im-internet.de BGB 622`, `EUR-Lex Article 288 TFEU`, `"<paper title>" open access`, `"<video title>" YouTube <channel>`. Use `mode: "standard"`; switch to `"extended"` only when the standard result is thin or off-target.
2. **Fetch a URL exactly as the search returned it.** A link on a fetched page (for example the DOI link or "PDF" link on a journal page) may be fetched next.
3. **If the fetched page is thin** (EUR-Lex often returns only navigation), the search result's own page content counts as reading the source, but only if it shows the exact provision or sentence you are checking. Otherwise try another result from the same official site, or hedge or delete the claim (CLAUDE.md §8).
4. **Subagents follow the same rule.** They must search before they fetch, so give them titles and sites, not only URLs.
5. **When a source cannot be opened this way,** record it in the knowledge note under "Open questions for a human expert" and continue. It is not a blocker for the whole run.

## 1. Order of evidence (use the highest that fits the claim)

1. **Law, standards and official guidance** for rules, duties and deadlines. Examples: EUR-Lex, gesetze-im-internet.de, EDPB, BSI, NIST, BAuA. The primary text always beats a paper about it.
2. **Systematic reviews and meta-analyses** (peer-reviewed, open access) for "what works" claims. Examples: feedback, onboarding, leadership, negotiation, security awareness, forecasting.
3. **Official reports and statistics** for context and numbers, always with year and source. Examples: OECD, ILO, Eurostat, Destatis, Eurofound, Cedefop, ENISA.
4. **Open textbooks and courses** for foundations: OpenStax, OpenLearn, Saylor, open textbooks.
5. **Single peer-reviewed studies:** only when recent and directly relevant, and described as one study ("a 2024 study of 300 call-centre agents found …").
6. **Preprints** (arXiv, PsyArXiv, SSRN, bioRxiv): never the only basis for a fact; only as "emerging" with a label.
7. **Wikipedia:** orientation and an extra link. It is not counted as one of the two required non-Wikipedia resources.

**"Newest" means:**
- Prefer work from the last 5 years.
- For fast fields (AI, AI regulation, cybersecurity, data protection, e-invoicing, tax changes), prefer the last 2 years and check that nothing newer replaced it.
- Older classics stay when nothing newer exists; say how old they are.

## 2. Paper workflow (per competency, max ~6 searches)

1. **Find** with WebSearch, then fetch the result pages (§0). Hand-built API URLs do not work in scheduled runs.
   - General: `<topic> systematic review OR meta-analysis 2022..2026 open access`.
   - Aim the search at open venues by adding a site:
     - `site:europepmc.org` or `site:ncbi.nlm.nih.gov/pmc` (occupational health, psychology, life sciences);
     - `site:doaj.org` (open-access journals);
     - `site:arxiv.org` (computing, AI, quantitative finance);
     - `site:ssoar.info` (social sciences, GESIS);
     - `site:econstor.eu` (economics, ZBW);
     - `site:psycharchives.org` (psychology, ZPID);
     - `site:zenodo.org`.
   - Not used: the OpenAlex API has required a registered key since 13 Feb 2026, and agents must not create accounts or hold keys (CLAUDE.md §2). The Crossref, Europe PMC, DOAJ and arXiv APIs are fine for a human or a local script, but not for scheduled agents (§0).
2. **Check before use (all must hold):**
   - **Free to read in full** on a legal page: the publisher's open-access page, PubMed Central or Europe PMC, or an institutional repository. Abstract-only or paywalled papers are not resources; they may be cited only for a claim the abstract itself states.
   - **Peer review and venue:** the journal is listed in DOAJ or belongs to a recognised publisher or society. No predatory venues.
   - **Not retracted:**
     - Open the publisher's landing page, which shows retraction and correction notices next to the article.
     - Search `"<title>" retraction OR retracted` and `site:retractionwatch.com "<title>"`.
     - Any hit you cannot rule out means the paper is not used.
   - **The licence is read from the paper itself.** CC BY is common; CC BY-NC or ND means link only. No licence stated (free to read) means `free-access`, link only.
3. **Use:**
   - Paraphrase findings in your own words in the unit and cite the paper in `sources[]` with `usage: cited`.
   - Effect sizes, sample sizes and years only exactly as the paper states them.
   - Say how strong the evidence is ("a meta-analysis of 49 studies" vs. "one study").
   - Never copy passages.
4. **Link:**
   - Add a paper as a learner resource (`format: paper`, `doi`, `year`, `studyType`) only when it is readable for the level: usually **advanced**, sometimes practitioner.
   - For foundation, prefer a plain-language summary from an official or university source.
5. **Record:** add the finding to the competency's knowledge note (§5).

## 3. Video workflow (aim: one good video per competency and language, where one exists)

- **Where to look:**
  - Channels of public institutions, universities and open-education projects: BSI, BAuA, EU agencies, OECD, ILO, Bundesbank, Khan Academy, OpenLearn, MIT OCW, CrashCourse-style education channels.
  - ZDF **Terra X** clips, which are published under CC BY 4.0 or CC BY-SA 4.0 ([ZDF flyer](https://presseportal.zdf.de/fileadmin/zdf_upload/Wissenswertes/210114_creative-commons-clips.pdf)).
  - The **TIB AV-Portal** (scientific and OER videos, often CC BY).
  - YouTube search with the "Creative Commons" filter as a bonus, not a requirement.
- **Quality bar:**
  - Accurate against the unit and its sources (watch the transcript or description if you cannot watch).
  - ≤ 20 minutes, or give a start time in `note`.
  - Current for rule-based topics (law, tax, security: ≤ 3 years, otherwise check that nothing changed).
  - Matches the resource `language`.
  - Captions preferred.
  - No sponsored product pitches, no clickbait, no influencer selling a course, no paywall.
- **Technical rules (the validator enforces them):**
  - `format: video`, `mode: link`, never embedded (CLAUDE.md §2: no third-party iframes).
  - Canonical URL without tracking parameters (`si=`, `feature=`, `pp=`).
  - Provider = channel name.
  - Licence: `free-access` for the standard YouTube licence, or the CC licence the video states.
  - Verify that the video exists: search `"<video title>" <channel>` and fetch the video URL the search returns. The page shows the title, channel and description. A hand-built oEmbed URL does not work in scheduled runs (§0).
- Videos are **extras**; units must make sense without them.

## 4. Source catalogue (licences checked 2026-12-04 where marked ✔; otherwise check per item)

**Cross-cutting**

| Source | What for | Licence / use |
|---|---|---|
| OERSI, twillo, OER Commons, Open Textbook Library | finding OER | varies, check per item |
| OpenStax, OpenLearn, Saylor, MIT OCW, Khan Academy | foundations | see §6 table (often NC → link) |
| Europe PMC, DOAJ, Crossref, arXiv, SSOAR, EconStor, PsychArchives, Zenodo | research base | per paper |
| TIB AV-Portal | videos (tech, science, OER) | often CC BY ✔ (per video) |
| ZDF Terra X CC clips | short explainer videos | CC BY 4.0 / CC BY-SA 4.0 ✔ |
| OECD publications and data | economy, skills, work, tax, digital | CC BY 4.0 for content from 1 Jul 2024 ✔; older: OECD terms, link |
| ILO publications | work, employment, OSH, HR | CC BY 4.0 from 3 May 2023 unless stated ✔; video licences vary, check |
| European Commission (incl. JRC, ESCO, DigComp) | EU policy, frameworks, PM² | CC BY 4.0 default since 2019 ✔ (check each document) |
| Eurostat, Eurofound, Cedefop, ENISA, EU-OSHA | statistics, work, skills, security, OSH | EU reuse rules; **EU-OSHA OSHwiki has no open licence → link** ✔ |
| Destatis (GENESIS data) | German statistics | Datenlizenz Deutschland – Namensnennung 2.0 (`DL-DE-BY-2.0`) ✔ → link |
| NIST (CSF 2.0, SP 800 series) | security, risk, privacy | US public domain; may be copyrighted abroad ✔ → link, cite |
| MDN Web Docs | web development | CC BY-SA 2.5+ ✔ |
| GOV.UK, NCSC | guidance, design, security | Open Government Licence v3.0 (`OGL-UK-3.0`) — check per page, link |

**German public sources (link and cite; licences mostly not open)**
- **IT:** BSI.
- **Work:** BAuA, DGUV, BMAS.
- **Tax:** BMF and Bundeszentralamt für Steuern.
- **Finance:** Deutsche Bundesbank.
- **Data protection:** BfDI, Datenschutzkonferenz (DSK) short papers.
- **Statutes:** gesetze-im-internet.de.
- **Jobs and skills:** Bundesagentur für Arbeit (BERUFENET).
- **Background:** bpb, often CC BY-NC-ND → link only.

**Starting points by role family** (look here first, then papers)

| Role | Official / open sources | Research focus for papers |
|---|---|---|
| IT Support & Ops | BSI, NIST CSF 2.0 and SP 800-61, ENISA, CISA | security awareness, incident response, service desk metrics |
| Finance & Accounting, Controlling | HGB and UStG (gesetze-im-internet), BMF, Bundesbank, OECD tax, EconStor | budgeting, forecasting accuracy, internal controls, fraud |
| Human Resources | gesetze-im-internet (ArbZG, BUrlG, KSchG, AGG), BMAS, BAuA, Eurofound, ILO | structured interviews, onboarding, performance feedback, pay transparency |
| Sales, Marketing, Customer Service | EUR-Lex consumer law, UWG, Verbraucherzentrale (link), OECD consumer policy | negotiation, customer satisfaction, complaint handling, persuasion ethics |
| Project Management | European Commission PM² (check licence), open PM textbooks | estimation, agile vs. plan-driven, team coordination |
| Procurement & Supply Chain | EUR-Lex procurement directives, LkSG (gesetze-im-internet), BAFA, OECD due diligence | supplier risk, sustainable procurement |
| Data & Analytics | Eurostat, Destatis, OECD data, The Turing Way (check licence) | data quality, visual literacy, reproducibility |
| Software Development | MDN, OWASP (check licence), NIST SSDF | code review, testing, secure development |
| Legal & Compliance | EUR-Lex (GDPR, AI Act), EDPB, BfDI, DSK, gesetze-im-internet | compliance programme effectiveness, whistleblowing |
| People Leadership | Eurofound, ILO, SSOAR, PsychArchives | feedback, psychological safety, delegation, leadership training |
| Core track | DigComp 3.0, BSI, EU sources, OpenStax | digital skills, information literacy, AI use at work |

## 5. Knowledge notes (`docs/knowledge/<competency>.md`)

One file per competency, written by the quality agent and read by every agent working on that competency. It is not shown to learners. Format:

```
# <competency id> — knowledge note
Last research: YYYY-MM-DD · next refresh: YYYY-MM-DD

## Key findings (newest first)
- <finding in own words> — <authors year>, <study type, n/k>, <journal>, doi:<doi>, licence <id>, OA: <url>. Used in: <unit ids or "not yet">.

## Official sources
- <title> — <publisher, year/version>, <url>. Covers: <what>.

## Videos checked
- <title> — <channel, year, minutes, language>, <url>: used / rejected (<reason>).

## Open questions for a human expert
- …
```

## 6. Refresh after the first pass

When every row in `docs/QUALITY.md` is done, the quality agent switches to **refresh mode**:
- Fast fields (AI, AI regulation, cybersecurity, data protection, tax and e-invoicing) are re-searched every 3 months; all other competencies every 6 months.
- A refresh updates the knowledge note, fixes outdated claims, replaces dead or outdated links and videos, and records the date.

## Appendix: early resources (2026-11, historical)

| Resource id | Provider | License | Mode | Verified |
|---|---|---|---|---|
| wikipedia-information-security | Wikipedia (en) | CC BY-SA 4.0 | link | 2026-11-11 |
| wikipedia-phishing | Wikipedia (en) | CC BY-SA 4.0 | link | 2026-11-11 |
| wikipedia-de-informationssicherheit | Wikipedia (de) | CC BY-SA 4.0 | link | 2026-11-11 |
| bsi-sichere-passwoerter | BSI | free-access | link | 2026-11-11 |
| bsi-phishing-password-theft | BSI | free-access | link | 2026-11-11 |
| bsi-it-grundschutz | BSI | free-access | link | 2026-11-11 |
| openlearn-intro-cyber-security | OpenLearn | CC BY-NC-SA 4.0 | link | 2026-11-11 |
| wikipedia-large-language-model, wikipedia-ai-hallucination, wikipedia-information-literacy | Wikipedia (en) | CC BY-SA 4.0 | link | 2026-11-11 |
| wikipedia-de-halluzination-ki, wikipedia-de-grosses-sprachmodell | Wikipedia (de) | CC BY-SA 4.0 | link | 2026-11-11 |
| bsi-kuenstliche-intelligenz | BSI | free-access | link | 2026-11-11 |
| jrc-digcomp-framework | European Commission JRC | free-access (no license stated on page) | link | 2026-11-11 |
| wikipedia-active-listening, wikipedia-psychological-safety | Wikipedia (en) | CC BY-SA 4.0 | link | 2026-11-11 |
| wikipedia-de-aktives-zuhoeren, wikipedia-de-teamarbeit | Wikipedia (de) | CC BY-SA 4.0 | link | 2026-11-11 |
| openstax-ob-communication, openstax-ob-groups | OpenStax (*Organizational Behavior*) | CC BY-NC-SA 4.0 | link | 2026-11-11 |
| wikipedia-pivot-table, wikipedia-data-cleansing, wikipedia-misleading-graph, wikipedia-correlation-causation | Wikipedia (en) | CC BY-SA 4.0 | link | 2026-11-11 |
| wikipedia-de-tabellenkalkulation, wikipedia-de-pivot-tabelle, wikipedia-de-deskriptive-statistik | Wikipedia (de) | CC BY-SA 4.0 | link | 2026-11-11 |
| openstax-intro-stats-descriptive | OpenStax (*Introductory Statistics 2e*) | CC BY-NC-SA (page footer) | link | 2026-11-11 |
| wikipedia-time-management, wikipedia-smart-criteria, wikipedia-project-management, wikipedia-kanban-development, wikipedia-raci | Wikipedia (en) | CC BY-SA 4.0 | link | 2026-11-11 |
| wikipedia-de-eisenhower-prinzip, wikipedia-de-smart, wikipedia-de-projektmanagement, wikipedia-de-kanban-entwicklung | Wikipedia (de) | CC BY-SA 4.0 | link | 2026-11-11 |
| wikipedia-income-statement, wikipedia-balance-sheet, wikipedia-contribution-margin, wikipedia-cash-flow, wikipedia-performance-indicator | Wikipedia (en) | CC BY-SA 4.0 | link | 2026-11-11 |
| wikipedia-de-gewinn-und-verlustrechnung, wikipedia-de-bilanz, wikipedia-de-deckungsbeitrag | Wikipedia (de) | CC BY-SA 4.0 | link | 2026-11-11 |
| wikipedia-it-service-management, wikipedia-itil, wikipedia-service-level-agreement, wikipedia-incident-management-itsm, wikipedia-change-management-itsm | Wikipedia (en) | CC BY-SA 4.0 | link | 2026-11-11 |
| wikipedia-de-it-service-management, wikipedia-de-itil, wikipedia-de-service-level-agreement | Wikipedia (de) | CC BY-SA 4.0 | link | 2026-11-11 |
| wikipedia-issue-tracking-system, wikipedia-root-cause-analysis, wikipedia-five-whys, wikipedia-knowledge-base | Wikipedia (en) | CC BY-SA 4.0 | link | 2026-11-11 |
| wikipedia-de-trouble-ticket-system, wikipedia-de-5-why-methode, wikipedia-de-incident-management | Wikipedia (de) | CC BY-SA 4.0 | link | 2026-11-11 |
| wikipedia-troubleshooting, wikipedia-logging-computing, wikipedia-osi-model, wikipedia-ishikawa-diagram | Wikipedia (en) | CC BY-SA 4.0 | link | 2026-11-11 |
| wikipedia-de-logdatei, wikipedia-de-osi-modell, wikipedia-de-ursache-wirkungs-diagramm | Wikipedia (de) | CC BY-SA 4.0 | link | 2026-11-11 |
| wikipedia-identity-management, wikipedia-access-control, wikipedia-multi-factor-authentication, wikipedia-role-based-access-control | Wikipedia (en) | CC BY-SA 4.0 | link | 2026-11-12 |
| wikipedia-de-identitaetsmanagement, wikipedia-de-rollenbasierte-zugriffskontrolle, wikipedia-de-single-sign-on | Wikipedia (de) | CC BY-SA 4.0 | link | 2026-11-12 |
| wikipedia-customer-support, wikipedia-plain-language, wikipedia-remote-desktop-software, wikipedia-conflict-resolution | Wikipedia (en) | CC BY-SA 4.0 | link | 2026-11-12 |
| wikipedia-de-leichte-sprache, wikipedia-de-fernwartung, wikipedia-de-deeskalation | Wikipedia (de) | CC BY-SA 4.0 | link | 2026-11-12 |
| wikipedia-operating-system, wikipedia-patch-computing, wikipedia-disk-encryption, wikipedia-mobile-device-management | Wikipedia (en) | CC BY-SA 4.0 | link | 2026-11-12 |
| wikipedia-de-betriebssystem, wikipedia-de-patch-software, wikipedia-de-mobile-device-management | Wikipedia (de) | CC BY-SA 4.0 | link | 2026-11-12 |
| wikipedia-ip-address, wikipedia-domain-name-system, wikipedia-subnetwork, wikipedia-virtual-private-network, wikipedia-firewall-computing | Wikipedia (en) | CC BY-SA 4.0 | link | 2026-11-12 |
| wikipedia-de-ip-adresse, wikipedia-de-domain-name-system | Wikipedia (de) | CC BY-SA 4.0 | link | 2026-11-12 |
| wikipedia-backup, wikipedia-disaster-recovery, wikipedia-recovery-point-objective, wikipedia-raid | Wikipedia (en) | CC BY-SA 4.0 | link | 2026-11-12 |
| wikipedia-de-datensicherung, wikipedia-de-disaster-recovery, wikipedia-de-raid | Wikipedia (de) | CC BY-SA 4.0 | link | 2026-11-12 |
| wikipedia-it-asset-management, wikipedia-configuration-management-database, wikipedia-software-license, wikipedia-release-management | Wikipedia (en) | CC BY-SA 4.0 | link | 2026-11-12 |
| wikipedia-de-configuration-management-database, wikipedia-de-lizenzmanagement, wikipedia-de-change-management-itil | Wikipedia (de) | CC BY-SA 4.0 | link | 2026-11-12 |
| wikipedia-scripting-language, wikipedia-cron, wikipedia-version-control, wikipedia-idempotence | Wikipedia (en) | CC BY-SA 4.0 | link | 2026-11-12 |
| wikipedia-de-skriptsprache, wikipedia-de-cron, wikipedia-de-versionsverwaltung | Wikipedia (de) | CC BY-SA 4.0 | link | 2026-11-12 |
| openstax-principles-accounting-statements | OpenStax (*Principles of Accounting, Vol. 1*) | CC BY-NC-SA (page footer); no LLM ingestion without permission | link | 2026-11-11 |

## Framework references

- DigComp 2.2 (European Commission, JRC): https://joint-research-centre.ec.europa.eu/scientific-activities-z/education-and-training/digital-transformation-education/digital-competence-framework-citizens-digcomp_en
- ESCO (European Skills, Competences, Qualifications and Occupations): https://esco.ec.europa.eu/ — to be referenced per competency from Phase 1.

## Verification notes

- 2026-11-11: Wikipedia footers checked ("Text is available under the Creative Commons Attribution-ShareAlike 4.0 License"; the German footer names CC BY-SA without a version number — Wikimedia projects have used 4.0 since 2023). BSI pages are reachable and state no open license → link only. The OpenLearn course page shows a BY-NC-SA licence badge → link only; the server answers 403 to automated clients, so the weekly link check lists it for manual review.
