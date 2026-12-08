"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  BatteryFull,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Plus,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Trophy,
  Wifi,
} from "lucide-react";
import { PH_SCAM_EXAMPLES } from "@/content/advocacy";

interface IMessagePhoneTestProps {
  onOpenFullDrill: () => void;
}

/**
 * Multi-scenario Apple iPhone + iMessage phishing test canvas.
 * Cycles through all 5 Philippine SMS/chat scenarios — when you answer
 * correctly, the next incoming iMessage automatically pops in.
 */
export function IMessagePhoneTest({ onOpenFullDrill }: IMessagePhoneTestProps) {
  const [index, setIndex] = useState(0);
  const [pick, setPick] = useState<"scam" | "safe" | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = PH_SCAM_EXAMPLES[index];
  const isCorrect =
    pick !== null &&
    ((pick === "scam" && current.isScam) ||
      (pick === "safe" && !current.isScam));

  const advanceNext = () => {
    if (index < PH_SCAM_EXAMPLES.length - 1) {
      setIndex((prev) => prev + 1);
      setPick(null);
    } else {
      setFinished(true);
    }
  };

  // Auto-pop the next iMessage shortly after a correct answer!
  useEffect(() => {
    if (!pick || !isCorrect || finished) return;
    const timer = window.setTimeout(() => {
      if (index < PH_SCAM_EXAMPLES.length - 1) {
        setIndex((prev) => prev + 1);
        setPick(null);
      } else {
        setFinished(true);
      }
    }, 1650);
    return () => window.clearTimeout(timer);
  }, [pick, isCorrect, index, finished]);

  const handlePick = (choice: "scam" | "safe") => {
    if (pick || finished) return;
    setPick(choice);
    const correct =
      (choice === "scam" && current.isScam) ||
      (choice === "safe" && !current.isScam);
    if (correct) {
      setScore((prev) => prev + 1);
    }
  };

  const handleRestart = () => {
    setIndex(0);
    setPick(null);
    setScore(0);
    setFinished(false);
  };

  const renderMessage = (text: string, highlight?: string) => {
    if (!highlight) return text;
    const parts = text.split(highlight);
    if (parts.length < 2) return text;
    return (
      <>
        {parts[0]}
        <span className="text-[#2997ff] underline decoration-[#2997ff]/70 underline-offset-2">
          {highlight}
        </span>
        {parts.slice(1).join(highlight)}
      </>
    );
  };

  const avatarChar = current.sender.replace(/[^A-Za-z0-9]/g, "")[0] || "M";

  return (
    <div className="flex flex-col items-center">
      {/* Sleek Tall Titanium iPhone Frame */}
      <div className="w-full max-w-[288px] overflow-hidden rounded-[44px] border-[3px] border-white/22 bg-[#0b0b0d] shadow-[0_32px_90px_rgba(0,0,0,0.92),inset_0_1px_0_rgba(255,255,255,0.22)]">
        {/* iOS Status Bar + Dynamic Island */}
        <div className="relative flex items-center justify-between px-6 pt-3 pb-2 text-[11px] font-semibold text-[#f5f5f7]">
          <span>9:41</span>
          <div className="h-[22px] w-[86px] rounded-full bg-black ring-1 ring-white/10" />
          <div className="flex items-center gap-1.5 text-[#f5f5f7]">
            <Wifi className="size-3" />
            <BatteryFull className="size-4" />
          </div>
        </div>

        {/* iOS Messages Top Contact Header */}
        <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#161618]/90 px-3.5 py-2 backdrop-blur-md">
          <div className="flex items-center gap-0.5 text-[#2997ff]">
            <ChevronLeft className="size-5" />
            <span className="text-[11px] font-semibold tabular-nums">
              {finished
                ? `${score}/${PH_SCAM_EXAMPLES.length}`
                : `${index + 1}/${PH_SCAM_EXAMPLES.length}`}
            </span>
          </div>

          <div className="flex flex-col items-center">
            <div className="flex size-8 items-center justify-center rounded-full bg-gradient-to-b from-[#3a3a3c] to-[#2c2c2e] text-[13px] font-semibold text-[#f5f5f7]">
              {finished ? "✓" : avatarChar.toUpperCase()}
            </div>
            <div className="mt-0.5 flex items-center gap-0.5 text-[11px] font-medium text-[#f5f5f7]">
              <span className="max-w-[140px] truncate">
                {finished ? "Drill Complete" : current.sender}
              </span>
              {!finished ? (
                <ChevronRight className="size-3 text-[#86868b]" />
              ) : null}
            </div>
          </div>

          <span className="rounded-full bg-white/[0.08] px-2 py-0.5 text-[10px] font-semibold text-[#30d158] tabular-nums">
            {score}/{PH_SCAM_EXAMPLES.length}
          </span>
        </div>

        {/* Tall iMessage Chat Canvas */}
        <div className="flex min-h-[368px] flex-col justify-between bg-black px-3.5 py-5">
          <AnimatePresence mode="wait">
            {finished ? (
              <motion.div
                key="done"
                initial={{ opacity: 0, scale: 0.94, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                className="flex flex-col items-center justify-center py-5 text-center"
              >
                <div className="flex size-12 items-center justify-center rounded-full bg-[#30d158]/15 text-[#30d158]">
                  <Trophy className="size-6" />
                </div>
                <p className="mt-3 text-[22px] font-semibold tracking-[-0.02em] text-[#f5f5f7]">
                  {score} / {PH_SCAM_EXAMPLES.length} Spotted
                </p>
                <p className="mt-1 max-w-[230px] text-[12px] leading-relaxed text-[#a1a1a6]">
                  {score >= 4
                    ? "Sharp eye! Share these red flags with parents and seniors at home."
                    : "Good practice — always check links and never share OTPs."}
                </p>
                <div className="mt-4 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleRestart}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#f5f5f7] px-4 py-2 text-[12px] font-semibold text-black transition-opacity hover:opacity-90"
                  >
                    <RotateCcw className="size-3.5" />
                    <span>Try Again</span>
                  </button>
                  <button
                    type="button"
                    onClick={onOpenFullDrill}
                    className="cursor-pointer rounded-full border border-white/[0.15] px-3.5 py-2 text-[12px] font-medium text-[#2997ff] hover:bg-white/[0.06]"
                  >
                    Full Review
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -14, scale: 0.96 }}
                transition={{ type: "spring", stiffness: 280, damping: 24 }}
                className="space-y-3"
              >
                <p className="text-center text-[10px] font-medium text-[#86868b]">
                  {current.channel === "SMS" ? "Text Message · SMS" : "Messenger"}
                  <br />
                  Today {current.timestamp}
                </p>

                {/* Classic iOS Gray Incoming Bubble */}
                <div className="flex items-end gap-1.5">
                  <div className="relative max-w-[92%] rounded-[18px] rounded-bl-[5px] bg-[#262629] px-3.5 py-2.5 text-[13px] leading-[1.42] text-[#f5f5f7]">
                    {renderMessage(
                      current.message,
                      current.highlightedFragment
                    )}
                  </div>
                </div>

                {/* Interactive iOS Verdict / Instant Feedback */}
                {!pick ? (
                  <div className="pt-1">
                    <p className="mb-2 text-center text-[11px] font-medium text-[#86868b]">
                      Message {index + 1} of {PH_SCAM_EXAMPLES.length} · Tap your
                      verdict:
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => handlePick("scam")}
                        className="flex cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#ff453a]/18 py-2 text-[12px] font-semibold text-[#ff6961] transition-colors hover:bg-[#ff453a] hover:text-white"
                      >
                        <ShieldAlert className="size-3.5" />
                        <span>Report Scam</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handlePick("safe")}
                        className="flex cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#30d158]/18 py-2 text-[12px] font-semibold text-[#30d158] transition-colors hover:bg-[#30d158] hover:text-black"
                      >
                        <ShieldCheck className="size-3.5" />
                        <span>Looks Safe</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`rounded-2xl border p-3 ${
                      isCorrect
                        ? "border-[#30d158]/35 bg-[#30d158]/12"
                        : "border-[#ff453a]/35 bg-[#ff453a]/12"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        {isCorrect ? (
                          <CheckCircle2 className="size-4 shrink-0 text-[#30d158]" />
                        ) : (
                          <AlertTriangle className="size-4 shrink-0 text-[#ff6961]" />
                        )}
                        <span
                          className={`text-[12px] font-semibold ${
                            isCorrect ? "text-[#30d158]" : "text-[#ff6961]"
                          }`}
                        >
                          {isCorrect
                            ? index < PH_SCAM_EXAMPLES.length - 1
                              ? "Correct! Next text arriving…"
                              : "Correct! Finishing drill…"
                            : current.isScam
                              ? "Watch out — that's a scam!"
                              : "Actually, that one is safe!"}
                        </span>
                      </div>
                    </div>

                    <p className="mt-1 text-[11px] leading-relaxed text-[#d2d2d7]">
                      {current.quickRule}
                    </p>

                    <button
                      type="button"
                      onClick={advanceNext}
                      className="mt-2 inline-flex cursor-pointer items-center gap-1 text-[11px] font-semibold text-[#2997ff] hover:underline"
                    >
                      <span>
                        {index < PH_SCAM_EXAMPLES.length - 1
                          ? "Next message"
                          : "See score"}
                      </span>
                      <ArrowRight className="size-3" />
                    </button>
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Authentic iMessage Bottom Input Bar + Home Indicator */}
        <div className="border-t border-white/[0.08] bg-[#161618] px-3 pt-2.5 pb-2">
          <div className="flex items-center gap-2">
            <div className="flex size-7 items-center justify-center rounded-full bg-[#2c2c2e] text-[#a1a1a6]">
              <Plus className="size-4" />
            </div>
            <div className="flex-1 rounded-full border border-white/[0.12] bg-black/50 px-3 py-1 text-[12px] text-[#636366]">
              Text Message · SMS
            </div>
          </div>
          <div className="mx-auto mt-2.5 h-1 w-24 rounded-full bg-white/30" />
        </div>
      </div>
    </div>
  );
}
