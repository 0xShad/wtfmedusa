import type { TimelineEntry } from "@/types/content";

export type TimelineDetail = TimelineEntry & {
  indexLabel: string;
  shortDate: string;
  year: string;
  fullDate: string;
  modalTitle: string;
  modalSummary: string;
  sourceBadge: string;
};

export const TIMELINE_EVENTS: TimelineDetail[] = [
  {
    id: "event-01",
    indexLabel: "01 OF 04",
    date: "2023-09-22",
    shortDate: "22 SEP",
    year: "2023",
    fullDate: "22 SEPTEMBER 2023",
    title: "The systems go offline.",
    modalTitle: "THE SYSTEMS GO OFFLINE.",
    summary:
      "PhilHealth detects the attack and temporarily shuts down affected systems to contain it. Members and healthcare providers face disruption.",
    modalSummary:
      "PhilHealth reported detecting the incident on September 22 and temporarily shutting down affected systems as a containment measure. Access to online services was interrupted.",
    contextLabel: "CONTEXT",
    contextNote:
      "Initial statements should be read in sequence. Early assurances about data were later followed by an acknowledgement of compromise.",
    sourceBadge: "PHILHEALTH / OFFICIAL STATEMENT [01]",
    evidence: "confirmed",
    sourceIds: ["src-01"],
  },
  {
    id: "event-02",
    indexLabel: "02 OF 04",
    date: "2023-09-25",
    shortDate: "25 SEP",
    year: "2023",
    fullDate: "25 SEPTEMBER 2023",
    title: "The privacy regulator is notified.",
    modalTitle: "THE REGULATOR IS NOTIFIED.",
    summary:
      "The National Privacy Commission receives notification from PhilHealth and announces procedural steps including a Notice to Explain.",
    modalSummary:
      "The National Privacy Commission states that it received notification from PhilHealth on September 25. It announced procedural steps including a Notice to Explain and a scheduled hearing.",
    contextLabel: "READ CAREFULLY",
    contextNote:
      "An announced hearing or investigation is not, by itself, a finding of wrongdoing or proof that every scheduled step took place.",
    sourceBadge: "NPC / PRESS STATEMENT [02]",
    evidence: "confirmed",
    sourceIds: ["src-02"],
  },
  {
    id: "event-03",
    indexLabel: "03 OF 04",
    date: "2023-10-02",
    shortDate: "02 OCT",
    year: "2023",
    fullDate: "02 OCTOBER 2023",
    title: "Compromised data is acknowledged.",
    modalTitle: "COMPROMISE IS ACKNOWLEDGED.",
    summary:
      "PhilHealth identifies Medusa ransomware and acknowledges compromised data on some servers and local workstations while noting its primary database remained intact.",
    modalSummary:
      "In its October 2 urgent notice, PhilHealth identified Medusa ransomware and acknowledged compromised data on some servers and local workstations. It said its primary database remained intact and uninfected.",
    contextLabel: "IMPORTANT DISTINCTION",
    contextNote:
      "An intact primary database does not mean that no personal information was exposed elsewhere in the organization.",
    sourceBadge: "PHILHEALTH / URGENT NOTICE [03]",
    evidence: "confirmed",
    sourceIds: ["src-03"],
  },
  {
    id: "event-04",
    indexLabel: "04 OF 04",
    date: "2023-10-06",
    shortDate: "06 OCT",
    year: "2023",
    fullDate: "06 OCTOBER 2023",
    title: "The scale of exposure becomes clearer.",
    modalTitle: "THE EXPOSURE COMES INTO FOCUS.",
    summary:
      "NPC completes its initial analysis of the leaked dump, describing roughly 650 GB compressed (734 GB expanded) containing personal and sensitive personal information.",
    modalSummary:
      "NPC completed its initial analysis of the dump on October 6. Its October 7 statement described about 650 GB of compressed files, expanding to 734 GB, containing personal and sensitive personal information.",
    contextLabel: "DATE CHECK",
    contextNote:
      "October 6 is the analysis-completion date. October 7 is the publication date of the NPC statement. File size is not a count of affected people.",
    sourceBadge: "NPC / INITIAL ANALYSIS [04]",
    evidence: "confirmed",
    sourceIds: ["src-04"],
  },
];
