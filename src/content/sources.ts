import type { Source } from "@/types/content";

export const OFFICIAL_SOURCES: Source[] = [
  {
    id: "src-01",
    title: "PhilHealth · Incident statement",
    publisher: "Philippine Health Insurance Corporation (PhilHealth)",
    publishedAt: "22 SEP 2023",
    url: "https://www.philhealth.gov.ph/ofclstmnts/2023/OS2023-09-23.pdf",
    sourceType: "official",
    supports:
      "Initial detection on September 22, 2023 and temporary shutdown of affected systems as a containment measure.",
  },
  {
    id: "src-02",
    title: "NPC · Breach notification statement",
    publisher: "National Privacy Commission (NPC)",
    publishedAt: "25 SEP 2023",
    url: "https://privacy.gov.ph/press-statement-on-alleged-philhealth-data-breach/",
    sourceType: "government",
    supports:
      "Receipt of breach notification from PhilHealth on September 25, 2023 and announcement of procedural review steps.",
  },
  {
    id: "src-03",
    title: "PhilHealth · Urgent public notice",
    publisher: "Philippine Health Insurance Corporation (PhilHealth)",
    publishedAt: "02 OCT 2023",
    url: "https://www.philhealth.gov.ph/ofclstmnts/2023/UN2023-10-03.pdf",
    sourceType: "official",
    supports:
      "Identification of Medusa ransomware, acknowledgement of compromised data on some servers and local workstations, and statement on the primary database.",
  },
  {
    id: "src-04",
    title: "NPC · Initial analysis and investigation",
    publisher: "National Privacy Commission (NPC)",
    publishedAt: "07 OCT 2023",
    url: "https://privacy.gov.ph/npc-takes-firm-stand-unwavering-commitment-to-protect-data-privacy-rights-in-wake-of-philHealth-data-breach/",
    sourceType: "government",
    supports:
      "Completion of NPC's initial dump analysis on October 6, 2023 (~650 GB compressed, 734 GB expanded) containing personal and sensitive personal information.",
  },
  {
    id: "src-05",
    title: "Republic Act No. 10173 · Data Privacy Act",
    publisher: "National Privacy Commission / Republic of the Philippines",
    publishedAt: "2012",
    url: "https://privacy.gov.ph/data-privacy-act/",
    sourceType: "law",
    supports:
      "Legal framework requiring organizational, physical, and technical safeguards for personal and sensitive personal information.",
  },
  {
    id: "src-06",
    title: "CICC / DICT · 2024 Philippine Cybercrime Complaints & Loss Report",
    publisher: "Cybercrime Investigation and Coordinating Center (DICT)",
    publishedAt: "2024",
    url: "https://cicc.gov.ph",
    sourceType: "government",
    supports:
      "10,004 recorded cybercrime complaints in 2024 (up from 3,317 in 2023), nearly ₱198 million in reported victim losses, and consumer/online fraud breakdown.",
  },
  {
    id: "src-07",
    title: "NPC · 2023 Personal Data Breach Notifications Summary",
    publisher: "National Privacy Commission (NPC)",
    publishedAt: "2023",
    url: "https://privacy.gov.ph",
    sourceType: "government",
    supports:
      "421 personal data breach notifications handled by the NPC in 2023 (up from 224 in 2022) across public and private sectors.",
  },
  {
    id: "src-08",
    title: "INQUIRER.net · 42M PhilHealth victims not yet notified of hacking's extent",
    publisher: "INQUIRER.net (C. Abarca)",
    publishedAt: "08 JUL 2024",
    url: "https://newsinfo.inquirer.net/1959125/philhealth-42-m-victims-of-data-leak-not-yet-notified-of-hackings-extent",
    sourceType: "news",
    supports:
      "NPC confirmation during a July 2024 legislative inquiry that roughly 42 million Filipinos had personal data compromised and had not yet been notified of the full extent.",
  },
  {
    id: "src-09",
    title: "GMA News · PhilHealth confirms antivirus subscription had expired",
    publisher: "GMA Integrated News",
    publishedAt: "09 OCT 2023",
    url: "https://www.gmanetwork.com/news/topstories/nation/884665/philhealth-confirms-antivirus-had-expired/story/",
    sourceType: "news",
    supports:
      "Confirmation that PhilHealth's endpoint antivirus subscription had expired prior to the Medusa ransomware attack amid procurement bottlenecks.",
  },
  {
    id: "src-10",
    title: "Philstar.com · PhilHealth hackers demand $300,000 – DICT",
    publisher: "Philstar.com (M. Jaymalin & R. A. Ronda)",
    publishedAt: "25 SEP 2023",
    url: "https://www.philstar.com/headlines/2023/09/25/2298836/philhealth-hackers-demand-300000-dict",
    sourceType: "news",
    supports:
      "Reported $300,000 (~₱16–17 million) ransom demand by the Medusa ransomware group.",
  },
  {
    id: "src-11",
    title: "NPC · Warning against resharing of PhilHealth leaked data (Section 25)",
    publisher: "National Privacy Commission (NPC)",
    publishedAt: "OCT 2023",
    url: "https://privacy.gov.ph/?p=44557",
    sourceType: "government",
    supports:
      "Official NPC warning that downloading or resharing leaked PhilHealth files is punishable under Section 25 of RA 10173, alongside the 'Na-leak ba ang PhilHealth Data ko?' portal.",
  },
  {
    id: "src-12",
    title: "NPC Circular No. 16-03 · Personal Data Breach Management",
    publisher: "National Privacy Commission (NPC)",
    publishedAt: "15 DEC 2016",
    url: "https://privacy.gov.ph/?p=553",
    sourceType: "law",
    supports:
      "Establishes the 72-hour mandatory breach notification requirement to the NPC and affected data subjects for reportable personal data breaches.",
  },
  {
    id: "src-13",
    title: "Republic Act No. 10175 · Cybercrime Prevention Act of 2012",
    publisher: "Republic of the Philippines / DOJ-OOC",
    publishedAt: "2012",
    url: "https://www.officialgazette.gov.ph/2012/09/12/republic-act-no-10175/",
    sourceType: "law",
    supports:
      "Defines and punishes cybercrimes including illegal access, system and data interference, computer-related fraud, and identity theft.",
  },
];

export const SOURCE_MAP: Record<string, Source> = Object.fromEntries(
  OFFICIAL_SOURCES.map((source) => [source.id, source]),
);
