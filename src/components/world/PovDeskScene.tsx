"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Newspaper, Monitor, ShieldCheck } from "lucide-react";
import { playUiSound } from "@/lib/sound";
import { PROTECTION_TIPS } from "@/components/world/PcBrowserModal";

type PovDeskSceneProps = {
  isNight: boolean;
  soundEnabled: boolean;
  checkedTipsCount: number;
  onOpenNewspaper: () => void;
  onOpenPcBrowser: () => void;
};

export function PovDeskScene({
  isNight,
  soundEnabled,
  checkedTipsCount,
  onOpenNewspaper,
  onOpenPcBrowser,
}: PovDeskSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [lampOn, setLampOn] = useState(true);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [mugToast, setMugToast] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 80, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 80, damping: 20 });

  const deskX = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const deskY = useTransform(smoothY, [-0.5, 0.5], [8, -8]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <motion.div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex h-screen w-screen flex-col items-center justify-center overflow-hidden bg-[#181b28] select-none"
    >
      {/* Room Wall Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-colors duration-700"
        style={{
          background: isNight
            ? "linear-gradient(180deg, #161b2c 0%, #1d2236 62%, #131520 100%)"
            : "linear-gradient(180deg, #3c4863 0%, #4e5a74 62%, #293042 100%)",
        }}
      />

      {/* Warm Desk Lamp Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: lampOn ? 1 : 0.15,
          background:
            "radial-gradient(circle at 26% 54%, rgba(246, 206, 110, 0.25) 0%, rgba(246, 206, 110, 0.05) 38%, rgba(12, 14, 22, 0.55) 80%)",
        }}
      />

      {/* First-Person POV Illustrated Desk Canvas (with subtle mouse parallax) */}
      <motion.div
        style={{ x: deskX, y: deskY }}
        className="relative z-10 flex w-full max-w-[1180px] flex-1 items-center justify-center px-3 sm:px-6"
      >
        <div className="relative w-full">
          {/* Playful Mug Toast */}
          {mugToast ? (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="pointer-events-none absolute right-[10%] bottom-[38%] z-30 rounded-xl border-2 border-[#111218] bg-[#f4f0e6] px-3.5 py-2 font-mono text-[11px] font-medium text-[#111218] shadow-lg"
            >
              Sip slow. Pause before you click any urgent link.
            </motion.div>
          ) : null}

          <svg
            viewBox="0 0 1120 640"
            className="block h-auto w-full drop-shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
            role="img"
            aria-label="First-person POV study desk with interactive newspaper, PC monitor, desk lamp, sticky notes, and mug"
          >
            {/* WINDOW BEHIND THE DESK */}
            <g stroke="#111218" strokeWidth="4" strokeLinejoin="round">
              <rect
                x="110"
                y="34"
                width="900"
                height="265"
                rx="6"
                fill={isNight ? "#0d1633" : "#6f95c2"}
              />
              {/* Stars in night window */}
              {isNight ? (
                <g stroke="none" fill="#f1efe9" opacity="0.8">
                  <circle cx="190" cy="88" r="2.2" />
                  <circle cx="320" cy="115" r="1.8" />
                  <circle cx="480" cy="72" r="2.4" />
                  <circle cx="670" cy="94" r="1.8" />
                  <circle cx="840" cy="82" r="2.5" />
                  <circle cx="920" cy="130" r="2" />
                  {/* Crescent moon */}
                  <circle cx="885" cy="100" r="20" fill="#f6d573" />
                  <circle cx="894" cy="95" r="18" fill="#0d1633" />
                </g>
              ) : null}
              {/* Window mullions */}
              <line x1="410" y1="34" x2="410" y2="299" stroke="#2c3347" strokeWidth="8" />
              <line x1="710" y1="34" x2="710" y2="299" stroke="#2c3347" strokeWidth="8" />
              <line x1="110" y1="175" x2="1010" y2="175" stroke="#2c3347" strokeWidth="8" />
              {/* Outer window frame */}
              <rect
                x="110"
                y="34"
                width="900"
                height="265"
                rx="6"
                fill="none"
                stroke="#111218"
                strokeWidth="5"
              />
            </g>

            {/* WOODEN DESK SURFACE (First-Person POV Trapezoid) */}
            <g stroke="#111218" strokeWidth="4.5" strokeLinejoin="round">
              <polygon
                points="30,382 1090,382 1120,636 0,636"
                fill="#7a5438"
              />
              {/* Warm lamp reflection pool on desk */}
              {lampOn ? (
                <ellipse
                  cx="300"
                  cy="495"
                  rx="240"
                  ry="85"
                  fill="#f6d573"
                  opacity="0.16"
                  stroke="none"
                />
              ) : null}
              {/* Subtle wood grain lines */}
              <line x1="70" y1="435" x2="1050" y2="435" stroke="#63422a" strokeWidth="2.5" />
              <line x1="40" y1="530" x2="1080" y2="530" stroke="#63422a" strokeWidth="2.5" />
            </g>

            {/* 1. CLICKABLE DESK LAMP (Far Left) */}
            <g
              onClick={() => {
                playUiSound("hover", soundEnabled);
                setLampOn((v) => !v);
              }}
              onMouseEnter={() => setHoveredItem("Toggle Desk Lamp")}
              onMouseLeave={() => setHoveredItem(null)}
              className="cursor-pointer"
              stroke="#111218"
              strokeWidth="4"
              strokeLinejoin="round"
            >
              {/* Lamp light cone */}
              {lampOn ? (
                <polygon
                  points="162,276 80,500 310,500 225,276"
                  fill="url(#deskLampCone)"
                  stroke="none"
                />
              ) : null}
              <defs>
                <linearGradient id="deskLampCone" x1="0.5" y1="0" x2="0.5" y2="1">
                  <stop offset="0%" stopColor="#ffe184" stopOpacity="0.48" />
                  <stop offset="100%" stopColor="#ffe184" stopOpacity="0" />
                </linearGradient>
              </defs>
              {/* Base & articulated arm */}
              <ellipse cx="145" cy="436" rx="46" ry="15" fill="#2d3448" />
              <path
                d="M 145 426 L 122 330 L 185 268"
                fill="none"
                stroke="#3d465e"
                strokeWidth="12"
                strokeLinecap="round"
              />
              <path
                d="M 145 426 L 122 330 L 185 268"
                fill="none"
                stroke="#111218"
                strokeWidth="4"
                strokeLinecap="round"
              />
              {/* Lamp Shade */}
              <path
                d="M 152 276 Q 192 224 236 276 Z"
                fill="#46a3bf"
              />
              <ellipse
                cx="194"
                cy="278"
                rx="18"
                ry="7"
                fill={lampOn ? "#fff0a8" : "#4b5263"}
              />
            </g>

            {/* 2. CLICKABLE PC MONITOR (Center — Opens Protection Tips Browser!) */}
            <g
              onClick={() => {
                playUiSound("open", soundEnabled);
                onOpenPcBrowser();
              }}
              onMouseEnter={() => {
                playUiSound("hover", soundEnabled);
                setHoveredItem("Click PC Monitor — Open Protection Tips Browser");
              }}
              onMouseLeave={() => setHoveredItem(null)}
              className="group cursor-pointer"
              stroke="#111218"
              strokeWidth="4"
              strokeLinejoin="round"
            >
              {/* Monitor Stand */}
              <rect x="526" y="392" width="68" height="44" fill="#2b3040" />
              <rect x="466" y="426" width="188" height="16" rx="5" fill="#3a4156" />

              {/* Monitor Bezel */}
              <rect
                x="356"
                y="148"
                width="408"
                height="252"
                rx="14"
                fill="#282d3d"
                className="transition-transform duration-200"
              />

              {/* Live Glowing Browser Screen Inside Monitor */}
              <rect
                x="374"
                y="166"
                width="372"
                height="214"
                rx="6"
                fill="#121622"
                stroke="#111218"
                strokeWidth="3"
              />

              {/* Mini Browser Top Bar */}
              <rect x="374" y="166" width="372" height="28" rx="4" fill="#1d2233" strokeWidth="2.5" />
              <circle cx="390" cy="180" r="4.5" fill="#df575c" stroke="none" />
              <circle cx="404" cy="180" r="4.5" fill="#d5a34a" stroke="none" />
              <circle cx="418" cy="180" r="4.5" fill="#4ea86d" stroke="none" />
              <rect x="436" y="173" width="220" height="14" rx="4" fill="#0d1018" stroke="none" />
              <text
                x="446"
                y="183"
                fill="#a4a29e"
                stroke="none"
                fontFamily="monospace"
                fontSize="8.5"
              >
                safe.afterthebreach.ph/protect
              </text>

              {/* Mini Browser Content Preview */}
              <rect
                x="392"
                y="208"
                width="336"
                height="62"
                rx="6"
                fill="#1d2233"
                stroke="#b3262d"
                strokeWidth="2"
              />
              <text
                x="408"
                y="232"
                fill="#df575c"
                stroke="none"
                fontFamily="monospace"
                fontSize="10"
              >
                ● CYBER PROTECTION GUIDE
              </text>
              <text
                x="408"
                y="256"
                fill="#f1efe9"
                stroke="none"
                fontFamily="var(--font-bebas-neue), sans-serif"
                fontSize="24"
                letterSpacing="1.5"
              >
                HOW TO STAY SAFE AFTER A BREACH
              </text>

              {/* Mini clickable cards preview */}
              <rect x="392" y="284" width="104" height="78" rx="5" fill="#1a2230" stroke="#343b52" strokeWidth="2" />
              <text x="404" y="308" fill="#4ea86d" stroke="none" fontFamily="monospace" fontSize="9">
                01 MFA
              </text>
              <text x="404" y="328" fill="#f1efe9" stroke="none" fontFamily="monospace" fontSize="8">
                PASSWORDS
              </text>

              <rect x="508" y="284" width="104" height="78" rx="5" fill="#1a2230" stroke="#343b52" strokeWidth="2" />
              <text x="520" y="308" fill="#d5a34a" stroke="none" fontFamily="monospace" fontSize="9">
                02 SCAMS
              </text>
              <text x="520" y="328" fill="#f1efe9" stroke="none" fontFamily="monospace" fontSize="8">
                SPOT FAKE
              </text>

              <rect x="624" y="284" width="104" height="78" rx="5" fill="#261519" stroke="#b3262d" strokeWidth="2" />
              <text x="636" y="308" fill="#df575c" stroke="none" fontFamily="monospace" fontSize="9">
                03 MEDUSA
              </text>
              <text x="636" y="328" fill="#f1efe9" stroke="none" fontFamily="monospace" fontSize="8">
                EXPLAINER
              </text>

              {/* Keyboard sitting in front of monitor */}
              <polygon
                points="426,458 694,458 712,506 408,506"
                fill="#2c3140"
              />
              <line x1="436" y1="472" x2="684" y2="472" stroke="#485068" strokeWidth="4" strokeDasharray="14 6" />
              <line x1="430" y1="488" x2="690" y2="488" stroke="#485068" strokeWidth="4" strokeDasharray="16 6" />
            </g>

            {/* 3. CLICKABLE STICKY NOTE ON MONITOR SIDE (Protection Checklist Progress) */}
            <g
              onClick={() => {
                playUiSound("open", soundEnabled);
                onOpenPcBrowser();
              }}
              onMouseEnter={() => {
                playUiSound("hover", soundEnabled);
                setHoveredItem("Sticky Note — Safety Tips Progress");
              }}
              onMouseLeave={() => setHoveredItem(null)}
              className="cursor-pointer transition-transform duration-200 hover:scale-105"
              style={{ transformOrigin: "792px 270px" }}
              stroke="#111218"
              strokeWidth="3.5"
              strokeLinejoin="round"
            >
              <rect
                x="744"
                y="218"
                width="98"
                height="98"
                transform="rotate(4 792 267)"
                fill="#f5d76e"
              />
              <text
                x="756"
                y="246"
                transform="rotate(4 792 267)"
                fill="#b3262d"
                stroke="none"
                fontFamily="monospace"
                fontSize="10"
                fontWeight="700"
              >
                TO-DO SAFE
              </text>
              <text
                x="756"
                y="272"
                transform="rotate(4 792 267)"
                fill="#111218"
                stroke="none"
                fontFamily="var(--font-bebas-neue), sans-serif"
                fontSize="26"
              >
                {checkedTipsCount} / {PROTECTION_TIPS.length} DONE
              </text>
              <text
                x="756"
                y="296"
                transform="rotate(4 792 267)"
                fill="#111218"
                stroke="none"
                fontFamily="monospace"
                fontSize="8.5"
              >
                CLICK TO OPEN
              </text>
            </g>

            {/* 4. CLICKABLE NEWSPAPER ON LEFT OF DESK (Opens 4-Page Broadsheet!) */}
            <g
              onClick={() => {
                playUiSound("paper", soundEnabled);
                onOpenNewspaper();
              }}
              onMouseEnter={() => {
                playUiSound("hover", soundEnabled);
                setHoveredItem("Click Newspaper — Read The Medusa Attack & Flip Pages");
              }}
              onMouseLeave={() => setHoveredItem(null)}
              className="cursor-pointer transition-transform duration-300 hover:-translate-y-2"
              stroke="#111218"
              strokeWidth="4"
              strokeLinejoin="round"
            >
              {/* Newspaper drop shadow */}
              <polygon
                points="116,466 368,452 384,598 92,612"
                fill="rgba(0,0,0,0.32)"
                stroke="none"
              />
              {/* Folded Broadsheet Newspaper */}
              <polygon
                points="112,456 364,442 380,588 88,602"
                fill="#ece7dc"
              />
              {/* Masthead & Red Banner */}
              <text
                x="130"
                y="482"
                transform="rotate(-3 230 520)"
                fill="#141312"
                stroke="none"
                fontFamily="var(--font-playfair-display), serif"
                fontSize="17"
                fontWeight="700"
              >
                THE PUBLIC RECORD
              </text>
              <rect
                x="126"
                y="490"
                width="216"
                height="24"
                transform="rotate(-3 230 520)"
                fill="#b3262d"
                stroke="none"
              />
              <text
                x="134"
                y="507"
                transform="rotate(-3 230 520)"
                fill="#ece7dc"
                stroke="none"
                fontFamily="var(--font-bebas-neue), sans-serif"
                fontSize="19"
                letterSpacing="1.2"
              >
                MEDUSA ATTACKS PHILHEALTH
              </text>
              {/* Newspaper column lines */}
              <g
                transform="rotate(-3 230 520)"
                stroke="#141312"
                strokeOpacity="0.35"
                strokeWidth="3"
              >
                <line x1="126" y1="530" x2="225" y2="530" />
                <line x1="126" y1="542" x2="215" y2="542" />
                <line x1="126" y1="554" x2="220" y2="554" />
                <line x1="240" y1="530" x2="338" y2="530" />
                <line x1="240" y1="542" x2="328" y2="542" />
                <line x1="240" y1="554" x2="318" y2="554" />
              </g>
              <text
                x="126"
                y="578"
                transform="rotate(-3 230 520)"
                fill="#b3262d"
                stroke="none"
                fontFamily="monospace"
                fontSize="10"
                fontWeight="700"
              >
                CLICK TO UNFOLD (4 PAGES) →
              </text>
            </g>

            {/* 5. CLICKABLE STEAMING COFFEE MUG (Right of Desk) */}
            <g
              onClick={() => {
                playUiSound("check", soundEnabled);
                setMugToast(true);
                window.setTimeout(() => setMugToast(false), 2600);
              }}
              onMouseEnter={() => setHoveredItem("Warm Coffee Mug")}
              onMouseLeave={() => setHoveredItem(null)}
              className="cursor-pointer"
              stroke="#111218"
              strokeWidth="4"
              strokeLinejoin="round"
            >
              {/* Steam wisps */}
              <path
                d="M 885 452 Q 876 436 888 422"
                fill="none"
                stroke="#f4f0e6"
                strokeOpacity="0.5"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M 906 446 Q 915 430 903 416"
                fill="none"
                stroke="#f4f0e6"
                strokeOpacity="0.4"
                strokeWidth="3"
                strokeLinecap="round"
              />
              {/* Mug handle & body */}
              <path
                d="M 936 484 Q 962 484 962 508 Q 962 532 936 532"
                fill="none"
                stroke="#d6cfc2"
                strokeWidth="12"
              />
              <path
                d="M 936 484 Q 962 484 962 508 Q 962 532 936 532"
                fill="none"
                stroke="#111218"
                strokeWidth="4"
              />
              <rect x="862" y="468" width="76" height="82" rx="10" fill="#ece7dc" />
              <ellipse cx="900" cy="472" rx="38" ry="10" fill="#4f3322" />
              {/* Tiny crimson shield emblem on mug */}
              <circle cx="900" cy="512" r="12" fill="#b3262d" strokeWidth="2.5" />
            </g>
          </svg>
        </div>
      </motion.div>

      {/* Bottom Interactive Dock Hints (clean, minimal, clickable shortcuts for mobile & desktop) */}
      <div className="relative z-20 flex flex-wrap items-center justify-center gap-3 px-4 pb-5">
        <button
          type="button"
          onClick={() => {
            playUiSound("paper", soundEnabled);
            onOpenNewspaper();
          }}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#111218] bg-[#ece7dc] px-4 py-2 font-mono text-[11px] font-semibold tracking-[1.2px] text-[#111218] shadow-md transition-transform hover:scale-105"
        >
          <Newspaper className="size-3.5 text-[#b3262d]" />
          <span>READ NEWSPAPER</span>
        </button>

        <button
          type="button"
          onClick={() => {
            playUiSound("open", soundEnabled);
            onOpenPcBrowser();
          }}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#111218] bg-[#b3262d] px-4 py-2 font-mono text-[11px] font-semibold tracking-[1.2px] text-[#f4f0e6] shadow-md transition-transform hover:scale-105"
        >
          <Monitor className="size-3.5" />
          <span>OPEN PC BROWSER (PROTECTION TIPS)</span>
        </button>

        <span className="hidden items-center gap-1.5 rounded-full border border-border-subtle/70 bg-bg-primary/70 px-3.5 py-2 font-mono text-[10px] tracking-[1.2px] text-text-secondary md:inline-flex">
          <ShieldCheck className="size-3.5 text-[#4ea86d]" />
          <span>
            {hoveredItem ??
              `SAFE HABITS CHECKED: ${checkedTipsCount} / ${PROTECTION_TIPS.length}`}
          </span>
        </span>
      </div>
    </motion.div>
  );
}
