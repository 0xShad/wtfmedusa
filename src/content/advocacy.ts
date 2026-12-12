export type ScamChannel = "SMS" | "Messenger" | "Email";

export interface PhScamExample {
  id: string;
  channel: ScamChannel;
  sender: string;
  timestamp: string;
  message: string;
  highlightedFragment?: string;
  isScam: boolean;
  verdictTitle: string;
  redFlags: string[];
  quickRule: string;
}

export interface CyberThreatCard {
  id: string;
  number: string;
  title: string;
  tag: string;
  summary: string;
  phExample: string;
  goldenRule: string;
}

export interface FamilyChecklistItem {
  id: string;
  title: string;
  tip: string;
  forWhom: string;
}

export interface ReportingChannel {
  id: string;
  agency: string;
  shortName: string;
  hotlineOrPortal: string;
  whenToContact: string;
  url: string;
}

export const PH_SCAM_EXAMPLES: PhScamExample[] = [
  {
    id: "gcash-suspend",
    channel: "SMS",
    sender: "GCash-Alert",
    timestamp: "09:14 AM",
    message:
      "URGENT: Your e-wallet will be suspended in 2 hours due to unverified KYC. Log in immediately to keep your balance: gcash-verify-ph.xyz/login",
    highlightedFragment: "gcash-verify-ph.xyz/login",
    isScam: true,
    verdictTitle: "SMISHING (SMS PHISHING)",
    redFlags: [
      "Creates panic with a fake 2-hour deadline.",
      "Uses a lookalike .xyz link instead of the official app.",
      "Real PH banks & e-wallets removed clickable links from SMS.",
    ],
    quickRule: "Never tap SMS links. Open the official app directly.",
  },
  {
    id: "parcel-fee",
    channel: "SMS",
    sender: "+63 917 804 2219",
    timestamp: "02:38 PM",
    message:
      "PH-Delivery: Your parcel #PH8821 failed delivery due to incomplete address. Pay ₱25 redelivery fee here: ph-parcel-claim.top",
    highlightedFragment: "ph-parcel-claim.top",
    isScam: true,
    verdictTitle: "FAKE PARCEL FEE SCAM",
    redFlags: [
      "Sent from a random personal mobile number.",
      "Tiny ₱25 fee is bait to steal your card number and OTP.",
      "Suspicious .top domain unrelated to any real courier.",
    ],
    quickRule: "Track deliveries only inside Lazada, Shopee, or courier apps.",
  },
  {
    id: "bpi-safe-advisory",
    channel: "SMS",
    sender: "BankAdvisory",
    timestamp: "11:05 AM",
    message:
      "Security Reminder: Never share your 6-digit One-Time PIN (OTP) or password with anyone, including bank staff. We never send clickable links via SMS.",
    isScam: false,
    verdictTitle: "LEGITIMATE SECURITY ADVISORY",
    redFlags: [
      "Contains zero clickable links or login requests.",
      "Does not pressure you with urgent threats or prizes.",
      "Reinforces safe habits instead of asking for personal data.",
    ],
    quickRule: "Official advisories inform you—they never ask for OTPs.",
  },
  {
    id: "family-emergency-chat",
    channel: "Messenger",
    sender: "Unknown Account (Same Photo)",
    timestamp: "08:42 PM",
    message:
      "Tita! Na-ospital si Kuya, need ₱8,500 deposit now! Lowbat phone ko kaya ibang account gamit ko. Pa-GCash sa 0995-XXX-XXXX, wag ka muna tumawag!",
    highlightedFragment: "wag ka muna tumawag!",
    isScam: true,
    verdictTitle: "IMPERSONATION / EMERGENCY SCAM",
    redFlags: [
      "Uses panic and medical emergencies to stop you from thinking.",
      "Asks you to send money to a different number/account.",
      "Tells you NOT to call so you cannot verify their voice.",
    ],
    quickRule: "Always call your relative's real number before sending money.",
  },
  {
    id: "philhealth-rebate",
    channel: "SMS",
    sender: "Gov-BenefitPH",
    timestamp: "04:19 PM",
    message:
      "PhilHealth Member Notice: Claim your ₱5,000 health rebate today. Reply with your PhilHealth PIN, birthdate, and 6-digit OTP to verify.",
    highlightedFragment: "PhilHealth PIN, birthdate, and 6-digit OTP",
    isScam: true,
    verdictTitle: "POST-BREACH IMPERSONATION SCAM",
    redFlags: [
      "No government agency distributes cash rebates via random SMS.",
      "Harvests sensitive ID numbers + OTPs for identity theft.",
      "Scammers often exploit public news about data breaches.",
    ],
    quickRule: "Verify government programs only on official .gov.ph sites.",
  },
];

export const CYBER_THREATS: CyberThreatCard[] = [
  {
    id: "phishing",
    number: "01",
    title: "PHISHING & SMISHING",
    tag: "FAKE LINKS",
    summary:
      "Fraudulent texts, emails, or chats disguised as trusted banks, couriers, or government agencies to steal logins.",
    phExample:
      "Fake GCash, BDO/BPI, PhilPost, or SSS texts with urgent links asking you to 're-verify' your account.",
    goldenRule: "Ignore clickable SMS links. Open the official app yourself.",
  },
  {
    id: "otp-scams",
    number: "02",
    title: "OTP & SOCIAL ENGINEERING",
    tag: "HUMAN MANIPULATION",
    summary:
      "Scammers impersonate bank agents, buyers, or panicked relatives to trick you into reading out a 6-digit OTP.",
    phExample:
      "'Tita, emergency!' Messenger chats or fake 'bank fraud' callers asking for the code texted to your phone.",
    goldenRule: "Your 6-digit OTP is the key to your money. Never share it.",
  },
  {
    id: "ransomware",
    number: "03",
    title: "RANSOMWARE & MALWARE",
    tag: "SYSTEM LOCKOUT",
    summary:
      "Malicious software that locks files or steals institutional databases, demanding payment to restore access.",
    phExample:
      "Fake 'free movie' APK downloads on phones, or major attacks like the 2023 PhilHealth Medusa ransomware breach.",
    goldenRule: "Avoid unknown APK files and keep apps and devices updated.",
  },
  {
    id: "data-privacy",
    number: "04",
    title: "DATA PRIVACY & IDENTITY THEFT",
    tag: "RA 10173 · RA 10175",
    summary:
      "When personal records leak or get overshared online, criminals use them for targeted scams and fake loans.",
    phExample:
      "Posting government IDs publicly, or leaked phone/health records being abused for realistic scam texts.",
    goldenRule: "Share only what is needed—and protect sensitive IDs offline.",
  },
];

export const FAMILY_SAFETY_CHECKLIST: FamilyChecklistItem[] = [
  {
    id: "otp-rule",
    title: "Agree on a strict 'Zero OTP Sharing' rule",
    tip: "Tell parents and seniors: no bank, GCash agent, or government office will ever ask for a 6-digit code.",
    forWhom: "Parents & Seniors",
  },
  {
    id: "call-first",
    title: "Set a 'Call First' rule for emergency money chats",
    tip: "If a relative asks for urgent GCash on Messenger, call their saved phone number before sending anything.",
    forWhom: "Whole Family",
  },
  {
    id: "enable-2fa",
    title: "Turn on 2FA & app PINs on key accounts",
    tip: "Lock Facebook, Messenger, Gmail, GCash, and Maya with strong passwords and two-factor authentication.",
    forWhom: "Everyone",
  },
  {
    id: "no-sms-links",
    title: "Delete SMS texts with clickable links",
    tip: "Even if the sender name says a real bank or e-wallet, spoofed sender IDs are common in the Philippines.",
    forWhom: "Daily Mobile Users",
  },
  {
    id: "block-unknown-apks",
    title: "Install apps only from Google Play or App Store",
    tip: "Disable 'Install unknown apps' on family Android phones to block spyware and fake loan/banking APKs.",
    forWhom: "Android Users",
  },
  {
    id: "save-hotlines",
    title: "Save official PH cybercrime reporting numbers",
    tip: "Keep CICC Hotline 1326 and your bank's fraud hotline saved so you can act fast if something happens.",
    forWhom: "Emergency Ready",
  },
];

export const PH_REPORTING_CHANNELS: ReportingChannel[] = [
  {
    id: "cicc",
    agency: "Cybercrime Investigation & Coordinating Center (DICT)",
    shortName: "CICC / DICT",
    hotlineOrPortal: "Hotline 1326",
    whenToContact: "Online scams, phishing SMS, e-wallet fraud, and cybercrime reports.",
    url: "https://cicc.gov.ph",
  },
  {
    id: "npc",
    agency: "National Privacy Commission",
    shortName: "NPC",
    hotlineOrPortal: "privacy.gov.ph",
    whenToContact: "Data privacy violations, unauthorized ID/data leaks, and RA 10173 concerns.",
    url: "https://privacy.gov.ph",
  },
  {
    id: "pnp-acg",
    agency: "PNP Anti-Cybercrime Group",
    shortName: "PNP-ACG",
    hotlineOrPortal: "acg.pnp.gov.ph",
    whenToContact: "Account hijacking, online extortion, impersonation, and RA 10175 cases.",
    url: "https://acg.pnp.gov.ph",
  },
  {
    id: "nbi-ccd",
    agency: "NBI Cybercrime Division",
    shortName: "NBI-CCD",
    hotlineOrPortal: "nbi.gov.ph",
    whenToContact: "Formal cybercrime complaints, identity theft, and financial fraud investigations.",
    url: "https://nbi.gov.ph",
  },
];

export interface TunnelBeat {
  id: string;
  index: string;
  image: string;
  imageAlt: string;
  evidence: "CONFIRMED" | "REPORTED" | "GENERAL EXPLANATION";
  kicker: string;
  headline: string;
  metricPrefix?: string;
  metricValue: number;
  metricSuffix: string;
  metricLabel: string;
  detail: string;
  exposedChips?: string[];
  spatialTag: string;
  widgetLines: string[];
  modalFacts: string[];
  familyTakeaway: string;
}

export const BREACH_TUNNEL_BEATS: TunnelBeat[] = [
  {
    id: "beat-shutdown",
    index: "01 / 05",
    image: "/images/hero-server-corridor.png",
    imageAlt: "Dark institutional server corridor during emergency shutdown",
    evidence: "CONFIRMED",
    kicker: "SEPTEMBER 22, 2023 · INITIAL DISRUPTION",
    headline: "SYSTEMS GO DARK",
    metricValue: 10,
    metricSuffix: " DAYS",
    metricLabel:
      "From initial attack (Sept 22) to PhilHealth's official compromise notice (Oct 2)",
    detail:
      "Medusa ransomware encrypted PhilHealth workstations and forced its website and e-claims offline—reverting hospitals to manual transactions. Inquiries later revealed its endpoint antivirus subscription had expired due to procurement bottlenecks.",
    exposedChips: [
      "Manual E-Claims",
      "Expired Antivirus",
      "Medusa Ransomware",
    ],
    spatialTag: "SYSTEM STATUS · OFFLINE",
    widgetLines: [
      "[09-22] Medusa ransomware hits internal workstations",
      "[09-22] Website & e-claims offline; manual processing",
      "[10-02] Compromise notice & formal ransom refusal",
    ],
    modalFacts: [
      "On September 22, 2023, PhilHealth suffered a Medusa ransomware attack, coordinated with DICT, and temporarily took its website and e-claims offline—forcing manual transactions.",
      "Subsequent investigations revealed PhilHealth's endpoint antivirus subscription had expired prior to the attack due to government procurement bottlenecks (initial entry vector not established by reviewed sources).",
      "In its October 2, 2023 public notice, PhilHealth acknowledged compromised data on some servers and workstations while stating its primary database remained intact.",
    ],
    familyTakeaway:
      "When a major agency goes offline, scammers immediately send fake 'system update' or 'rebate' links claiming you must re-register.",
  },
  {
    id: "beat-volume",
    index: "02 / 05",
    image: "/images/institutional-exterior.png",
    imageAlt: "Institutional headquarters exterior at dusk",
    evidence: "CONFIRMED",
    kicker: "OCTOBER 5–7, 2023 · NPC DUMP ANALYSIS",
    headline: "FILES PULLED FROM WORKSTATIONS",
    metricValue: 734,
    metricSuffix: " GB",
    metricLabel:
      "Extracted data yielded from ~650 GB of compressed files posted on the dark web (NPC)",
    detail:
      "On October 5, 2023, files attributed to Medusa were posted on the dark web. The NPC confirmed ~650 GB of compressed files yielded 734 GB of extracted personal and sensitive personal information.",
    exposedChips: [
      "650 GB Compressed",
      "734 GB Extracted (NPC)",
      "Local Workstations",
    ],
    spatialTag: "NPC ANALYSIS · 734 GB EXTRACTED",
    widgetLines: [
      "~650 GB compressed → 734 GB extracted (NPC)",
      "Primary DB intact; servers & workstations hit",
      "~42 million Filipinos affected (NPC, Jul 2024)",
    ],
    modalFacts: [
      "On October 5, 2023, files attributed to the Medusa ransomware group were posted online after the ransom deadline passed.",
      "The National Privacy Commission (NPC) reported that ~650 GB of compressed files yielded 734 GB of extracted data containing personal and sensitive personal information.",
      "PhilHealth reported its primary database remained intact, showing why agencies must also secure records stored on daily operational workstations and segment networks.",
      "In July 2024, the NPC confirmed during a legislative inquiry that roughly 42 million Filipinos had their personal data compromised.",
    ],
    familyTakeaway:
      "Never assume a breach only hits 'the cloud'—scanned IDs and records stored on local office workstations can expose millions of citizens.",
  },
  {
    id: "beat-ransom",
    index: "03 / 05",
    image: "/newspaper.jpg",
    imageAlt: "Newspaper broadsheet covering the Philippine ransomware breach",
    evidence: "REPORTED",
    kicker: "DOUBLE EXTORTION · OCT 2–5, 2023",
    headline: "RANSOM DEMANDED — REJECTED",
    metricPrefix: "$",
    metricValue: 300000,
    metricSuffix: "",
    metricLabel:
      "Reported USD ransom (~₱16–17M) demanded by Medusa; formally refused Oct 2, 2023",
    detail:
      "Using double extortion, Medusa encrypted workstations and exfiltrated records before demanding $300,000 (~₱16–17M). PhilHealth formally refused to pay on October 2, and attackers posted the files on October 5.",
    exposedChips: ["$300K (~₱16–17M)", "Refused Oct 2", "Leaked Oct 5"],
    spatialTag: "EXTORTION · $300,000 USD",
    widgetLines: [
      "DEMAND: $300,000 USD (~₱16–17M)",
      "OCT 02: PhilHealth formally refuses ransom",
      "OCT 05: Stolen archives posted on dark web",
    ],
    modalFacts: [
      "Reports documented Medusa's $300,000 (approximately ₱16–17 million) ransom demand after encrypting workstations and exfiltrating member and employee records.",
      "PhilHealth formally refused to pay the ransom on October 2, 2023; restoring systems could not reverse the disclosure once files were published on October 5.",
      "Under Philippine law, RA 10175 holds attackers criminally liable, while RA 10173 still holds institutions accountable for safeguards and breach notification.",
    ],
    familyTakeaway:
      "Ransomware hits individuals too—keep offline backups of family files and never pay unknown extortionists who threaten to leak your data.",
  },
  {
    id: "beat-records",
    index: "04 / 05",
    image: "/images/anonymous-commuter.png",
    imageAlt: "Everyday Filipino commuter representing affected citizens",
    evidence: "CONFIRMED",
    kicker: "OCT 2, 2023 & JULY 2024 · HUMAN IMPACT",
    headline: "42 MILLION REAL PEOPLE AFFECTED",
    metricValue: 42,
    metricSuffix: "M",
    metricLabel:
      "Filipinos whose personal data was confirmed compromised (NPC, July 2024)",
    detail:
      "PhilHealth's Oct 2 notice named names, addresses, birthdates, and PhilHealth IDs. In July 2024, the NPC confirmed roughly 42 million Filipinos were affected—many still not notified of the full extent.",
    exposedChips: [
      "Full Name",
      "Home Address",
      "Date of Birth",
      "PhilHealth ID #",
      "Employee Records",
      "Sensitive Personal Info",
    ],
    spatialTag: "AFFECTED CITIZENS · ~42 MILLION",
    widgetLines: [
      "OCT 2023: Names, addresses, DOB, PhilHealth IDs",
      "JUL 2024: ~42M affected; full notification delayed",
      "SEC 25 DPA: Resharing leaked files is illegal",
    ],
    modalFacts: [
      "PhilHealth's October 2, 2023 public notice identified names, addresses, dates of birth, and PhilHealth identification numbers among compromised records.",
      "In July 2024, the NPC confirmed roughly 42 million Filipinos were affected, while reporting indicated members had not yet been notified of the full extent despite NPC Circular 16-03's 72-hour rule.",
      "Unlike passwords, birthdates and government IDs cannot be easily changed—and downloading or resharing the leaked files is itself an offense under Section 25 of RA 10173.",
    ],
    familyTakeaway:
      "Check your status via the NPC's 'Na-leak ba ang PhilHealth Data ko?' portal, never download or forward leaked files, and never post government IDs online.",
  },
  {
    id: "beat-aftermath",
    index: "05 / 05",
    image: "/person.png",
    imageAlt: "Portrait illustrating compromised personal identity and exposed data risks",
    evidence: "GENERAL EXPLANATION",
    kicker: "CHECK. PROTECT. REPORT.",
    headline: "ONE BREACH FUELS THOUSANDS OF SCAMS",
    metricValue: 1326,
    metricSuffix: "",
    metricLabel:
      "CICC Anti-Scam Hotline — because leaked data powers targeted phishing",
    detail:
      "Published personal data cannot be pulled back offline. Scammers reuse leaked details to send realistic PhilHealth, GCash, and bank scams to families.",
    exposedChips: ["Check (NPC Portal)", "Protect (Verify First)", "Report (1326 / NPC)"],
    spatialTag: "ACTION FRAMEWORK · CHECK · PROTECT · REPORT",
    widgetLines: [
      "CHECK: Use NPC's official PhilHealth leak portal",
      "PROTECT: Verify unexpected calls/SMS directly",
      "REPORT: Scams to 1326; leaked files to NPC",
    ],
    modalFacts: [
      "Once PII is posted online, it cannot be fully retrieved—leaving citizens vulnerable to long-term phishing, impersonation, and financial fraud.",
      "Do NOT download or reshare leaked files: the NPC warns this carries penalties under Section 25 of the Data Privacy Act (RA 10173).",
      "Follow Check. Protect. Report.: verify exposure via the NPC portal, ignore unexpected links/OTP requests, and report scams to CICC 1326 or NPC.",
    ],
    familyTakeaway:
      "Knowing your name or birthdate does NOT prove a caller is legitimate. Never tap SMS links and never read a 6-digit OTP aloud.",
  },
];

export const PHILHEALTH_CASE_HIGHLIGHTS = [
  {
    label: "CONFIRMED",
    stat: "SEPT 22, 2023",
    detail:
      "PhilHealth systems were disrupted by a Medusa ransomware attack, prompting an emergency shutdown of online portals.",
  },
  {
    label: "CONFIRMED",
    stat: "SHARED IMPACT",
    detail:
      "Official NPC & PhilHealth updates confirmed that compromised member and employee data increases real-world privacy risks.",
  },
  {
    label: "GENERAL EXPLANATION",
    stat: "WHY IT MATTERS TO YOU",
    detail:
      "After major breaches, scammers often reuse leaked contact details to send more convincing phishing SMS and fake calls.",
  },
] as const;

export type AdvocacyLang = "en" | "tl";

export interface EmergencyStep {
  step: string;
  title: { en: string; tl: string };
  detail: { en: string; tl: string };
}

export const EMERGENCY_RESPONSE_STEPS: EmergencyStep[] = [
  {
    step: "01",
    title: {
      en: "Stop replying and disconnect",
      tl: "Huwag nang mag-reply at i-disconnect muna",
    },
    detail: {
      en: "Close the fake page, end the call, and turn on Airplane Mode if you installed an unknown APK file.",
      tl: "Isara agad ang fake site o tawag. Kung may na-download na kahina-hinalang APK, i-Airplane Mode muna ang phone.",
    },
  },
  {
    step: "02",
    title: {
      en: "Lock your e-wallet & bank immediately",
      tl: "I-lock agad ang GCash, Maya, o bank account",
    },
    detail: {
      en: "Open the real app or call your bank's official fraud hotline to freeze cards, reset MPINs, and block transfers.",
      tl: "Buksan ang totoong app o tumawag sa official hotline ng bank/e-wallet para i-freeze ang card at palitan ang MPIN.",
    },
  },
  {
    step: "03",
    title: {
      en: "Change passwords & turn on 2FA",
      tl: "Palitan ang password at i-on ang 2FA",
    },
    detail: {
      en: "Start with your main email (Gmail), then Facebook, banking, and e-wallets—using a different password for each.",
      tl: "Unahin ang main email (Gmail), sunod ang Facebook at banking apps. Gumamit ng magkaibang password sa bawat isa.",
    },
  },
  {
    step: "04",
    title: {
      en: "Screenshot all evidence before deleting",
      tl: "I-screenshot lahat ng ebidensya bago i-delete",
    },
    detail: {
      en: "Save screenshots of the SMS, sender number, link, chat, transaction reference, and scammer account name.",
      tl: "I-save ang screenshot ng text, number, link, chat, at reference number para may maipakita sa imbestigasyon.",
    },
  },
  {
    step: "05",
    title: {
      en: "Report to CICC 1326 & warn your family",
      tl: "I-report sa CICC 1326 at sabihan ang pamilya",
    },
    detail: {
      en: "Call Hotline 1326 (24/7) and message your family group chat right away so scammers cannot impersonate you.",
      tl: "Tumawag sa CICC Hotline 1326 (24/7) at i-chat agad ang pamilya para hindi sila ma-scam gamit ang pangalan mo.",
    },
  },
];

export interface DataPrivacyRight {
  id: string;
  number: string;
  title: { en: string; tl: string };
  summary: { en: string; tl: string };
  howToUse: { en: string; tl: string };
}

export const RA10173_DATA_RIGHTS: DataPrivacyRight[] = [
  {
    id: "right-informed",
    number: "01",
    title: {
      en: "Right to Be Informed",
      tl: "Karapatang Malaman (Right to Be Informed)",
    },
    summary: {
      en: "Organizations must tell you why they collect your data, how they protect it, and notify you if a serious breach exposes your records.",
      tl: "Dapat sabihin ng ahensya o kumpanya kung bakit kinokolekta ang data mo, paano ito pinoprotektahan, at ipaalam kung may data breach.",
    },
    howToUse: {
      en: "Check official advisories (e.g., NPC / agency .gov.ph pages) after a breach—never rely on forwarded SMS links.",
      tl: "Sa official .gov.ph pages lang mag-check ng breach updates—huwag sa forwarded text o link.",
    },
  },
  {
    id: "right-access",
    number: "02",
    title: {
      en: "Right to Access & Rectify",
      tl: "Karapatang Makakita at Magpatama ng Record",
    },
    summary: {
      en: "You can ask what personal information an organization holds about you and demand correction of inaccurate records.",
      tl: "May karapatan kang malaman kung anong personal info ang hawak nila at ipatama kung may mali.",
    },
    howToUse: {
      en: "Contact the organization's Data Protection Officer (DPO) when requesting corrections or updates.",
      tl: "Makipag-ugnayan sa Data Protection Officer (DPO) ng organisasyon para sa opisyal na request.",
    },
  },
  {
    id: "right-object",
    number: "03",
    title: {
      en: "Right to Object & Erasure",
      tl: "Karapatang Tumanggi at Magpa-bura ng Data",
    },
    summary: {
      en: "You can refuse unnecessary data collection (such as spam marketing) and ask to remove data that is no longer needed.",
      tl: "Pwede kang tumanggi sa hindi kailangang pangongolekta ng info at magpa-delete ng lumang data na hindi na kailangan.",
    },
    howToUse: {
      en: "Share only the minimum required IDs or details when signing up for apps, promos, or forms.",
      tl: "Ibigay lang ang pinaka-kailangang detalye kapag nag-sign up sa apps, promos, o forms.",
    },
  },
  {
    id: "right-complain",
    number: "04",
    title: {
      en: "Right to Complain & Claim Damages",
      tl: "Karapatang Magreklamo at Humingi ng Damages",
    },
    summary: {
      en: "Institutions have a legal duty under RA 10173 to safeguard personal data—and you can file a complaint or claim damages for unlawful processing.",
      tl: "May legal na tungkulin ang mga ahensya sa ilalim ng RA 10173 na protektahan ang data mo—at may karapatan kang magreklamo o humingi ng damages.",
    },
    howToUse: {
      en: "Report privacy violations, mishandled records, or leaked files to the National Privacy Commission at privacy.gov.ph.",
      tl: "I-report ang data privacy violations o kumakalat na leaked files sa National Privacy Commission sa privacy.gov.ph.",
    },
  },
];

export interface CheckProtectReportPillar {
  id: "check" | "protect" | "report";
  step: string;
  label: string;
  title: { en: string; tl: string };
  detail: { en: string; tl: string };
  actionLabel?: { en: string; tl: string };
  actionHref?: string;
}

export const CHECK_PROTECT_REPORT_PILLARS: CheckProtectReportPillar[] = [
  {
    id: "check",
    step: "01",
    label: "CHECK",
    title: {
      en: "Check if your PhilHealth data was exposed",
      tl: "I-check kung nadamay ang iyong PhilHealth data",
    },
    detail: {
      en: "Use the National Privacy Commission's official \"Na-leak ba ang PhilHealth Data ko?\" portal and official .gov.ph advisories—never forwarded SMS links.",
      tl: "Gamitin ang opisyal na \"Na-leak ba ang PhilHealth Data ko?\" portal ng NPC at mga .gov.ph advisories—huwag ang forwarded text links.",
    },
    actionLabel: {
      en: "Visit NPC Portal (privacy.gov.ph)",
      tl: "Buksan ang NPC Portal (privacy.gov.ph)",
    },
    actionHref: "https://privacy.gov.ph",
  },
  {
    id: "protect",
    step: "02",
    label: "PROTECT",
    title: {
      en: "Verify requests & never reshare leaked files",
      tl: "Mag-verify muna at huwag i-share ang leaked files",
    },
    detail: {
      en: "Treat unexpected calls, texts, or rebate offers mentioning PhilHealth with caution. Do NOT download or reshare leaked files—it is punishable under Section 25 of RA 10173.",
      tl: "Mag-ingat sa biglaang tawag o text na may PhilHealth rebate. HUWAG mag-download o mag-share ng leaked files—labag ito sa Section 25 ng RA 10173.",
    },
  },
  {
    id: "report",
    step: "03",
    label: "REPORT",
    title: {
      en: "Report scams & leaked files immediately",
      tl: "I-report agad ang scam at kumakalat na data",
    },
    detail: {
      en: "Report phishing and e-wallet scams to CICC Hotline 1326, and report leaked datasets or privacy violations to the NPC, PNP-ACG, or NBI Cybercrime.",
      tl: "I-report ang phishing at e-wallet scam sa CICC Hotline 1326, at ang leaked files o privacy violations sa NPC, PNP-ACG, o NBI Cybercrime.",
    },
    actionLabel: {
      en: "Call CICC Hotline 1326",
      tl: "Tumawag sa CICC Hotline 1326",
    },
    actionHref: "tel:1326",
  },
];

export interface LawVsRealityItem {
  id: string;
  tag: string;
  title: { en: string; tl: string };
  law: { en: string; tl: string };
  reality: { en: string; tl: string };
}

export const LAW_VS_REALITY_ITEMS: LawVsRealityItem[] = [
  {
    id: "ra-10173-vs-10175",
    tag: "RA 10173 · RA 10175",
    title: {
      en: "Two Laws Apply Side by Side",
      tl: "Dalawang Batas ang Sabay na Umiiral",
    },
    law: {
      en: "RA 10175 (Cybercrime Prevention Act) punishes the attackers for illegal access and system interference, while RA 10173 (Data Privacy Act) requires agencies to maintain organizational, physical, and technical safeguards.",
      tl: "Ang RA 10175 ang nagpaparusa sa mga hacker, habang ang RA 10173 ang nag-oobliga sa mga ahensya na lagyan ng sapat na proteksyon ang personal data.",
    },
    reality: {
      en: "Criminal attackers do not erase an agency's duty of care. Strong laws only protect citizens when consistently implemented in daily operations.",
      tl: "Hindi nabubura ng cyberattack ang pananagutan ng institusyon. Gumagana lang ang batas kapag tuloy-tuloy itong ipinapatupad.",
    },
  },
  {
    id: "procurement-antivirus",
    tag: "SAFEGUARDS GAP",
    title: {
      en: "Expired Antivirus & Local Workstations",
      tl: "Nag-expire na Antivirus at Local Workstations",
    },
    law: {
      en: "Under RA 10173, Personal Information Controllers must uphold transparency, legitimate purpose, proportionality, and continuous security safeguards.",
      tl: "Sa ilalim ng RA 10173, dapat tuloy-tuloy ang security safeguards at limitado lang sa kailangan ang nakaimbak na personal na impormasyon.",
    },
    reality: {
      en: "PhilHealth's endpoint antivirus subscription had expired due to procurement bottlenecks, and personal records on local workstations were exposed despite the primary database staying intact.",
      tl: "Nag-expire ang antivirus ng PhilHealth dahil sa procurement delays, at nadamay ang mga record sa local workstations kahit ligtas ang primary database.",
    },
  },
  {
    id: "notification-72h",
    tag: "NPC CIRCULAR 16-03",
    title: {
      en: "The 72-Hour Breach Notification Rule",
      tl: "Ang 72-Hour Breach Notification Rule",
    },
    law: {
      en: "NPC Circular 16-03 requires agencies to notify the NPC and affected data subjects within 72 hours of knowing or reasonably believing a reportable breach occurred.",
      tl: "Iniuutos ng NPC Circular 16-03 na ipaalam sa NPC at sa mga apektadong mamamayan ang seryosong data breach sa loob ng 72 oras.",
    },
    reality: {
      en: "By July 2024, the NPC confirmed roughly 42 million Filipinos were affected—yet reporting indicated members had still not been notified of the full extent of the hacking.",
      tl: "Noong Hulyo 2024, kinumpirma ng NPC na nasa 42 milyong Pilipino ang apektado—ngunit hindi pa rin naipaalam sa kanila ang buong saklaw ng leak.",
    },
  },
  {
    id: "section-25-warning",
    tag: "SECTION 25 · RA 10173",
    title: {
      en: "Downloading or Resharing Leaked Files Is Illegal",
      tl: "Bawal Mag-download o Mag-share ng Leaked Files",
    },
    law: {
      en: "The NPC warns that unauthorized processing, downloading, or resharing of leaked PhilHealth datasets carries criminal penalties under Section 25 of the Data Privacy Act.",
      tl: "Nagbabala ang NPC na ang pag-download o pagpapasa ng leaked PhilHealth data ay may parusa sa ilalim ng Section 25 ng Data Privacy Act.",
    },
    reality: {
      en: "Curiosity harms victims twice. Never download or forward leaked archives—report links to the NPC and law enforcement immediately.",
      tl: "Huwag i-download o ipasa ang mga leaked file kahit sa chat—i-report agad ito sa NPC at sa mga awtoridad.",
    },
  },
];

export const DPO_INTERVIEW_VIDEO = {
  eyebrow: "Expert Voice · Information Security & Data Privacy",
  title: {
    en: "Inside the DPO's Desk",
    tl: "Mula sa Data Protection Officer",
  },
  subtitle: {
    en: "A recorded interview with a Data Protection Officer on real-world information security and data privacy practice.",
    tl: "Recorded interview kasama ang isang Data Protection Officer tungkol sa aktwal na information security at data privacy.",
  },
  roleLabel: "Data Protection Officer (Anonymized)",
  privacyNote: {
    en: "Name and organization withheld to respect interviewee privacy.",
    tl: "Hindi ipinapakita ang pangalan at organisasyon bilang paggalang sa privacy.",
  },
  embedUrl:
    "https://drive.google.com/file/d/1q2kfzK84lvIGBrFbvwjP11_x8dGZ2dK2/preview",
  watchUrl:
    "https://drive.google.com/file/d/1q2kfzK84lvIGBrFbvwjP11_x8dGZ2dK2/view?usp=drive_link",
} as const;

export interface BilingualHabit {
  id: string;
  title: { en: string; tl: string };
  detail: { en: string; tl: string };
}

export const SAFETY_HABITS_BILINGUAL: BilingualHabit[] = [
  {
    id: "habit-otp",
    title: {
      en: "Never share OTPs or passwords.",
      tl: "Huwag kailanman ibigay ang 6-digit OTP o password.",
    },
    detail: {
      en: "No bank, e-wallet, or government office will ever ask you to read or type a 6-digit code.",
      tl: "Walang bangko, GCash/Maya agent, o opisina ng gobyerno ang hihingi ng 6-digit OTP mo.",
    },
  },
  {
    id: "habit-verify",
    title: {
      en: "Verify messages through official channels.",
      tl: "I-verify muna sa official app o tawagan ang kamag-anak.",
    },
    detail: {
      en: "Close urgent texts or calls and open the real app or official .gov.ph site directly.",
      tl: "Isara ang urgent text o chat—buksan mismo ang totoong app o tawagan ang saved number ng kapamilya.",
    },
  },
  {
    id: "habit-2fa",
    title: {
      en: "Enable multi-factor authentication.",
      tl: "I-on ang 2FA at app PIN sa lahat ng mahalagang account.",
    },
    detail: {
      en: "Turn on 2FA and app PINs on Gmail, Facebook, Messenger, GCash, Maya, and banking apps.",
      tl: "Lagyan ng 2FA at PIN lock ang Gmail, Facebook, Messenger, GCash, Maya, at online banking.",
    },
  },
  {
    id: "habit-passwords",
    title: {
      en: "Use unique passwords.",
      tl: "Gumamit ng magkaibang password sa bawat account.",
    },
    detail: {
      en: "Never reuse the same password across email, social media, and financial accounts.",
      tl: "Huwag ulitin ang parehong password sa email, Facebook, at e-wallet para hindi damay lahat kapag na-hack ang isa.",
    },
  },
  {
    id: "habit-links",
    title: {
      en: "Avoid suspicious links.",
      tl: "Huwag pindutin ang mga link sa SMS at pekeng domain.",
    },
    detail: {
      en: "Ignore clickable SMS links and lookalike domains (.xyz, .top, .net) claiming urgency.",
      tl: "Iwasan ang clickable links sa text—lalo na ang .xyz, .top, o nagmamadaling 'account suspended' messages.",
    },
  },
  {
    id: "habit-report",
    title: {
      en: "Report phishing attempts.",
      tl: "I-report agad ang scam sa CICC Hotline 1326.",
    },
    detail: {
      en: "Call CICC Hotline 1326 or file a report with NPC, PNP-ACG, or NBI Cybercrime.",
      tl: "Tumawag sa CICC Hotline 1326 o mag-report sa NPC, PNP-ACG, at NBI Cybercrime.",
    },
  },
];

export const SHAREABLE_FAMILY_MESSAGE: Record<AdvocacyLang, string> = {
  en: `FAMILY CYBER SAFETY REMINDER (Before You Click · Check. Protect. Report.)

1. CHECK: Verify if your PhilHealth data was exposed only via the NPC's official "Na-leak ba ang PhilHealth Data ko?" portal (privacy.gov.ph)—never via forwarded SMS links.
2. NEVER share your 6-digit OTP or password with anyone—not even "bank staff" or "government agents."
3. NEVER click links in SMS texts claiming your GCash/bank is suspended or you won a rebate. Open the real app directly.
4. CALL FIRST before sending emergency money requested on Messenger ("Tita, na-ospital si Kuya").
5. NEVER post photos of government IDs online, and NEVER download or reshare leaked files (punishable under Section 25 of RA 10173).
6. Turn on 2FA on Gmail, Facebook, Messenger, and e-wallets.

REPORT: Call CICC Anti-Scam Hotline 1326 (24/7) or report privacy leaks to NPC (privacy.gov.ph).`,
  tl: `PAALALA SA PAMILYA LABAN SA SCAM (Before You Click · Check. Protect. Report.)

1. CHECK: Sa opisyal na "Na-leak ba ang PhilHealth Data ko?" portal ng NPC (privacy.gov.ph) lang mag-check—huwag sa forwarded text links.
2. HUWAG IBIGAY ang 6-digit OTP o password kahit kanino—kahit magpakilalang taga-bangko, GCash, o gobyerno.
3. HUWAG PINDUTIN ang mga link sa text (SMS) tungkol sa "account suspended", "parcel fee", o "rebate". Buksan mismo ang totoong app.
4. TUMAWAG MUNA sa totoong number bago magpadala ng pera kapag may "emergency" chat sa Messenger.
5. HUWAG I-POST ang litrato ng government IDs online, at HUWAG mag-download o mag-share ng leaked files (labag sa Section 25 ng RA 10173).
6. I-ON ang 2FA sa Gmail, Facebook, Messenger, GCash, at Maya.

REPORT: Tumawag agad sa CICC Anti-Scam Hotline 1326 (24/7) o mag-report sa NPC (privacy.gov.ph).`,
};
