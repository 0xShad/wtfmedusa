export type SourceType = "official" | "government" | "news" | "research" | "law";

export type EvidenceClassification =
  | "confirmed"
  | "reported"
  | "general-explanation"
  | "hypothetical-risk";

export type Source = {
  id: string;
  title: string;
  publisher: string;
  publishedAt?: string;
  url: string;
  sourceType: SourceType;
  supports?: string;
};

export type TimelineEntry = {
  id: string;
  date: string;
  title: string;
  summary: string;
  contextLabel?: string;
  contextNote?: string;
  evidence: "confirmed" | "reported";
  sourceIds: string[];
};

export type DocumentaryClaim = {
  id: string;
  text: string;
  classification: EvidenceClassification;
  sourceIds: string[];
};

export type ChapterMeta = {
  number: string;
  slug: string;
  title: string;
  subtitle?: string;
};
