export type WatchVideo = {
  id: string;
  title: string;
  channel: string;
  duration: string;
  category: "Incident" | "How to Stay Safe" | "Privacy Rights";
  publishedLabel: string;
  summary: string;
  /** Drop a local path like "/images/thumb-1.jpg" here when ready */
  thumbnailUrl?: string;
  /** Drop a YouTube embed URL like "https://www.youtube.com/embed/VIDEO_ID" here when ready */
  embedUrl?: string;
};

export const WATCHTUBE_VIDEOS: WatchVideo[] = [
  {
    id: "vid-01",
    title: "What Happened in the 2023 PhilHealth Medusa Ransomware Incident?",
    channel: "After the Breach · Documentary",
    duration: "04:18",
    category: "Incident",
    publishedLabel: "Case Overview · Verified Record",
    summary:
      "A clear, sourced walkthrough of the September–October 2023 timeline: from the September 22 system shutdown to PhilHealth's October 2 notice and the NPC's October 6–7 initial dump analysis.",
  },
  {
    id: "vid-02",
    title: "Ransomware Double-Extortion Explained (Why Backups Aren't Enough)",
    channel: "After the Breach · Explainer",
    duration: "02:45",
    category: "Incident",
    publishedLabel: "General Explanation · Non-Operational",
    summary:
      "Understand the difference between system availability (locked files) and data confidentiality (stolen records) in plain, non-technical language.",
  },
  {
    id: "vid-03",
    title: "How to Spot Post-Breach Phishing Texts & Fake Verification Calls",
    channel: "After the Breach · Safety Guide",
    duration: "03:30",
    category: "How to Stay Safe",
    publishedLabel: "Practical Advocacy",
    summary:
      "Learn the 3 biggest red flags scammers use after major data leaks: artificial urgency, lookalike URLs, and callers who know your name asking for OTP codes.",
  },
  {
    id: "vid-04",
    title: "Unique Passwords & Multi-Factor Authentication (MFA) in 3 Minutes",
    channel: "After the Breach · Safety Guide",
    duration: "03:12",
    category: "How to Stay Safe",
    publishedLabel: "Step-by-Step Habit",
    summary:
      "Why reusing one password turns a single breach into multiple account takeovers, and how to turn on authenticator-app MFA on your key accounts.",
  },
  {
    id: "vid-05",
    title: "Your Data Privacy Rights Under Republic Act No. 10173",
    channel: "After the Breach · Policy Brief",
    duration: "03:54",
    category: "Privacy Rights",
    publishedLabel: "Philippine Legal Context",
    summary:
      "An accessible overview of institutional duties under the Data Privacy Act of 2012 and how individuals can report privacy concerns to the National Privacy Commission.",
  },
];
