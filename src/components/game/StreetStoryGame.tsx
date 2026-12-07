"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX, Newspaper } from "lucide-react";
import { BoySprite, type BoyPose } from "@/components/game/BoySprite";
import { InteractiveBroadsheet } from "@/components/game/InteractiveBroadsheet";
import { playUiSound } from "@/lib/sound";

export function StreetStoryGame() {
  const [progress, setProgress] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const [facingLeft, setFacingLeft] = useState(false);
  const [newspaperOpen, setNewspaperOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const lastProgressRef = useRef(0);
  const stopTimerRef = useRef<number | null>(null);
  const autoOpenedRef = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) return;

      const next = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      const delta = next - lastProgressRef.current;

      if (Math.abs(delta) > 0.0005) {
        setFacingLeft(delta < 0);
        setIsScrolling(true);
        if (stopTimerRef.current) window.clearTimeout(stopTimerRef.current);
        stopTimerRef.current = window.setTimeout(() => {
          setIsScrolling(false);
        }, 140);
      }

      lastProgressRef.current = next;
      setProgress(next);

      // Automatically unfold the newspaper once the boy picks it up
      if (next >= 0.84 && !autoOpenedRef.current) {
        autoOpenedRef.current = true;
        playUiSound("paper", soundEnabled);
        setNewspaperOpen(true);
      } else if (next < 0.74) {
        autoOpenedRef.current = false;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (stopTimerRef.current) window.clearTimeout(stopTimerRef.current);
    };
  }, [soundEnabled]);

  const handleFoldNewspaper = () => {
    setNewspaperOpen(false);
    // Step back slightly beside the newsstand so the user can keep exploring or re-open
    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({
      top: maxScroll * 0.62,
      behavior: "smooth",
    });
  };

  const handleOpenNewspaperDirectly = () => {
    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;
    autoOpenedRef.current = true;
    playUiSound("paper", soundEnabled);
    window.scrollTo({
      top: maxScroll * 0.9,
      behavior: "smooth",
    });
    setNewspaperOpen(true);
  };

  // Determine the boy's pose from scroll progress
  const hasReachedStand = progress >= 0.68;
  const isPickingUp = progress >= 0.68 && progress < 0.8;
  const isHoldingPaper = progress >= 0.8 || newspaperOpen;

  const boyPose: BoyPose = isHoldingPaper
    ? "holding"
    : isPickingUp
      ? "picking"
      : isScrolling
        ? "walking"
        : "idle";

  // Walk cycle phase driven smoothly by scroll distance before reaching the stand
  const walkProgress = Math.min(progress, 0.68);
  const walkPhase = walkProgress * 46;

  // Parallax offsets (percentage of viewport width)
  const skylineOffset = -walkProgress * 22;
  const streetOffset = -walkProgress * 95;
  const standLeftPercent = 108 - walkProgress * 100; // lands at ~40% right in front of the boy

  // Boy stays anchored around 28% from left (entering smoothly at start)
  const boyLeftPercent = 14 + Math.min(progress * 26, 15);

  return (
    <div className="relative bg-[#07080d]">
      {/* Invisible tall scroll track that powers the entire 2D walk & pickup */}
      <div className="h-[460vh] w-full" aria-hidden="true" />

      {/* Fixed 100vw x 100vh Full-Bleed 2D Game World (ZERO Navbar / ZERO Webpage Chrome) */}
      <main
        aria-label="After the Breach interactive street story"
        className="fixed inset-0 z-10 overflow-hidden bg-[#07080d] select-none"
      >
        {/* Subtle film grain */}
        <div
          aria-hidden="true"
          className="film-grain pointer-events-none absolute inset-0 z-30 opacity-40"
        />

        {/* Whisper-quiet corner sound toggle (the ONLY floating control) */}
        <button
          type="button"
          onClick={() => setSoundEnabled((s) => !s)}
          aria-label={soundEnabled ? "Mute sound effects" : "Enable sound effects"}
          className="fixed top-5 right-5 z-30 flex size-10 cursor-pointer items-center justify-center rounded-full border border-border-subtle/70 bg-bg-primary/65 text-text-secondary backdrop-blur-sm transition-colors hover:border-text-primary hover:text-text-primary"
        >
          {soundEnabled ? (
            <Volume2 className="size-4 text-accent-red-soft" />
          ) : (
            <VolumeX className="size-4" />
          )}
        </button>

        {/* LAYER 1: TWILIGHT SKY, MOON & DISTANT MANILA SKYLINE */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #07080d 0%, #10121b 42%, #1a1518 72%, #0c0b0c 100%)",
          }}
        >
          {/* Crescent Moon */}
          <div className="absolute top-[11%] right-[16%] size-14 rounded-full bg-[#f1efe9]/85 shadow-[0_0_55px_rgba(241,239,233,0.28)]">
            <div className="absolute -top-1 -right-2 size-13 rounded-full bg-[#090b12]" />
          </div>

          {/* Faint Atmospheric Sky Title (fades out as boy starts walking) */}
          <div
            className="absolute top-[13%] left-[8%] transition-opacity duration-500"
            style={{ opacity: Math.max(0, 1 - progress * 4.2) }}
          >
            <p className="font-mono text-[10px] tracking-[2px] text-accent-red-soft">
              22 SEPTEMBER 2023
            </p>
            <h1 className="mt-1 font-display text-[56px] leading-[0.86] text-text-primary/90 sm:text-[88px]">
              AFTER THE BREACH
            </h1>
          </div>

          {/* Distant Skyline Silhouette (Slow Parallax) */}
          <div
            className="absolute right-0 bottom-[26%] left-0 h-[34%] w-[150%] will-change-transform"
            style={{ transform: `translate3d(${skylineOffset}%, 0, 0)` }}
          >
            <svg
              viewBox="0 0 1800 300"
              preserveAspectRatio="none"
              className="size-full"
            >
              <path
                d="M0,300 L0,170 L80,170 L80,115 L155,115 L155,180 L230,180 L230,85 L310,85 L310,160 L390,160 L390,125 L480,125 L480,190 L570,190 L570,70 L665,70 L665,155 L760,155 L760,110 L850,110 L850,185 L950,185 L950,95 L1050,95 L1050,165 L1160,165 L1160,120 L1270,120 L1270,180 L1380,180 L1380,80 L1490,80 L1490,150 L1620,150 L1620,110 L1800,110 L1800,300 Z"
                fill="#0e0f15"
              />
              {/* Tiny distant warm windows */}
              {[
                [105, 140],
                [122, 140],
                [255, 110],
                [275, 132],
                [600, 102],
                [620, 125],
                [790, 138],
                [980, 125],
                [1010, 145],
                [1415, 112],
                [1440, 135],
              ].map(([wx, wy], i) => (
                <rect
                  key={i}
                  x={wx}
                  y={wy}
                  width="8"
                  height="11"
                  fill={i % 3 === 0 ? "#d5a34a" : "#f1efe9"}
                  opacity="0.35"
                />
              ))}
            </svg>
          </div>
        </div>

        {/* LAYER 2: MIDGROUND STREETLAMPS, POWERLINES & BUILDINGS */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-[18%] left-0 h-[56%] w-[240%] will-change-transform"
          style={{ transform: `translate3d(${streetOffset}%, 0, 0)` }}
        >
          <svg
            viewBox="0 0 2880 500"
            preserveAspectRatio="none"
            className="size-full"
          >
            {/* Midground dark street buildings */}
            <rect x="60" y="180" width="290" height="320" fill="#131215" />
            <rect x="390" y="130" width="320" height="370" fill="#101013" />
            <rect x="780" y="200" width="340" height="300" fill="#141316" />
            <rect x="1180" y="140" width="360" height="360" fill="#111014" />
            <rect x="1620" y="175" width="340" height="325" fill="#131215" />
            <rect x="2040" y="125" width="380" height="375" fill="#101013" />

            {/* Overhead street powerlines */}
            <path
              d="M0,115 Q360,155 720,115 T1440,115 T2160,115 T2880,115"
              fill="none"
              stroke="#2a292d"
              strokeWidth="2"
            />
            <path
              d="M0,130 Q360,175 720,130 T1440,130 T2160,130 T2880,130"
              fill="none"
              stroke="#222126"
              strokeWidth="1.5"
            />

            {/* Streetlamps casting warm tungsten cones */}
            {[320, 960, 1600, 2240].map((lx) => (
              <g key={lx}>
                <polygon
                  points={`${lx - 18},112 ${lx - 160},500 ${lx + 160},500 ${lx + 18},112`}
                  fill="url(#streetLampGlow)"
                />
                <rect x={lx - 4} y="105" width="8" height="395" fill="#232225" />
                <rect
                  x={lx - 22}
                  y="102"
                  width="44"
                  height="8"
                  rx="3"
                  fill="#343331"
                />
                <ellipse cx={lx} cy="112" rx="14" ry="4" fill="#f5d58c" />
              </g>
            ))}

            <defs>
              <linearGradient id="streetLampGlow" x1="0.5" y1="0" x2="0.5" y2="1">
                <stop offset="0%" stopColor="#d5a34a" stopOpacity="0.24" />
                <stop offset="70%" stopColor="#d5a34a" stopOpacity="0.06" />
                <stop offset="100%" stopColor="#d5a34a" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* LAYER 3: FOREGROUND SIDEWALK & CURB */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 left-0 h-[21%] border-t-2 border-[#2d2b2a] bg-[#121112]"
        >
          {/* Subtle puddle reflection */}
          <div
            className="absolute top-[28%] left-[36%] h-6 w-44 rounded-full blur-md"
            style={{
              background:
                "radial-gradient(circle, rgba(179,38,45,0.28) 0%, rgba(213,163,74,0.12) 55%, transparent 100%)",
            }}
          />
        </div>

        {/* LAYER 4: INTERACTIVE STREET NEWSSTAND + GLOWING NEWSPAPER */}
        <div
          className="absolute bottom-[17%] z-20 will-change-transform"
          style={{ left: `${standLeftPercent}%` }}
        >
          <div className="relative flex flex-col items-center">
            {/* Warm spotlight over the newsstand */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 h-44 w-56 rounded-full blur-2xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(213,163,74,0.28) 0%, rgba(179,38,45,0.12) 50%, transparent 75%)",
              }}
            />

            {/* Clickable Newsstand & Folded Newspaper */}
            <button
              type="button"
              onClick={handleOpenNewspaperDirectly}
              aria-label="Pick up and read The Public Record newspaper"
              className="group relative flex cursor-pointer flex-col items-center"
            >
              {/* Floating minimal diegetic prompt when nearby */}
              {!isHoldingPaper ? (
                <span className="mb-3 inline-flex items-center gap-1.5 border border-accent-red/70 bg-bg-primary/90 px-3 py-1 font-mono text-[10px] tracking-[1.3px] text-text-primary shadow-lg transition-transform group-hover:-translate-y-1">
                  <Newspaper className="size-3 text-accent-red-soft" />
                  <span>
                    {hasReachedStand ? "OPENING PAPER..." : "PICK UP NEWSPAPER"}
                  </span>
                </span>
              ) : null}

              {/* Wooden / Iron Street Newsstand SVG */}
              <svg
                viewBox="0 0 190 190"
                className="h-[155px] w-[155px] sm:h-[190px] sm:w-[190px]"
              >
                {/* Awning */}
                <path
                  d="M 10 42 L 180 42 L 168 18 L 22 18 Z"
                  fill="#b3262d"
                  stroke="#141312"
                  strokeWidth="2"
                />
                <text
                  x="95"
                  y="35"
                  textAnchor="middle"
                  fill="#f1efe9"
                  fontSize="11"
                  fontFamily="monospace"
                  letterSpacing="2"
                >
                  DYARYO · NEWS
                </text>

                {/* Support posts */}
                <rect x="24" y="42" width="8" height="140" fill="#292624" />
                <rect x="158" y="42" width="8" height="140" fill="#292624" />

                {/* Counter body */}
                <rect
                  x="16"
                  y="112"
                  width="158"
                  height="72"
                  fill="#1c1917"
                  stroke="#343331"
                  strokeWidth="2"
                />
                <rect x="12" y="106" width="166" height="10" fill="#2f2b28" />

                {/* Stack of newspapers on counter (top one disappears once boy picks it up!) */}
                <rect
                  x="44"
                  y="98"
                  width="46"
                  height="8"
                  fill="#d5cfc2"
                  stroke="#141312"
                  strokeWidth="1"
                />
                {!isHoldingPaper ? (
                  <g className="transition-transform duration-300 group-hover:-translate-y-1">
                    <rect
                      x="42"
                      y="88"
                      width="50"
                      height="10"
                      fill="#ece7dc"
                      stroke="#b3262d"
                      strokeWidth="1.8"
                    />
                    <rect x="48" y="91" width="24" height="3" fill="#b3262d" />
                  </g>
                ) : null}

                {/* Side display rack */}
                <rect
                  x="110"
                  y="74"
                  width="36"
                  height="32"
                  fill="#23201e"
                  stroke="#3b3835"
                  strokeWidth="1.5"
                />
                <rect x="116" y="80" width="24" height="6" fill="#b3262d" />
                <rect x="116" y="90" width="20" height="3" fill="#a4a29e" />
                <rect x="116" y="96" width="16" height="3" fill="#a4a29e" />
              </svg>
            </button>
          </div>
        </div>

        {/* LAYER 5: THE ANIMATED BOY SPRITE */}
        <div
          className="pointer-events-none absolute bottom-[16%] z-20 will-change-transform"
          style={{ left: `${boyLeftPercent}%` }}
        >
          <BoySprite
            walkPhase={walkPhase}
            pose={boyPose}
            facingLeft={facingLeft}
            className="h-[175px] w-[132px] sm:h-[225px] sm:w-[170px]"
          />
        </div>

        {/* Minimal Diegetic Scroll Cue (fades out once walking starts) */}
        <div
          className="pointer-events-none fixed right-0 bottom-6 left-0 z-30 flex justify-center transition-opacity duration-500"
          style={{ opacity: progress < 0.08 ? 1 : 0 }}
        >
          <div className="flex items-center gap-3 border border-border-subtle/70 bg-bg-primary/75 px-4 py-2 font-mono text-[11px] tracking-[1.6px] text-text-primary backdrop-blur-sm">
            <span className="animate-pulse-dot size-2 rounded-full bg-accent-red-soft" />
            <span>SCROLL TO WALK</span>
            <span aria-hidden="true">→</span>
          </div>
        </div>

        {/* Subtle bottom-left reopen chip if user folded paper while standing at newsstand */}
        {!newspaperOpen && hasReachedStand ? (
          <div className="fixed right-0 bottom-6 left-0 z-30 flex justify-center">
            <button
              type="button"
              onClick={handleOpenNewspaperDirectly}
              className="flex cursor-pointer items-center gap-2 bg-accent-red px-5 py-3 font-mono text-[11px] tracking-[1.4px] text-text-primary shadow-xl transition-colors hover:bg-[#991f25]"
            >
              <Newspaper className="size-4" />
              <span>OPEN THE NEWSPAPER</span>
            </button>
          </div>
        ) : null}
      </main>

      {/* Full-Screen Interactive Multi-Page Broadsheet Newspaper */}
      <InteractiveBroadsheet
        open={newspaperOpen}
        soundEnabled={soundEnabled}
        onFoldPaper={handleFoldNewspaper}
      />
    </div>
  );
}
