"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  CheckCircle2,
  MessageSquareWarning,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { PH_SCAM_EXAMPLES } from "@/content/advocacy";

type Choice = "scam" | "safe";

export function SpotTheScamWidget() {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, Choice>>({});

  const current = PH_SCAM_EXAMPLES[index];
  const selected = answers[current.id];
  const isCorrect =
    selected !== undefined &&
    ((selected === "scam" && current.isScam) ||
      (selected === "safe" && !current.isScam));

  const answeredCount = Object.keys(answers).length;
  const correctCount = PH_SCAM_EXAMPLES.filter((item) => {
    const pick = answers[item.id];
    if (!pick) return false;
    return (pick === "scam" && item.isScam) || (pick === "safe" && !item.isScam);
  }).length;

  const handlePick = (choice: Choice) => {
    if (selected) return;
    setAnswers((prev) => ({ ...prev, [current.id]: choice }));
  };

  const handleNext = () => {
    if (index < PH_SCAM_EXAMPLES.length - 1) {
      setIndex((prev) => prev + 1);
    }
  };

  const handleReset = () => {
    setAnswers({});
    setIndex(0);
  };

  const renderMessageWithHighlight = (text: string, highlight?: string) => {
    if (!highlight || !selected) return text;
    const parts = text.split(highlight);
    if (parts.length < 2) return text;
    return (
      <>
        {parts[0]}
        <mark className="rounded bg-accent-red/25 px-1.5 py-0.5 text-accent-red-soft underline decoration-accent-red-soft/70 underline-offset-2">
          {highlight}
        </mark>
        {parts.slice(1).join(highlight)}
      </>
    );
  };

  const allDone = answeredCount === PH_SCAM_EXAMPLES.length;

  return (
    <div className="rounded-xl border border-border-subtle bg-bg-panel p-5 sm:p-8">
      {/* Top Status Bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle pb-4">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-2 w-2 rounded-full bg-accent-red-soft animate-pulse-dot" />
          <span className="font-mono text-[11px] tracking-[1.4px] text-text-secondary uppercase">
            INTERACTIVE DRILL · SCENARIO {index + 1} OF {PH_SCAM_EXAMPLES.length}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="rounded-full border border-border-subtle bg-bg-elevated px-3 py-1 font-mono text-[11px] text-evidence-gold">
            SCORE: {correctCount}/{PH_SCAM_EXAMPLES.length}
          </span>
          {answeredCount > 0 ? (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[11px] text-text-secondary transition-colors hover:text-text-primary"
            >
              <RotateCcw className="size-3.5" />
              RESET
            </button>
          ) : null}
        </div>
      </div>

      {/* Scenario Selector Pills */}
      <div className="mb-6 flex flex-wrap gap-2">
        {PH_SCAM_EXAMPLES.map((item, idx) => {
          const pick = answers[item.id];
          const itemCorrect =
            pick !== undefined &&
            ((pick === "scam" && item.isScam) ||
              (pick === "safe" && !item.isScam));

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setIndex(idx)}
              className={`cursor-pointer rounded-md border px-3 py-1.5 font-mono text-[11px] transition-colors ${
                idx === index
                  ? "border-accent-red-soft bg-bg-tint-crimson text-text-primary"
                  : pick
                    ? itemCorrect
                      ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                      : "border-accent-red/40 bg-accent-red/10 text-accent-red-soft"
                    : "border-border-subtle bg-bg-elevated text-text-secondary hover:text-text-primary"
              }`}
            >
              #{idx + 1} {item.channel}
            </button>
          );
        })}
      </div>

      {/* Main Grid: Phone Preview + Verdict Panel */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Realistic Message Mockup */}
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-xl border border-border-subtle bg-[#0c0d11] shadow-lg">
            {/* Phone Header */}
            <div className="flex items-center justify-between border-b border-border-subtle bg-[#14161d] px-4 py-3">
              <div className="flex items-center gap-2.5">
                <div className="flex size-8 items-center justify-center rounded-full bg-bg-button-muted text-text-primary">
                  <Smartphone className="size-4" />
                </div>
                <div>
                  <p className="text-sm font-medium text-text-primary">
                    {current.sender}
                  </p>
                  <p className="font-mono text-[10px] tracking-[1px] text-text-secondary uppercase">
                    {current.channel} · {current.timestamp}
                  </p>
                </div>
              </div>
              <span className="rounded bg-bg-button-muted px-2 py-0.5 font-mono text-[10px] text-text-secondary">
                INCOMING
              </span>
            </div>

            {/* Chat Bubble */}
            <div className="p-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-2xl rounded-tl-sm border border-border-subtle/80 bg-[#1a1d26] p-4 text-[15px] leading-relaxed text-text-primary"
                >
                  {renderMessageWithHighlight(
                    current.message,
                    current.highlightedFragment
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Decision Buttons */}
              <div className="mt-5 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  disabled={Boolean(selected)}
                  onClick={() => handlePick("scam")}
                  className={`flex cursor-pointer items-center justify-center gap-2 rounded-lg border px-4 py-3 font-mono text-xs font-medium tracking-[1px] transition-all disabled:cursor-default ${
                    selected === "scam"
                      ? "border-accent-red-soft bg-accent-red text-white"
                      : "border-accent-red/50 bg-bg-tint-crimson text-accent-red-soft hover:bg-accent-red hover:text-white disabled:opacity-45"
                  }`}
                >
                  <ShieldAlert className="size-4" />
                  IT&apos;S A SCAM
                </button>
                <button
                  type="button"
                  disabled={Boolean(selected)}
                  onClick={() => handlePick("safe")}
                  className={`flex cursor-pointer items-center justify-center gap-2 rounded-lg border px-4 py-3 font-mono text-xs font-medium tracking-[1px] transition-all disabled:cursor-default ${
                    selected === "safe"
                      ? "border-emerald-400 bg-emerald-600 text-white"
                      : "border-emerald-500/40 bg-emerald-950/30 text-emerald-300 hover:bg-emerald-600 hover:text-white disabled:opacity-45"
                  }`}
                >
                  <ShieldCheck className="size-4" />
                  IT&apos;S SAFE
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Instant Breakdown Panel */}
        <div className="flex flex-col justify-between rounded-xl border border-border-subtle bg-bg-elevated p-5 lg:col-span-6">
          {!selected ? (
            <div className="flex h-full flex-col items-center justify-center py-8 text-center">
              <MessageSquareWarning className="mb-3 size-9 text-evidence-gold/80" />
              <p className="font-display text-2xl tracking-[1px] text-text-primary">
                WOULD YOU TAP THIS?
              </p>
              <p className="mt-1 max-w-xs text-sm text-text-secondary">
                Inspect the sender, tone, and link—then pick{" "}
                <strong className="text-text-primary">It&apos;s a Scam</strong>{" "}
                or <strong className="text-text-primary">It&apos;s Safe</strong>{" "}
                to reveal the clues.
              </p>
            </div>
          ) : (
            <motion.div
              key={`${current.id}-result`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex h-full flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center gap-2">
                  {isCorrect ? (
                    <CheckCircle2 className="size-5 text-emerald-400" />
                  ) : (
                    <AlertTriangle className="size-5 text-accent-red-soft" />
                  )}
                  <span
                    className={`font-mono text-xs font-medium tracking-[1.2px] uppercase ${
                      isCorrect ? "text-emerald-400" : "text-accent-red-soft"
                    }`}
                  >
                    {isCorrect ? "GOOD CATCH" : "CAREFUL — WATCH THIS CLUE"}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-3xl tracking-[1px] text-text-primary">
                  {current.verdictTitle}
                </h3>

                <ul className="mt-3 space-y-2 text-sm text-text-secondary">
                  {current.redFlags.map((flag) => (
                    <li key={flag} className="flex items-start gap-2">
                      <span
                        className={`mt-1.5 size-1.5 shrink-0 rounded-full ${
                          current.isScam ? "bg-accent-red-soft" : "bg-emerald-400"
                        }`}
                      />
                      <span>{flag}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3 border-t border-border-subtle pt-4">
                <p className="rounded-lg border border-evidence-gold/30 bg-evidence-gold/10 px-3.5 py-2.5 text-xs text-evidence-gold">
                  <strong className="font-mono tracking-[0.8px] uppercase">
                    RULE:{" "}
                  </strong>
                  {current.quickRule}
                </p>

                <div className="flex items-center justify-between gap-3">
                  {index < PH_SCAM_EXAMPLES.length - 1 ? (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="cursor-pointer rounded-md bg-text-primary px-4 py-2 font-mono text-xs font-medium tracking-[1px] text-bg-primary transition-opacity hover:opacity-90"
                    >
                      NEXT EXAMPLE →
                    </button>
                  ) : (
                    <span className="font-mono text-xs text-emerald-400">
                      {allDone
                        ? `DRILL COMPLETE · ${correctCount}/${PH_SCAM_EXAMPLES.length} SPOTTED`
                        : "Check any remaining scenario above."}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
