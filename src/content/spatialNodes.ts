export type SpatialNodeKind =
  | "image"
  | "metric"
  | "scam-preview"
  | "action"
  | "portal";

export type SpatialModalAction =
  | { type: "dossier"; beatId: string }
  | { type: "scam-drill" }
  | { type: "threats" }
  | { type: "checklist" }
  | { type: "simulation" };

export interface SpatialTunnelNode {
  id: string;
  /** Depth position in pixels along negative Z (0 = foreground, deeper = larger positive value) */
  depth: number;
  /** Viewport X offset in vw (-34 to +34) */
  xVw: number;
  /** Viewport Y offset in vh (-26 to +26) */
  yVh: number;
  /** Slight 3D tilt in degrees */
  rotateY: number;
  rotateX: number;
  kind: SpatialNodeKind;
  zone: string;
  badge: string;
  title: string;
  subtitle: string;
  image?: string;
  metricPrefix?: string;
  metricValue?: number;
  metricSuffix?: string;
  snippetLines?: string[];
  action: SpatialModalAction;
}

/**
 * 12 spatial nodes arranged across all 4 quadrants in deep Z-space,
 * taking visitors from the 2023 PhilHealth Medusa leak into everyday
 * Philippine phishing, scam defense, and family protection.
 */
export const SPATIAL_TUNNEL_NODES: SpatialTunnelNode[] = [
  // ZONE 01: THE BREACH BEGINS
  {
    id: "node-server-shutdown",
    depth: 900,
    xVw: -25,
    yVh: -12,
    rotateY: 12,
    rotateX: -3,
    kind: "image",
    zone: "ZONE 01 · THE BREACH",
    badge: "CONFIRMED · SEPT 22, 2023",
    title: "SYSTEMS GO DARK",
    subtitle: "PhilHealth detects Medusa ransomware and takes portals offline.",
    image: "/images/hero-server-corridor.png",
    action: { type: "dossier", beatId: "beat-shutdown" },
  },
  {
    id: "node-metric-days",
    depth: 1550,
    xVw: 26,
    yVh: 10,
    rotateY: -14,
    rotateX: 4,
    kind: "metric",
    zone: "ZONE 01 · THE BREACH",
    badge: "CONFIRMED · TIMELINE",
    title: "DAYS TO NOTICE",
    subtitle: "Sept 22 detection → Oct 2 official compromise acknowledgement.",
    metricValue: 10,
    metricSuffix: " DAYS",
    snippetLines: [
      "09-22 · Attack detected, portals shut down",
      "09-25 · National Privacy Commission notified",
      "10-02 · Compromised workstation data acknowledged",
    ],
    action: { type: "dossier", beatId: "beat-shutdown" },
  },

  // ZONE 02: THE PHILHEALTH DATA LEAKAGE
  {
    id: "node-metric-734gb",
    depth: 2350,
    xVw: -24,
    yVh: 13,
    rotateY: 13,
    rotateX: 4,
    kind: "metric",
    zone: "ZONE 02 · DATA LEAKAGE",
    badge: "REPORTED · EXFILTRATION",
    title: "CLAIMED STOLEN DATA",
    subtitle: "Compressed files Medusa operators claimed to pull from workstations.",
    metricValue: 734,
    metricSuffix: " GB",
    snippetLines: [
      "WORKSTATION_DOCS.tar ..... EXPOSED",
      "SCANNED_IDS_DIR.7z ....... CLAIMED",
      "Primary DB intact; local endpoints hit",
    ],
    action: { type: "dossier", beatId: "beat-volume" },
  },
  {
    id: "node-institution-photo",
    depth: 3000,
    xVw: 24,
    yVh: -14,
    rotateY: -12,
    rotateX: -4,
    kind: "image",
    zone: "ZONE 02 · DATA LEAKAGE",
    badge: "REPORTED · WORKSTATIONS",
    title: "INSIDE THE ENDPOINTS",
    subtitle: "Even local office computers hold scanned IDs and member records.",
    image: "/images/institutional-exterior.png",
    action: { type: "dossier", beatId: "beat-volume" },
  },
  {
    id: "node-metric-ransom",
    depth: 3750,
    xVw: -26,
    yVh: -11,
    rotateY: 14,
    rotateX: -3,
    kind: "metric",
    zone: "ZONE 02 · DATA LEAKAGE",
    badge: "REPORTED · EXTORTION",
    title: "RANSOM DEMAND",
    subtitle: "Demanded by Medusa. Philippine officials refused to pay.",
    metricPrefix: "$",
    metricValue: 300000,
    metricSuffix: "",
    snippetLines: [
      "STANCE: Strict No-Ransom Policy",
      "RISK: Files published after deadline",
    ],
    action: { type: "dossier", beatId: "beat-ransom" },
  },
  {
    id: "node-broadsheet",
    depth: 4400,
    xVw: 25,
    yVh: 12,
    rotateY: -11,
    rotateX: 3,
    kind: "image",
    zone: "ZONE 02 · DATA LEAKAGE",
    badge: "CONFIRMED · PUBLIC IMPACT",
    title: "HEADLINES & REAL PEOPLE",
    subtitle: "Names, numbers, addresses, and health data under RA 10173.",
    image: "/newspaper.jpg",
    action: { type: "dossier", beatId: "beat-records" },
  },

  // ZONE 03: HOW LEAKS FUEL EVERYDAY PH SCAMS
  {
    id: "node-commuter-impact",
    depth: 5200,
    xVw: -23,
    yVh: 11,
    rotateY: 12,
    rotateX: 4,
    kind: "image",
    zone: "ZONE 03 · EVERYDAY SCAMS",
    badge: "GENERAL EXPLANATION",
    title: "BEHIND EVERY RECORD",
    subtitle: "Leaked numbers power convincing SMS scams against everyday Filipinos.",
    image: "/images/anonymous-commuter.png",
    action: { type: "dossier", beatId: "beat-aftermath" },
  },
  {
    id: "node-scam-gcash",
    depth: 5900,
    xVw: 24,
    yVh: -12,
    rotateY: -13,
    rotateX: -3,
    kind: "scam-preview",
    zone: "ZONE 03 · EVERYDAY SCAMS",
    badge: "INTERACTIVE DRILL · SMS",
    title: "FAKE GCASH / BANK SMS",
    subtitle: "“Your account will be suspended in 2 hrs. Verify at gcash-verify-ph.xyz”",
    snippetLines: [
      "Sender: GCash-Alert (Spoofed)",
      "Tap to test 5 real PH scam examples →",
    ],
    action: { type: "scam-drill" },
  },
  {
    id: "node-threats-hub",
    depth: 6650,
    xVw: -25,
    yVh: -12,
    rotateY: 13,
    rotateX: -3,
    kind: "action",
    zone: "ZONE 03 · EVERYDAY SCAMS",
    badge: "ADVOCACY GUIDE · 4 THREATS",
    title: "PHISHING · OTP · RANSOMWARE",
    subtitle: "Tap to inspect the 4 cyber threats hitting Filipino homes daily.",
    snippetLines: [
      "01 Phishing & Smishing Links",
      "02 'Tita, Emergency!' OTP Scams",
      "03 Ransomware & Fake APKs",
      "04 Data Privacy (RA 10173 / 10175)",
    ],
    action: { type: "threats" },
  },

  // ZONE 04: PROTECT YOUR FAMILY & TAKE ACTION
  {
    id: "node-family-checklist",
    depth: 7400,
    xVw: 24,
    yVh: 11,
    rotateY: -12,
    rotateX: 3,
    kind: "image",
    zone: "ZONE 04 · TAKE ACTION",
    badge: "INTERACTIVE CHECKLIST",
    title: "PROTECT YOUR FAMILY",
    subtitle: "6 simple habits for parents, seniors, and everyday mobile users.",
    image: "/images/boy-safe-habits.jpg",
    action: { type: "checklist" },
  },
  {
    id: "node-metric-1326",
    depth: 8150,
    xVw: -23,
    yVh: 10,
    rotateY: 12,
    rotateX: 3,
    kind: "metric",
    zone: "ZONE 04 · TAKE ACTION",
    badge: "OFFICIAL PH HOTLINE",
    title: "CICC ANTI-SCAM HOTLINE",
    subtitle: "Report phishing, e-wallet fraud, and cybercrime immediately.",
    metricValue: 1326,
    metricSuffix: "",
    snippetLines: [
      "CICC / DICT · Hotline 1326",
      "NPC · privacy.gov.ph",
      "PNP-ACG & NBI Cybercrime",
    ],
    action: { type: "checklist" },
  },
  {
    id: "node-desk-portal",
    depth: 8950,
    xVw: 0,
    yVh: 0,
    rotateY: 0,
    rotateX: 0,
    kind: "portal",
    zone: "ZONE 04 · HANDS-ON",
    badge: "INTERACTIVE ROOM · /SIMULATION",
    title: "ENTER THE EVERYDAY DESK",
    subtitle:
      "Step into our point-and-click simulation: inspect a phishing phone, PC browser, and broadsheet.",
    image: "/person.png",
    action: { type: "simulation" },
  },
];

export const MAX_TUNNEL_DEPTH = 9100;
