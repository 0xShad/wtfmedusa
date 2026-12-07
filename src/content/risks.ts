export type RiskCategoryId = "identity" | "contact" | "health";

export type RiskCategory = {
  id: RiskCategoryId;
  number: string;
  tabLabel: string;
  listLabel: string;
  headlineLines: [string, string];
  summary: string;
  misuse: string;
  action: string;
};

export const RISK_CATEGORIES: RiskCategory[] = [
  {
    id: "identity",
    number: "01",
    tabLabel: "01 IDENTITY",
    listLabel: "Identity",
    headlineLines: ["WHEN A NAME", "BECOMES A KEY."],
    summary:
      "Names and personal identifiers can help an impersonator sound legitimate or build a convincing false identity.",
    misuse:
      "Impersonation, account-recovery abuse, and convincing targeted social engineering.",
    action:
      "Verify unexpected requests through a separate, trusted channel before sharing details.",
  },
  {
    id: "contact",
    number: "02",
    tabLabel: "02 CONTACT",
    listLabel: "Contact details",
    headlineLines: ["WHEN A MESSAGE", "KNOWS WHERE TO FIND YOU."],
    summary:
      "Phone numbers, email addresses, or home addresses can make unwanted contact more targeted and more persuasive.",
    misuse:
      "Tailored phishing messages, fraudulent calls, and privacy intrusion.",
    action:
      "Do not follow links in unexpected messages. Find the institution's official website or number independently.",
  },
  {
    id: "health",
    number: "03",
    tabLabel: "03 HEALTH DATA",
    listLabel: "Health-related data",
    headlineLines: ["WHEN THE PERSONAL", "BECOMES TOO PUBLIC."],
    summary:
      "Information connected to health can be especially sensitive. This category explains a general privacy risk; it is not a claim that every type of clinical record was leaked.",
    misuse: "Stigma, discrimination, coercion, and highly personal scams.",
    action:
      "Limit further sharing. Preserve evidence of misuse and seek guidance through official privacy and institutional channels.",
  },
];
