# endpoint-management — knowledge note
Last research: 2026-12-28 · next refresh: 2027-03-28 (fast field: patching and end-of-support dates; re-check Windows ESU terms, KEV rules and NIST sanitisation guidance)

## Key findings (newest first)
- Media sanitisation: NIST SP 800-88 Rev. 2 (published 26 Sep 2025, supersedes Rev. 1 of 2014). The NIST FAQ of 16 Jul 2026 (Q1-Q13, read in full) says: methods clear, purge, destroy; multi-pass overwriting unnecessary (Q6); degaussing is a purge for legacy magnetic media (Q8); pulverising and shredding ineffective for medium and high categories because of data density, melting or incineration named for other media (Q10, Q11, citing ISO/IEC 27040:2024 and IEEE 2883); cryptographic erase counts as purge only if the module is FIPS-validated (federal agencies), no sensitive data was in plaintext before the keys were established, strength is at least 128-bit, and the keys are permanently zeroized (Q9); whole-device sanitisation preferred (Q5); verification versus validation, documentation and certificates (Q4, Q7). The guideline body was not read; the landing page and the FAQ were. Used in: advanced, items em-a-retire-ce, em-a-retire-plaintext, em-a-shred.
- Patch management research: Dissanayake, Jayatilaka, Zahedi, Babar, arXiv 2012.00544 v3 (Aug 2021; peer-reviewed version in Information and Software Technology 144, 2022, confirmed 2027-01-02 via DBLP), systematic literature review, 72 primary studies (2002 to March 2020): 14 socio-technical challenges, 18 solution approaches, tools and practices; only 20.8 % of solutions rigorously evaluated in industry; 50 % of common challenges not directly addressed; patch testing mostly manual; practitioners often delay or refuse patches; weak collaboration and communication among stakeholders. About 40k of 125k characters read verbatim. Preprint; no journal publication confirmed; the DOI in the resource is arXiv's standard DOI form (the page showed none); no licence printed; no retraction notice seen. Used in: practitioner, item em-a-patch-evidence.
- Windows 10 end of support: Microsoft Support page (updated Nov 2026, read in full): ended 14 Oct 2025; no technical assistance, feature updates or security updates; software keeps running; consumer ESU until 12 Oct 2027; Microsoft 365 Apps security updates on Windows 10 until 10 Oct 2028; Office 2021 support ends Oct 2026. Business ESU terms not read. Used in: foundation, advanced, item em-f-end-of-support.

## Official sources
- NIST SP 800-40 Rev. 4, "Guide to Enterprise Patch Management Planning: Preventive Maintenance for Technology" (Souppaya, Scarfone; April 2022). First ~40k of ~76k characters verbatim (sections 1 to 3.1): patch management as preventive maintenance (1.1); risk responses accept, mitigate, transfer, avoid; patching and upgrading the only responses that can completely eliminate vulnerabilities without removing functionality (2.1); life cycle know, plan, execute with prepare, implement, verify, monitor (2.2, 2.3); validate authenticity and integrity, preferably automated (2.3.1). Table of contents (verbatim): maintenance groups and plans for routine patching, emergency patching, emergency mitigation, unpatchable assets, exceptions (3.4, 3.5). Sections 3.2 to 3.7 and the appendices only via summary; the content of the maintenance plans (for example canary-based rollouts) is not cited.
- CISA BOD 22-01 (read in full; no date on the copy read): applies to US federal civilian agencies; remediation of KEV entries within six months for CVEs assigned before 2021 and within two weeks for all others, adjustable in case of grave risk; KEV criteria: CVE ID, clear remediation guidance, reliable evidence of exploitation; KEV is a starting point for prioritisation, not a legal duty for companies.
- Microsoft Learn, "Create a deployment plan" (read in full; body "Last updated 2023-02-23", metadata 2025-12-09): common three-ring structure preview, limited, broad; no definite rule on the number of rings; limited ring a representative sample; advancement criteria; "red button" approach. No sizes, no time windows, no rollback procedure.
- BSI IT-Grundschutz SYS.2.1 (general client) and OPS.1.1.3 (patch and change management), Edition 2023: linked from earlier runs; not re-read this run, named in the unit only as references.
- Kept as extras: Wikipedia articles on operating systems, patches, disk encryption and MDM.

## Videos checked
- None searched this run (research budget went to the official sources). No video added.

## Not verified / dropped
- Kholoosi, Le, Babar, arXiv 2611.23267, "An Industry Perspective on Software Vulnerability Management" (57 studies): only the first ~40k characters were read; the page shows no date, venue or DOI. Not used.
- NIST SP 800-40 Rev. 4 canary and phased-rollout statements (summary only): not cited.
- BSI wording on disk-erasure for sensitive or public-sector data: not searched; the unit refers to the organisation's erasure policy instead.

## Open questions for a human expert
- Confirm that the NIST FAQ's Q9 conditions match the main text of SP 800-88 Rev. 2, and decide whether a German pointer (BSI) should be added for sanitisation.
- Business terms of Windows 10 ESU were not read; the units name only the consumer programme and tell learners to check the vendor.
- "Keep admin rights limited", "recovery keys apart from the device" and "standard image kept minimal and current" are common practice; the unit labels them as such or ties them to BSI blocks that were not re-read.
- The rollback advice for rings is the author's own (the Microsoft page has none); check that it is stated as practice.
- Dissanayake et al. is a 2021 preprint of studies up to 2020: confirm the journal version, if any, and whether newer reviews exist.
