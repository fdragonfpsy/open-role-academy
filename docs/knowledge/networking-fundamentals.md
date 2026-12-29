# networking-fundamentals — knowledge note
Last research: 2026-12-29 · next refresh: 2027-06-29 (slow field: addressing and DNS basics change little; re-check NIST SP 800-207 follow-ups, NCSC guidance and any newer zero-trust reviews)

## Key findings (newest first)
- Zero trust evidence: Gambo & Almulhem, arXiv:2503.11659v2 (21 Mar 2025), systematic literature review, PRISMA-style, Scopus / Web of Science / IEEE Xplore, search 2016 to 2025, English only; CC BY 4.0 badge on the page. First ~40k of ~218k characters read verbatim (through the search strategy); the rest (taxonomy, challenges, conclusion) only as a model summary: ten application sectors, blockchain as the most common enabling technology, adoption barriers (legacy-system integration, cost and staffing, user experience, scalability, compliance), many proposals validated only by simulation or prototype. The summary also suggested that the PRISMA counts may not add up (1,774 - 831 - 40 - 5 vs 943 reported); not checked, so no study count is stated in the units. Preprint, no peer-reviewed version confirmed, no DOI on the page (the resource uses arXiv's standard DOI form), no retraction notice seen. Used in: advanced, item nf-a-evidence.
- NCSC "Network security fundamentals" (v1.0, 6 Feb 2025, read in full): segmentation makes compromise and disruption more difficult, reduces impact, makes malicious activity easier to detect; firewall rules processed top to bottom, first match wins; recommend minimum necessary allow rules and a final deny-all; allow lists uphold least privilege, deny lists have significant limitations; segmentation for management interfaces; VPN software and appliances maintained for their whole life cycle; know what to monitor for and ensure the necessary logs exist. No licence line on the page. Used in: practitioner, advanced, items nf-p-fw-order, nf-a-allowlist, nf-a-availability (context only), nf-a-capture (context only).

## Official sources
- NIST SP 800-207 Zero Trust Architecture (Aug 2020; no superseding revision named on the NIST page). First quarter of the PDF verbatim (front matter to the start of section 2.1) plus the CSRC page: "not a single architecture but a set of guiding principles"; "network location alone does not imply trust"; implicit trust zone as small as possible (abstract/section 2 passage); most enterprise infrastructures will operate in a hybrid zero trust/perimeter-based mode; implement incrementally; seven tenets of section 2.1 (the units name none verbatim). Section 3.1.2 micro-segmentation, section 7 and the last 17,591 characters were not read. "Not subject to copyright in the United States."
- RFC 1918 (BCP 5, Feb 1996, read in full): private blocks 10/8, 172.16/12, 192.168/16; usable without coordination with IANA or a registry; not for connectivity to hosts outside the enterprise. Updated by RFC 6761.
- RFC 3927 (Standards Track, May 2005): about 40k of 90k characters read. 169.254/16, first and last 256 addresses reserved, used when no other configuration mechanism is available; 169.254/16 addresses should not be handed out by DHCP servers. Router forwarding rule and the DHCP-failure fallback (Appendix A) from a summary only, so the units say only "for the local link only".
- RFC 1034 (STD 13, Nov 1987): about 40k of 132k characters read. TTL = "a time limit on how long an RR can be kept in a cache" (section 3.6); zero TTL prohibits caching. Resolver behaviour in sections 5.x only by summary. The "start of the countdown at caching time" statement in the units follows from that definition.
- NIST SP 800-77 Rev. 1 Guide to IPsec VPNs (June 2020): landing page and news item only; the guide body was not read. Used only for "a VPN provides a secure communication mechanism between computers or networks".
- NIST SP 800-41 Rev. 1 (Sep 2009): landing page only; the PDF could not be opened in this run. Not cited; default-deny wording comes from the NCSC page instead.
- Kept as extras: Wikipedia articles on IP address, DNS, subnetwork, VPN, firewall, OSI model; BSI NET.1.1 (Edition 2023, linked from an earlier run, not re-read); BSI IT-Grundschutz.

## Videos checked
- de: "Netzwerkgrundlagen - Von Ethernet bis IP" (Maximilian Wilhelm, Falk Stern, FrOSCon 2018, TIB AV-Portal, CC BY 4.0, DOI 10.5446/45836). The TIB page was read, the video was not watched; length not shown (estimated); covers Ethernet, MAC and IP addresses, CIDR subnetting, RFC 1918/3927 ranges, routing tables, Linux iproute2; DNS not covered; a conference talk for people who already work in IT, so it is attached to the practitioner level only.
- en: no video checked this run. Not added.

## Not verified / dropped
- MDN German "Wie funktioniert das Internet?" (modified 2026-12-15): the page says content is under "a Creative Commons licence" without naming it, so it is `free-access`, link only. It covers street-address analogy and domain names but not DNS by name. The English MDN article was not reached (no URL on the page).
- Cloudflare German "Wie funktioniert das Internet?": no title or licence line in the fetched text; not used.
- PMC10892953 ("A Review and Comparative Analysis of Relevant Approaches of Zero Trust Network Model"): the page could not be opened (PROVENANCE_REQUIRED after redirect); not used.
- ASD "Implementing network segmentation and segregation" (cyber.gov.au): the fetch failed; not used.
- Whether the NCSC page is under OGL: not stated on the page.
- OSI layers, VLAN standard (IEEE 802.1Q), Wi-Fi causes, port numbers beyond 443: not sourced; labelled "common practice" or left out.

## Open questions for a human expert
- Confirm that the NIST SP 800-207 statements about the trust zone and the hybrid mode match sections 2 and 7 (only the first quarter was read verbatim).
- Decide whether a peer-reviewed zero-trust review should replace the Gambo & Almulhem preprint, and check its PRISMA numbers if the preprint stays.
- The overlap advice (renumber or translate) and the "lower the TTL one old TTL period before the move" rule are standard practice and derived from the sources, not quoted from them.
- The ping caveat ("some devices and firewalls do not answer ping") and the cable-versus-Wi-Fi advice are common practice; NIST SP 800-41 could not be opened to source them.
- Add a German public source (BSI NET.1.1 / NET.3.2) with re-read text if the units are to cite German guidance explicitly.
