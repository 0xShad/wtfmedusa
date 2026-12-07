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
  { num: 1, title: "01 · FRONT PAGE", sub: "The PhilHealth Attack" },
  { num: 2, title: "02 · INSIDE REPORT", sub: "Medusa & Data Risks" },
  { num: 3, title: "03 · STAY SAFE", sub: "Advocacy & 3-Q Quiz" },
  { num: 4, title: "04 · BACK PAGE", sub: "Official Sources" },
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

export function InteractiveBroadsheet({
  open,
  soundEnabled,
  onFoldPaper,
}: InteractiveBroadsheetProps) {
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState(1);

  // Page 1 state: selected news clipping
  const [selectedEventIdx, setSelectedEventIdx] = useState(0);

  // Page 2 state: ransomware demo & risk category
  const [attackStage, setAttackStage] = useState<
    "normal" | "locked" | "leaked"
  >("normal");
  const [riskTab, setRiskTab] = useState<RiskCategoryId>("identity");

  // Page 3 state: red-ink checklist & embedded 3-question quiz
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
          aria-label="The Public Record interactive newspaper"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          className="fixed inset-0 z-40 flex items-center justify-center bg-black/75 p-3 backdrop-blur-md sm:p-6"
        >
          {/* Physical Broadsheet Container */}
          <motion.div
            initial={{ opacity: 0, y: 80, scale: 0.86, rotate: -2 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, y: 90, scale: 0.88, rotate: 2 }}
            transition={{ type: "spring", stiffness: 220, damping: 24 }}
            className="relative flex max-h-[92vh] w-full max-w-[1060px] flex-col overflow-hidden border-2 border-[#3b3730] bg-[#ece7dc] text-[#141312] shadow-[0_30px_100px_rgba(0,0,0,0.9)]"
          >
            {/* Broadsheet Top Masthead + Page Switcher */}
            <div className="flex flex-col gap-3 border-b-2 border-[#141312] bg-[#e5dfd2] px-5 pt-4 pb-3 sm:px-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-baseline gap-3">
                  <span className="font-serif text-2xl font-bold tracking-tight text-[#141312] sm:text-3xl">
                    THE PUBLIC RECORD
                  </span>
                  <span className="hidden font-mono text-[10px] tracking-[1.4px] text-[#b3262d] sm:inline">
                    SPECIAL ISSUE · THE MEDUSA INCIDENT
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    playUiSound("paper", soundEnabled);
                    onFoldPaper();
                  }}
                  className="cursor-pointer border border-[#141312] px-3 py-1.5 font-mono text-[10px] tracking-[1.3px] text-[#141312] transition-colors hover:bg-[#141312] hover:text-[#ece7dc]"
                >
                  FOLD NEWSPAPER ×
                </button>
              </div>

              {/* Physical Newspaper Page Tabs */}
              <div
                role="tablist"
                aria-label="Newspaper pages"
                className="grid grid-cols-2 gap-1.5 sm:grid-cols-4"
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
                      className={`cursor-pointer border px-3 py-2 text-left transition-all ${
                        active
                          ? "border-[#b3262d] bg-[#141312] text-[#ece7dc]"
                          : "border-[#141312]/25 bg-[#ece7dc] text-[#141312] hover:border-[#141312]"
                      }`}
                    >
                      <span
                        className={`block font-mono text-[9px] tracking-[1.2px] ${
                          active ? "text-[#df575c]" : "text-[#b3262d]"
                        }`}
                      >
                        {tab.title}
                      </span>
                      <span className="block truncate text-xs font-semibold">
                        {tab.sub}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Flippable Page Content Area */}
            <div className="relative flex-1 overflow-y-auto px-5 py-6 sm:px-9 sm:py-7">
              <AnimatePresence mode="wait" custom={direction}>
                {/* PAGE 1: FRONT PAGE — THE PHILHEALTH ATTACK & TIMELINE */}
                {page === 0 ? (
                  <motion.div
                    key="page-1"
                    initial={{ opacity: 0, x: direction * 36 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: direction * -36 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col gap-6"
                  >
                    <div className="border-b border-[#141312]/25 pb-5">
                      <p className="font-mono text-[10px] font-semibold tracking-[1.5px] text-[#b3262d]">
                        SEPTEMBER – OCTOBER 2023 · PHILIPPINES · CONFIRMED
                        PUBLIC RECORD
                      </p>
                      <h1 className="mt-2 font-display text-[50px] leading-[0.88] text-[#141312] sm:text-[74px]">
                        MEDUSA RANSOMWARE STRIKES PHILHEALTH
                      </h1>
                      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#2b2927] sm:text-base">
                        In September 2023, a ransomware attack disrupted the
                        Philippine Health Insurance Corporation. Tap each dated
                        news clipping below to trace what official statements
                        confirmed day by day.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                      {/* Left column: clickable timeline clippings */}
                      <div className="flex flex-col gap-2.5 lg:col-span-5">
                        <p className="font-mono text-[10px] tracking-[1.3px] text-[#141312]/70">
                          SELECT A DATED CLIPPING:
                        </p>
                        {TIMELINE_EVENTS.map((ev, idx) => {
                          const isSelected = idx === selectedEventIdx;
                          return (
                            <button
                              key={ev.id}
                              type="button"
                              onClick={() => {
                                playUiSound("paper", soundEnabled);
                                setSelectedEventIdx(idx);
                              }}
                              className={`flex cursor-pointer items-center justify-between border px-4 py-3 text-left transition-all ${
                                isSelected
                                  ? "border-[#b3262d] bg-[#141312] text-[#ece7dc]"
                                  : "border-[#141312]/25 bg-[#e3ddd0] text-[#141312] hover:border-[#141312]"
                              }`}
                            >
                              <div>
                                <span
                                  className={`block font-mono text-[9px] tracking-[1.2px] ${
                                    isSelected
                                      ? "text-[#df575c]"
                                      : "text-[#b3262d]"
                                  }`}
                                >
                                  {ev.fullDate}
                                </span>
                                <span className="font-display text-[22px] leading-tight">
                                  {ev.title}
                                </span>
                              </div>
                              <ChevronRight className="size-4 shrink-0" />
                            </button>
                          );
                        })}
                      </div>

                      {/* Right column: unfolded clipping detail */}
                      <div className="flex flex-col justify-between gap-4 border border-[#141312]/30 bg-[#f4f0e6] p-5 lg:col-span-7">
                        <div className="flex flex-col gap-3">
                          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[1.2px]">
                            <span className="font-semibold text-[#b3262d]">
                              {activeEvent.fullDate} · CONFIRMED
                            </span>
                            <span className="text-[#141312]/65">
                              {activeEvent.sourceBadge}
                            </span>
                          </div>

                          <h2 className="font-display text-[38px] leading-[0.92] text-[#141312] sm:text-[46px]">
                            {activeEvent.modalTitle}
                          </h2>

                          <p className="text-sm leading-[1.65] text-[#282624] sm:text-base">
                            {activeEvent.modalSummary}
                          </p>

                          {activeEvent.contextLabel &&
                          activeEvent.contextNote ? (
                            <div className="border-l-2 border-[#b3262d] bg-[#e6e0d3] px-4 py-3">
                              <p className="font-mono text-[9px] font-semibold tracking-[1.3px] text-[#b3262d]">
                                {activeEvent.contextLabel}
                              </p>
                              <p className="mt-1 text-xs leading-relaxed text-[#141312] sm:text-sm">
                                {activeEvent.contextNote}
                              </p>
                            </div>
                          ) : null}
                        </div>

                        {activeSource ? (
                          <a
                            href={activeSource.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex w-fit items-center gap-2 border border-[#141312] px-4 py-2.5 font-mono text-[10px] tracking-[1.2px] text-[#141312] transition-colors hover:bg-[#141312] hover:text-[#ece7dc]"
                          >
                            <span>READ OFFICIAL SOURCE</span>
                            <ExternalLink className="size-3.5" />
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </motion.div>
                ) : null}

                {/* PAGE 2: INSIDE REPORT — HOW MEDUSA WORKS & DATA RISKS */}
                {page === 1 ? (
                  <motion.div
                    key="page-2"
                    initial={{ opacity: 0, x: direction * 36 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: direction * -36 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="grid grid-cols-1 gap-8 lg:grid-cols-2"
                  >
                    {/* Left Column: Interactive Medusa Ransomware Diagram */}
                    <div className="flex flex-col gap-4 border-b border-[#141312]/20 pb-6 lg:border-r lg:border-b-0 lg:pr-8 lg:pb-0">
                      <p className="font-mono text-[10px] font-semibold tracking-[1.4px] text-[#b3262d]">
                        EXPLAINER · GENERAL EXPLANATION (NON-OPERATIONAL)
                      </p>
                      <h2 className="font-display text-[44px] leading-[0.92] text-[#141312]">
                        WHY BACKUPS ALONE DON&apos;T UNDO A BREACH
                      </h2>
                      <p className="text-sm leading-relaxed text-[#2b2927]">
                        Click the 3 stages below to see how double-extortion
                        ransomware threatens both system availability and data
                        confidentiality.
                      </p>

                      <div className="grid grid-cols-3 gap-2">
                        {(
                          [
                            { id: "normal", label: "01 NORMAL", icon: HardDrive },
                            { id: "locked", label: "02 LOCKED", icon: Lock },
                            {
                              id: "leaked",
                              label: "03 LEAKED",
                              icon: ShieldAlert,
                            },
                          ] as const
                        ).map(({ id, label, icon: Icon }) => (
                          <button
                            key={id}
                            type="button"
                            onClick={() => {
                              playUiSound("open", soundEnabled);
                              setAttackStage(id);
                            }}
                            className={`flex cursor-pointer flex-col items-start gap-1.5 border p-2.5 font-mono text-[10px] transition-colors ${
                              attackStage === id
                                ? "border-[#b3262d] bg-[#141312] text-[#ece7dc]"
                                : "border-[#141312]/25 bg-[#e3ddd0] text-[#141312] hover:border-[#141312]"
                            }`}
                          >
                            <Icon className="size-3.5 text-[#df575c]" />
                            <span>{label}</span>
                          </button>
                        ))}
                      </div>

                      <div className="border border-[#141312] bg-[#141312] p-4 font-mono text-xs text-[#ece7dc]">
                        <p className="text-[10px] tracking-[1.3px] text-[#df575c]">
                          {attackStage === "normal"
                            ? "STATE 01 · ONLINE & CONTAINED"
                            : attackStage === "locked"
                              ? "STATE 02 · AVAILABILITY DISRUPTED"
                              : "STATE 03 · CONFIDENTIALITY COMPROMISED"}
                        </p>
                        <p className="mt-2 font-sans text-sm leading-relaxed text-[#d9d4c8]">
                          {attackStage === "normal"
                            ? "Authorized systems serve members while security controls keep personal records protected."
                            : attackStage === "locked"
                              ? "Files are encrypted and portals go offline to contain the spread. Backups can restore access."
                              : "Stolen files cannot be pulled back after publication. Restoring servers does not erase exposed data."}
                        </p>
                      </div>
                    </div>

                    {/* Right Column: Interactive Data Risk Explorer */}
                    <div className="flex flex-col gap-4">
                      <p className="font-mono text-[10px] font-semibold tracking-[1.4px] text-[#b3262d]">
                        HYPOTHETICAL RISK · NO LEAKED RECORDS DISPLAYED
                      </p>
                      <h2 className="font-display text-[44px] leading-[0.92] text-[#141312]">
                        NOT JUST DATA. PIECES OF A LIFE.
                      </h2>

                      <div className="grid grid-cols-3 gap-2">
                        {RISK_CATEGORIES.map((cat) => (
                          <button
                            key={cat.id}
                            type="button"
                            onClick={() => {
                              playUiSound("paper", soundEnabled);
                              setRiskTab(cat.id);
                            }}
                            className={`cursor-pointer border px-2.5 py-2 font-mono text-[10px] transition-colors ${
                              riskTab === cat.id
                                ? "border-[#b3262d] bg-[#b3262d] text-[#ece7dc]"
                                : "border-[#141312]/25 bg-[#e3ddd0] text-[#141312] hover:border-[#141312]"
                            }`}
                          >
                            {cat.tabLabel}
                          </button>
                        ))}
                      </div>

                      <div className="flex flex-col gap-3 border border-[#141312]/30 bg-[#f4f0e6] p-5">
                        <h3 className="font-display text-[32px] leading-none text-[#141312]">
                          {activeRisk.headlineLines[0]}{" "}
                          {activeRisk.headlineLines[1]}
                        </h3>
                        <p className="text-sm leading-relaxed text-[#2b2927]">
                          {activeRisk.summary}
                        </p>
                        <div className="grid grid-cols-1 gap-3 border-t border-[#141312]/20 pt-3 sm:grid-cols-2">
                          <div>
                            <p className="font-mono text-[9px] font-semibold tracking-[1.2px] text-[#b3262d]">
                              POTENTIAL MISUSE
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-[#141312]">
                              {activeRisk.misuse}
                            </p>
                          </div>
                          <div>
                            <p className="font-mono text-[9px] font-semibold tracking-[1.2px] text-[#141312]">
                              PROTECTIVE ACTION
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-[#141312]">
                              {activeRisk.action}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ) : null}

                {/* PAGE 3: ADVOCACY SPECIAL — WHAT YOU CAN DO TO STAY SAFE + QUIZ */}
                {page === 2 ? (
                  <motion.div
                    key="page-3"
                    initial={{ opacity: 0, x: direction * 36 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: direction * -36 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="grid grid-cols-1 gap-8 lg:grid-cols-12"
                  >
                    {/* Left: Red-Ink Practical Checklist + Boy Illustration */}
                    <div className="flex flex-col gap-4 lg:col-span-6">
                      <div className="flex items-center justify-between">
                        <p className="font-mono text-[10px] font-semibold tracking-[1.4px] text-[#b3262d]">
                          PUBLIC ADVOCACY · CHECK OFF YOUR HABITS
                        </p>
                        <span className="border border-[#b3262d] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#b3262d]">
                          {checkedCount} / {SAFETY_CHECKLIST.length} MARKED
                        </span>
                      </div>

                      <h2 className="font-display text-[44px] leading-[0.9] text-[#141312]">
                        WHAT YOU CAN DO TO STAY SAFE
                      </h2>

                      <div className="relative aspect-[16/9] w-full overflow-hidden border border-[#141312]">
                        <Image
                          src="/images/boy-safe-habits.jpg"
                          alt="Illustrative artwork of a student securing his accounts with MFA and a safety checklist"
                          fill
                          sizes="(max-width: 1024px) 100vw, 480px"
                          className="object-cover"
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
                              className={`flex cursor-pointer items-start gap-3 border p-3 text-left transition-colors ${
                                isChecked
                                  ? "border-[#b3262d] bg-[#f6e8e8]"
                                  : "border-[#141312]/25 bg-[#f4f0e6] hover:border-[#141312]"
                              }`}
                            >
                              <span
                                className={`mt-0.5 flex size-4 shrink-0 items-center justify-center border ${
                                  isChecked
                                    ? "border-[#b3262d] bg-[#b3262d] text-[#ece7dc]"
                                    : "border-[#141312]"
                                }`}
                              >
                                {isChecked ? (
                                  <Check className="size-3" />
                                ) : null}
                              </span>
                              <span>
                                <span className="block font-display text-[20px] leading-none text-[#141312]">
                                  {item.title}
                                </span>
                                <span className="mt-1 block text-xs leading-relaxed text-[#2b2927]">
                                  {item.detail}
                                </span>
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Right: Embedded 3-Question Safety Challenge */}
                    <div className="flex flex-col justify-between gap-4 border-2 border-[#141312] bg-[#141312] p-5 text-[#ece7dc] lg:col-span-6">
                      {!quizDone ? (
                        <div className="flex flex-col gap-4">
                          <div className="flex items-center justify-between font-mono text-[10px] tracking-[1.3px]">
                            <span className="text-[#df575c]">
                              3-QUESTION CHALLENGE /{" "}
                              {currentQuestion.indexLabel}
                            </span>
                            <span className="text-[#a4a29e]">
                              NO DATA COLLECTED
                            </span>
                          </div>

                          <div className="grid grid-cols-3 gap-2">
                            {CHALLENGE_QUESTIONS.map((q, idx) => (
                              <div
                                key={q.id}
                                className={`h-[2px] ${
                                  idx <= quizIndex
                                    ? "bg-[#b3262d]"
                                    : "bg-[#343331]"
                                }`}
                              />
                            ))}
                          </div>

                          <h3 className="font-display text-[34px] leading-[0.95]">
                            {currentQuestion.headlineLines[0]}{" "}
                            {currentQuestion.headlineLines[1]}
                          </h3>

                          <p className="text-sm leading-relaxed text-[#a4a29e]">
                            {currentQuestion.prompt}
                          </p>

                          <div className="flex flex-col gap-2.5">
                            {currentQuestion.options.map((opt) => {
                              const picked = quizChoice?.letter === opt.letter;
                              const revealStyle = quizChoice
                                ? opt.isSafe
                                  ? "border-[#d5a34a] bg-[#242016]"
                                  : picked
                                    ? "border-[#b3262d] bg-[#261416]"
                                    : "border-[#343331] opacity-50"
                                : "border-[#343331] bg-[#1c1b1a] hover:border-[#ece7dc]";

                              return (
                                <button
                                  key={opt.letter}
                                  type="button"
                                  disabled={Boolean(quizChoice)}
                                  onClick={() => handleQuizPick(opt)}
                                  className={`flex cursor-pointer items-start gap-3 border px-4 py-3 text-left text-sm transition-all disabled:cursor-default ${revealStyle}`}
                                >
                                  <span className="font-mono text-xs text-[#df575c]">
                                    {opt.letter}
                                  </span>
                                  <span className="flex-1 text-[#ece7dc]">
                                    {opt.text}
                                  </span>
                                </button>
                              );
                            })}
                          </div>

                          {quizChoice ? (
                            <div className="mt-2 flex flex-col gap-3 border-l-2 border-[#b3262d] bg-[#1c1919] p-4">
                              <p className="font-mono text-[10px] tracking-[1.3px] text-[#df575c]">
                                {quizChoice.isSafe
                                  ? "● GOOD INSTINCT"
                                  : "● A SAFER CHOICE IS AVAILABLE"}
                              </p>
                              <p className="font-display text-[22px] leading-none">
                                {currentQuestion.feedbackRuleTitle}
                              </p>
                              <p className="text-xs leading-relaxed text-[#a4a29e]">
                                {currentQuestion.feedbackExplanation}
                              </p>
                              <button
                                type="button"
                                onClick={handleQuizNext}
                                className="mt-1 w-fit cursor-pointer bg-[#b3262d] px-4 py-2.5 font-mono text-[10px] tracking-[1.3px] text-[#ece7dc] hover:bg-[#991f25]"
                              >
                                {quizIndex < CHALLENGE_QUESTIONS.length - 1
                                  ? "NEXT QUESTION →"
                                  : "SEE RESULT →"}
                              </button>
                            </div>
                          ) : null}
                        </div>
                      ) : (
                        <div className="flex h-full flex-col justify-between gap-6 py-4">
                          <div className="flex flex-col gap-4">
                            <p className="font-mono text-[11px] tracking-[1.4px] text-[#d5a34a]">
                              CHALLENGE COMPLETE · 0{quizScore} / 03 SAFE
                              DECISIONS
                            </p>
                            <h3 className="font-display text-[52px] leading-[0.92]">
                              THREE DECISIONS.
                              <br />A SAFER START.
                            </h3>
                            <p className="text-sm leading-relaxed text-[#a4a29e]">
                              Pause before you trust urgent messages. Verify
                              independently. Use unique passwords with MFA.
                              Protecting personal information is everyone&apos;s
                              responsibility.
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={resetQuiz}
                            className="inline-flex w-fit cursor-pointer items-center gap-2 border border-[#ece7dc]/40 px-4 py-2.5 font-mono text-[10px] tracking-[1.3px] text-[#ece7dc] hover:border-[#ece7dc]"
                          >
                            <RotateCcw className="size-3.5" />
                            <span>RETAKE CHALLENGE</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ) : null}

                {/* PAGE 4: BACK PAGE — OFFICIAL SOURCES & CREDITS */}
                {page === 3 ? (
                  <motion.div
                    key="page-4"
                    initial={{ opacity: 0, x: direction * 36 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: direction * -36 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col gap-6"
                  >
                    <div className="flex flex-col gap-2 border-b border-[#141312]/25 pb-4">
                      <p className="font-mono text-[10px] font-semibold tracking-[1.4px] text-[#b3262d]">
                        BACK PAGE · SOURCES, NOT SPECULATION
                      </p>
                      <h2 className="font-display text-[48px] leading-none text-[#141312]">
                        VERIFIED PUBLIC RECORD
                      </h2>
                    </div>

                    <div className="flex flex-col">
                      {OFFICIAL_SOURCES.map((src, idx) => (
                        <a
                          key={src.id}
                          href={src.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex flex-wrap items-center justify-between gap-3 border-b border-[#141312]/20 py-3.5 transition-colors hover:bg-[#e3ddd0] sm:px-2"
                        >
                          <div className="flex items-baseline gap-4">
                            <span className="font-mono text-xs font-semibold text-[#b3262d]">
                              0{idx + 1}
                            </span>
                            <span className="text-sm font-medium text-[#141312] group-hover:underline">
                              {src.title}
                            </span>
                          </div>
                          <span className="font-mono text-[10px] tracking-[1.2px] text-[#141312]/70">
                            {src.publishedAt} ↗
                          </span>
                        </a>
                      ))}
                    </div>

                    <div className="flex flex-col justify-between gap-4 border-t border-[#141312] pt-5 sm:flex-row sm:items-end">
                      <div className="max-w-xl text-xs leading-relaxed text-[#2b2927]">
                        <p className="font-mono text-[10px] font-semibold tracking-[1.3px] text-[#141312]">
                          AFTER THE BREACH · BSIT 4-1 GROUP 2
                        </p>
                        <p className="mt-1">
                          Independent academic advocacy project. Not affiliated
                          with PhilHealth, DICT, or the NPC. No leaked records
                          or personal information are displayed or collected.
                        </p>
                        <div className="mt-3 flex gap-5 font-mono text-[10px] tracking-[1.2px]">
                          <Link
                            href="/sources"
                            className="underline hover:text-[#b3262d]"
                          >
                            FULL SOURCES ARCHIVE ↗
                          </Link>
                          <Link
                            href="/about"
                            className="underline hover:text-[#b3262d]"
                          >
                            ABOUT PROJECT
                          </Link>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={onFoldPaper}
                        className="inline-flex shrink-0 cursor-pointer items-center gap-2 bg-[#141312] px-5 py-3 font-mono text-[11px] tracking-[1.3px] text-[#ece7dc] hover:bg-[#b3262d]"
                      >
                        <RotateCcw className="size-3.5" />
                        <span>FOLD &amp; RETURN TO STREET</span>
                      </button>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>

            {/* Bottom Page Turn Bar */}
            <div className="flex items-center justify-between border-t border-[#141312]/30 bg-[#e5dfd2] px-5 py-3 font-mono text-[11px] tracking-[1.3px] sm:px-8">
              <button
                type="button"
                disabled={page === 0}
                onClick={() => goToPage(page - 1)}
                className="inline-flex cursor-pointer items-center gap-1.5 text-[#141312] transition-opacity hover:text-[#b3262d] disabled:cursor-not-allowed disabled:opacity-30"
              >
                <ChevronLeft className="size-4" />
                <span>PREV PAGE</span>
              </button>

              <span className="text-[10px] text-[#141312]/70">
                PAGE 0{page + 1} / 0{PAGE_LABELS.length} · USE ← → KEYS TO FLIP
              </span>

              <button
                type="button"
                disabled={page === PAGE_LABELS.length - 1}
                onClick={() => goToPage(page + 1)}
                className="inline-flex cursor-pointer items-center gap-1.5 text-[#141312] transition-opacity hover:text-[#b3262d] disabled:cursor-not-allowed disabled:opacity-30"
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
