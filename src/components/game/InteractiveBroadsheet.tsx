"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Check,
  RotateCcw,
  Lock,
  ShieldAlert,
  HardDrive,
} from "lucide-react";

import { TIMELINE_EVENTS } from "@/content/timeline";
import { OFFICIAL_SOURCES, SOURCE_MAP } from "@/content/sources";
import { RISK_CATEGORIES, type RiskCategoryId } from "@/content/risks";
import { CHALLENGE_QUESTIONS, type ChallengeOption } from "@/content/challenge";
import { playUiSound } from "@/lib/sound";

type InteractiveBroadsheetProps = {
  open: boolean;
  soundEnabled: boolean;
  onFoldPaper: () => void;
};

const PAGE_LABELS = [
  { num: 1, title: "PAGE 01", sub: "Front Page" },
  { num: 2, title: "PAGE 02", sub: "Medusa & Risks" },
  { num: 3, title: "PAGE 03", sub: "Stay Safe" },
  { num: 4, title: "PAGE 04", sub: "Public Record" },
];

const SAFETY_CHECKLIST = [
  {
    id: "safe-1",
    title: "UNIQUE PASSWORDS + MFA",
    detail:
      "Never reuse one password across accounts. Turn on multi-factor authentication wherever offered.",
  },
  {
    id: "safe-2",
    title: "PAUSE & VERIFY INDEPENDENTLY",
    detail:
      "Ignore urgent links in texts or calls. Type the official website address yourself before logging in.",
  },
  {
    id: "safe-3",
    title: "NEVER SHARE OTPs OR LEAKED FILES",
    detail:
      "Knowing your name does not prove a caller is official. Never download or forward leaked personal data.",
  },
  {
    id: "safe-4",
    title: "MONITOR & REPORT TO OFFICIAL CHANNELS",
    detail:
      "Watch accounts for unusual activity and report privacy concerns to the institution or the NPC.",
  },
];

/**
 * Vintage archival broadsheet newspaper modeled directly after public/newspaper.jpg:
 * aged parchment tone, corner ear-boxes, classic double-rule masthead, bold serif
 * headline, uppercase print columns, and grayscale archival photography.
 */
export function InteractiveBroadsheet({
  open,
  soundEnabled,
  onFoldPaper,
}: InteractiveBroadsheetProps) {
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState(1);

  const [selectedEventIdx, setSelectedEventIdx] = useState(0);
  const [attackStage, setAttackStage] = useState<
    "normal" | "locked" | "leaked"
  >("normal");
  const [riskTab, setRiskTab] = useState<RiskCategoryId>("identity");

  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizChoice, setQuizChoice] = useState<ChallengeOption | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizDone, setQuizDone] = useState(false);

  const goToPage = (nextPage: number) => {
    const clamped = Math.max(0, Math.min(PAGE_LABELS.length - 1, nextPage));
    if (clamped === page) return;
    setDirection(clamped > page ? 1 : -1);
    playUiSound("paper", soundEnabled);
    setPage(clamped);
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        setDirection(1);
        setPage((prev) => {
          const next = Math.min(PAGE_LABELS.length - 1, prev + 1);
          if (next !== prev) playUiSound("paper", soundEnabled);
          return next;
        });
      } else if (e.key === "ArrowLeft") {
        setDirection(-1);
        setPage((prev) => {
          const next = Math.max(0, prev - 1);
          if (next !== prev) playUiSound("paper", soundEnabled);
          return next;
        });
      } else if (e.key === "Escape") {
        onFoldPaper();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, soundEnabled, onFoldPaper]);

  const activeEvent = TIMELINE_EVENTS[selectedEventIdx] ?? TIMELINE_EVENTS[0];
  const activeSource = SOURCE_MAP[activeEvent.sourceIds[0]];
  const activeRisk =
    RISK_CATEGORIES.find((r) => r.id === riskTab) ?? RISK_CATEGORIES[0];
  const currentQuestion = CHALLENGE_QUESTIONS[quizIndex];
  const checkedCount = Object.values(checkedItems).filter(Boolean).length;

  const handleToggleCheck = (id: string) => {
    playUiSound("check", soundEnabled);
    setCheckedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleQuizPick = (opt: ChallengeOption) => {
    if (quizChoice) return;
    playUiSound(opt.isSafe ? "check" : "open", soundEnabled);
    setQuizChoice(opt);
    if (opt.isSafe) setQuizScore((s) => s + 1);
  };

  const handleQuizNext = () => {
    playUiSound("paper", soundEnabled);
    if (quizIndex < CHALLENGE_QUESTIONS.length - 1) {
      setQuizIndex((i) => i + 1);
      setQuizChoice(null);
    } else {
      setQuizDone(true);
    }
  };

  const resetQuiz = () => {
    setQuizIndex(0);
    setQuizChoice(null);
    setQuizScore(0);
    setQuizDone(false);
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="The Public Record vintage broadsheet newspaper"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onFoldPaper}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm sm:p-6"
        >
          {/* Vintage Parchment Broadsheet Sheet (styled after public/newspaper.jpg) */}
          <motion.div
            initial={{ opacity: 0, y: 70, scale: 0.88, rotate: -1.5 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, y: 80, scale: 0.9, rotate: 1.5 }}
            transition={{ type: "spring", stiffness: 220, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundImage:
                "radial-gradient(ellipse at 50% 45%, #ebe6da 0%, #ded8c8 78%, #cfc8b6 100%)",
            }}
            className="relative flex max-h-[92vh] w-full max-w-[1000px] flex-col overflow-hidden border-[3px] border-[#4f4b43] text-[#1c1a17] shadow-[0_28px_90px_rgba(0,0,0,0.9),inset_0_0_45px_rgba(92,83,66,0.22)]"
          >
            {/* Classic 3-Box Masthead Header (like newspaper.jpg) */}
            <div className="px-5 pt-5 pb-3 sm:px-9">
              <div className="grid grid-cols-12 items-center gap-3">
                {/* Left Ear Box */}
                <div className="col-span-3 hidden border-[1.5px] border-[#3d3932] px-2 py-2 text-center font-serif text-[10px] font-bold leading-tight tracking-wide uppercase sm:block">
                  ALL THE FACTS
                  <br />
                  YOU NEED
                </div>

                {/* Center Classic Serif Masthead */}
                <div className="col-span-9 text-left sm:col-span-6 sm:text-center">
                  <p className="font-serif text-2xl font-bold tracking-[0.06em] text-[#1c1a17] uppercase sm:text-4xl">
                    THE PUBLIC RECORD
                  </p>
                </div>

                {/* Right Ear Box / Close */}
                <div className="col-span-3 flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      playUiSound("paper", soundEnabled);
                      onFoldPaper();
                    }}
                    className="w-full cursor-pointer border-[1.5px] border-[#3d3932] px-2 py-2 text-center font-serif text-[10px] font-bold leading-tight tracking-wide uppercase transition-colors hover:bg-[#1c1a17] hover:text-[#ebe6da]"
                  >
                    6AM DAILY
                    <br />
                    FOLD ×
                  </button>
                </div>
              </div>

              {/* Classic Double Horizontal Rule + Centered Date */}
              <div className="mt-3 border-t-2 border-[#3d3932] pt-1">
                <div className="flex items-center justify-between border-y border-[#3d3932] py-1 font-serif text-[11px] font-semibold tracking-[0.14em] uppercase">
                  <span className="hidden sm:inline">PHILIPPINES</span>
                  <span className="mx-auto">
                    {page === 0
                      ? activeEvent.fullDate
                      : page === 1
                        ? "SPECIAL REPORT · MEDUSA & PRIVACY"
                        : page === 2
                          ? "PUBLIC ADVOCACY · STAY SAFE"
                          : "VERIFIED OFFICIAL ARCHIVE"}
                  </span>
                  <span className="hidden sm:inline">PAGE 0{page + 1}</span>
                </div>
              </div>

              {/* Compact Vintage Page Switcher */}
              <div
                role="tablist"
                aria-label="Newspaper pages"
                className="mt-3 grid grid-cols-4 gap-1.5"
              >
                {PAGE_LABELS.map((tab, idx) => {
                  const active = idx === page;
                  return (
                    <button
                      key={tab.num}
                      role="tab"
                      type="button"
                      aria-selected={active}
                      onClick={() => goToPage(idx)}
                      className={`cursor-pointer border border-[#3d3932] px-2 py-1.5 text-center font-serif text-[10px] font-bold tracking-wider uppercase transition-colors ${
                        active
                          ? "bg-[#1c1a17] text-[#ebe6da]"
                          : "bg-transparent text-[#1c1a17] hover:bg-[#1c1a17]/10"
                      }`}
                    >
                      <span className="block">{tab.title}</span>
                      <span className="hidden text-[9px] font-normal opacity-80 sm:block">
                        {tab.sub}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Newspaper Body Area */}
            <div className="flex-1 overflow-y-auto px-5 py-4 sm:px-9 sm:py-5">
              <AnimatePresence mode="wait" custom={direction}>
                {/* PAGE 1: DENSE 3-COLUMN REAL NEWSPAPER — BLURRED FILLER + RED-CIRCLED MEDUSA FACTS */}
                {page === 0 ? (
                  <motion.div
                    key="p1"
                    initial={{ opacity: 0, x: direction * 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: direction * -30 }}
                    transition={{ duration: 0.22 }}
                    className="flex flex-col gap-5"
                  >
                    {/* Main Banner Headline with hand-drawn red ink underline */}
                    <div className="relative text-center">
                      <h1 className="font-serif text-2xl font-bold tracking-[0.04em] text-[#1c1a17] uppercase sm:text-4xl">
                        MEDUSA RANSOMWARE STRIKES{" "}
                        <span className="relative inline-block px-2 text-[#b3262d]">
                          PHILHEALTH
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 220 64"
                            preserveAspectRatio="none"
                            className="pointer-events-none absolute -inset-x-2 -inset-y-1.5 size-[calc(100%+16px)]"
                          >
                            <ellipse
                              cx="110"
                              cy="32"
                              rx="102"
                              ry="26"
                              fill="none"
                              stroke="#b3262d"
                              strokeWidth="3.5"
                              strokeDasharray="600"
                              transform="rotate(-2 110 32)"
                            />
                          </svg>
                        </span>
                      </h1>
                    </div>

                    {/* Dense 3-Column Broadsheet Grid: Blurred filler surrounds razor-sharp red-circled key facts */}
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
                      {/* COLUMN 1: Blurred surrounding newspaper copy + Circled Key Date & Fact */}
                      <div className="flex flex-col gap-3.5 border-[#3d3932]/30 font-serif text-[11px] leading-[1.65] text-[#22201c] md:col-span-4 md:border-r md:pr-4">
                        <p
                          aria-hidden="true"
                          className="select-none blur-[1.7px] opacity-55 uppercase"
                        >
                          MANILA — REGIONAL COMMUTER RAIL SCHEDULES ADJUSTED
                          AHEAD OF EVENING RAINFALL ACROSS METRO CORRIDORS AS
                          LOCAL OFFICES PREPARE QUARTERLY INFRASTRUCTURE
                          REVIEWS AND MUNICIPAL BUDGET HEARINGS FOR THE COMING
                          FISCAL TERM.
                        </p>

                        {/* UNBLURRED, RED-INK CIRCLED IMPORTANT FACT */}
                        <div className="relative rounded-[22px] border-[2.5px] border-[#b3262d] bg-[#f5efe0] p-3.5 shadow-sm">
                          <span className="absolute -top-2.5 left-3 bg-[#ebe6da] px-1.5 font-mono text-[9px] font-bold tracking-wider text-[#b3262d]">
                            CIRCLED FACT · {activeEvent.shortDate} 2023
                          </span>
                          <p className="font-serif text-xs font-bold leading-snug text-[#141312] uppercase">
                            {activeEvent.modalTitle}
                          </p>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#1c1a17]">
                            {activeEvent.modalSummary}
                          </p>
                        </div>

                        <p
                          aria-hidden="true"
                          className="select-none blur-[1.7px] opacity-55 uppercase"
                        >
                          MEANWHILE, MARKET ANALYSTS NOTED STEADY RETAIL VOLUME
                          IN PROVINCIAL TRADING CENTERS WHILE WEATHER ADVISORIES
                          REMINDED COASTAL RESIDENTS TO MONITOR EVENING TIDE
                          BULLETINS ISSUED BY LOCAL AUTHORITIES.
                        </p>
                      </div>

                      {/* COLUMN 2: Center Archival Photo + Red-Circled Context Callout */}
                      <div className="flex flex-col gap-3.5 border-[#3d3932]/30 md:col-span-4 md:border-r md:pr-4">
                        <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#3d3932] bg-[#2a2824]">
                          <Image
                            src="/images/institutional-exterior.png"
                            alt="Archival illustrative photograph of an institutional building"
                            fill
                            sizes="(max-width: 768px) 100vw, 320px"
                            className="object-cover grayscale contrast-125 sepia-[0.18]"
                          />
                        </div>
                        <p className="font-mono text-[9px] tracking-wide text-[#4f4b43] uppercase">
                          ILLUSTRATIVE PHOTO · NOT ACTUAL INCIDENT EVIDENCE
                        </p>

                        {activeEvent.contextLabel && activeEvent.contextNote ? (
                          <div className="relative rounded-[18px] border-2 border-dashed border-[#b3262d] bg-[#f4e6e4]/70 p-3">
                            <p className="font-mono text-[9px] font-bold tracking-wider text-[#b3262d]">
                              RED-INK NOTE · {activeEvent.contextLabel}
                            </p>
                            <p className="mt-1 font-serif text-xs font-semibold leading-relaxed text-[#1c1a17]">
                              {activeEvent.contextNote}
                            </p>
                          </div>
                        ) : null}

                        <p
                          aria-hidden="true"
                          className="select-none font-serif text-[11px] leading-[1.6] blur-[1.7px] opacity-55 uppercase"
                        >
                          CIVIC ORGANIZATIONS AND UNIVERSITY GROUPS CONTINUE
                          WEEKLY SEMINARS ON PUBLIC SERVICE MODERNIZATION AND
                          DIGITAL LITERACY PROGRAMS ACROSS BARANGAY HALLS.
                        </p>
                      </div>

                      {/* COLUMN 3: Blurred Filler + Clickable Red-Circled Timeline Dates + Official Source */}
                      <div className="flex flex-col justify-between gap-3.5 md:col-span-4">
                        <p
                          aria-hidden="true"
                          className="select-none font-serif text-[11px] leading-[1.6] blur-[1.7px] opacity-55 uppercase"
                        >
                          PUBLIC UTILITY OPERATORS ANNOUNCED ROUTINE WEEKEND
                          MAINTENANCE ALONG NORTHERN ARTERIAL ROADS STARTING AT
                          MIDNIGHT THROUGH EARLY SUNDAY MORNING HOURS.
                        </p>

                        <div className="flex flex-col gap-2">
                          <p className="font-mono text-[9px] font-bold tracking-wider text-[#b3262d] uppercase">
                            CLICK A CIRCLED DATE TO FOCUS:
                          </p>
                          {TIMELINE_EVENTS.map((ev, idx) => {
                            const selected = idx === selectedEventIdx;
                            return (
                              <button
                                key={ev.id}
                                type="button"
                                onClick={() => {
                                  playUiSound("paper", soundEnabled);
                                  setSelectedEventIdx(idx);
                                }}
                                className={`cursor-pointer rounded-full border-2 px-3 py-2 text-left font-mono text-[10px] transition-all ${
                                  selected
                                    ? "border-[#b3262d] bg-[#b3262d] text-[#ebe6da] shadow-sm"
                                    : "border-[#b3262d]/60 bg-[#f5efe0] text-[#1c1a17] hover:border-[#b3262d]"
                                }`}
                              >
                                <span className="font-bold">
                                  {ev.shortDate} 2023
                                </span>{" "}
                                — {ev.title}
                              </button>
                            );
                          })}
                        </div>

                        {activeSource ? (
                          <a
                            href={activeSource.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex w-full items-center justify-center gap-1.5 border-2 border-[#1c1a17] bg-[#1c1a17] px-3 py-2 font-mono text-[10px] font-semibold tracking-wider text-[#ebe6da] transition-colors hover:bg-[#b3262d] hover:border-[#b3262d]"
                          >
                            <span>READ OFFICIAL SOURCE</span>
                            <ExternalLink className="size-3" />
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </motion.div>
                ) : null}

                {/* PAGE 2: INSIDE REPORT — MEDUSA & DATA RISKS */}
                {page === 1 ? (
                  <motion.div
                    key="p2"
                    initial={{ opacity: 0, x: direction * 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: direction * -30 }}
                    transition={{ duration: 0.22 }}
                    className="grid grid-cols-1 gap-7 md:grid-cols-2"
                  >
                    <div className="flex flex-col gap-4 border-b border-[#3d3932]/40 pb-5 md:border-r md:border-b-0 md:pr-7 md:pb-0">
                      <h2 className="font-serif text-xl font-bold tracking-wide uppercase sm:text-2xl">
                        THE DOUBLE THREAT OF MEDUSA RANSOMWARE
                      </h2>
                      <p className="font-serif text-xs leading-relaxed uppercase">
                        GENERAL EXPLANATION (NON-OPERATIONAL): CLICK EACH STAGE
                        TO SEE WHY RESTORING BACKUPS DOES NOT UNDO A DATA LEAK.
                      </p>

                      <div className="grid grid-cols-3 gap-2">
                        {(
                          [
                            { id: "normal", label: "01 NORMAL", icon: HardDrive },
                            { id: "locked", label: "02 LOCKED", icon: Lock },
                            { id: "leaked", label: "03 LEAKED", icon: ShieldAlert },
                          ] as const
                        ).map(({ id, label, icon: Icon }) => (
                          <button
                            key={id}
                            type="button"
                            onClick={() => {
                              playUiSound("open", soundEnabled);
                              setAttackStage(id);
                            }}
                            className={`flex cursor-pointer flex-col items-start gap-1 border border-[#3d3932] p-2 font-mono text-[10px] transition-colors ${
                              attackStage === id
                                ? "bg-[#1c1a17] text-[#ebe6da]"
                                : "bg-[#e3dccb] text-[#1c1a17]"
                            }`}
                          >
                            <Icon className="size-3.5 text-[#b3262d]" />
                            <span>{label}</span>
                          </button>
                        ))}
                      </div>

                      <div className="border border-[#1c1a17] bg-[#1c1a17] p-4 text-[#ebe6da]">
                        <p className="font-mono text-[10px] text-[#df575c]">
                          {attackStage === "normal"
                            ? "STATE 01 · SYSTEMS ONLINE"
                            : attackStage === "locked"
                              ? "STATE 02 · AVAILABILITY DISRUPTED"
                              : "STATE 03 · CONFIDENTIALITY COMPROMISED"}
                        </p>
                        <p className="mt-2 font-serif text-xs leading-relaxed uppercase">
                          {attackStage === "normal"
                            ? "AUTHORIZED SYSTEMS SERVE MEMBERS WHILE SAFEGUARDS PROTECT PERSONAL RECORDS."
                            : attackStage === "locked"
                              ? "FILES ARE ENCRYPTED AND PORTALS GO OFFLINE. TESTED BACKUPS CAN RESTORE SERVICE."
                              : "COPIED FILES CANNOT BE PULLED BACK ONCE PUBLISHED. RESTORING SERVERS DOES NOT ERASE EXPOSURE."}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col gap-4">
                      <h2 className="font-serif text-xl font-bold tracking-wide uppercase sm:text-2xl">
                        WHY EXPOSED PERSONAL DATA MATTERS
                      </h2>
                      <div className="grid grid-cols-3 gap-1.5">
                        {RISK_CATEGORIES.map((cat) => (
                          <button
                            key={cat.id}
                            type="button"
                            onClick={() => {
                              playUiSound("paper", soundEnabled);
                              setRiskTab(cat.id);
                            }}
                            className={`cursor-pointer border border-[#3d3932] px-2 py-2 font-mono text-[10px] transition-colors ${
                              riskTab === cat.id
                                ? "bg-[#b3262d] text-[#ebe6da]"
                                : "bg-[#e3dccb] text-[#1c1a17]"
                            }`}
                          >
                            {cat.tabLabel}
                          </button>
                        ))}
                      </div>

                      <div className="border border-[#3d3932] bg-[#f2ede0] p-4 font-serif">
                        <p className="text-base font-bold uppercase">
                          {activeRisk.headlineLines[0]}{" "}
                          {activeRisk.headlineLines[1]}
                        </p>
                        <p className="mt-2 text-xs leading-relaxed uppercase">
                          {activeRisk.summary}
                        </p>
                        <div className="mt-3 grid grid-cols-1 gap-3 border-t border-[#3d3932]/30 pt-3 sm:grid-cols-2">
                          <div>
                            <p className="font-mono text-[9px] font-bold text-[#b3262d]">
                              HYPOTHETICAL MISUSE
                            </p>
                            <p className="mt-1 text-xs">{activeRisk.misuse}</p>
                          </div>
                          <div>
                            <p className="font-mono text-[9px] font-bold text-[#1c1a17]">
                              PROTECTIVE ACTION
                            </p>
                            <p className="mt-1 text-xs">{activeRisk.action}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ) : null}

                {/* PAGE 3: ADVOCACY — WHAT YOU CAN DO TO STAY SAFE + QUIZ */}
                {page === 2 ? (
                  <motion.div
                    key="p3"
                    initial={{ opacity: 0, x: direction * 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: direction * -30 }}
                    transition={{ duration: 0.22 }}
                    className="grid grid-cols-1 gap-7 md:grid-cols-12"
                  >
                    <div className="flex flex-col gap-3 md:col-span-6">
                      <div className="flex items-center justify-between">
                        <h2 className="font-serif text-xl font-bold uppercase">
                          HOW TO PROTECT YOURSELF
                        </h2>
                        <span className="border border-[#b3262d] px-2 py-0.5 font-mono text-[10px] font-bold text-[#b3262d]">
                          {checkedCount}/{SAFETY_CHECKLIST.length}
                        </span>
                      </div>

                      <div className="relative aspect-[16/9] w-full overflow-hidden border border-[#3d3932]">
                        <Image
                          src="/images/boy-safe-habits.jpg"
                          alt="Archival illustration of a student practicing digital safety"
                          fill
                          sizes="(max-width: 768px) 100vw, 440px"
                          className="object-cover grayscale contrast-115 sepia-[0.2]"
                        />
                      </div>

                      <div className="flex flex-col gap-2">
                        {SAFETY_CHECKLIST.map((item) => {
                          const isChecked = Boolean(checkedItems[item.id]);
                          return (
                            <button
                              key={item.id}
                              type="button"
                              role="checkbox"
                              aria-checked={isChecked}
                              onClick={() => handleToggleCheck(item.id)}
                              className={`flex cursor-pointer items-start gap-2.5 border p-2.5 text-left transition-colors ${
                                isChecked
                                  ? "border-[#b3262d] bg-[#f4e4e2]"
                                  : "border-[#3d3932]/50 bg-[#f2ede0]"
                              }`}
                            >
                              <span
                                className={`mt-0.5 flex size-4 shrink-0 items-center justify-center border ${
                                  isChecked
                                    ? "border-[#b3262d] bg-[#b3262d] text-[#ebe6da]"
                                    : "border-[#1c1a17]"
                                }`}
                              >
                                {isChecked ? <Check className="size-3" /> : null}
                              </span>
                              <span className="font-serif text-xs leading-snug">
                                <strong className="block uppercase">
                                  {item.title}
                                </strong>
                                <span className="opacity-85">{item.detail}</span>
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Right: 3-Question Quiz Box */}
                    <div className="flex flex-col justify-between border-2 border-[#1c1a17] bg-[#1c1a17] p-5 text-[#ebe6da] md:col-span-6">
                      {!quizDone ? (
                        <div className="flex flex-col gap-3.5">
                          <p className="font-mono text-[10px] tracking-wider text-[#df575c]">
                            READER SAFETY QUIZ · {currentQuestion.indexLabel}
                          </p>
                          <h3 className="font-serif text-lg font-bold leading-snug uppercase">
                            {currentQuestion.headlineLines[0]}{" "}
                            {currentQuestion.headlineLines[1]}
                          </h3>
                          <p className="text-xs leading-relaxed text-[#c9c3b6]">
                            {currentQuestion.prompt}
                          </p>
                          <div className="flex flex-col gap-2">
                            {currentQuestion.options.map((opt) => {
                              const picked = quizChoice?.letter === opt.letter;
                              const style = quizChoice
                                ? opt.isSafe
                                  ? "border-[#d5a34a] bg-[#292417]"
                                  : picked
                                    ? "border-[#b3262d] bg-[#2c1517]"
                                    : "border-[#3d3932] opacity-50"
                                : "border-[#3d3932] bg-[#24211e] hover:border-[#ebe6da]";
                              return (
                                <button
                                  key={opt.letter}
                                  type="button"
                                  disabled={Boolean(quizChoice)}
                                  onClick={() => handleQuizPick(opt)}
                                  className={`flex cursor-pointer items-start gap-2.5 border px-3 py-2.5 text-left text-xs transition-all ${style}`}
                                >
                                  <span className="font-mono text-[#df575c]">
                                    {opt.letter}
                                  </span>
                                  <span>{opt.text}</span>
                                </button>
                              );
                            })}
                          </div>
                          {quizChoice ? (
                            <div className="border-l-2 border-[#b3262d] bg-[#26221e] p-3 text-xs">
                              <p className="font-mono text-[10px] text-[#df575c]">
                                {quizChoice.isSafe
                                  ? "● GOOD INSTINCT"
                                  : "● SAFER CHOICE AVAILABLE"}
                              </p>
                              <p className="mt-1 text-[#d9d3c5]">
                                {currentQuestion.feedbackExplanation}
                              </p>
                              <button
                                type="button"
                                onClick={handleQuizNext}
                                className="mt-2.5 cursor-pointer bg-[#b3262d] px-3.5 py-2 font-mono text-[10px] text-[#ebe6da]"
                              >
                                {quizIndex < CHALLENGE_QUESTIONS.length - 1
                                  ? "NEXT QUESTION →"
                                  : "FINISH →"}
                              </button>
                            </div>
                          ) : null}
                        </div>
                      ) : (
                        <div className="flex flex-col gap-4 py-4">
                          <p className="font-mono text-xs text-[#d5a34a]">
                            RESULT: 0{quizScore} / 03 SAFE DECISIONS
                          </p>
                          <h3 className="font-serif text-3xl font-bold uppercase">
                            PAUSE. VERIFY. PROTECT.
                          </h3>
                          <p className="text-xs leading-relaxed text-[#c9c3b6]">
                            Protecting personal information is a shared
                            responsibility. Share what you learned with family
                            and friends.
                          </p>
                          <button
                            type="button"
                            onClick={resetQuiz}
                            className="inline-flex w-fit cursor-pointer items-center gap-2 border border-[#ebe6da]/40 px-4 py-2 font-mono text-[10px]"
                          >
                            <RotateCcw className="size-3.5" />
                            <span>RETAKE QUIZ</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ) : null}

                {/* PAGE 4: BACK PAGE — SOURCES & CREDITS */}
                {page === 3 ? (
                  <motion.div
                    key="p4"
                    initial={{ opacity: 0, x: direction * 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: direction * -30 }}
                    transition={{ duration: 0.22 }}
                    className="flex flex-col gap-5"
                  >
                    <h2 className="text-center font-serif text-2xl font-bold uppercase">
                      OFFICIAL SOURCES &amp; PUBLIC RECORD
                    </h2>

                    <div className="flex flex-col border-t border-[#3d3932]">
                      {OFFICIAL_SOURCES.map((src, idx) => (
                        <a
                          key={src.id}
                          href={src.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex flex-wrap items-center justify-between gap-2 border-b border-[#3d3932]/40 py-3 font-serif text-xs uppercase transition-colors hover:bg-[#d8d1bf] sm:px-2"
                        >
                          <span>
                            <strong className="mr-3 font-mono text-[#b3262d]">
                              0{idx + 1}
                            </strong>
                            {src.title}
                          </span>
                          <span className="font-mono text-[10px]">
                            {src.publishedAt} ↗
                          </span>
                        </a>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2 font-mono text-[10px]">
                      <div className="flex gap-4">
                        <Link
                          href="/sources"
                          className="underline hover:text-[#b3262d]"
                        >
                          FULL /SOURCES ARCHIVE ↗
                        </Link>
                        <Link
                          href="/about"
                          className="underline hover:text-[#b3262d]"
                        >
                          ABOUT (BSIT 4-1 GROUP 2)
                        </Link>
                      </div>
                      <button
                        type="button"
                        onClick={onFoldPaper}
                        className="cursor-pointer bg-[#1c1a17] px-4 py-2 text-[#ebe6da] hover:bg-[#b3262d]"
                      >
                        FOLD NEWSPAPER ×
                      </button>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>

            {/* Bottom Page Turn Controls */}
            <div className="flex items-center justify-between border-t-2 border-[#3d3932] px-5 py-2.5 font-serif text-xs font-bold uppercase sm:px-9">
              <button
                type="button"
                disabled={page === 0}
                onClick={() => goToPage(page - 1)}
                className="inline-flex cursor-pointer items-center gap-1 hover:text-[#b3262d] disabled:cursor-not-allowed disabled:opacity-30"
              >
                <ChevronLeft className="size-4" />
                <span>PREV PAGE</span>
              </button>

              <span className="font-mono text-[10px] font-normal opacity-75">
                PAGE 0{page + 1} / 0{PAGE_LABELS.length} · ← → KEYS
              </span>

              <button
                type="button"
                disabled={page === PAGE_LABELS.length - 1}
                onClick={() => goToPage(page + 1)}
                className="inline-flex cursor-pointer items-center gap-1 hover:text-[#b3262d] disabled:cursor-not-allowed disabled:opacity-30"
              >
                <span>NEXT PAGE</span>
                <ChevronRight className="size-4" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
