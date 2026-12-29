# change-asset-management — knowledge note
Last research: 2026-12-29 · next refresh: 2027-06-29 (slower field; re-check the DORA capability page, the GSA draft guidance status, the Queensland policy expiry metadata, NIST SP 800-128 and CIS Controls versions)

## Key findings (newest first)
- Kapel, Lennartz, Cruz, Spinellis, van Deursen, "Learning from Change: Predictive Models for Incident Prevention in a Regulated IT Environment" (ICSE-SEIP '26, DOI 10.1145/3786583.3786876, arXiv 2604.13462, CC BY 4.0). Case study at ING: about 175k closed change tickets (Nov 2022 to Oct 2023), about 2.4% (about 4k) labelled incident-inducing; gradient-boosted models compared with rule-based scoring. Abstract, introduction and method read verbatim; the results were NOT read, so no performance figure is cited. The units use only the base rate (one bank, hedged) and the lesson that a score must be checked against outcomes. Used in: practitioner, advanced, item cam-a-baserate.
- DORA, "Streamlining change approval" (page updated 30 Oct 2025, read in full, CC BY 4.0): external approval by boards or senior managers has a negative effect on delivery performance; no evidence found that formal external review goes with lower change failure rates; the page explains this with larger, less frequent releases; recommends peer review with testing, automation and monitoring, and ongoing analysis to flag high-risk changes; the board keeps a narrower role. Source data are the 2019 State of DevOps report (no figures on the page). Software delivery only. Used in: foundation, practitioner, advanced, items cam-f-control-fit, cam-a-governance.
- Google SRE, "Lessons learned from twenty years of SRE": canary all changes; a "big red button" that reverts the trigger; frequent tested rollouts give fewer surprises; test recovery before an emergency; the 13-minute configuration-change outage example. Used in: practitioner, advanced, items cam-p-rollback, cam-p-canary.

## Official sources
- GSA "Draft Guidance on Software Licensing Management" (US, 24 Apr 2026; about two thirds read): reconciling usage with purchases is core to licence auditing; review cadence quarterly, semiannual or annual depending on budget; renewal review at least 3 months before expiry; reassign unused licences. A US draft, not binding in the EU; used as practice illustration. Used in: practitioner, advanced, item cam-p-licence.
- Queensland Government "Software asset management policy" (CC BY 4.0 per page metadata, read in full): agencies keep software asset registers and use auditing or metering tools; annual compliance review; unused licences tracked, pooled and transferred. The page metadata shows an expiry date of Aug 2026 that has passed while the page still says current. Used in: practitioner, advanced.
- NIST SP 800-128 (Rev. 1, "security-focused configuration management"): only about 14% of the PDF read verbatim; statements on baselines, change control board and security impact analysis come from a model summary and are used only in general terms (one hedged sentence in advanced). Used in: foundation, advanced.
- CIS Control 1 (inventory and control of enterprise assets): only the short control description was read (aim: know the assets and find unauthorised or unmanaged ones); safeguards 1.1 to 1.5 are not on the page and were not read. Used in: foundation, practitioner, advanced, item cam-a-audit.
- NIST SP 800-88 Rev. 2 (media sanitisation): FAQ-only reading; used only for "sanitise before reuse or disposal; methods clear, purge, destroy chosen by media and sensitivity". Used in: foundation, advanced, item cam-f-retire.
- BSI OPS.1.1.3 and IT-Grundschutz, Microsoft Learn, NIST SP 800-40r4: existing resources, linked, not re-read in this run.
- Kept as extras: Wikipedia articles (EN and DE) on change management (ITSM/ITIL), CMDB, IT asset management, release management, software licence.

## Videos checked
- none searched in this run (neither en nor de). Not added.

## Not verified / dropped
- Kapel et al. 2024 "On the Difficulty of Identifying Incident-Inducing Changes" (TU Delft repository): abstract only, no licence information; not used.
- TalTech master's thesis on a CMDB compatible with ITIL and E-ITS (Kukemilk 2024): licence unspecified, only about 27% read; not used.
- NIST CSF ID.AM not verified. Legal licence-audit questions (EULAs, vendor audit rights) are left out; the units state only that you read each product's terms.
- Arithmetic examples (120/134/18 licences, 4 of 60 changes = 6.7%, 12 of 24 flagged) are the author's own; the 2.4% base rate in the item is labelled an assumption from one bank.

## Open questions for a human expert
- Confirm that the DORA statements are fairly presented for non-software changes (hardware, network) and whether ITIL 4 guidance should be added in the units.
- Read NIST SP 800-128 and CIS Control 1 safeguards in full and decide whether baselines, change control boards and inventory safeguards deserve concrete statements.
- Read the Kapel et al. results section before any performance claim is added.
- Decide whether a German source (BSI Grundschutz OPS.1.1.3, SYS or CON modules on inventory) should replace the US/Australian licence examples for a German audience.
- Add a video per language if a suitable public-institution one can be verified.
