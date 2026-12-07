"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Newspaper, ExternalLink, ArrowRight } from "lucide-react";
import { TIMELINE_EVENTS } from "@/content/timeline";
import { SOURCE_MAP } from "@/content/sources";
import { playUiSound } from "@/lib/sound";

type InteractiveNewspaperBeatProps = {
  soundEnabled: boolean;
  onOpenFullEvidence: (eventIndex: number) => void;
  onJumpToSafety: () => void;
};

export function InteractiveNewspaperBeat({
  soundEnabled,
  onOpenFullEvidence,
  onJumpToSafety,
}: InteractiveNewspaperBeatProps) {
  const [activeClipIndex, setActiveClipIndex] = useState(0);
  const activeEvent = TIMELINE_EVENTS[activeClipIndex] ?? TIMELINE_EVENTS[0];
  const primarySource = SOURCE_MAP[activeEvent.sourceIds[0]];

  const handleSelectClip = (idx: number) => {
    playUiSound("paper", soundEnabled);
    setActiveClipIndex(idx);
  };

  return (
    <section
      id="newspaper-story"
      aria-label="Interactive Medusa Attack Newspaper"
      className="scroll-mt-16 border-y border-border-subtle bg-[#0d0c0b] px-6 py-24 sm:px-12 lg:px-[100px]"
    >
      <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="flex items-center gap-2 font-mono text-[11px] tracking-[1.5px] text-accent-red-soft">
            <Newspaper className="size-3.5" />
            INTERACTIVE BROADSHEET / THE NEWS THAT STARTED THE QUESTION
          </p>
          <span className="font-mono text-[11px] tracking-[1.3px] text-text-secondary">
            CLICK ANY FRONT-PAGE CLIPPING TO READ THE VERIFIED RECORD
          </span>
        </div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Left: Narrative Story Card — The Boy Reading the News */}
          <div className="flex flex-col gap-6 lg:col-span-4">
            <div className="border border-border-subtle bg-bg-panel p-6">
              <p className="font-mono text-[10px] tracking-[1.4px] text-evidence-gold">
                STORY THREAD · PART 01 OF 02
              </p>
              <h2 className="mt-3 font-display text-[44px] leading-[0.94] text-text-primary">
                A STUDENT OPENS THE MORNING PAPER.
              </h2>
              <p className="mt-4 text-sm leading-[1.65] text-text-secondary">
                Headlines about a massive ransomware attack on PhilHealth spread
                across the country. For an everyday Filipino student whose
                family relies on public health records, the news raises two
                urgent questions:
              </p>
              <ul className="mt-4 flex flex-col gap-2 border-l-2 border-accent-red pl-4 text-sm text-text-primary">
                <li>1. What actually happened — beyond the rumors?</li>
                <li>2. What can I do right now to protect myself?</li>
              </ul>
            </div>

            <button
              type="button"
              onClick={onJumpToSafety}
              className="flex cursor-pointer items-center justify-between border border-border-subtle bg-bg-elevated px-5 py-4 font-mono text-[11px] tracking-[1.3px] text-text-primary transition-colors hover:border-accent-red-soft hover:text-accent-red-soft"
            >
              <span>SKIP TO WHAT HE CAN DO TO STAY SAFE</span>
              <ArrowRight className="size-4" />
            </button>
          </div>

          {/* Right: Interactive Broadsheet Newspaper */}
          <div className="lg:col-span-8">
            <div className="border-2 border-[#3a3630] bg-[#ece8df] p-6 text-[#141312] shadow-[0_24px_70px_rgba(0,0,0,0.75)] sm:p-9">
              {/* Broadsheet Masthead */}
              <div className="flex flex-wrap items-end justify-between gap-2 border-b-2 border-[#141312] pb-3">
                <div>
                  <p className="font-mono text-[10px] tracking-[1.6px] text-[#b3262d]">
                    SPECIAL EDITION · VERIFIED PUBLIC RECORD
                  </p>
                  <p className="font-serif text-3xl font-bold tracking-tight text-[#141312] sm:text-4xl">
                    THE PUBLIC RECORD
                  </p>
                </div>
                <p className="font-mono text-[10px] tracking-[1.3px] text-[#141312]/70">
                  PHILIPPINES · SEP – OCT 2023
                </p>
              </div>

              {/* Clickable Front-Page News Clippings Tabs */}
              <div
                role="tablist"
                aria-label="Newspaper clippings"
                className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4"
              >
                {TIMELINE_EVENTS.map((ev, idx) => {
                  const selected = idx === activeClipIndex;
                  return (
                    <button
                      key={ev.id}
                      role="tab"
                      type="button"
                      aria-selected={selected}
                      onClick={() => handleSelectClip(idx)}
                      className={`cursor-pointer border px-3 py-2.5 text-left transition-all ${
                        selected
                          ? "border-[#b3262d] bg-[#141312] text-[#f1efe9] shadow-md"
                          : "border-[#141312]/25 bg-[#e2ddd2] text-[#141312] hover:border-[#141312]"
                      }`}
                    >
                      <span
                        className={`block font-mono text-[9px] tracking-[1.2px] ${
                          selected ? "text-[#df575c]" : "text-[#b3262d]"
                        }`}
                      >
                        CLIP 0{idx + 1} · {ev.shortDate}
                      </span>
                      <span className="mt-1 block font-display text-[17px] leading-tight">
                        {ev.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Unfolded Clipping */}
              <AnimatePresence mode="wait">
                <motion.article
                  key={activeEvent.id}
                  role="tabpanel"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                  className="mt-6 border-t border-[#141312]/25 pt-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[1.3px]">
                    <span className="font-semibold text-[#b3262d]">
                      {activeEvent.fullDate} · CONFIRMED RECORD
                    </span>
                    <span className="text-[#141312]/70">
                      {activeEvent.sourceBadge}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-[42px] leading-[0.92] text-[#141312] sm:text-[56px]">
                    {activeEvent.modalTitle}
                  </h3>

                  <p className="mt-4 text-base leading-[1.65] text-[#2a2826]">
                    {activeEvent.modalSummary}
                  </p>

                  {activeEvent.contextLabel && activeEvent.contextNote ? (
                    <div className="mt-5 border-l-2 border-[#b3262d] bg-[#e2ddd2] px-4 py-3">
                      <p className="font-mono text-[10px] font-semibold tracking-[1.3px] text-[#b3262d]">
                        EDITOR&apos;S NOTE · {activeEvent.contextLabel}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-[#141312]">
                        {activeEvent.contextNote}
                      </p>
                    </div>
                  ) : null}

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onOpenFullEvidence(activeClipIndex)}
                      className="cursor-pointer bg-[#b3262d] px-5 py-3 font-mono text-[11px] tracking-[1.3px] text-[#f1efe9] transition-colors hover:bg-[#991f25]"
                    >
                      INSPECT EVIDENCE DOSSIER +
                    </button>

                    {primarySource ? (
                      <a
                        href={primarySource.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 border border-[#141312] px-4 py-3 font-mono text-[11px] tracking-[1.2px] text-[#141312] transition-colors hover:bg-[#141312] hover:text-[#f1efe9]"
                      >
                        <span>OFFICIAL SOURCE</span>
                        <ExternalLink className="size-3.5" />
                      </a>
                    ) : null}
                  </div>
                </motion.article>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
