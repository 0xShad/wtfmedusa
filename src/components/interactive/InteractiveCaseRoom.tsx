"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  Check,
  Volume2,
  VolumeX,
  Newspaper,
  Monitor,
  FolderLock,
  ShieldCheck,
  CalendarClock,
  ChevronDown,
} from "lucide-react";
import { playUiSound } from "@/lib/sound";

export type CaseClueId =
  | "newspaper"
  | "timeline"
  | "medusa"
  | "risks"
  | "safety";

type InteractiveCaseRoomProps = {
  discoveredClues: Record<CaseClueId, boolean>;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenChapters: () => void;
  onInspectClue: (clue: CaseClueId) => void;
  onScrollToStory: () => void;
};

const CLUE_LOG: Array<{ id: CaseClueId; label: string; hint: string }> = [
  {
    id: "newspaper",
    label: "Read the Boy's Newspaper",
    hint: "Breaking Medusa headlines",
  },
  {
    id: "timeline",
    label: "Check the Timeline Board",
    hint: "22 Sep – 06 Oct public record",
  },
  {
    id: "medusa",
    label: "Inspect the Locked Monitor",
    hint: "How ransomware double-threat works",
  },
  {
    id: "risks",
    label: "Open the Redacted Binder",
    hint: "Why personal data matters",
  },
  {
    id: "safety",
    label: "Take the Safety Challenge",
    hint: "What he can do to stay safe",
  },
];

export function InteractiveCaseRoom({
  discoveredClues,
  soundEnabled,
  onToggleSound,
  onOpenChapters,
  onInspectClue,
  onScrollToStory,
}: InteractiveCaseRoomProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [hoveredClue, setHoveredClue] = useState<CaseClueId | null>(null);
  const [lampOn, setLampOn] = useState(true);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 90, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 90, damping: 22 });

  const backLayerX = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const backLayerY = useTransform(smoothY, [-0.5, 0.5], [8, -8]);
  const midLayerX = useTransform(smoothX, [-0.5, 0.5], [26, -26]);
  const midLayerY = useTransform(smoothY, [-0.5, 0.5], [14, -14]);

  const discoveredCount = Object.values(discoveredClues).filter(Boolean).length;

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleHover = (clue: CaseClueId | null) => {
    setHoveredClue(clue);
    if (clue) {
      playUiSound("hover", soundEnabled);
    }
  };

  const handleClick = (clue: CaseClueId) => {
    playUiSound(clue === "newspaper" ? "paper" : "open", soundEnabled);
    onInspectClue(clue);
  };

  return (
    <section
      id="top"
      ref={stageRef}
      onMouseMove={handleMouseMove}
      aria-label="Interactive documentary investigation room"
      className="hero-section relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-bg-primary select-none"
    >
      {/* Ambient dark room radial lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: lampOn ? 1 : 0.45,
          backgroundImage:
            "radial-gradient(circle at 38% 58%, rgba(213, 163, 74, 0.16) 0%, rgba(179, 38, 45, 0.08) 32%, rgba(8, 8, 8, 0.96) 72%), radial-gradient(circle at 72% 44%, rgba(179, 38, 45, 0.14) 0%, rgba(8, 8, 8, 0) 42%)",
        }}
      />

      {/* Top minimal navigation */}
      <header className="relative z-20 mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 pt-6 pb-4 md:px-14">
        <div className="flex items-center gap-4">
          <span className="font-display text-[28px] leading-none text-text-primary">
            A / B
          </span>
          <span className="hidden items-center gap-2 font-mono text-[11px] tracking-[1.4px] text-text-secondary sm:inline-flex">
            <span className="animate-pulse-dot size-2 rounded-full bg-accent-red-soft" />
            INTERACTIVE CASE ROOM · CLICK OBJECTS TO EXPLORE
          </span>
        </div>

        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-4 font-mono text-[11px] tracking-[1.4px] text-text-primary sm:gap-7"
        >
          <button
            type="button"
            onClick={onToggleSound}
            className="flex cursor-pointer items-center gap-1.5 border border-border-subtle bg-bg-panel/80 px-3 py-1.5 text-[10px] text-text-secondary transition-colors hover:border-text-primary hover:text-text-primary"
          >
            {soundEnabled ? (
              <Volume2 className="size-3.5 text-accent-red-soft" />
            ) : (
              <VolumeX className="size-3.5" />
            )}
            <span>{soundEnabled ? "SOUND ON" : "SOUND OFF"}</span>
          </button>
          <button
            type="button"
            onClick={onOpenChapters}
            className="cursor-pointer transition-colors hover:text-accent-red-soft"
          >
            CHAPTERS 08
          </button>
          <Link
            href="/sources"
            className="hidden transition-colors hover:text-accent-red-soft sm:inline"
          >
            SOURCES ↗
          </Link>
        </nav>
      </header>

      {/* Main Spatial Interactive Room Stage */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-8 px-6 py-4 lg:grid-cols-12 lg:px-14">
        {/* Left/Center: Interactive Illustrated Room Canvas */}
        <div className="relative flex flex-col gap-5 lg:col-span-8 xl:col-span-9">
          {/* Title Overlay Header */}
          <div className="flex flex-col gap-2">
            <p className="font-mono text-[11px] tracking-[1.5px] text-accent-red-soft">
              THE PHILHEALTH FILES / 2023 · INTERACTIVE STUDY
            </p>
            <h1 className="font-display text-[54px] leading-[0.88] text-text-primary sm:text-[76px] xl:text-[92px]">
              AFTER THE BREACH:{" "}
              <span className="text-accent-red-soft">THE MEDUSA INCIDENT</span>
            </h1>
            <p className="max-w-xl text-sm leading-relaxed text-text-secondary sm:text-base">
              Step into the room. Hover and click the objects on the desk — the
              boy&apos;s newspaper, the locked monitor, the timeline board, and
              his safety checklist — or scroll down to follow the full story.
            </p>
          </div>

          {/* Interactive Noir Desk & Study Room SVG + Hotspots */}
          <div className="relative aspect-[16/9] w-full overflow-hidden border border-border-subtle bg-[#0b0b0c] shadow-[0_24px_80px_rgba(0,0,0,0.85)]">
            {/* Back Wall Layer (Parallax) */}
            <motion.div
              style={{ x: backLayerX, y: backLayerY }}
              className="pointer-events-none absolute -inset-6"
            >
              <svg
                viewBox="0 0 1200 675"
                className="size-full object-cover"
                aria-hidden="true"
              >
                {/* Dark studio wall + window rain glow */}
                <rect width="1200" height="675" fill="#0c0c0e" />
                <rect
                  x="0"
                  y="475"
                  width="1200"
                  height="200"
                  fill="#141313"
                />
                <line
                  x1="0"
                  y1="475"
                  x2="1200"
                  y2="475"
                  stroke="#343331"
                  strokeWidth="2"
                />

                {/* Night Window (top center-left) */}
                <g opacity="0.75">
                  <rect
                    x="410"
                    y="45"
                    width="240"
                    height="255"
                    fill="#11151d"
                    stroke="#2a2a2e"
                    strokeWidth="6"
                  />
                  <line
                    x1="530"
                    y1="45"
                    x2="530"
                    y2="300"
                    stroke="#2a2a2e"
                    strokeWidth="5"
                  />
                  <line
                    x1="410"
                    y1="175"
                    x2="650"
                    y2="175"
                    stroke="#2a2a2e"
                    strokeWidth="5"
                  />
                  {/* Distant city lights */}
                  <rect x="432" y="210" width="24" height="86" fill="#181e29" />
                  <rect x="466" y="180" width="32" height="116" fill="#1b2230" />
                  <rect x="546" y="195" width="42" height="101" fill="#171d28" />
                  <rect x="598" y="220" width="32" height="76" fill="#151a24" />
                  <circle cx="478" cy="202" r="2" fill="#d5a34a" opacity="0.7" />
                  <circle cx="562" cy="224" r="2" fill="#f1efe9" opacity="0.5" />
                  <circle cx="612" cy="242" r="2" fill="#d5a34a" opacity="0.6" />
                </g>

                {/* Lamp cone light */}
                {lampOn ? (
                  <polygon
                    points="228,312 80,620 510,620 300,312"
                    fill="url(#lampGlow)"
                  />
                ) : null}

                <defs>
                  <linearGradient
                    id="lampGlow"
                    x1="0.5"
                    y1="0"
                    x2="0.5"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#d5a34a" stopOpacity="0.24" />
                    <stop offset="100%" stopColor="#d5a34a" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>
            </motion.div>

            {/* Interactive Midground Objects Layer (Parallax) */}
            <motion.div
              style={{ x: midLayerX, y: midLayerY }}
              className="absolute inset-0"
            >
              {/* 1. WALL CORKBOARD — TIMELINE */}
              <motion.button
                type="button"
                onMouseEnter={() => handleHover("timeline")}
                onMouseLeave={() => handleHover(null)}
                onClick={() => handleClick("timeline")}
                whileHover={{ scale: 1.03, y: -3 }}
                whileTap={{ scale: 0.98 }}
                aria-label="Inspect Timeline Corkboard"
                className="group absolute top-[11%] left-[5%] h-[39%] w-[26%] cursor-pointer border border-border-subtle bg-[#161311] p-2.5 text-left shadow-lg transition-colors hover:border-accent-red-soft sm:p-3.5"
              >
                <div className="flex items-center justify-between font-mono text-[8px] tracking-[1.2px] text-accent-red-soft sm:text-[10px]">
                  <span className="flex items-center gap-1">
                    <CalendarClock className="size-3" /> TIMELINE BOARD
                  </span>
                  {discoveredClues.timeline ? (
                    <Check className="size-3 text-evidence-gold" />
                  ) : null}
                </div>
                <div className="mt-2 grid grid-cols-2 gap-1.5 sm:mt-3 sm:gap-2">
                  {["22 SEP", "25 SEP", "02 OCT", "06 OCT"].map((date) => (
                    <div
                      key={date}
                      className="border border-border-subtle/80 bg-[#1f1c19] px-1.5 py-1 font-mono text-[8px] text-text-primary group-hover:border-accent-red/60 sm:px-2 sm:py-1.5 sm:text-[9px]"
                    >
                      <span className="block size-1.5 rounded-full bg-accent-red" />
                      <span className="mt-1 block">{date}</span>
                    </div>
                  ))}
                </div>
              </motion.button>

              {/* Interactive Desk Lamp Toggle */}
              <button
                type="button"
                onClick={() => {
                  playUiSound("hover", soundEnabled);
                  setLampOn((prev) => !prev);
                }}
                aria-label="Toggle desk lamp light"
                title="Toggle desk lamp"
                className="absolute top-[41%] left-[12%] z-10 flex cursor-pointer flex-col items-center opacity-85 transition-opacity hover:opacity-100"
              >
                <span
                  className={`h-5 w-10 rounded-t-full border border-border-muted transition-colors ${
                    lampOn
                      ? "bg-[#d5a34a]/80 shadow-[0_6px_28px_rgba(213,163,74,0.65)]"
                      : "bg-[#262523]"
                  }`}
                />
                <span className="h-10 w-1 bg-border-muted" />
                <span className="h-1.5 w-8 bg-border-subtle" />
              </button>

              {/* 2. THE BOY HOLDING THE MEDUSA NEWSPAPER (Centerpiece!) */}
              <motion.button
                type="button"
                onMouseEnter={() => handleHover("newspaper")}
                onMouseLeave={() => handleHover(null)}
                onClick={() => handleClick("newspaper")}
                whileHover={{ scale: 1.04, y: -4 }}
                whileTap={{ scale: 0.98 }}
                aria-label="Read the boy's newspaper about the Medusa attack"
                className="group absolute bottom-[6%] left-[21%] z-10 flex h-[54%] w-[30%] cursor-pointer flex-col items-center justify-end text-left"
              >
                {/* Illustrated Silhouette of the Boy + Glowing Broadsheet */}
                <div className="relative flex size-full flex-col items-center justify-end">
                  {/* Boy's head & shoulders silhouette behind newspaper */}
                  <div className="mb-[-14px] flex flex-col items-center">
                    <div className="size-10 rounded-full border border-border-subtle bg-[#1d1c1b] sm:size-14" />
                    <div className="mt-1 h-7 w-24 rounded-t-2xl border-x border-t border-border-subtle bg-[#171615] sm:h-10 sm:w-32" />
                  </div>

                  {/* Open Broadsheet Newspaper */}
                  <div className="relative w-full border border-border-muted bg-[#ece8df] p-2.5 text-[#111] shadow-[0_14px_34px_rgba(0,0,0,0.75)] transition-transform duration-300 group-hover:-rotate-1 sm:p-3.5">
                    <div className="flex items-center justify-between border-b border-[#111]/30 pb-1 font-mono text-[7px] font-medium tracking-[1px] text-[#b3262d] sm:text-[9px]">
                      <span className="flex items-center gap-1">
                        <Newspaper className="size-3" /> THE DAILY RECORD
                      </span>
                      <span>SEP 2023</span>
                    </div>
                    <p className="mt-1 font-display text-[17px] leading-[0.9] tracking-wide text-[#111] sm:text-[24px]">
                      MEDUSA BREACH HITS PHILHEALTH
                    </p>
                    <div className="mt-1.5 grid grid-cols-2 gap-1.5">
                      <div className="space-y-1">
                        <div className="h-1 w-full bg-[#111]/30" />
                        <div className="h-1 w-5/6 bg-[#111]/25" />
                        <div className="h-1 w-4/6 bg-[#111]/20" />
                      </div>
                      <div className="border-l border-[#b3262d] pl-1.5 font-mono text-[7px] leading-tight text-[#111]/80 sm:text-[8px]">
                        CLICK TO OPEN NEWS CLIPPINGS →
                      </div>
                    </div>
                  </div>
                </div>
              </motion.button>

              {/* 3. GLOWING DESKTOP MONITOR — MEDUSA RANSOMWARE TERMINAL */}
              <motion.button
                type="button"
                onMouseEnter={() => handleHover("medusa")}
                onMouseLeave={() => handleHover(null)}
                onClick={() => handleClick("medusa")}
                whileHover={{ scale: 1.03, y: -3 }}
                whileTap={{ scale: 0.98 }}
                aria-label="Inspect Medusa Ransomware Monitor"
                className="group absolute top-[20%] right-[19%] h-[42%] w-[28%] cursor-pointer text-left"
              >
                <div className="flex size-full flex-col justify-between border-2 border-border-subtle bg-[#120b0c] p-3 shadow-[0_0_40px_rgba(179,38,45,0.22)] transition-colors group-hover:border-accent-red-soft sm:p-4">
                  <div className="flex items-center justify-between font-mono text-[8px] tracking-[1.2px] text-accent-red-soft sm:text-[10px]">
                    <span className="flex items-center gap-1.5">
                      <Monitor className="size-3" /> MEDUSA TERMINAL
                    </span>
                    {discoveredClues.medusa ? (
                      <Check className="size-3 text-evidence-gold" />
                    ) : null}
                  </div>
                  <div className="my-auto flex flex-col gap-1">
                    <p className="font-display text-[20px] leading-none text-text-primary sm:text-[28px]">
                      FILES LOCKED.
                    </p>
                    <p className="font-mono text-[8px] text-text-secondary sm:text-[10px]">
                      CLICK TO SIMULATE DOUBLE THREAT →
                    </p>
                  </div>
                  <div className="h-1 w-full overflow-hidden bg-border-subtle">
                    <div className="h-full w-2/3 bg-accent-red transition-all duration-500 group-hover:w-full" />
                  </div>
                </div>
                {/* Monitor stand */}
                <div className="mx-auto h-4 w-8 bg-border-subtle" />
                <div className="mx-auto h-1.5 w-20 bg-border-muted" />
              </motion.button>

              {/* 4. REDACTED RISK BINDER ON DESK */}
              <motion.button
                type="button"
                onMouseEnter={() => handleHover("risks")}
                onMouseLeave={() => handleHover(null)}
                onClick={() => handleClick("risks")}
                whileHover={{ scale: 1.05, rotate: -1 }}
                whileTap={{ scale: 0.98 }}
                aria-label="Open Redacted Risk Binder"
                className="group absolute right-[24%] bottom-[7%] flex w-[21%] cursor-pointer flex-col gap-1.5 border border-border-subtle bg-[#1d1916] px-3 py-2.5 text-left shadow-xl transition-colors hover:border-evidence-gold sm:px-4 sm:py-3"
              >
                <div className="flex items-center justify-between font-mono text-[8px] tracking-[1.1px] text-evidence-gold sm:text-[9px]">
                  <span className="flex items-center gap-1">
                    <FolderLock className="size-3" /> RISK BINDER
                  </span>
                  {discoveredClues.risks ? <Check className="size-3" /> : null}
                </div>
                <p className="font-display text-[16px] leading-none text-text-primary sm:text-[21px]">
                  EXPOSED DATA RISKS
                </p>
                <p className="font-mono text-[7px] text-text-secondary sm:text-[8px]">
                  NO LEAKED RECORDS
                </p>
              </motion.button>

              {/* 5. SAFETY NOTEBOOK + 2FA PHONE (Far Right) */}
              <motion.button
                type="button"
                onMouseEnter={() => handleHover("safety")}
                onMouseLeave={() => handleHover(null)}
                onClick={() => handleClick("safety")}
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.98 }}
                aria-label="Open Safety Checklist and 3-Question Challenge"
                className="group absolute right-[4%] bottom-[11%] flex w-[17%] cursor-pointer flex-col gap-1.5 border border-accent-red/60 bg-bg-tint-crimson px-3 py-3 text-left shadow-xl transition-colors hover:border-accent-red-soft sm:px-3.5 sm:py-3.5"
              >
                <div className="flex items-center justify-between font-mono text-[8px] tracking-[1.1px] text-accent-red-soft sm:text-[9px]">
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="size-3" /> STAY SAFE
                  </span>
                  {discoveredClues.safety ? (
                    <Check className="size-3 text-evidence-gold" />
                  ) : null}
                </div>
                <p className="font-display text-[16px] leading-none text-text-primary sm:text-[20px]">
                  3-QUESTION QUIZ
                </p>
                <p className="font-mono text-[7px] text-text-secondary sm:text-[8px]">
                  TEST INSTINCTS →
                </p>
              </motion.button>
            </motion.div>

            {/* Bottom status tooltip inside room */}
            <div className="pointer-events-none absolute right-4 bottom-3 left-4 z-20 flex items-center justify-between font-mono text-[10px] tracking-[1.3px] text-text-secondary">
              <span>
                {hoveredClue
                  ? `INSPECTING: ${CLUE_LOG.find((c) => c.id === hoveredClue)?.label.toUpperCase()}`
                  : "MOVE CURSOR TO EXPLORE · CLICK ANY OBJECT TO INSPECT"}
              </span>
              <span className="hidden sm:inline">
                ILLUSTRATIVE INTERACTIVE SCENE
              </span>
            </div>
          </div>
        </div>

        {/* Right: woolab.art-inspired Live Investigation Log (To-Do Checklist) */}
        <aside className="flex flex-col justify-between gap-5 border border-border-subtle bg-bg-panel/95 p-6 lg:col-span-4 xl:col-span-3">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-border-subtle pb-3 font-mono text-[11px] tracking-[1.3px]">
              <span className="text-accent-red-soft">CASE LOG</span>
              <span className="text-evidence-gold">
                0{discoveredCount} / 0{CLUE_LOG.length} EXAMINED
              </span>
            </div>

            <p className="text-xs leading-relaxed text-text-secondary">
              Click each object in the room — or select an item below — to
              uncover the full story of the Medusa breach.
            </p>

            <ul className="flex flex-col gap-2.5">
              {CLUE_LOG.map((item) => {
                const done = Boolean(discoveredClues[item.id]);
                const isHovered = hoveredClue === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onMouseEnter={() => handleHover(item.id)}
                      onMouseLeave={() => handleHover(null)}
                      onClick={() => handleClick(item.id)}
                      className={`flex w-full cursor-pointer items-start gap-3 border px-3.5 py-3 text-left transition-colors ${
                        isHovered
                          ? "border-accent-red-soft bg-bg-elevated"
                          : done
                            ? "border-evidence-gold/40 bg-bg-secondary/70"
                            : "border-border-subtle bg-bg-primary/60 hover:border-border-muted"
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex size-4 shrink-0 items-center justify-center border ${
                          done
                            ? "border-evidence-gold bg-evidence-gold text-bg-primary"
                            : "border-border-muted"
                        }`}
                      >
                        {done ? <Check className="size-3" /> : null}
                      </span>
                      <span className="flex flex-col gap-0.5">
                        <span
                          className={`text-xs font-medium ${
                            done
                              ? "text-text-secondary line-through"
                              : "text-text-primary"
                          }`}
                        >
                          {item.label}
                        </span>
                        <span className="font-mono text-[10px] text-text-secondary">
                          {item.hint}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <button
            type="button"
            onClick={onScrollToStory}
            className="flex w-full cursor-pointer items-center justify-between bg-accent-red px-5 py-4 font-mono text-[11px] tracking-[1.3px] text-text-primary transition-colors hover:bg-[#991f25]"
          >
            <span>SCROLL INTO THE STORY</span>
            <ChevronDown className="size-4" />
          </button>
        </aside>
      </div>
    </section>
  );
}
