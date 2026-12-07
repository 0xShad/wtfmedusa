---
description: Factual accuracy, source attribution, evidence labeling, and safety/privacy rules from the PRD.
---

# Content Accuracy, Research & Privacy Rules

Accuracy is a non-negotiable product requirement. Never sacrifice factual reliability for dramatic storytelling.

## Source Hierarchy

Prioritize sources in this order:
1. National Privacy Commission (NPC)
2. PhilHealth official announcements and advisories
3. Department of Information and Communications Technology (DICT)
4. Philippine laws, regulations, and Official Gazette publications (e.g., RA 10173, RA 10175)
5. Reputable Philippine news organizations
6. Reputable cybersecurity research (for general technical explanations only)

## Mandatory Evidence Labels

Every factual claim or explanatory panel must clearly reflect its classification:
- **CONFIRMED:** Supported by an official primary source or multiple reliable sources.
- **REPORTED:** Published by a credible news organization or attributed source, not independently confirmed as primary fact.
- **GENERAL EXPLANATION:** General cybersecurity concept (e.g., ransomware lifecycle) — never frame as the confirmed attack sequence of the PhilHealth incident.
- **HYPOTHETICAL RISK:** Illustrative breach consequence — never present as a confirmed outcome for a real person.
- **UNVERIFIED:** Exclude from the site.

## Strict Prohibitions

- Never invent dates, statistics, quotes, interviews, victim stories, or technical attack steps.
- Never attach an empty `sourceIds` array to a `confirmed` or `reported` claim or timeline entry (validate with `src/lib/source-validation.ts`).
- Never display, embed, or link to leaked datasets, real PhilHealth PINs, patient records, or screenshots containing personal information.
- Never provide operational attack instructions, exploit details, or actionable ransomware guides.
- Never present this project as an official PhilHealth, DICT, or NPC platform, and never provide legal advice or unsupported conclusions of legal liability.
