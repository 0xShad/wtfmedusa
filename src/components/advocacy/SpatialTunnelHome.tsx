"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  PhoneCall,
  Shield,
  ShieldCheck,
  Square,
  X,
} from "lucide-react";
import {
  BREACH_TUNNEL_BEATS,
  CYBER_THREATS,
  FAMILY_SAFETY_CHECKLIST,
  PH_REPORTING_CHANNELS,
  type TunnelBeat,
} from "@/content/advocacy";
import { type SpatialModalAction } from "@/content/spatialNodes";
import {
  WebGLTunnelGallery,
  type TunnelCardItem,
} from "@/components/advocacy/WebGLTunnelGallery";
import { SpotTheScamWidget } from "@/components/advocacy/SpotTheScamWidget";
import { OdometerCounter } from "@/components/advocacy/OdometerCounter";
import {
  EmailPhishingCanvas,
  FakeEwalletAlertCanvas,
  FakeLoginPageCanvas,
  FakeVerificationCanvas,
  SmsPhishingCanvas,
  SocialEngineeringCanvas,
} from "@/components/advocacy/InteractiveScamCanvases";

const TUNNEL_ITEMS: TunnelCardItem[] = [
  {
    id: "card-philhealth-code",
    badge: "Confirmed · Sept 22, 2023",
    title: "Systems Go Dark",
    subtitle: "PhilHealth portals shut down to contain Medusa ransomware.",
    image: "/philhealth2.png",
    accent: "red",
    action: { type: "dossier", beatId: "beat-shutdown" },
  },
  {
    id: "card-734gb",
    badge: "Confirmed · NPC Oct 2023",
    title: "PhilHealth Dump Analyzed",
    metricText: "734 GB",
    subtitle:
      "Expanded workstation and server files analyzed after the Medusa breach.",
    accent: "red",
    action: { type: "dossier", beatId: "beat-volume" },
  },
  {
    id: "card-identity-mask",
    badge: "Threat · Identity Theft",
    title: "Stolen Identities Weaponized",
    subtitle: "Leaked IDs and personal details fuel impersonation and fraud.",
    image: "/identity1.jpg",
    accent: "red",
    action: { type: "dossier", beatId: "beat-aftermath" },
  },
  {
    id: "card-ransom",
    badge: "Reported · Extortion",
    title: "Ransom Rejected",
    metricText: "$300,000",
    subtitle:
      "Demanded by Medusa. Philippine authorities kept a strict no-ransom stance.",
    accent: "gold",
    action: { type: "dossier", beatId: "beat-ransom" },
  },
  {
    id: "card-philhealth-glitch",
    badge: "Confirmed · Breach Impact",
    title: "PhilHealth Under Siege",
    subtitle: "Institutional disruption putting millions of records under scrutiny.",
    image: "/philhealth.jpg",
    accent: "red",
    action: { type: "dossier", beatId: "beat-shutdown" },
  },
  {
    id: "card-npc-advisory",
    badge: "Official · NPC Investigation",
    title: "NPC #PhilHealthLeak",
    subtitle: "National Privacy Commission inquiry under RA 10173.",
    image: "/philhealth1.png",
    accent: "emerald",
    action: { type: "dossier", beatId: "beat-records" },
  },
  {
    id: "card-philhealth-terminal",
    badge: "Confirmed · Endpoints",
    title: "Workstations & Mobile Risk",
    subtitle: "Compromised local files feed realistic SMS and e-wallet scams.",
    image: "/philhealth3.png",
    accent: "gold",
    action: { type: "dossier", beatId: "beat-volume" },
  },
  {
    id: "card-10days",
    badge: "Confirmed · Timeline",
    title: "Detection to Notice",
    metricText: "10 Days",
    subtitle:
      "Sept 22 initial shutdown to Oct 2 compromise acknowledgement.",
    accent: "gold",
    action: { type: "dossier", beatId: "beat-shutdown" },
  },
  {
    id: "card-filipino-crowd",
    badge: "Human Impact · RA 10173",
    title: "Real People Behind Every Record",
    subtitle: "Everyday Filipinos carry the long-term risk after data leaks.",
    image: "/philhealth4.png",
    accent: "red",
    action: { type: "dossier", beatId: "beat-records" },
  },
  {
    id: "card-person",
    badge: "Exposed Identity",
    title: "Your Data May Be Exposed",
    subtitle: "One institutional breach can fuel thousands of targeted scams.",
    image: "/person.png",
    accent: "red",
    action: { type: "dossier", beatId: "beat-aftermath" },
  },
  {
    id: "card-newspaper",
    badge: "Confirmed · Public Record",
    title: "Headlines & Real People",
    subtitle: "Names, numbers, IDs, and health info protected under privacy law.",
    image: "/newspaper.jpg",
    accent: "red",
    action: { type: "dossier", beatId: "beat-records" },
  },
  {
    id: "card-1326",
    badge: "Official · DICT / CICC",
    title: "Anti-Scam Hotline",
    metricText: "1326",
    subtitle:
      "Report phishing SMS, e-wallet fraud, and cybercrime immediately.",
    accent: "emerald",
    action: { type: "checklist" },
  },
];

interface StoryChapterMeta {
  step: number;
  code: string;
  label: string;
  preludeEyebrow: string;
  preludeTitle: string;
  preludeSub: string;
  preludeOffsetClass: string;
  contentOffsetClass: string;
  introProgress: number;
  targetProgress: number;
  entry: { x: number; y: number; rotateY: number; rotateX: number };
}

const STORY_CHAPTERS: StoryChapterMeta[] = [
  {
    step: 1,
    code: "01",
    label: "Threat",
    preludeEyebrow: "01 · Cybercrime & Privacy",
    preludeTitle: "It’s already happening.",
    preludeSub: "Philippine cybercrime and data privacy, by the numbers.",
    preludeOffsetClass:
      "items-start text-left sm:-translate-x-16 sm:-translate-y-8",
    contentOffsetClass: "sm:-translate-x-10 sm:-translate-y-2 text-left",
    introProgress: 0.045,
    targetProgress: 0.088,
    entry: { x: -40, y: 40, rotateY: 0, rotateX: -6 },
  },
  {
    step: 2,
    code: "02",
    label: "Breach",
    preludeEyebrow: "02 · September 22, 2023",
    preludeTitle: "Then the portals went dark.",
    preludeSub: "Medusa ransomware hits PhilHealth.",
    preludeOffsetClass:
      "items-end text-right sm:translate-x-16 sm:translate-y-6",
    contentOffsetClass: "sm:-translate-x-16 sm:-translate-y-4 text-left",
    introProgress: 0.132,
    targetProgress: 0.175,
    entry: { x: -60, y: 30, rotateY: 0, rotateX: 0 },
  },
  {
    step: 3,
    code: "03",
    label: "Leak",
    preludeEyebrow: "03 · Scale of the Leak",
    preludeTitle: "734 gigabytes.",
    preludeSub: "Exfiltrated. Demanded. Refused.",
    preludeOffsetClass:
      "items-start text-left sm:-translate-x-14 sm:translate-y-8",
    contentOffsetClass: "sm:translate-x-14 sm:translate-y-3 text-right",
    introProgress: 0.22,
    targetProgress: 0.264,
    entry: { x: 60, y: 30, rotateY: 0, rotateX: 0 },
  },
  {
    step: 4,
    code: "04",
    label: "Exposed",
    preludeEyebrow: "04 · Identity Exposure",
    preludeTitle: "Data is never just data.",
    preludeSub: "What happens when your personal records leak.",
    preludeOffsetClass:
      "items-end text-right sm:translate-x-14 sm:-translate-y-8",
    contentOffsetClass: "sm:-translate-x-12 sm:translate-y-2 text-left",
    introProgress: 0.308,
    targetProgress: 0.352,
    entry: { x: -50, y: 36, rotateY: 0, rotateX: 0 },
  },
  {
    step: 5,
    code: "05",
    label: "SMS",
    preludeEyebrow: "05 · SMS Phishing",
    preludeTitle: "It starts with one text.",
    preludeSub: "Spot the trap before you tap.",
    preludeOffsetClass:
      "items-start text-left sm:-translate-x-16 sm:-translate-y-6",
    contentOffsetClass: "",
    introProgress: 0.396,
    targetProgress: 0.44,
    entry: { x: 80, y: -30, rotateY: -10, rotateX: -4 },
  },
  {
    step: 6,
    code: "06",
    label: "Email",
    preludeEyebrow: "06 · Email Phishing",
    preludeTitle: "Or an urgent email.",
    preludeSub: "Look closely at who really sent it.",
    preludeOffsetClass:
      "items-end text-right sm:translate-x-16 sm:translate-y-6",
    contentOffsetClass: "",
    introProgress: 0.484,
    targetProgress: 0.528,
    entry: { x: -80, y: -30, rotateY: 10, rotateX: -4 },
  },
  {
    step: 7,
    code: "07",
    label: "E-Wallet",
    preludeEyebrow: "07 · Fake E-Wallet Alerts",
    preludeTitle: "A sudden lockscreen alert.",
    preludeSub: "Panic is the scammer’s best tool.",
    preludeOffsetClass:
      "items-start text-left sm:-translate-x-14 sm:translate-y-6",
    contentOffsetClass: "",
    introProgress: 0.572,
    targetProgress: 0.616,
    entry: { x: 80, y: 30, rotateY: -10, rotateX: 4 },
  },
  {
    step: 8,
    code: "08",
    label: "Verify",
    preludeEyebrow: "08 · Fake Account Verification",
    preludeTitle: "A verification trap.",
    preludeSub: "They only need one 6-digit code.",
    preludeOffsetClass:
      "items-end text-right sm:translate-x-14 sm:-translate-y-6",
    contentOffsetClass: "",
    introProgress: 0.66,
    targetProgress: 0.704,
    entry: { x: -80, y: 30, rotateY: 10, rotateX: 4 },
  },
  {
    step: 9,
    code: "09",
    label: "Social",
    preludeEyebrow: "09 · Social Engineering",
    preludeTitle: "Someone you think you trust.",
    preludeSub: "Always verify before you send.",
    preludeOffsetClass:
      "items-start text-left sm:-translate-x-16 sm:-translate-y-4",
    contentOffsetClass: "",
    introProgress: 0.748,
    targetProgress: 0.792,
    entry: { x: 80, y: -30, rotateY: -10, rotateX: -4 },
  },
  {
    step: 10,
    code: "10",
    label: "Login",
    preludeEyebrow: "10 · Fake Login Pages",
    preludeTitle: "A page that looks real.",
    preludeSub: "Check the address bar. Every time.",
    preludeOffsetClass:
      "items-end text-right sm:translate-x-16 sm:translate-y-4",
    contentOffsetClass: "",
    introProgress: 0.836,
    targetProgress: 0.88,
    entry: { x: -80, y: 30, rotateY: 10, rotateX: 4 },
  },
  {
    step: 11,
    code: "11",
    label: "Protect",
    preludeEyebrow: "11 · Actionable Recommendations",
    preludeTitle: "Before you click.",
    preludeSub: "Six simple habits to protect yourself and your family.",
    preludeOffsetClass: "items-center text-center",
    contentOffsetClass: "sm:translate-x-8 text-left",
    introProgress: 0.924,
    targetProgress: 0.972,
    entry: { x: 0, y: 40, rotateY: 0, rotateX: 0 },
  },
];

function getChapterState(progress: number): {
  step: number;
  phase: "void" | "intro" | "content";
} {
  if (progress < 0.03) return { step: 0, phase: "void" };
  const span = 0.97 / STORY_CHAPTERS.length;
  const raw = (progress - 0.03) / span;
  const step = Math.min(STORY_CHAPTERS.length, Math.floor(raw) + 1);
  const within = raw - (step - 1);
  return {
    step,
    phase: within < 0.36 ? "intro" : "content",
  };
}

const EVIDENCE_PILL: Record<string, string> = {
  CONFIRMED: "bg-[#ffd60a]/12 text-[#ffd60a] border-[#ffd60a]/25",
  REPORTED: "bg-[#ff453a]/12 text-[#ff6961] border-[#ff453a]/25",
  "GENERAL EXPLANATION": "bg-[#30d158]/12 text-[#30d158] border-[#30d158]/25",
};

type ActiveModal =
  | { type: "dossier"; beat: TunnelBeat }
  | { type: "scam-drill" }
  | { type: "threats" }
  | { type: "checklist" }
  | null;

export function SpatialTunnelHome() {
  const [storyProgress, setStoryProgress] = useState(0);
  const [hoveredItem, setHoveredItem] = useState<TunnelCardItem | null>(null);
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);
  const [selectedThreatId, setSelectedThreatId] = useState(CYBER_THREATS[0].id);
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [activeHabitIdx, setActiveHabitIdx] = useState<number>(0);
  const [committedHabits, setCommittedHabits] = useState<
    Record<number, boolean>
  >({});

  const { step: chapterStep, phase: chapterPhase } =
    getChapterState(storyProgress);
  const activeChapterMeta =
    chapterStep > 0 ? STORY_CHAPTERS[chapterStep - 1] : null;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveModal(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const openAction = useCallback((action: SpatialModalAction) => {
    if (action.type === "simulation") {
      return;
    }
    if (action.type === "dossier") {
      const beat =
        BREACH_TUNNEL_BEATS.find((b) => b.id === action.beatId) ??
        BREACH_TUNNEL_BEATS[0];
      setActiveModal({ type: "dossier", beat });
      return;
    }
    setActiveModal(action);
  }, []);

  const handleSelectItem = useCallback(
    (item: TunnelCardItem) => {
      openAction(item.action);
    },
    [openAction]
  );

  const goToChapter = (step: number) => {
    if (step <= 0) {
      setStoryProgress(0);
      return;
    }
    const meta = STORY_CHAPTERS[Math.min(STORY_CHAPTERS.length - 1, step - 1)];
    setStoryProgress(meta.targetProgress);
  };

  const toggleChecklist = (id: string) => {
    setCheckedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const completedCount = Object.values(checkedItems).filter(Boolean).length;
  const activeThreat =
    CYBER_THREATS.find((t) => t.id === selectedThreatId) ?? CYBER_THREATS[0];

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-black font-sans text-[#f5f5f7] antialiased select-none">
      {/* ALWAYS-MOVING CIRCULAR WEBGL TUNNEL GALLERY */}
      <div className="absolute inset-0 z-10">
        <WebGLTunnelGallery
          items={TUNNEL_ITEMS}
          targetProgress={storyProgress}
          onProgressChange={setStoryProgress}
          onHoverItem={setHoveredItem}
          onSelectItem={handleSelectItem}
        />
      </div>

      {/* APPLE MINIMAL FLOATING TOP BAR */}
      <header className="pointer-events-none fixed top-0 right-0 left-0 z-30 px-6 py-5 sm:px-10">
        <div className="mx-auto flex w-full max-w-[1320px] items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => goToChapter(0)}
            className="pointer-events-auto flex cursor-pointer items-center gap-2 text-[15px] font-semibold tracking-[-0.02em] text-[#f5f5f7] transition-opacity hover:opacity-80"
          >
            <Shield className="size-4 text-[#f5f5f7]" />
            <span>Before You Click</span>
          </button>

          {/* Whisper-quiet hover pill when pointing at a tunnel plane */}
          <div className="hidden md:block">
            <AnimatePresence mode="wait">
              {hoveredItem ? (
                <motion.div
                  key={hoveredItem.id}
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.16 }}
                  className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-[#1c1c1e]/75 px-4 py-1.5 text-[12px] font-medium text-[#f5f5f7] backdrop-blur-2xl"
                >
                  <span className="text-[#a1a1a6]">{hoveredItem.title}</span>
                  <span className="text-white/30">·</span>
                  <span className="text-[#2997ff]">Inspect</span>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>

          <nav className="pointer-events-auto flex items-center gap-5 text-[13px] font-medium text-[#a1a1a6]">
            <Link
              href="/sources"
              className="transition-colors hover:text-[#f5f5f7]"
            >
              Sources
            </Link>
            <Link
              href="/about"
              className="transition-colors hover:text-[#f5f5f7]"
            >
              About
            </Link>
          </nav>
        </div>
      </header>

      {/* HOLLOW CIRCULAR CENTER: EMPTY AT SCROLL 0 -> OFFSET APPEARING TITLE -> CARDLESS TYPOGRAPHY / INTERACTIVE CANVAS */}
      <div
        className="pointer-events-none fixed inset-0 z-20 flex items-center justify-center px-6"
        style={{ perspective: "1200px" }}
      >
        <AnimatePresence mode="wait">
          {activeChapterMeta && chapterPhase === "intro" ? (
            <motion.button
              key={`prelude-${activeChapterMeta.step}`}
              type="button"
              onClick={() => goToChapter(activeChapterMeta.step)}
              initial={{ opacity: 0, y: 26, scale: 0.95, filter: "blur(14px)" }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -22, scale: 1.04, filter: "blur(12px)" }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className={`pointer-events-auto flex w-full max-w-[560px] cursor-pointer flex-col bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.78)_0%,rgba(0,0,0,0.35)_55%,transparent_80%)] px-6 py-8 focus:outline-none ${activeChapterMeta.preludeOffsetClass}`}
            >
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.06, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="text-[12px] font-medium tracking-[0.08em] text-[#ff453a] uppercase"
              >
                {activeChapterMeta.preludeEyebrow}
              </motion.p>
              <motion.h2
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="mt-3 text-[38px] leading-[1.04] font-semibold tracking-[-0.04em] text-[#f5f5f7] drop-shadow-[0_8px_32px_rgba(0,0,0,0.9)] sm:text-[54px]"
              >
                {activeChapterMeta.preludeTitle}
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="mt-3 max-w-[400px] text-[15px] leading-relaxed text-[#a1a1a6]"
              >
                {activeChapterMeta.preludeSub}
              </motion.p>
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.65 }}
                transition={{ delay: 0.35, duration: 0.4 }}
                className="mt-6 text-[11px] font-medium tracking-[0.04em] text-[#86868b]"
              >
                Keep scrolling
              </motion.span>
            </motion.button>
          ) : activeChapterMeta && chapterPhase === "content" ? (
            <motion.div
              key={`chapter-${activeChapterMeta.step}`}
              initial={{
                opacity: 0,
                scale: 0.94,
                x: activeChapterMeta.entry.x * 0.4,
                y: 28,
                rotateY: activeChapterMeta.entry.rotateY * 0.4,
                rotateX: activeChapterMeta.entry.rotateX * 0.4,
                filter: "blur(12px)",
              }}
              animate={{
                opacity: 1,
                scale: 1,
                x: 0,
                y: 0,
                rotateY: 0,
                rotateX: 0,
                filter: "blur(0px)",
              }}
              exit={{
                opacity: 0,
                scale: 1.04,
                y: -20,
                filter: "blur(10px)",
              }}
              transition={{
                duration: 0.55,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={
                chapterStep >= 5 && chapterStep <= 10
                  ? "pointer-events-auto flex w-full max-w-[500px] flex-col items-center gap-3.5"
                  : `pointer-events-auto relative w-full ${
                      chapterStep === 1 ? "max-w-[600px]" : "max-w-[540px]"
                    } bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.88)_0%,rgba(0,0,0,0.58)_55%,transparent_85%)] px-4 py-6 sm:px-8 sm:py-8 ${activeChapterMeta.contentOffsetClass}`
              }
            >
              {/* CHAPTER 01: CYBERCRIME & PRIVACY OVERVIEW (CARDLESS TYPOGRAPHY) */}
              {chapterStep === 1 ? (
                <div className="space-y-6">
                  <div>
                    <p className="text-[11px] font-medium tracking-[0.08em] text-[#ff453a] uppercase">
                      01 · Philippine Threat Overview · CICC &amp; NPC
                    </p>
                    <h2 className="mt-2 text-[30px] leading-[1.08] font-semibold tracking-[-0.035em] text-[#f5f5f7] sm:text-[36px]">
                      The threat is already here.
                    </h2>
                  </div>

                  {/* BORDERLESS FLOATING STATS SPREAD */}
                  <div className="grid grid-cols-2 gap-x-8 gap-y-6 border-y border-white/[0.12] py-5">
                    <div>
                      <p className="text-[34px] leading-none font-semibold tracking-[-0.04em] text-[#f5f5f7] sm:text-[42px]">
                        <OdometerCounter value={10004} />
                      </p>
                      <p className="mt-1.5 text-[12.5px] font-medium text-[#f5f5f7]">
                        Cybercrime complaints
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#86868b]">
                        Nearly 3× vs 3,317 in 2023 · CICC
                      </p>
                    </div>

                    <div>
                      <p className="text-[34px] leading-none font-semibold tracking-[-0.04em] text-[#ff453a] sm:text-[42px]">
                        <OdometerCounter value={198} prefix="₱" suffix="M" />
                      </p>
                      <p className="mt-1.5 text-[12.5px] font-medium text-[#f5f5f7]">
                        Reported victim losses
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#86868b]">
                        ₱76.49M via e-wallets · CICC
                      </p>
                    </div>

                    <div>
                      <p className="text-[34px] leading-none font-semibold tracking-[-0.04em] text-[#f5f5f7] sm:text-[42px]">
                        <OdometerCounter value={421} />
                      </p>
                      <p className="mt-1.5 text-[12.5px] font-medium text-[#f5f5f7]">
                        Data breach notices
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#86868b]">
                        Up from 224 in 2022 · NPC
                      </p>
                    </div>

                    <div>
                      <p className="text-[34px] leading-none font-semibold tracking-[-0.04em] text-[#ff453a] sm:text-[42px]">
                        <OdometerCounter value={734} suffix=" GB" />
                      </p>
                      <p className="mt-1.5 text-[12.5px] font-medium text-[#f5f5f7]">
                        PhilHealth dump analyzed
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#86868b]">
                        Personal &amp; health data · NPC
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <Link
                      href="/sources"
                      className="text-[12.5px] text-[#86868b] transition-colors hover:text-[#f5f5f7]"
                    >
                      Verify official sources
                    </Link>
                    <button
                      type="button"
                      onClick={() => goToChapter(2)}
                      className="inline-flex cursor-pointer items-center gap-2 text-[13px] font-medium text-[#f5f5f7] transition-opacity hover:opacity-75"
                    >
                      <span>Next: The Breach</span>
                      <ArrowRight className="size-3.5 text-[#ff453a]" />
                    </button>
                  </div>
                </div>
              ) : null}

              {/* CHAPTER 02: WHAT HAPPENED (CARDLESS OFFSET TYPOGRAPHY) */}
              {chapterStep === 2 ? (
                <div className="space-y-5">
                  <p className="text-[11px] font-medium tracking-[0.08em] text-[#ff453a] uppercase">
                    02 · Confirmed · September 22, 2023
                  </p>

                  <div>
                    <p className="text-[64px] leading-none font-semibold tracking-[-0.045em] text-[#f5f5f7] sm:text-[78px]">
                      <OdometerCounter value={10} suffix=" days" />
                    </p>
                    <h2 className="mt-3 text-[26px] leading-tight font-semibold tracking-[-0.03em] text-[#f5f5f7] sm:text-[30px]">
                      PhilHealth systems went dark.
                    </h2>
                    <p className="mt-2.5 max-w-[440px] text-[14.5px] leading-relaxed text-[#a1a1a6]">
                      A Medusa ransomware attack forced PhilHealth to shut down
                      online portals nationwide. Ten days later, compromised
                      workstation and server data was officially acknowledged.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/[0.12] pt-4 text-[12px]">
                    <span className="text-[#f5f5f7]">
                      <span className="text-[#ff453a]">Sep 22</span> · Portals
                      offline
                    </span>
                    <span className="text-[#f5f5f7]">
                      <span className="text-[#ff453a]">Sep 25</span> · NPC
                      notified
                    </span>
                    <span className="text-[#f5f5f7]">
                      <span className="text-[#ff453a]">Oct 02</span> · Leak
                      confirmed
                    </span>
                  </div>

                  <div className="flex items-center gap-6 pt-1">
                    <button
                      type="button"
                      onClick={() =>
                        openAction({ type: "dossier", beatId: "beat-shutdown" })
                      }
                      className="cursor-pointer text-[12.5px] text-[#86868b] transition-colors hover:text-[#f5f5f7]"
                    >
                      Timeline details
                    </button>
                    <button
                      type="button"
                      onClick={() => goToChapter(3)}
                      className="inline-flex cursor-pointer items-center gap-2 text-[13px] font-medium text-[#f5f5f7] transition-opacity hover:opacity-75"
                    >
                      <span>Next: Scale of the Leak</span>
                      <ArrowRight className="size-3.5 text-[#ff453a]" />
                    </button>
                  </div>
                </div>
              ) : null}

              {/* CHAPTER 03: SCALE OF THE LEAK (RIGHT-OFFSET CARDLESS TYPOGRAPHY) */}
              {chapterStep === 3 ? (
                <div className="space-y-6">
                  <p className="text-[11px] font-medium tracking-[0.08em] text-[#ff453a] uppercase">
                    03 · Reported · Extortion · No Ransom Paid
                  </p>

                  <div className="flex flex-wrap justify-end gap-x-10 gap-y-4">
                    <div>
                      <p className="text-[11px] text-[#86868b]">
                        Claimed stolen data
                      </p>
                      <p className="mt-1 text-[48px] leading-none font-semibold tracking-[-0.04em] text-[#ff453a] sm:text-[60px]">
                        <OdometerCounter value={734} suffix=" GB" />
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] text-[#86868b]">
                        Ransom demanded
                      </p>
                      <p className="mt-1 text-[44px] leading-none font-semibold tracking-[-0.04em] text-[#f5f5f7] sm:text-[54px]">
                        <OdometerCounter value={300000} prefix="$" />
                      </p>
                    </div>
                  </div>

                  <p className="ml-auto max-w-[430px] text-[14.5px] leading-relaxed text-[#a1a1a6]">
                    Attackers claimed hundreds of gigabytes of workstation and
                    server files were taken and demanded $300,000. Philippine
                    officials refused to pay—and sample files surfaced online.
                  </p>

                  <div className="flex items-center justify-end gap-6 border-t border-white/[0.12] pt-4">
                    <button
                      type="button"
                      onClick={() =>
                        openAction({ type: "dossier", beatId: "beat-volume" })
                      }
                      className="cursor-pointer text-[12.5px] text-[#86868b] transition-colors hover:text-[#f5f5f7]"
                    >
                      Leak breakdown
                    </button>
                    <button
                      type="button"
                      onClick={() => goToChapter(4)}
                      className="inline-flex cursor-pointer items-center gap-2 text-[13px] font-medium text-[#f5f5f7] transition-opacity hover:opacity-75"
                    >
                      <span>Next: Identity Exposure</span>
                      <ArrowRight className="size-3.5 text-[#ff453a]" />
                    </button>
                  </div>
                </div>
              ) : null}

              {/* CHAPTER 04: CONSEQUENCES OF IDENTITY EXPOSURE (LEFT-OFFSET CARDLESS) */}
              {chapterStep === 4 ? (
                <div className="space-y-5">
                  <div>
                    <p className="text-[11px] font-medium tracking-[0.08em] text-[#ff453a] uppercase">
                      04 · Consequences of Identity Exposure
                    </p>
                    <h2 className="mt-2 text-[28px] leading-[1.08] font-semibold tracking-[-0.035em] text-[#f5f5f7] sm:text-[34px]">
                      When personal data leaks, real harm follows.
                    </h2>
                  </div>

                  <div className="divide-y divide-white/[0.1] border-y border-white/[0.1]">
                    {[
                      {
                        title: "Identity theft",
                        desc: "Impersonating victims with stolen IDs and details.",
                      },
                      {
                        title: "Financial fraud",
                        desc: "Unauthorized e-wallet transfers and fake loans.",
                      },
                      {
                        title: "Account compromise",
                        desc: "Hijacked banking, email, and social profiles.",
                      },
                      {
                        title: "Privacy violations",
                        desc: "Sensitive health and personal records exposed.",
                      },
                      {
                        title: "Emotional and psychological impact",
                        desc: "Lasting stress, anxiety, and loss of trust.",
                      },
                    ].map((item) => (
                      <div
                        key={item.title}
                        className="flex flex-col justify-between gap-0.5 py-2.5 sm:flex-row sm:items-baseline sm:gap-6"
                      >
                        <p className="text-[13.5px] font-medium text-[#f5f5f7]">
                          {item.title}
                        </p>
                        <p className="text-[12px] text-[#86868b] sm:text-right">
                          {item.desc}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-start pt-1">
                    <button
                      type="button"
                      onClick={() => goToChapter(5)}
                      className="inline-flex cursor-pointer items-center gap-2 text-[13px] font-medium text-[#f5f5f7] transition-opacity hover:opacity-75"
                    >
                      <span>Next: SMS Phishing</span>
                      <ArrowRight className="size-3.5 text-[#ff453a]" />
                    </button>
                  </div>
                </div>
              ) : null}

              {/* CHAPTER 05: SMS PHISHING (SMISHING) — SINGLE iMESSAGE iPHONE */}
              {chapterStep === 5 ? (
                <>
                  <SmsPhishingCanvas />
                  <button
                    type="button"
                    onClick={() => goToChapter(6)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#f5f5f7] px-5 py-2.5 text-[12.5px] font-medium text-black shadow-[0_12px_32px_rgba(0,0,0,0.6)] transition-opacity hover:opacity-90"
                  >
                    <span>Next: Email Phishing</span>
                    <ArrowRight className="size-3.5" />
                  </button>
                </>
              ) : null}

              {/* CHAPTER 06: EMAIL PHISHING — APPLE MAIL CANVAS */}
              {chapterStep === 6 ? (
                <>
                  <EmailPhishingCanvas />
                  <button
                    type="button"
                    onClick={() => goToChapter(7)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#f5f5f7] px-5 py-2.5 text-[12.5px] font-medium text-black shadow-[0_12px_32px_rgba(0,0,0,0.6)] transition-opacity hover:opacity-90"
                  >
                    <span>Next: Fake E-Wallet Alerts</span>
                    <ArrowRight className="size-3.5" />
                  </button>
                </>
              ) : null}

              {/* CHAPTER 07: FAKE E-WALLET ALERTS — iPHONE LOCKSCREEN ALERT */}
              {chapterStep === 7 ? (
                <>
                  <FakeEwalletAlertCanvas />
                  <button
                    type="button"
                    onClick={() => goToChapter(8)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#f5f5f7] px-5 py-2.5 text-[12.5px] font-medium text-black shadow-[0_12px_32px_rgba(0,0,0,0.6)] transition-opacity hover:opacity-90"
                  >
                    <span>Next: Fake Account Verification</span>
                    <ArrowRight className="size-3.5" />
                  </button>
                </>
              ) : null}

              {/* CHAPTER 08: FAKE ACCOUNT VERIFICATION */}
              {chapterStep === 8 ? (
                <>
                  <FakeVerificationCanvas />
                  <button
                    type="button"
                    onClick={() => goToChapter(9)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#f5f5f7] px-5 py-2.5 text-[12.5px] font-medium text-black shadow-[0_12px_32px_rgba(0,0,0,0.6)] transition-opacity hover:opacity-90"
                  >
                    <span>Next: Social Engineering</span>
                    <ArrowRight className="size-3.5" />
                  </button>
                </>
              ) : null}

              {/* CHAPTER 09: SOCIAL ENGINEERING — MESSENGER CHAT */}
              {chapterStep === 9 ? (
                <>
                  <SocialEngineeringCanvas />
                  <button
                    type="button"
                    onClick={() => goToChapter(10)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#f5f5f7] px-5 py-2.5 text-[12.5px] font-medium text-black shadow-[0_12px_32px_rgba(0,0,0,0.6)] transition-opacity hover:opacity-90"
                  >
                    <span>Next: Fake Login Pages</span>
                    <ArrowRight className="size-3.5" />
                  </button>
                </>
              ) : null}

              {/* CHAPTER 10: FAKE LOGIN PAGES — SAFARI BROWSER */}
              {chapterStep === 10 ? (
                <>
                  <FakeLoginPageCanvas />
                  <button
                    type="button"
                    onClick={() => goToChapter(11)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#f5f5f7] px-5 py-2.5 text-[12.5px] font-medium text-black shadow-[0_12px_32px_rgba(0,0,0,0.6)] transition-opacity hover:opacity-90"
                  >
                    <span>Final: Actionable Recommendations</span>
                    <ArrowRight className="size-3.5" />
                  </button>
                </>
              ) : null}

              {/* CHAPTER 11: FINALE — INTERACTIVE PROTECTION PLEDGE (CARDLESS APPLE TYPOGRAPHY) */}
              {chapterStep === 11 ? (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <p className="text-[11px] font-medium tracking-[0.08em] text-[#ff453a] uppercase">
                      11 · Protection &amp; Action
                    </p>
                    <p className="text-[12px] text-[#86868b] tabular-nums">
                      {Object.values(committedHabits).filter(Boolean).length} of
                      6 habits committed
                    </p>
                  </div>

                  <div>
                    <h2 className="text-[30px] leading-[1.06] font-semibold tracking-[-0.035em] text-[#f5f5f7] sm:text-[38px]">
                      Six habits to stay safe online.
                    </h2>
                    <p className="mt-1.5 text-[13.5px] text-[#86868b]">
                      Tap each habit to commit and see how to practice it today.
                    </p>
                  </div>

                  {/* WHISPER-THIN READINESS LINE */}
                  <div className="h-[2px] w-full overflow-hidden bg-white/[0.1]">
                    <motion.div
                      className="h-full bg-[#f5f5f7]"
                      initial={false}
                      animate={{
                        width: `${
                          (Object.values(committedHabits).filter(Boolean)
                            .length /
                            6) *
                          100
                        }%`,
                      }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>

                  {/* INTERACTIVE COMMITMENT LIST */}
                  <div className="divide-y divide-white/[0.09] border-b border-white/[0.09]">
                    {[
                      {
                        title: "Never share OTPs or passwords.",
                        detail:
                          "No bank, e-wallet, or government office will ever ask you to read or type a 6-digit code.",
                      },
                      {
                        title: "Verify messages through official channels.",
                        detail:
                          "Close urgent texts or calls and open the real app or official .gov.ph site directly.",
                      },
                      {
                        title: "Enable multi-factor authentication.",
                        detail:
                          "Turn on 2FA and app PINs on Gmail, Facebook, Messenger, GCash, Maya, and banking apps.",
                      },
                      {
                        title: "Use unique passwords.",
                        detail:
                          "Never reuse the same password across email, social media, and financial accounts.",
                      },
                      {
                        title: "Avoid suspicious links.",
                        detail:
                          "Ignore clickable SMS links and lookalike domains (.xyz, .top, .net) claiming urgency.",
                      },
                      {
                        title: "Report phishing attempts.",
                        detail:
                          "Call CICC Hotline 1326 or file a report with NPC, PNP-ACG, or NBI Cybercrime.",
                      },
                    ].map((habit, idx) => {
                      const committed = Boolean(committedHabits[idx]);
                      const expanded = activeHabitIdx === idx;
                      return (
                        <button
                          key={habit.title}
                          type="button"
                          onClick={() => {
                            setActiveHabitIdx(idx);
                            setCommittedHabits((prev) => ({
                              ...prev,
                              [idx]: !prev[idx],
                            }));
                          }}
                          className="group block w-full cursor-pointer py-2.5 text-left transition-opacity focus:outline-none"
                        >
                          <div className="flex items-center justify-between gap-4">
                            <div className="flex items-baseline gap-3">
                              <span
                                className={`text-[11px] font-semibold tabular-nums transition-colors ${
                                  committed
                                    ? "text-[#f5f5f7]"
                                    : "text-[#ff453a]"
                                }`}
                              >
                                0{idx + 1}
                              </span>
                              <span
                                className={`text-[14px] font-medium transition-colors ${
                                  committed
                                    ? "text-[#f5f5f7]"
                                    : "text-[#d2d2d7] group-hover:text-white"
                                }`}
                              >
                                {habit.title}
                              </span>
                            </div>
                            <span
                              className={`shrink-0 text-[11px] font-medium transition-colors ${
                                committed
                                  ? "text-[#f5f5f7]"
                                  : "text-[#6e6e73] group-hover:text-[#a1a1a6]"
                              }`}
                            >
                              {committed ? "Committed ✓" : "Commit"}
                            </span>
                          </div>

                          <AnimatePresence initial={false}>
                            {expanded ? (
                              <motion.p
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.22 }}
                                className="overflow-hidden pl-7 text-[12px] leading-relaxed text-[#86868b]"
                              >
                                <span className="block pt-1">
                                  {habit.detail}
                                </span>
                              </motion.p>
                            ) : null}
                          </AnimatePresence>
                        </button>
                      );
                    })}
                  </div>

                  {/* EMERGENCY REPORTING & NEXT ACTIONS */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px]">
                      <span className="font-medium text-[#f5f5f7]">
                        CICC Hotline{" "}
                        <OdometerCounter value={1326} duration={0.8} />
                      </span>
                      <Link
                        href="/sources"
                        className="text-[#86868b] transition-colors hover:text-[#f5f5f7]"
                      >
                        Official sources
                      </Link>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveModal({ type: "checklist" })}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#f5f5f7] px-5 py-2 text-[12.5px] font-medium text-black transition-opacity hover:opacity-90"
                    >
                      <span>Reporting Channels &amp; Checklist</span>
                    </button>
                  </div>
                </div>
              ) : null}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      {/* BOTTOM APPLE FLOATING PILL RAIL */}
      <div className="pointer-events-none fixed right-4 bottom-5 left-4 z-30 flex justify-center sm:bottom-7">
        {chapterStep === 0 ? (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={() => setStoryProgress(STORY_CHAPTERS[0].introProgress)}
            className="pointer-events-auto inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/[0.14] bg-[#1d1d1f]/80 px-5 py-2.5 text-[13px] font-medium text-[#f5f5f7] backdrop-blur-2xl transition-colors hover:bg-white/[0.14]"
          >
            <span>Scroll to begin</span>
            <ArrowDown className="size-3.5 text-[#86868b]" />
          </motion.button>
        ) : (
          <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-1 rounded-full border border-white/[0.12] bg-[#1d1d1f]/80 p-1.5 backdrop-blur-2xl">
            <button
              type="button"
              onClick={() => goToChapter(chapterStep - 1)}
              aria-label="Previous chapter"
              className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full text-[#86868b] transition-colors hover:bg-white/[0.1] hover:text-[#f5f5f7]"
            >
              <ChevronLeft className="size-4" />
            </button>

            {STORY_CHAPTERS.map((ch) => {
              const active = ch.step === chapterStep;
              return (
                <button
                  key={ch.code}
                  type="button"
                  onClick={() => goToChapter(ch.step)}
                  className={`cursor-pointer rounded-full px-2.5 py-1.5 text-[11.5px] font-medium transition-colors ${
                    active
                      ? "bg-[#f5f5f7] text-black"
                      : "text-[#86868b] hover:bg-white/[0.08] hover:text-[#f5f5f7]"
                  }`}
                >
                  <span>{ch.code}</span>
                  <span className="ml-1 hidden xl:inline">{ch.label}</span>
                </button>
              );
            })}

            <button
              type="button"
              disabled={chapterStep >= STORY_CHAPTERS.length}
              onClick={() => goToChapter(chapterStep + 1)}
              aria-label="Next chapter"
              className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full text-[#a1a1a6] transition-colors hover:bg-white/[0.1] hover:text-[#f5f5f7] disabled:opacity-30"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        )}
      </div>

      {/* APPLE FROSTED GLASS INTERACTIVE MODALS */}
      <AnimatePresence>
        {activeModal ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveModal(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4 backdrop-blur-xl sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{ type: "spring", stiffness: 280, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-[28px] border border-white/[0.12] bg-[#161618]/95 shadow-[0_32px_100px_rgba(0,0,0,0.9)] select-text"
            >
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 z-20 inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-white/[0.12] bg-black/60 text-[#f5f5f7] backdrop-blur-md transition-colors hover:bg-white/[0.15]"
              >
                <X className="size-4" />
              </button>

              {/* 1. CASE DOSSIER */}
              {activeModal.type === "dossier" ? (
                <div>
                  <div className="relative h-48 w-full overflow-hidden border-b border-white/[0.08]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={activeModal.beat.image}
                      alt={activeModal.beat.imageAlt}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#161618] via-[#161618]/35 to-transparent" />
                    <div className="absolute bottom-3 left-6 flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.04em] uppercase ${
                          EVIDENCE_PILL[activeModal.beat.evidence]
                        }`}
                      >
                        {activeModal.beat.evidence}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-5 p-6 sm:p-7">
                    <div>
                      <p className="text-[12px] font-medium text-[#86868b]">
                        {activeModal.beat.kicker}
                      </p>
                      <h3 className="mt-1 text-[28px] font-semibold tracking-[-0.03em] text-[#f5f5f7]">
                        {activeModal.beat.headline}
                      </h3>
                      <p className="mt-1 text-[26px] font-semibold tracking-[-0.03em] text-[#f5f5f7]">
                        <OdometerCounter
                          value={activeModal.beat.metricValue}
                          prefix={activeModal.beat.metricPrefix}
                          suffix={activeModal.beat.metricSuffix}
                        />{" "}
                        <span className="text-[13px] font-normal text-[#a1a1a6]">
                          — {activeModal.beat.metricLabel}
                        </span>
                      </p>
                    </div>

                    <div className="space-y-2.5 rounded-2xl border border-white/[0.08] bg-white/[0.04] p-4">
                      <p className="text-[11px] font-semibold tracking-[0.05em] text-[#86868b] uppercase">
                        Key Facts
                      </p>
                      <ul className="space-y-2 text-[14px] leading-relaxed text-[#d2d2d7]">
                        {activeModal.beat.modalFacts.map((fact) => (
                          <li key={fact} className="flex items-start gap-2.5">
                            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#a1a1a6]" />
                            <span>{fact}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex items-start gap-3 rounded-2xl border border-[#30d158]/25 bg-[#30d158]/10 p-4">
                      <ShieldCheck className="mt-0.5 size-5 shrink-0 text-[#30d158]" />
                      <div>
                        <p className="text-[11px] font-semibold tracking-[0.05em] text-[#30d158] uppercase">
                          Family Takeaway
                        </p>
                        <p className="mt-1 text-[14px] text-[#f5f5f7]">
                          {activeModal.beat.familyTakeaway}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-white/[0.08] pt-4">
                      <Link
                        href="/sources"
                        className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#2997ff] hover:underline"
                      >
                        <span>View verified sources</span>
                        <ExternalLink className="size-3.5" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => setActiveModal(null)}
                        className="cursor-pointer rounded-full bg-[#f5f5f7] px-4 py-2 text-[13px] font-medium text-black"
                      >
                        Done
                      </button>
                    </div>
                  </div>
                </div>
              ) : null}

              {/* 2. SPOT THE SCAM DRILL */}
              {activeModal.type === "scam-drill" ? (
                <div className="p-6 sm:p-7">
                  <p className="text-[11px] font-semibold tracking-[0.06em] text-[#2997ff] uppercase">
                    Interactive Drill
                  </p>
                  <h3 className="mt-1 mb-5 text-[28px] font-semibold tracking-[-0.03em] text-[#f5f5f7]">
                    Spot the Philippine Scam
                  </h3>
                  <SpotTheScamWidget />
                </div>
              ) : null}

              {/* 3. 4 COMMON PH THREATS */}
              {activeModal.type === "threats" ? (
                <div className="space-y-5 p-6 sm:p-7">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.06em] text-[#86868b] uppercase">
                      Philippine Cyber Advocacy
                    </p>
                    <h3 className="mt-1 text-[28px] font-semibold tracking-[-0.03em] text-[#f5f5f7]">
                      Four common threats to know.
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {CYBER_THREATS.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setSelectedThreatId(t.id)}
                        className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-colors ${
                          t.id === activeThreat.id
                            ? "bg-[#f5f5f7] text-black"
                            : "border border-white/[0.1] bg-white/[0.04] text-[#a1a1a6] hover:text-[#f5f5f7]"
                        }`}
                      >
                        {t.number} · {t.title}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-4 rounded-2xl border border-white/[0.08] bg-white/[0.04] p-5">
                    <span className="text-[11px] font-semibold tracking-[0.05em] text-[#ffd60a] uppercase">
                      {activeThreat.tag}
                    </span>
                    <h4 className="text-[22px] font-semibold tracking-[-0.02em] text-[#f5f5f7]">
                      {activeThreat.title}
                    </h4>
                    <p className="text-[14px] leading-relaxed text-[#a1a1a6]">
                      {activeThreat.summary}
                    </p>
                    <div className="rounded-xl border border-white/[0.08] bg-black/40 p-3.5">
                      <p className="text-[11px] font-semibold text-[#ff6961] uppercase">
                        Relatable PH Example
                      </p>
                      <p className="mt-1 text-[13px] text-[#f5f5f7]">
                        {activeThreat.phExample}
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#30d158]/25 bg-[#30d158]/10 p-3.5">
                      <p className="text-[11px] font-semibold text-[#30d158] uppercase">
                        1-Line Defense
                      </p>
                      <p className="mt-1 text-[13px] font-medium text-[#f5f5f7]">
                        {activeThreat.goldenRule}
                      </p>
                    </div>
                  </div>
                </div>
              ) : null}

              {/* 4. FAMILY SAFETY CHECKLIST + OFFICIAL PH HOTLINES */}
              {activeModal.type === "checklist" ? (
                <div className="space-y-5 p-6 sm:p-7">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.06em] text-[#30d158] uppercase">
                      Family Action Plan · {completedCount}/
                      {FAMILY_SAFETY_CHECKLIST.length} Completed
                    </p>
                    <h3 className="mt-1 text-[28px] font-semibold tracking-[-0.03em] text-[#f5f5f7]">
                      Protect your family online.
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {FAMILY_SAFETY_CHECKLIST.map((item) => {
                      const checked = Boolean(checkedItems[item.id]);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => toggleChecklist(item.id)}
                          className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 text-left transition-colors ${
                            checked
                              ? "border-[#30d158]/40 bg-[#30d158]/10"
                              : "border-white/[0.08] bg-white/[0.04] hover:border-white/[0.16]"
                          }`}
                        >
                          {checked ? (
                            <CheckSquare className="mt-0.5 size-4 shrink-0 text-[#30d158]" />
                          ) : (
                            <Square className="mt-0.5 size-4 shrink-0 text-[#86868b]" />
                          )}
                          <div>
                            <p
                              className={`text-[13px] font-medium ${
                                checked
                                  ? "text-[#30d158] line-through"
                                  : "text-[#f5f5f7]"
                              }`}
                            >
                              {item.title}
                            </p>
                            <p className="mt-1 text-[12px] leading-relaxed text-[#a1a1a6]">
                              {item.tip}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="rounded-2xl border border-white/[0.08] bg-white/[0.04] p-4">
                    <div className="mb-3 flex items-center gap-2 text-[11px] font-semibold tracking-[0.05em] text-[#86868b] uppercase">
                      <PhoneCall className="size-3.5 text-[#f5f5f7]" />
                      <span>Official PH Reporting Channels</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      {PH_REPORTING_CHANNELS.map((ch) => (
                        <a
                          key={ch.id}
                          href={ch.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-xl border border-white/[0.08] bg-black/40 p-3 transition-colors hover:border-white/[0.2]"
                        >
                          <p className="text-[11px] font-medium text-[#86868b]">
                            {ch.shortName}
                          </p>
                          <p className="mt-0.5 text-[14px] font-semibold text-[#f5f5f7]">
                            {ch.hotlineOrPortal}
                          </p>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              ) : null}
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
