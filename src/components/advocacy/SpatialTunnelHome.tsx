"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  BookOpen,
  Check,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  Languages,
  Maximize2,
  PhoneCall,
  Play,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Square,
  X,
} from "lucide-react";
import { BrandMark } from "@/components/ui/BrandMark";
import {
  EditorialFade,
  MaskedHeadline,
} from "@/components/ui/EditorialReveal";
import {
  BREACH_TUNNEL_BEATS,
  CHECK_PROTECT_REPORT_PILLARS,
  CYBER_THREATS,
  DPO_INTERVIEW_VIDEO,
  EMERGENCY_RESPONSE_STEPS,
  FAMILY_SAFETY_CHECKLIST,
  PH_REPORTING_CHANNELS,
  RA10173_DATA_RIGHTS,
  SAFETY_HABITS_BILINGUAL,
  SHAREABLE_FAMILY_MESSAGE,
  type AdvocacyLang,
  type TunnelBeat,
} from "@/content/advocacy";
import { type SpatialModalAction } from "@/content/spatialNodes";
import {
  WebGLTunnelGallery,
  type TunnelCardItem,
} from "@/components/advocacy/WebGLTunnelGallery";
import { SimpleAdvocacyView } from "@/components/advocacy/SimpleAdvocacyView";
import { SpotTheScamWidget } from "@/components/advocacy/SpotTheScamWidget";
import { OdometerCounter } from "@/components/advocacy/OdometerCounter";
import {
  FakeLoginPageCanvas,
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
    title: "734 GB Extracted Data",
    metricText: "734 GB",
    subtitle:
      "Yielded from ~650 GB compressed files posted on the dark web Oct 5.",
    accent: "red",
    action: { type: "dossier", beatId: "beat-volume" },
  },
  {
    id: "card-identity-mask",
    badge: "Confirmed · NPC Jul 2024",
    title: "~42 Million Filipinos Affected",
    metricText: "42M",
    subtitle: "Personal records exposed; full notification still delayed.",
    accent: "red",
    action: { type: "dossier", beatId: "beat-records" },
  },
  {
    id: "card-ransom",
    badge: "Reported · Double Extortion",
    title: "Ransom Rejected (Oct 2)",
    metricText: "$300,000",
    subtitle:
      "~₱16–17M demanded by Medusa; PhilHealth formally refused to pay.",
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
    targetProgress: 0.095,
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
    introProgress: 0.142,
    targetProgress: 0.192,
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
    introProgress: 0.239,
    targetProgress: 0.289,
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
    introProgress: 0.336,
    targetProgress: 0.386,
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
    introProgress: 0.433,
    targetProgress: 0.483,
    entry: { x: 80, y: -30, rotateY: -10, rotateX: -4 },
  },
  {
    step: 6,
    code: "06",
    label: "Social",
    preludeEyebrow: "06 · Social Engineering",
    preludeTitle: "Someone you think you trust.",
    preludeSub: "Always verify before you send.",
    preludeOffsetClass:
      "items-end text-right sm:translate-x-16 sm:translate-y-6",
    contentOffsetClass: "",
    introProgress: 0.53,
    targetProgress: 0.58,
    entry: { x: -80, y: -30, rotateY: 10, rotateX: -4 },
  },
  {
    step: 7,
    code: "07",
    label: "Login",
    preludeEyebrow: "07 · Fake Login Pages",
    preludeTitle: "A page that looks real.",
    preludeSub: "Check the address bar. Every time.",
    preludeOffsetClass:
      "items-start text-left sm:-translate-x-14 sm:translate-y-6",
    contentOffsetClass: "",
    introProgress: 0.627,
    targetProgress: 0.677,
    entry: { x: 80, y: 30, rotateY: -10, rotateX: 4 },
  },
  {
    step: 8,
    code: "08",
    label: "Rights",
    preludeEyebrow: "08 · Your Privacy Rights",
    preludeTitle: "Know what the law owes you.",
    preludeSub: "Data subject rights under RA 10173 & Section 25 warning.",
    preludeOffsetClass:
      "items-end text-right sm:translate-x-14 sm:-translate-y-6",
    contentOffsetClass: "sm:translate-x-10 text-left",
    introProgress: 0.724,
    targetProgress: 0.774,
    entry: { x: 50, y: 30, rotateY: 0, rotateX: 0 },
  },
  {
    step: 9,
    code: "09",
    label: "DPO",
    preludeEyebrow: "09 · Expert Voice",
    preludeTitle: "Inside the DPO’s desk.",
    preludeSub: "A Data Protection Officer on real-world information security.",
    preludeOffsetClass:
      "items-start text-left sm:-translate-x-16 sm:-translate-y-4",
    contentOffsetClass: "text-left",
    introProgress: 0.821,
    targetProgress: 0.871,
    entry: { x: 0, y: 32, rotateY: 0, rotateX: 0 },
  },
  {
    step: 10,
    code: "10",
    label: "Act",
    preludeEyebrow: "10 · Check. Protect. Report.",
    preludeTitle: "Before you click.",
    preludeSub: "Check your status, protect your family, and report threats.",
    preludeOffsetClass: "items-center text-center",
    contentOffsetClass: "sm:translate-x-8 text-left",
    introProgress: 0.918,
    targetProgress: 0.968,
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
  | { type: "emergency" }
  | { type: "rights" }
  | { type: "dpo-video" }
  | null;

const subscribeReducedMotion = (cb: () => void) => {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const getReducedMotionSnapshot = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const getReducedMotionServerSnapshot = () => false;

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
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
  const [modeOverride, setModeOverride] = useState<"simple" | "3d" | null>(
    null
  );
  const simpleMode =
    modeOverride !== null ? modeOverride === "simple" : prefersReducedMotion;
  const setSimpleMode = (next: boolean) =>
    setModeOverride(next ? "simple" : "3d");
  const [lang, setLang] = useState<AdvocacyLang>("en");
  const [copiedShare, setCopiedShare] = useState(false);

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

  const handleCopyFamilyTip = async () => {
    try {
      await navigator.clipboard.writeText(SHAREABLE_FAMILY_MESSAGE[lang]);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2600);
    } catch {
      setCopiedShare(false);
    }
  };

  const handleDownloadChecklist = () => {
    const blob = new Blob([SHAREABLE_FAMILY_MESSAGE[lang]], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download =
      lang === "tl"
        ? "before-you-click-paalala-sa-pamilya.txt"
        : "before-you-click-family-safety-checklist.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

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

  const goToChapter = (step: number, phase: "intro" | "content" = "intro") => {
    if (step <= 0) {
      setStoryProgress(0);
      return;
    }
    const meta = STORY_CHAPTERS[Math.min(STORY_CHAPTERS.length - 1, step - 1)];
    setStoryProgress(
      phase === "intro" ? meta.introProgress : meta.targetProgress
    );
  };

  const stepForward = () => {
    if (chapterStep <= 0) {
      goToChapter(1, "intro");
      return;
    }
    if (chapterPhase === "intro") {
      goToChapter(chapterStep, "content");
      return;
    }
    if (chapterStep < STORY_CHAPTERS.length) {
      goToChapter(chapterStep + 1, "intro");
    }
  };

  const stepBackward = () => {
    if (chapterStep <= 0) return;
    if (chapterPhase === "content") {
      goToChapter(chapterStep, "intro");
      return;
    }
    if (chapterStep <= 1) {
      goToChapter(0);
      return;
    }
    goToChapter(chapterStep - 1, "content");
  };

  const toggleChecklist = (id: string) => {
    setCheckedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const completedCount = Object.values(checkedItems).filter(Boolean).length;
  const activeThreat =
    CYBER_THREATS.find((t) => t.id === selectedThreatId) ?? CYBER_THREATS[0];

  if (simpleMode) {
    return (
      <>
        <SimpleAdvocacyView
          lang={lang}
          onToggleLang={() => setLang((prev) => (prev === "en" ? "tl" : "en"))}
          onSwitchTo3D={() => setSimpleMode(false)}
          onOpenEmergency={() => setActiveModal({ type: "emergency" })}
        />
        <AnimatePresence>
          {activeModal?.type === "emergency" ? (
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
                className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-[28px] border border-white/[0.12] bg-[#161618]/95 p-6 shadow-[0_32px_100px_rgba(0,0,0,0.9)] select-text sm:p-7"
              >
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  aria-label="Close modal"
                  className="absolute top-4 right-4 z-20 inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-white/[0.12] bg-black/60 text-[#f5f5f7] backdrop-blur-md transition-colors hover:bg-white/[0.15]"
                >
                  <X className="size-4" />
                </button>
                <div className="space-y-5">
                  <div>
                    <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.06em] text-[#ff6961] uppercase">
                      <AlertTriangle className="size-3.5" />
                      <span>
                        {lang === "tl"
                          ? "Emergency Action · Na-scam o na-click ang link?"
                          : "Emergency Action · Clicked a Scam Link?"}
                      </span>
                    </p>
                    <h3 className="mt-1 text-[26px] font-semibold tracking-[-0.03em] text-[#f5f5f7]">
                      {lang === "tl"
                        ? "5 Hakbang sa Susunod na 10 Minuto"
                        : "5 calm steps to take in the next 10 minutes."}
                    </h3>
                  </div>
                  <ol className="space-y-2.5">
                    {EMERGENCY_RESPONSE_STEPS.map((item) => (
                      <li
                        key={item.step}
                        className="rounded-2xl border border-white/[0.08] bg-white/[0.04] p-3.5"
                      >
                        <p className="text-[13.5px] font-semibold text-[#f5f5f7]">
                          <span className="mr-2 text-[#ff6961]">
                            {item.step}
                          </span>
                          {item.title[lang]}
                        </p>
                        <p className="mt-1 text-[12.5px] leading-relaxed text-[#a1a1a6]">
                          {item.detail[lang]}
                        </p>
                      </li>
                    ))}
                  </ol>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
                    <a
                      href="tel:1326"
                      className="inline-flex items-center gap-2 rounded-full bg-[#ff453a] px-4 py-2 text-[13px] font-semibold text-white transition-opacity hover:opacity-90"
                    >
                      <PhoneCall className="size-3.5" />
                      <span>Call CICC Hotline 1326</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setActiveModal(null)}
                      className="cursor-pointer rounded-full bg-[#f5f5f7] px-4 py-2 text-[13px] font-medium text-black"
                    >
                      Done
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </>
    );
  }

  return (
    <div className="relative h-[100dvh] w-screen touch-none overflow-hidden bg-black font-sans text-[#f5f5f7] antialiased">
      {/* ALWAYS-MOVING CIRCULAR WEBGL TUNNEL GALLERY */}
      <div className="absolute inset-0 z-10 select-none">
        <WebGLTunnelGallery
          items={TUNNEL_ITEMS}
          targetProgress={storyProgress}
          onProgressChange={setStoryProgress}
          onHoverItem={setHoveredItem}
          onSelectItem={handleSelectItem}
        />
      </div>

      {/* APPLE MINIMAL FLOATING TOP BAR */}
      <header className="pointer-events-none fixed top-0 right-0 left-0 z-30 px-4 py-4 sm:px-10 sm:py-5">
        <div className="mx-auto flex w-full max-w-[1320px] items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => goToChapter(0)}
            className="pointer-events-auto flex cursor-pointer items-center gap-2 text-[15px] font-semibold tracking-[-0.02em] text-[#f5f5f7] transition-opacity hover:opacity-80"
          >
            <BrandMark className="size-4 text-[#f5f5f7]" />
            <span>Before You Click</span>
          </button>

          {/* Whisper-quiet hover pill when pointing at a tunnel plane */}
          <div className="hidden lg:block">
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

          <nav className="pointer-events-auto flex items-center gap-2 sm:gap-3 text-[12.5px] font-medium text-[#a1a1a6]">
            <button
              type="button"
              onClick={() => setActiveModal({ type: "emergency" })}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#ff453a]/40 bg-[#ff453a]/15 px-3 py-1.5 text-[12px] font-semibold text-[#ff6961] backdrop-blur-xl transition-colors hover:bg-[#ff453a] hover:text-white"
            >
              <ShieldAlert className="size-3.5" />
              <span>{lang === "tl" ? "Na-scam? 1326" : "Need Help? 1326"}</span>
            </button>

            <button
              type="button"
              onClick={() => setSimpleMode(true)}
              title="Switch to Simple / Family reading mode"
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/[0.12] bg-[#1c1c1e]/70 px-3 py-1.5 text-[12px] font-medium text-[#f5f5f7] backdrop-blur-xl transition-colors hover:bg-white/[0.14]"
            >
              <BookOpen className="size-3.5 text-[#a1a1a6]" />
              <span className="hidden sm:inline">Simple Mode</span>
            </button>

            <button
              type="button"
              onClick={() => setLang((prev) => (prev === "en" ? "tl" : "en"))}
              aria-label="Toggle English or Taglish"
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/[0.12] bg-[#1c1c1e]/70 px-2.5 py-1.5 text-[11.5px] font-medium text-[#f5f5f7] backdrop-blur-xl transition-colors hover:bg-white/[0.14] sm:text-[12px]"
            >
              <Languages className="size-3.5 text-[#a1a1a6]" />
              <span>{lang === "en" ? "TL" : "EN"}</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveModal({ type: "dpo-video" })}
              className="hidden cursor-pointer items-center gap-1 text-[#f5f5f7] transition-colors hover:text-[#2997ff] lg:inline-flex"
            >
              <Play className="size-3 text-[#2997ff]" />
              <span>DPO Video</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveModal({ type: "rights" })}
              className="hidden cursor-pointer transition-colors hover:text-[#f5f5f7] md:inline"
            >
              Rights
            </button>

            <Link
              href="/sources"
              className="hidden transition-colors hover:text-[#f5f5f7] sm:inline"
            >
              Sources
            </Link>
            <Link
              href="/about"
              className="hidden transition-colors hover:text-[#f5f5f7] sm:inline"
            >
              About
            </Link>
          </nav>
        </div>
      </header>

      {/* HOLLOW CIRCULAR CENTER: IMMEDIATE ADVOCACY HERO AT SCROLL 0 -> OFFSET APPEARING TITLE -> CARDLESS TYPOGRAPHY / INTERACTIVE CANVAS */}
      <div
        className="pointer-events-none fixed inset-0 z-20 flex items-center justify-center px-4 pt-16 pb-20 sm:px-6 sm:pt-20 sm:pb-24"
        style={chapterStep === 9 ? undefined : { perspective: "1200px" }}
      >
        <AnimatePresence mode="wait">
          {chapterStep === 0 ? (
            <motion.div
              key="advocacy-hero-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -18, scale: 1.03, filter: "blur(10px)" }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto flex max-h-full w-full max-w-[620px] flex-col items-center overflow-y-auto overscroll-contain bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.88)_0%,rgba(0,0,0,0.52)_58%,transparent_84%)] px-4 py-6 text-center select-text sm:px-6 sm:py-10"
            >
              <EditorialFade delay={0.05}>
                <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#ff453a] uppercase">
                  Check · Protect · Report — Philippine Cybersecurity &amp; Data Privacy Advocacy
                </p>
              </EditorialFade>

              <MaskedHeadline
                key={`hero-3d-${lang}`}
                lines={["Before You Click."]}
                delay={0.14}
                className="mt-3 text-[44px] leading-[1.02] font-semibold tracking-[-0.04em] text-[#f5f5f7] drop-shadow-[0_8px_32px_rgba(0,0,0,0.9)] sm:text-[64px]"
              />

              <EditorialFade delay={0.34}>
                <p className="mt-4 max-w-[470px] text-[15px] leading-relaxed text-[#d2d2d7] sm:text-[16px]">
                  {lang === "tl"
                    ? "Isang data breach, damay ang buhay ng pamilya. Matutong makilala ang mga scam, alamin ang karapatan mo sa RA 10173, at protektahan ang iyong pamilya."
                    : "One breach can affect more than a database. Explore the 2023 PhilHealth Medusa incident, practice spotting real Philippine scams, and protect your family."}
                </p>
              </EditorialFade>

              <EditorialFade
                delay={0.48}
                className="mt-7 flex flex-wrap items-center justify-center gap-2.5"
              >
                <button
                  type="button"
                  onClick={() => goToChapter(1)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#f5f5f7] px-5 py-2.5 text-[13px] font-semibold text-black shadow-[0_12px_32px_rgba(0,0,0,0.65)] transition-opacity hover:opacity-90"
                >
                  <span>
                    {lang === "tl"
                      ? "Simulan ang Guide"
                      : "Start Interactive Guide"}
                  </span>
                  <ArrowRight className="size-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setSimpleMode(true)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/[0.18] bg-[#1c1c1e]/80 px-4 py-2.5 text-[13px] font-medium text-[#f5f5f7] backdrop-blur-xl transition-colors hover:bg-white/[0.14]"
                >
                  <BookOpen className="size-3.5 text-[#a1a1a6]" />
                  <span>Simple / Family Mode</span>
                </button>
              </EditorialFade>

              <EditorialFade
                delay={0.6}
                className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[12px] text-[#86868b]"
              >
                <button
                  type="button"
                  onClick={() => setActiveModal({ type: "emergency" })}
                  className="cursor-pointer font-medium text-[#ff6961] transition-colors hover:text-[#ff453a]"
                >
                  {lang === "tl"
                    ? "Na-scam? Gawin ito ngayon →"
                    : "Clicked a scam link? Act now →"}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveModal({ type: "rights" })}
                  className="cursor-pointer transition-colors hover:text-[#f5f5f7]"
                >
                  Your Rights (RA 10173)
                </button>
              </EditorialFade>
            </motion.div>
          ) : activeChapterMeta && chapterPhase === "intro" ? (
            <motion.button
              key={`prelude-${activeChapterMeta.step}`}
              type="button"
              onClick={() => goToChapter(activeChapterMeta.step, "content")}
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
                Scroll or tap to continue
              </motion.span>
            </motion.button>
          ) : activeChapterMeta && chapterPhase === "content" ? (
            <motion.div
              key={`chapter-${activeChapterMeta.step}`}
              initial={
                chapterStep === 9
                  ? { opacity: 0 }
                  : {
                      opacity: 0,
                      scale: 0.94,
                      x: activeChapterMeta.entry.x * 0.4,
                      y: 28,
                      rotateY: activeChapterMeta.entry.rotateY * 0.4,
                      rotateX: activeChapterMeta.entry.rotateX * 0.4,
                      filter: "blur(12px)",
                    }
              }
              animate={
                chapterStep === 9
                  ? { opacity: 1 }
                  : {
                      opacity: 1,
                      scale: 1,
                      x: 0,
                      y: 0,
                      rotateY: 0,
                      rotateX: 0,
                      filter: "blur(0px)",
                    }
              }
              exit={
                chapterStep === 9
                  ? { opacity: 0 }
                  : {
                      opacity: 0,
                      scale: 1.04,
                      y: -20,
                      filter: "blur(10px)",
                    }
              }
              transition={{
                duration: chapterStep === 9 ? 0.3 : 0.55,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={
                chapterStep >= 5 && chapterStep <= 7
                  ? "pointer-events-auto flex max-h-full w-full max-w-[500px] flex-col items-center gap-3.5 overflow-y-auto overscroll-contain py-2"
                  : `pointer-events-auto relative max-h-full w-full overflow-y-auto overscroll-contain select-text ${
                      chapterStep === 1 || chapterStep === 9
                        ? "max-w-[640px]"
                        : "max-w-[540px]"
                    } bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.88)_0%,rgba(0,0,0,0.58)_55%,transparent_85%)] px-4 py-5 sm:px-8 sm:py-8 ${activeChapterMeta.contentOffsetClass}`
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
                        <OdometerCounter value={42} suffix="M" />
                      </p>
                      <p className="mt-1.5 text-[12.5px] font-medium text-[#f5f5f7]">
                        Filipinos affected (PhilHealth)
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#86868b]">
                        Confirmed by NPC · July 2024
                      </p>
                    </div>

                    <div>
                      <p className="text-[34px] leading-none font-semibold tracking-[-0.04em] text-[#ff453a] sm:text-[42px]">
                        <OdometerCounter value={734} suffix=" GB" />
                      </p>
                      <p className="mt-1.5 text-[12.5px] font-medium text-[#f5f5f7]">
                        Extracted data analyzed
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#86868b]">
                        From ~650 GB compressed · NPC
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
                    <p className="mt-2.5 max-w-[460px] text-[14.5px] leading-relaxed text-[#a1a1a6]">
                      Medusa ransomware hit PhilHealth workstations and forced
                      website &amp; e-claims offline into manual processing.
                      Inquiries later revealed its endpoint antivirus had
                      expired amid procurement bottlenecks.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/[0.12] pt-4 text-[12px]">
                    <span className="text-[#f5f5f7]">
                      <span className="text-[#ff453a]">Sep 22</span> · Portals
                      offline
                    </span>
                    <span className="text-[#f5f5f7]">
                      <span className="text-[#ff453a]">Oct 02</span> · Notice
                      &amp; refusal
                    </span>
                    <span className="text-[#f5f5f7]">
                      <span className="text-[#ff453a]">Oct 05</span> · Dark web
                      leak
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
                    03 · Confirmed (NPC) &amp; Reported · Double Extortion
                  </p>

                  <div className="flex flex-wrap justify-end gap-x-10 gap-y-4">
                    <div>
                      <p className="text-[11px] text-[#86868b]">
                        Extracted data (~650 GB compressed)
                      </p>
                      <p className="mt-1 text-[48px] leading-none font-semibold tracking-[-0.04em] text-[#ff453a] sm:text-[60px]">
                        <OdometerCounter value={734} suffix=" GB" />
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] text-[#86868b]">
                        Ransom demanded (~₱16–17M)
                      </p>
                      <p className="mt-1 text-[44px] leading-none font-semibold tracking-[-0.04em] text-[#f5f5f7] sm:text-[54px]">
                        <OdometerCounter value={300000} prefix="$" />
                      </p>
                    </div>
                  </div>

                  <p className="ml-auto max-w-[450px] text-[14.5px] leading-relaxed text-[#a1a1a6]">
                    PhilHealth formally refused the $300,000 ransom on Oct 2. On
                    Oct 5, Medusa posted ~650 GB of compressed files yielding
                    734 GB of extracted data—compromising roughly 42 million
                    Filipinos (NPC, July 2024).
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
                        title: "PhilHealth IDs & Birthdates",
                        desc: "Cannot be reset like passwords once published online.",
                      },
                      {
                        title: "Identity theft & targeted scams",
                        desc: "Criminals reuse leaked PII for realistic impersonation.",
                      },
                      {
                        title: "Hospital & e-claims delays",
                        desc: "Manual processing disrupted clinics and reimbursements.",
                      },
                      {
                        title: "Section 25 DPA Warning",
                        desc: "Downloading or resharing leaked files is itself a crime.",
                      },
                      {
                        title: "Erosion of public trust",
                        desc: "Lasting anxiety and hesitation toward digital services.",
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
                    <span>Next: Social Engineering</span>
                    <ArrowRight className="size-3.5" />
                  </button>
                </>
              ) : null}

              {/* CHAPTER 06: SOCIAL ENGINEERING — MESSENGER CHAT */}
              {chapterStep === 6 ? (
                <>
                  <SocialEngineeringCanvas />
                  <button
                    type="button"
                    onClick={() => goToChapter(7)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#f5f5f7] px-5 py-2.5 text-[12.5px] font-medium text-black shadow-[0_12px_32px_rgba(0,0,0,0.6)] transition-opacity hover:opacity-90"
                  >
                    <span>Next: Fake Login Pages</span>
                    <ArrowRight className="size-3.5" />
                  </button>
                </>
              ) : null}

              {/* CHAPTER 07: FAKE LOGIN PAGES — SAFARI BROWSER */}
              {chapterStep === 7 ? (
                <>
                  <FakeLoginPageCanvas />
                  <button
                    type="button"
                    onClick={() => goToChapter(8)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#f5f5f7] px-5 py-2.5 text-[12.5px] font-medium text-black shadow-[0_12px_32px_rgba(0,0,0,0.6)] transition-opacity hover:opacity-90"
                  >
                    <span>Next: Your Privacy Rights</span>
                    <ArrowRight className="size-3.5" />
                  </button>
                </>
              ) : null}

              {/* CHAPTER 08: YOUR DATA PRIVACY RIGHTS (RA 10173) */}
              {chapterStep === 8 ? (
                <div className="space-y-5">
                  <div>
                    <p className="text-[11px] font-medium tracking-[0.08em] text-[#ffd60a] uppercase">
                      08 · RA 10173 · Data Subject Rights
                    </p>
                    <h2 className="mt-2 text-[28px] leading-[1.08] font-semibold tracking-[-0.035em] text-[#f5f5f7] sm:text-[34px]">
                      {lang === "tl"
                        ? "Alamin ang mga karapatan mo sa Data Privacy Act."
                        : "Cybersecurity is shared. Know your rights."}
                    </h2>
                  </div>

                  <div className="divide-y divide-white/[0.1] border-y border-white/[0.1]">
                    {RA10173_DATA_RIGHTS.map((right) => (
                      <div
                        key={right.id}
                        className="flex flex-col justify-between gap-1 py-2.5 sm:flex-row sm:items-baseline sm:gap-5"
                      >
                        <p className="shrink-0 text-[13px] font-semibold text-[#f5f5f7]">
                          <span className="mr-2 text-[#ffd60a]">
                            {right.number}
                          </span>
                          {right.title[lang]}
                        </p>
                        <p className="text-[12px] text-[#a1a1a6] sm:text-right">
                          {right.howToUse[lang]}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => setActiveModal({ type: "rights" })}
                      className="cursor-pointer text-[12.5px] text-[#2997ff] hover:underline"
                    >
                      Read full RA 10173 guide →
                    </button>
                    <button
                      type="button"
                      onClick={() => goToChapter(9)}
                      className="inline-flex cursor-pointer items-center gap-2 text-[13px] font-medium text-[#f5f5f7] transition-opacity hover:opacity-75"
                    >
                      <span>Next: DPO Interview</span>
                      <ArrowRight className="size-3.5 text-[#ff453a]" />
                    </button>
                  </div>
                </div>
              ) : null}

              {/* CHAPTER 09: EXPERT VOICE — DPO VIDEO DOCUMENTATION */}
              {chapterStep === 9 ? (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-end justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-medium tracking-[0.08em] text-[#2997ff] uppercase">
                        09 · {DPO_INTERVIEW_VIDEO.eyebrow}
                      </p>
                      <h2 className="mt-1.5 text-[26px] leading-[1.08] font-semibold tracking-[-0.035em] text-[#f5f5f7] sm:text-[32px]">
                        {DPO_INTERVIEW_VIDEO.title[lang]}
                      </h2>
                    </div>
                    <span className="rounded-full border border-white/[0.14] bg-white/[0.06] px-3 py-1 text-[11px] font-medium text-[#d2d2d7]">
                      {DPO_INTERVIEW_VIDEO.roleLabel}
                    </span>
                  </div>

                  <div
                    data-video-player="true"
                    onTouchStart={(e) => e.stopPropagation()}
                    onTouchMove={(e) => e.stopPropagation()}
                    onWheel={(e) => e.stopPropagation()}
                    className="relative aspect-video w-full touch-auto overflow-hidden rounded-2xl border border-white/[0.14] bg-black shadow-[0_24px_64px_rgba(0,0,0,0.85)]"
                  >
                    <iframe
                      src={DPO_INTERVIEW_VIDEO.embedUrl}
                      title={DPO_INTERVIEW_VIDEO.title.en}
                      allow="autoplay; fullscreen"
                      allowFullScreen
                      className="h-full w-full touch-auto border-0"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 text-[12px]">
                    <p className="text-[#86868b]">
                      {DPO_INTERVIEW_VIDEO.privacyNote[lang]}
                    </p>
                    <div className="flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => setActiveModal({ type: "dpo-video" })}
                        className="inline-flex cursor-pointer items-center gap-1.5 text-[#a1a1a6] transition-colors hover:text-[#f5f5f7]"
                      >
                        <Maximize2 className="size-3.5" />
                        <span>Expand</span>
                      </button>
                      <a
                        href={DPO_INTERVIEW_VIDEO.watchUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#2997ff] hover:underline"
                      >
                        <span>Open in Drive</span>
                        <ExternalLink className="size-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={() => goToChapter(10)}
                        className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-[#f5f5f7] transition-opacity hover:opacity-75"
                      >
                        <span>Final: Check · Protect · Report</span>
                        <ArrowRight className="size-3.5 text-[#ff453a]" />
                      </button>
                    </div>
                  </div>
                </div>
              ) : null}

              {/* CHAPTER 10: FINALE — INTERACTIVE PROTECTION PLEDGE (CARDLESS APPLE TYPOGRAPHY) */}
              {chapterStep === 10 ? (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <p className="text-[11px] font-medium tracking-[0.08em] text-[#ff453a] uppercase">
                      10 · Check · Protect · Report
                    </p>
                    <p className="text-[12px] text-[#86868b] tabular-nums">
                      {Object.values(committedHabits).filter(Boolean).length} of
                      6 habits committed
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {CHECK_PROTECT_REPORT_PILLARS.map((pillar) => (
                      <div
                        key={pillar.id}
                        className="rounded-xl border border-white/[0.1] bg-white/[0.04] px-3 py-2"
                      >
                        <p className="text-[10px] font-semibold tracking-[0.08em] text-[#ff453a] uppercase">
                          {pillar.step} · {pillar.label}
                        </p>
                        <p className="mt-0.5 text-[11.5px] leading-snug text-[#d2d2d7]">
                          {pillar.title[lang]}
                        </p>
                      </div>
                    ))}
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
                  <div className="divide-y divide-white/[0.09] border-b border-white/[0.09] select-text">
                    {SAFETY_HABITS_BILINGUAL.map((habit, idx) => {
                      const committed = Boolean(committedHabits[idx]);
                      const expanded = activeHabitIdx === idx;
                      return (
                        <button
                          key={habit.id}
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
                                {habit.title[lang]}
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
                                  {habit.detail[lang]}
                                </span>
                              </motion.p>
                            ) : null}
                          </AnimatePresence>
                        </button>
                      );
                    })}
                  </div>

                  {/* SHARE WITH FAMILY + EMERGENCY REPORTING */}
                  <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={handleCopyFamilyTip}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#f5f5f7] px-4 py-2 text-[12px] font-semibold text-black transition-opacity hover:opacity-90"
                      >
                        {copiedShare ? (
                          <>
                            <Check className="size-3.5 text-[#15803d]" />
                            <span>
                              {lang === "tl"
                                ? "Na-copy sa Clipboard ✓"
                                : "Copied for Family Chat ✓"}
                            </span>
                          </>
                        ) : (
                          <>
                            <Copy className="size-3.5" />
                            <span>
                              {lang === "tl"
                                ? "Copy Para sa Family GC"
                                : "Share to Family Chat"}
                            </span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={handleDownloadChecklist}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/[0.16] bg-white/[0.06] px-3.5 py-2 text-[12px] font-medium text-[#f5f5f7] transition-colors hover:bg-white/[0.14]"
                      >
                        <Download className="size-3.5" />
                        <span>Save</span>
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px]">
                      <button
                        type="button"
                        onClick={() => setActiveModal({ type: "rights" })}
                        className="cursor-pointer text-[#a1a1a6] transition-colors hover:text-[#f5f5f7]"
                      >
                        RA 10173 Rights
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveModal({ type: "checklist" })}
                        className="cursor-pointer font-medium text-[#ff6961] transition-colors hover:text-[#ff453a]"
                      >
                        Hotlines (1326) →
                      </button>
                    </div>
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
          <div className="pointer-events-auto flex items-center justify-center gap-1 rounded-full border border-white/[0.12] bg-[#1d1d1f]/85 p-1.5 backdrop-blur-2xl">
            <button
              type="button"
              onClick={stepBackward}
              aria-label="Previous step"
              className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#86868b] transition-colors hover:bg-white/[0.1] hover:text-[#f5f5f7]"
            >
              <ChevronLeft className="size-4" />
            </button>

            {/* Compact single-row indicator on small mobile screens */}
            {activeChapterMeta ? (
              <div className="flex items-center gap-2 px-3 text-[12px] font-medium text-[#f5f5f7] sm:hidden">
                <span className="text-[#ff453a] tabular-nums">
                  {activeChapterMeta.code} / {STORY_CHAPTERS.length}
                </span>
                <span className="text-white/30">·</span>
                <span>{activeChapterMeta.label}</span>
              </div>
            ) : null}

            {/* Full chapter pills on tablet & desktop */}
            <div className="hidden items-center gap-1 sm:flex">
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
                    <span className="ml-1 hidden lg:inline">{ch.label}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              disabled={
                chapterStep >= STORY_CHAPTERS.length &&
                chapterPhase === "content"
              }
              onClick={stepForward}
              aria-label="Next step"
              className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#a1a1a6] transition-colors hover:bg-white/[0.1] hover:text-[#f5f5f7] disabled:opacity-30"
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
            className="fixed inset-0 z-[70] flex touch-auto items-center justify-center bg-black/75 p-4 backdrop-blur-xl sm:p-6"
          >
            <motion.div
              initial={
                activeModal.type === "dpo-video"
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.95, y: 16 }
              }
              animate={
                activeModal.type === "dpo-video"
                  ? { opacity: 1 }
                  : { opacity: 1, scale: 1, y: 0 }
              }
              exit={
                activeModal.type === "dpo-video"
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.97, y: 10 }
              }
              transition={
                activeModal.type === "dpo-video"
                  ? { duration: 0.2 }
                  : { type: "spring", stiffness: 280, damping: 28 }
              }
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
                          href={ch.id === "cicc" ? "tel:1326" : ch.url}
                          target={ch.id === "cicc" ? undefined : "_blank"}
                          rel={
                            ch.id === "cicc" ? undefined : "noopener noreferrer"
                          }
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

              {/* 5. EMERGENCY CRISIS GUIDE ("CLICKED A SCAM LINK?") */}
              {activeModal.type === "emergency" ? (
                <div className="space-y-5 p-6 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-3 pr-8">
                    <div>
                      <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.06em] text-[#ff6961] uppercase">
                        <AlertTriangle className="size-3.5" />
                        <span>
                          {lang === "tl"
                            ? "Emergency Action · Na-scam o na-click ang link?"
                            : "Emergency Action · Clicked a Scam Link?"}
                        </span>
                      </p>
                      <h3 className="mt-1 text-[26px] font-semibold tracking-[-0.03em] text-[#f5f5f7]">
                        {lang === "tl"
                          ? "5 Hakbang sa Susunod na 10 Minuto"
                          : "5 calm steps to take in the next 10 minutes."}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setLang((prev) => (prev === "en" ? "tl" : "en"))
                      }
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/[0.12] bg-white/[0.05] px-3 py-1.5 text-[11.5px] font-medium text-[#f5f5f7] hover:bg-white/[0.12]"
                    >
                      <Languages className="size-3.5 text-[#a1a1a6]" />
                      <span>{lang === "en" ? "Taglish" : "English"}</span>
                    </button>
                  </div>

                  <ol className="space-y-2.5">
                    {EMERGENCY_RESPONSE_STEPS.map((item) => (
                      <li
                        key={item.step}
                        className="rounded-2xl border border-white/[0.08] bg-white/[0.04] p-3.5"
                      >
                        <p className="text-[13.5px] font-semibold text-[#f5f5f7]">
                          <span className="mr-2 text-[#ff6961]">
                            {item.step}
                          </span>
                          {item.title[lang]}
                        </p>
                        <p className="mt-1 text-[12.5px] leading-relaxed text-[#a1a1a6]">
                          {item.detail[lang]}
                        </p>
                      </li>
                    ))}
                  </ol>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
                    <a
                      href="tel:1326"
                      className="inline-flex items-center gap-2 rounded-full bg-[#ff453a] px-4 py-2 text-[13px] font-semibold text-white transition-opacity hover:opacity-90"
                    >
                      <PhoneCall className="size-3.5" />
                      <span>Call CICC Hotline 1326</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setActiveModal(null)}
                      className="cursor-pointer rounded-full bg-[#f5f5f7] px-4 py-2 text-[13px] font-medium text-black"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : null}

              {/* 6. DATA SUBJECT RIGHTS UNDER RA 10173 */}
              {activeModal.type === "rights" ? (
                <div className="space-y-5 p-6 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-3 pr-8">
                    <div>
                      <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.06em] text-[#ffd60a] uppercase">
                        <Scale className="size-3.5" />
                        <span>Shared Responsibility · RA 10173</span>
                      </p>
                      <h3 className="mt-1 text-[26px] font-semibold tracking-[-0.03em] text-[#f5f5f7]">
                        {lang === "tl"
                          ? "Ang Iyong mga Karapatan sa Data Privacy"
                          : "Your Data Privacy Rights Under Philippine Law."}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setLang((prev) => (prev === "en" ? "tl" : "en"))
                      }
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/[0.12] bg-white/[0.05] px-3 py-1.5 text-[11.5px] font-medium text-[#f5f5f7] hover:bg-white/[0.12]"
                    >
                      <Languages className="size-3.5 text-[#a1a1a6]" />
                      <span>{lang === "en" ? "Taglish" : "English"}</span>
                    </button>
                  </div>

                  <p className="text-[13.5px] leading-relaxed text-[#a1a1a6]">
                    {lang === "tl"
                      ? "Hindi lang responsibilidad ng mamamayan ang cybersecurity—may legal na tungkulin ang mga ahensya at kumpanya na ingatan ang iyong personal at health data."
                      : "Cybersecurity is both an institutional and individual duty. Under the Data Privacy Act of 2012 (RA 10173), organizations must safeguard your records—and you have enforceable rights."}
                  </p>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {RA10173_DATA_RIGHTS.map((right) => (
                      <div
                        key={right.id}
                        className="flex flex-col justify-between gap-2.5 rounded-2xl border border-white/[0.08] bg-white/[0.04] p-4"
                      >
                        <div>
                          <span className="text-[10.5px] font-semibold text-[#ffd60a]">
                            RIGHT {right.number}
                          </span>
                          <h4 className="mt-0.5 text-[15px] font-semibold text-[#f5f5f7]">
                            {right.title[lang]}
                          </h4>
                          <p className="mt-1 text-[12.5px] leading-relaxed text-[#a1a1a6]">
                            {right.summary[lang]}
                          </p>
                        </div>
                        <p className="border-t border-white/[0.08] pt-2 text-[11.5px] text-[#d2d2d7]">
                          {right.howToUse[lang]}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
                    <a
                      href="https://privacy.gov.ph"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#2997ff] hover:underline"
                    >
                      <span>National Privacy Commission (privacy.gov.ph)</span>
                      <ExternalLink className="size-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setActiveModal(null)}
                      className="cursor-pointer rounded-full bg-[#f5f5f7] px-4 py-2 text-[13px] font-medium text-black"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : null}

              {/* 7. DPO INTERVIEW THEATER MODAL */}
              {activeModal.type === "dpo-video" ? (
                <div className="space-y-4 p-6 sm:p-7">
                  <div className="pr-8">
                    <p className="text-[11px] font-semibold tracking-[0.06em] text-[#2997ff] uppercase">
                      {DPO_INTERVIEW_VIDEO.eyebrow}
                    </p>
                    <h3 className="mt-1 text-[24px] font-semibold tracking-[-0.03em] text-[#f5f5f7]">
                      {DPO_INTERVIEW_VIDEO.title[lang]}
                    </h3>
                    <p className="mt-1 text-[13px] text-[#a1a1a6]">
                      {DPO_INTERVIEW_VIDEO.roleLabel} ·{" "}
                      {DPO_INTERVIEW_VIDEO.privacyNote[lang]}
                    </p>
                  </div>

                  <div
                    data-video-player="true"
                    onTouchStart={(e) => e.stopPropagation()}
                    onTouchMove={(e) => e.stopPropagation()}
                    onWheel={(e) => e.stopPropagation()}
                    className="relative aspect-video w-full touch-auto overflow-hidden rounded-2xl border border-white/[0.12] bg-black"
                  >
                    <iframe
                      src={DPO_INTERVIEW_VIDEO.embedUrl}
                      title={DPO_INTERVIEW_VIDEO.title.en}
                      allow="autoplay; fullscreen"
                      allowFullScreen
                      className="h-full w-full touch-auto border-0"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
                    <a
                      href={DPO_INTERVIEW_VIDEO.watchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#2997ff] hover:underline"
                    >
                      <span>Open video in Google Drive</span>
                      <ExternalLink className="size-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setActiveModal(null)}
                      className="cursor-pointer rounded-full bg-[#f5f5f7] px-4 py-2 text-[13px] font-medium text-black"
                    >
                      Done
                    </button>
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
