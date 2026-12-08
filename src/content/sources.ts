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
];

export const SOURCE_MAP: Record<string, Source> = Object.fromEntries(
  OFFICIAL_SOURCES.map((source) => [source.id, source]),
);
