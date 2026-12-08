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
    metricLabel: "From initial detection (Sept 22) to official compromise notice (Oct 2)",
    detail:
      "PhilHealth detected the Medusa ransomware attack and took online portals offline to contain the spread—disrupting services nationwide.",
    exposedChips: ["Portal Outage", "Medusa Ransomware", "Containment Mode"],
    spatialTag: "SYSTEM STATUS · OFFLINE",
    widgetLines: [
      "[09-22] Anomaly detected on internal endpoints",
      "[09-22] Member & provider portals isolated",
      "[09-25] National Privacy Commission notified",
    ],
    modalFacts: [
      "PhilHealth confirmed detecting the Medusa ransomware incident on September 22, 2023 and shut down affected systems to contain it.",
      "Public access to online portals and member services was interrupted while IT teams isolated workstations.",
      "The National Privacy Commission (NPC) confirmed receiving PhilHealth's breach notification on September 25, 2023.",
    ],
    familyTakeaway:
      "When a major agency goes offline, scammers immediately send fake 'system update' links claiming you must re-register.",
  },
  {
    id: "beat-volume",
    index: "02 / 05",
    image: "/images/institutional-exterior.png",
    imageAlt: "Institutional headquarters exterior at dusk",
    evidence: "REPORTED",
    kicker: "DATA EXFILTRATION CLAIM",
    headline: "FILES PULLED FROM WORKSTATIONS",
    metricValue: 734,
    metricSuffix: " GB",
    metricLabel: "Reported compressed data claimed to be stolen by Medusa operators",
    detail:
      "Threat actors published sample directories online and claimed hundreds of gigabytes of institutional and member-related files were exfiltrated.",
    exposedChips: ["734 GB Claimed", "Workstation Files", "Leak Site Post"],
    spatialTag: "EXFILTRATION METER · 734 GB",
    widgetLines: [
      "ARCHIVE_DUMP_01.zip ...... 248 GB",
      "WORKSTATION_DOCS.tar ..... 312 GB",
      "SCANNED_RECORDS.7z ....... 174 GB",
    ],
    modalFacts: [
      "Medusa ransomware operators claimed to have exfiltrated roughly 734 GB of compressed files from compromised endpoints.",
      "PhilHealth stated its primary database remained intact, while acknowledging compromised files on local workstations and certain servers.",
      "Even local workstation folders can contain spreadsheets, scanned IDs, and personal documents.",
    ],
    familyTakeaway:
      "Never assume a breach only hits 'the cloud'—scanned IDs and forms stored on office computers can still expose ordinary citizens.",
  },
  {
    id: "beat-ransom",
    index: "03 / 05",
    image: "/newspaper.jpg",
    imageAlt: "Newspaper broadsheet covering the Philippine ransomware breach",
    evidence: "REPORTED",
    kicker: "EXTORTION PRESSURE",
    headline: "RANSOM DEMANDED — REJECTED",
    metricPrefix: "$",
    metricValue: 300000,
    metricSuffix: "",
    metricLabel: "Reported USD ransom demanded by the Medusa ransomware group",
    detail:
      "Medusa demanded $300,000 to unlock and delete stolen files. Government officials maintained a no-ransom stance as investigators stepped in.",
    exposedChips: ["$300K Demand", "No Ransom Paid", "NPC Notified"],
    spatialTag: "RANSOM NOTICE · $300,000 USD",
    widgetLines: [
      "DEMAND: $300,000 USD (EXTORTION)",
      "STANCE: NO RANSOM PAID BY GOV",
      "RISK: STOLEN FILES PUBLISHED ONLINE",
    ],
    modalFacts: [
      "Credible Philippine and international tech reports documented Medusa's $300,000 ransom demand.",
      "Government officials reiterated a no-ransom policy—paying criminals never guarantees stolen data is actually deleted.",
      "After the deadline passed, threat actors claimed to release stolen archives publicly.",
    ],
    familyTakeaway:
      "Ransomware works on individuals too—back up family photos and never pay unknown extortionists who threaten to leak your files.",
  },
  {
    id: "beat-records",
    index: "04 / 05",
    image: "/images/anonymous-commuter.png",
    imageAlt: "Everyday Filipino commuter representing affected citizens",
    evidence: "CONFIRMED",
    kicker: "OCTOBER 2, 2023 · COMPROMISE ACKNOWLEDGED",
    headline: "REAL PEOPLE BEHIND EVERY RECORD",
    metricValue: 7,
    metricSuffix: "+ FIELDS",
    metricLabel: "Sensitive identity details at risk when institutional files leak",
    detail:
      "PhilHealth acknowledged compromised data on local workstations and servers. Even partial records can expose names, contacts, IDs, and health info.",
    exposedChips: [
      "Full Name",
      "Phone Number",
      "Address",
      "Birthdate",
      "ID Numbers",
      "Email",
      "Health Info",
    ],
    spatialTag: "EXPOSED RECORD TYPES · RA 10173",
    widgetLines: [
      "NAME + BIRTHDATE   → Identity Spoofing",
      "PHONE + EMAIL      → Targeted Smishing",
      "GOV ID + HEALTH    → Sensitive Personal Info",
    ],
    modalFacts: [
      "Under the Data Privacy Act of 2012 (RA 10173), health records and government-issued ID numbers are classified as Sensitive Personal Information.",
      "When multiple fields leak together, attackers can impersonate victims or pass basic security verification questions.",
      "Citizens have the right to be informed, to object, and to seek redress through the National Privacy Commission.",
    ],
    familyTakeaway:
      "Teach parents never to post photos of government IDs (PhilHealth, SSS, UMID, National ID) on Facebook or send them to unverified chats.",
  },
  {
    id: "beat-aftermath",
    index: "05 / 05",
    image: "/person.png",
    imageAlt: "Portrait illustrating compromised personal identity and exposed data risks",
    evidence: "GENERAL EXPLANATION",
    kicker: "THE AFTERMATH · WHY YOU MUST ACT",
    headline: "ONE BREACH FUELS THOUSANDS OF SCAMS",
    metricValue: 1326,
    metricSuffix: "",
    metricLabel: "CICC Anti-Scam Hotline — because leaked data powers targeted phishing",
    detail:
      "Leaked phone numbers and personal details do not vanish. Scammers reuse them to send realistic GCash, bank, and PhilHealth texts to families.",
    exposedChips: ["Targeted Smishing", "OTP Theft", "Impersonation"],
    spatialTag: "REAL-WORLD IMPACT · ACTIVE RISK",
    widgetLines: [
      "STEP 1: Leaked phone # + full name",
      "STEP 2: Scammer sends personalized SMS",
      "STEP 3: Victim clicks link or shares OTP",
    ],
    modalFacts: [
      "Scammers don't need to hack your bank directly—they use leaked personal details to make fake SMS and calls sound 100% legitimate.",
      "Vulnerable and non-tech family members are often targeted first with urgent 'account locked' or 'claim rebate' messages.",
      "If targeted or victimized, immediately report to CICC Hotline 1326, NPC, PNP-ACG, or NBI Cybercrime.",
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
