"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  Newspaper,
  Monitor,
  Smartphone,
  ShieldCheck,
  Calendar,
} from "lucide-react";
import { playUiSound } from "@/lib/sound";
import { PROTECTION_TIPS } from "@/components/world/PcBrowserModal";

type PovDeskSceneProps = {
  isNight: boolean;
  soundEnabled: boolean;
  checkedTipsCount: number;
  phoneHandled: boolean;
  onOpenNewspaper: () => void;
  onOpenPcBrowser: () => void;
  onOpenPhone: () => void;
  onOpenCalendar: () => void;
};

export function PovDeskScene({
  isNight,
  soundEnabled,
  checkedTipsCount,
  phoneHandled,
  onOpenNewspaper,
  onOpenPcBrowser,
  onOpenPhone,
  onOpenCalendar,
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
      {/* Room Wall Background with subtle vertical wallpaper stripes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-colors duration-700"
        style={{
          background: isNight
            ? "repeating-linear-gradient(90deg, #161b2c 0px, #161b2c 48px, #191f32 48px, #191f32 96px)"
            : "repeating-linear-gradient(90deg, #3c4863 0px, #3c4863 48px, #43506d 48px, #43506d 96px)",
        }}
      />

      {/* Warm Desk Lamp Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: lampOn ? 1 : 0.15,
          background:
            "radial-gradient(circle at 26% 54%, rgba(246, 206, 110, 0.28) 0%, rgba(246, 206, 110, 0.06) 38%, rgba(12, 14, 22, 0.58) 80%)",
        }}
      />

      {/* First-Person POV Illustrated Desk Canvas */}
      <motion.div
        style={{ x: deskX, y: deskY }}
        className="relative z-10 flex w-full max-w-[1200px] flex-1 items-center justify-center px-3 sm:px-6"
      >
        <div className="relative w-full">
          {mugToast ? (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="pointer-events-none absolute right-[8%] bottom-[38%] z-30 rounded-xl border-2 border-[#111218] bg-[#f4f0e6] px-3.5 py-2 font-mono text-[11px] font-medium text-[#111218] shadow-lg"
            >
              Sip slow. Pause before you click any urgent link.
            </motion.div>
          ) : null}

          <svg
            viewBox="0 0 1160 650"
            className="block h-auto w-full drop-shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
            role="img"
            aria-label="Rich first-person POV study desk with newspaper, PC monitor, vibrating smartphone with notification, corkboard, bookshelf, lamp, and mug"
          >
            {/* LEFT WALL CORKBOARD WITH PINNED MEDUSA CASE NOTES */}
            <g stroke="#111218" strokeWidth="3.5" strokeLinejoin="round">
              <rect x="26" y="70" width="168" height="170" rx="4" fill="#8f5c38" />
              <rect x="36" y="80" width="148" height="150" fill="#a8744c" strokeWidth="2.5" />
              {/* Pinned notes */}
              <rect x="48" y="94" width="54" height="44" fill="#ece7dc" strokeWidth="2" />
              <rect x="116" y="102" width="54" height="48" fill="#f5d76e" strokeWidth="2" />
              <rect x="64" y="162" width="66" height="48" fill="#ece7dc" strokeWidth="2" />
              {/* Red investigation string */}
              <line x1="75" y1="98" x2="142" y2="108" stroke="#b3262d" strokeWidth="2.2" />
              <line x1="142" y1="108" x2="96" y2="168" stroke="#b3262d" strokeWidth="2.2" />
              {/* Red pins */}
              <circle cx="75" cy="98" r="3.5" fill="#b3262d" strokeWidth="1.5" />
              <circle cx="142" cy="108" r="3.5" fill="#b3262d" strokeWidth="1.5" />
              <circle cx="96" cy="168" r="3.5" fill="#b3262d" strokeWidth="1.5" />
            </g>

            {/* WINDOW BEHIND THE DESK + COZY CURTAINS */}
            <g stroke="#111218" strokeWidth="4" strokeLinejoin="round">
              <rect
                x="230"
                y="34"
                width="700"
                height="265"
                rx="6"
                fill={isNight ? "#0d1633" : "#6f95c2"}
              />
              {isNight ? (
                <g stroke="none" fill="#f1efe9" opacity="0.85">
                  <circle cx="310" cy="88" r="2.2" />
                  <circle cx="420" cy="115" r="1.8" />
                  <circle cx="560" cy="72" r="2.4" />
                  <circle cx="710" cy="94" r="1.8" />
                  <circle cx="810" cy="82" r="2.5" />
                  <circle cx="845" cy="98" r="20" fill="#f6d573" />
                  <circle cx="854" cy="93" r="18" fill="#0d1633" />
                </g>
              ) : null}
              {/* Distant skyline inside window */}
              <path
                d="M230,299 L230,225 L290,225 L290,195 L350,195 L350,240 L430,240 L430,185 L510,185 L510,235 L620,235 L620,200 L700,200 L700,230 L790,230 L790,190 L860,190 L860,245 L930,245 L930,299 Z"
                fill={isNight ? "#121b38" : "#5a7496"}
                stroke="none"
              />
              {/* Mullions */}
              <line x1="465" y1="34" x2="465" y2="299" stroke="#2c3347" strokeWidth="8" />
              <line x1="695" y1="34" x2="695" y2="299" stroke="#2c3347" strokeWidth="8" />
              <line x1="230" y1="175" x2="930" y2="175" stroke="#2c3347" strokeWidth="8" />
              {/* Curtain Rod + Side Curtains */}
              <line x1="205" y1="26" x2="955" y2="26" stroke="#2f2a27" strokeWidth="7" strokeLinecap="round" />
              <path d="M 218 28 L 288 28 L 266 312 L 210 312 Z" fill="#2e3b5c" />
              <path d="M 872 28 L 942 28 L 950 312 L 894 312 Z" fill="#2e3b5c" />
            </g>

            {/* RIGHT WALL SHELF WITH BOOKS & POTTED PLANT */}
            <g stroke="#111218" strokeWidth="3.5" strokeLinejoin="round">
              {/* Shelf plank */}
              <rect x="970" y="185" width="166" height="14" rx="2" fill="#6d482e" />
              {/* Books on shelf */}
              <rect x="984" y="128" width="22" height="57" fill="#b3262d" />
              <rect x="1008" y="138" width="20" height="47" fill="#2f70a2" />
              <rect x="1030" y="132" width="22" height="53" fill="#c9a54c" />
              {/* Potted plant */}
              <rect x="1076" y="155" width="36" height="30" rx="3" fill="#8f4c36" />
              <circle cx="1094" cy="142" r="16" fill="#2e6b3e" />
              <circle cx="1082" cy="146" r="11" fill="#357a47" />
              <circle cx="1106" cy="145" r="11" fill="#357a47" />

              {/* CLICKABLE Wall Calendar ("SEP 2023") */}
              <g
                onClick={() => {
                  playUiSound("paper", soundEnabled);
                  onOpenCalendar();
                }}
                onMouseEnter={() => {
                  playUiSound("hover", soundEnabled);
                  setHoveredItem("Click Wall Calendar — View Sep–Oct 2023 Incident Dates");
                }}
                onMouseLeave={() => setHoveredItem(null)}
                className="cursor-pointer transition-transform duration-200 hover:scale-105"
                style={{ transformOrigin: "1039px 279px" }}
              >
                <rect x="984" y="226" width="110" height="106" rx="4" fill="#ece7dc" />
                <rect x="984" y="226" width="110" height="28" rx="4" fill="#b3262d" />
                <text
                  x="1039"
                  y="245"
                  textAnchor="middle"
                  fill="#ece7dc"
                  stroke="none"
                  fontFamily="monospace"
                  fontSize="11"
                  fontWeight="700"
                >
                  SEP 2023
                </text>
                <text
                  x="1039"
                  y="298"
                  textAnchor="middle"
                  fill="#141312"
                  stroke="none"
                  fontFamily="var(--font-bebas-neue), sans-serif"
                  fontSize="44"
                >
                  22
                </text>
                <circle cx="1039" cy="285" r="24" fill="none" stroke="#b3262d" strokeWidth="2.5" strokeDasharray="6 3" />
              </g>
            </g>

            {/* WOODEN DESK SURFACE (First-Person POV) */}
            <g stroke="#111218" strokeWidth="4.5" strokeLinejoin="round">
              <polygon
                points="24,382 1136,382 1160,646 0,646"
                fill="#7a5438"
              />
              {/* Desk Mat under Keyboard & Mouse */}
              <polygon
                points="388,438 830,438 854,548 364,548"
                fill="#202430"
                strokeWidth="3.5"
              />
              {lampOn ? (
                <ellipse
                  cx="310"
                  cy="495"
                  rx="240"
                  ry="85"
                  fill="#f6d573"
                  opacity="0.16"
                  stroke="none"
                />
              ) : null}
              <line x1="60" y1="435" x2="1100" y2="435" stroke="#63422a" strokeWidth="2.5" />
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
              {lampOn ? (
                <polygon
                  points="154,276 72,500 302,500 218,276"
                  fill="url(#deskLampCone2)"
                  stroke="none"
                />
              ) : null}
              <defs>
                <linearGradient id="deskLampCone2" x1="0.5" y1="0" x2="0.5" y2="1">
                  <stop offset="0%" stopColor="#ffe184" stopOpacity="0.48" />
                  <stop offset="100%" stopColor="#ffe184" stopOpacity="0" />
                </linearGradient>
              </defs>
              <ellipse cx="135" cy="436" rx="46" ry="15" fill="#2d3448" />
              <path
                d="M 135 426 L 114 330 L 178 268"
                fill="none"
                stroke="#3d465e"
                strokeWidth="12"
                strokeLinecap="round"
              />
              <path
                d="M 135 426 L 114 330 L 178 268"
                fill="none"
                stroke="#111218"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <path d="M 145 276 Q 186 224 230 276 Z" fill="#46a3bf" />
              <ellipse
                cx="188"
                cy="278"
                rx="18"
                ry="7"
                fill={lampOn ? "#fff0a8" : "#4b5263"}
              />
            </g>

            {/* Pen Cup beside Lamp */}
            <g stroke="#111218" strokeWidth="3.5" strokeLinejoin="round">
              <line x1="234" y1="382" x2="226" y2="350" stroke="#b3262d" strokeWidth="6" strokeLinecap="round" />
              <line x1="248" y1="382" x2="254" y2="346" stroke="#f5d76e" strokeWidth="6" strokeLinecap="round" />
              <rect x="220" y="382" width="42" height="46" rx="4" fill="#3a435a" />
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
              <rect x="546" y="392" width="68" height="44" fill="#2b3040" />
              <rect x="486" y="426" width="188" height="16" rx="5" fill="#3a4156" />
              <rect x="376" y="148" width="408" height="252" rx="14" fill="#282d3d" />
              {/* Crisp WHITE Browser Screen Inside Monitor */}
              <rect x="394" y="166" width="372" height="214" rx="6" fill="#ffffff" strokeWidth="3" />

              {/* Mini White Browser Chrome */}
              <rect x="394" y="166" width="372" height="28" rx="4" fill="#e8eaed" strokeWidth="2.5" />
              <circle cx="410" cy="180" r="4.5" fill="#ff5f56" stroke="none" />
              <circle cx="424" cy="180" r="4.5" fill="#ffbd2e" stroke="none" />
              <circle cx="438" cy="180" r="4.5" fill="#27c93f" stroke="none" />
              <rect x="456" y="172" width="230" height="16" rx="8" fill="#ffffff" stroke="#cfd4dc" strokeWidth="1.2" />
              <text x="468" y="183" fill="#5f6368" stroke="none" fontFamily="monospace" fontSize="8">
                safe.afterthebreach.ph
              </text>

              {/* Mini Google-style Search Bar inside White Browser */}
              <text
                x="580"
                y="226"
                textAnchor="middle"
                fill="#1f2937"
                stroke="none"
                fontFamily="var(--font-bebas-neue), sans-serif"
                fontSize="24"
                letterSpacing="1.5"
              >
                SAFEWEB SEARCH
              </text>
              <rect x="444" y="236" width="272" height="28" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
              <text x="462" y="253" fill="#64748b" stroke="none" fontFamily="sans-serif" fontSize="9.5">
                How to avoid phishing &amp; stay safe...
              </text>

              {/* Mini crisp white tip cards */}
              <rect x="412" y="280" width="104" height="82" rx="6" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
              <text x="424" y="304" fill="#b3262d" stroke="none" fontFamily="monospace" fontSize="9" fontWeight="700">01 TIPS</text>
              <text x="424" y="324" fill="#1e293b" stroke="none" fontFamily="sans-serif" fontSize="8.5">Passwords &amp;</text>
              <text x="424" y="338" fill="#1e293b" stroke="none" fontFamily="sans-serif" fontSize="8.5">MFA Setup</text>

              <rect x="528" y="280" width="104" height="82" rx="6" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
              <text x="540" y="304" fill="#b3262d" stroke="none" fontFamily="monospace" fontSize="9" fontWeight="700">02 SCAMS</text>
              <text x="540" y="324" fill="#1e293b" stroke="none" fontFamily="sans-serif" fontSize="8.5">Spot Fake</text>
              <text x="540" y="338" fill="#1e293b" stroke="none" fontFamily="sans-serif" fontSize="8.5">Phishing</text>

              <rect x="644" y="280" width="104" height="82" rx="6" fill="#fef2f2" stroke="#fca5a5" strokeWidth="1.5" />
              <text x="656" y="304" fill="#b3262d" stroke="none" fontFamily="monospace" fontSize="9" fontWeight="700">03 MEDUSA</text>
              <text x="656" y="324" fill="#1e293b" stroke="none" fontFamily="sans-serif" fontSize="8.5">Ransomware</text>
              <text x="656" y="338" fill="#1e293b" stroke="none" fontFamily="sans-serif" fontSize="8.5">Guide</text>

              {/* Keyboard + Mouse */}
              <polygon points="446,460 704,460 722,508 428,508" fill="#2c3140" />
              <line x1="456" y1="474" x2="694" y2="474" stroke="#485068" strokeWidth="4" strokeDasharray="14 6" />
              <line x1="450" y1="490" x2="700" y2="490" stroke="#485068" strokeWidth="4" strokeDasharray="16 6" />
              <ellipse cx="776" cy="488" rx="22" ry="30" fill="#2c3140" />
              <line x1="776" y1="458" x2="776" y2="480" stroke="#111218" strokeWidth="3" />
            </g>

            {/* 3. CLICKABLE STICKY NOTE ON MONITOR SIDE */}
            <g
              onClick={() => {
                playUiSound("open", soundEnabled);
                onOpenPcBrowser();
              }}
              onMouseEnter={() => {
                playUiSound("hover", soundEnabled);
                setHoveredItem("Sticky Note — Protection Tips Checklist");
              }}
              onMouseLeave={() => setHoveredItem(null)}
              className="cursor-pointer"
              stroke="#111218"
              strokeWidth="3.5"
              strokeLinejoin="round"
            >
              <rect x="768" y="218" width="98" height="98" transform="rotate(4 816 267)" fill="#f5d76e" />
              <text x="780" y="246" transform="rotate(4 816 267)" fill="#b3262d" stroke="none" fontFamily="monospace" fontSize="10" fontWeight="700">
                TO-DO SAFE
              </text>
              <text x="780" y="272" transform="rotate(4 816 267)" fill="#111218" stroke="none" fontFamily="var(--font-bebas-neue), sans-serif" fontSize="26">
                {checkedTipsCount} / {PROTECTION_TIPS.length} DONE
              </text>
              <text x="780" y="296" transform="rotate(4 816 267)" fill="#111218" stroke="none" fontFamily="monospace" fontSize="8.5">
                CLICK TO OPEN
              </text>
            </g>

            {/* 4. CLICKABLE NEWSPAPER ON LEFT OF DESK (vintage broadsheet style) */}
            <g
              onClick={() => {
                playUiSound("paper", soundEnabled);
                onOpenNewspaper();
              }}
              onMouseEnter={() => {
                playUiSound("hover", soundEnabled);
                setHoveredItem("Click Newspaper — Unfold The Public Record (4 Pages)");
              }}
              onMouseLeave={() => setHoveredItem(null)}
              className="cursor-pointer transition-transform duration-300 hover:-translate-y-2"
              stroke="#111218"
              strokeWidth="4"
              strokeLinejoin="round"
            >
              <polygon points="104,468 356,454 372,600 80,614" fill="rgba(0,0,0,0.34)" stroke="none" />
              <polygon points="100,458 352,444 368,590 76,604" fill="#e8e2d5" />
              <text
                x="118"
                y="484"
                transform="rotate(-3 220 520)"
                fill="#141312"
                stroke="none"
                fontFamily="var(--font-playfair-display), serif"
                fontSize="17"
                fontWeight="700"
              >
                THE PUBLIC RECORD
              </text>
              <line x1="112" y1="494" x2="332" y2="482" stroke="#141312" strokeWidth="2.5" />
              <rect x="114" y="498" width="214" height="22" transform="rotate(-3 220 520)" fill="#141312" stroke="none" />
              <text
                x="122"
                y="514"
                transform="rotate(-3 220 520)"
                fill="#e8e2d5"
                stroke="none"
                fontFamily="var(--font-bebas-neue), sans-serif"
                fontSize="18"
                letterSpacing="1.2"
              >
                MEDUSA STRIKES PHILHEALTH
              </text>
              <rect x="236" y="528" width="84" height="44" transform="rotate(-3 220 520)" fill="#8c8880" stroke="#141312" strokeWidth="1.5" />
              <g transform="rotate(-3 220 520)" stroke="#141312" strokeOpacity="0.4" strokeWidth="2.5">
                <line x1="116" y1="536" x2="220" y2="536" />
                <line x1="116" y1="548" x2="210" y2="548" />
                <line x1="116" y1="560" x2="216" y2="560" />
              </g>
              <text x="116" y="582" transform="rotate(-3 220 520)" fill="#b3262d" stroke="none" fontFamily="monospace" fontSize="10" fontWeight="700">
                CLICK TO READ PAPER →
              </text>
            </g>

            {/* 5. NEW! CLICKABLE SMARTPHONE WITH PULSING RED NOTIFICATION BADGE */}
            <g
              onClick={() => {
                playUiSound("open", soundEnabled);
                onOpenPhone();
              }}
              onMouseEnter={() => {
                playUiSound("hover", soundEnabled);
                setHoveredItem(
                  phoneHandled
                    ? "Smartphone — Review Phishing SMS Simulation"
                    : "NEW SMS ALERT! Click Phone to Inspect Suspicious Message",
                );
              }}
              onMouseLeave={() => setHoveredItem(null)}
              className="cursor-pointer transition-transform duration-200 hover:-translate-y-2"
              stroke="#111218"
              strokeWidth="4"
              strokeLinejoin="round"
            >
              {/* Phone drop shadow */}
              <rect
                x="874"
                y="452"
                width="82"
                height="132"
                rx="14"
                transform="rotate(8 915 518)"
                fill="rgba(0,0,0,0.35)"
                stroke="none"
              />
              {/* Phone Body */}
              <rect
                x="868"
                y="444"
                width="82"
                height="132"
                rx="14"
                transform="rotate(8 909 510)"
                fill="#1f2330"
              />
              {/* Phone Glowing Screen */}
              <rect
                x="875"
                y="454"
                width="68"
                height="110"
                rx="8"
                transform="rotate(8 909 510)"
                fill={phoneHandled ? "#13241b" : "#251419"}
                strokeWidth="2.5"
              />
              {/* Incoming Message Preview on Phone Screen */}
              <rect
                x="882"
                y="474"
                width="54"
                height="34"
                rx="5"
                transform="rotate(8 909 510)"
                fill="#f4f0e6"
                strokeWidth="2"
              />
              <text
                x="887"
                y="489"
                transform="rotate(8 909 510)"
                fill="#b3262d"
                stroke="none"
                fontFamily="monospace"
                fontSize="8"
                fontWeight="700"
              >
                {phoneHandled ? "SAFE ✓" : "URGENT!"}
              </text>
              <text
                x="887"
                y="501"
                transform="rotate(8 909 510)"
                fill="#111218"
                stroke="none"
                fontFamily="monospace"
                fontSize="7"
              >
                {phoneHandled ? "BLOCKED" : "1 NEW SMS"}
              </text>

              {/* Pulsing Red Notification Badge (or Green Check when handled) */}
              <g className={!phoneHandled ? "animate-pulse-dot" : ""}>
                <circle
                  cx="952"
                  cy="444"
                  r="16"
                  fill={phoneHandled ? "#4ea86d" : "#df575c"}
                  stroke="#111218"
                  strokeWidth="3"
                />
                <text
                  x="952"
                  y="449"
                  textAnchor="middle"
                  fill="#f4f0e6"
                  stroke="none"
                  fontFamily="monospace"
                  fontSize="13"
                  fontWeight="700"
                >
                  {phoneHandled ? "✓" : "1"}
                </text>
              </g>
            </g>

            {/* 6. CLICKABLE STEAMING COFFEE MUG (with continuous rising animated smoke!) */}
            <g
              onClick={() => {
                playUiSound("check", soundEnabled);
                setMugToast(true);
                window.setTimeout(() => setMugToast(false), 2600);
              }}
              onMouseEnter={() => setHoveredItem("Hot Coffee Mug")}
              onMouseLeave={() => setHoveredItem(null)}
              className="cursor-pointer"
              stroke="#111218"
              strokeWidth="4"
              strokeLinejoin="round"
            >
              {/* Animated rising steam/smoke wisps */}
              <path
                d="M 1026 462 Q 1014 442 1028 424 Q 1040 408 1026 392"
                fill="none"
                stroke="#f4f0e6"
                strokeWidth="4"
                strokeLinecap="round"
                className="animate-steam-1"
              />
              <path
                d="M 1044 460 Q 1058 438 1042 420 Q 1030 402 1046 384"
                fill="none"
                stroke="#f4f0e6"
                strokeWidth="4.5"
                strokeLinecap="round"
                className="animate-steam-2"
              />
              <path
                d="M 1062 462 Q 1072 444 1058 428 Q 1048 412 1062 396"
                fill="none"
                stroke="#f4f0e6"
                strokeWidth="3.5"
                strokeLinecap="round"
                className="animate-steam-3"
              />
              <path d="M 1078 488 Q 1102 488 1102 512 Q 1102 536 1078 536" fill="none" stroke="#d6cfc2" strokeWidth="11" />
              <path d="M 1078 488 Q 1102 488 1102 512 Q 1102 536 1078 536" fill="none" stroke="#111218" strokeWidth="4" />
              <rect x="1008" y="472" width="72" height="78" rx="10" fill="#ece7dc" />
              <ellipse cx="1044" cy="476" rx="36" ry="9" fill="#4f3322" />
              <circle cx="1044" cy="514" r="11" fill="#b3262d" strokeWidth="2.5" />
            </g>
          </svg>
        </div>
      </motion.div>

      {/* Bottom Interactive Touch Dock (large 44px+ tap targets for phones & desktop) */}
      <div className="relative z-20 flex flex-wrap items-center justify-center gap-2 px-3 pb-4 sm:gap-2.5 sm:px-4 sm:pb-5">
        <button
          type="button"
          onClick={() => {
            playUiSound("paper", soundEnabled);
            onOpenNewspaper();
          }}
          className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border-2 border-[#111218] bg-[#e8e2d5] px-4 font-mono text-[11px] font-semibold tracking-[1.1px] text-[#111218] shadow-md transition-transform hover:scale-105 active:scale-95"
        >
          <Newspaper className="size-3.5 text-[#b3262d]" />
          <span>NEWSPAPER</span>
        </button>

        <button
          type="button"
          onClick={() => {
            playUiSound("open", soundEnabled);
            onOpenPcBrowser();
          }}
          className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border-2 border-[#111218] bg-[#b3262d] px-4 font-mono text-[11px] font-semibold tracking-[1.1px] text-[#f4f0e6] shadow-md transition-transform hover:scale-105 active:scale-95"
        >
          <Monitor className="size-3.5" />
          <span>PC BROWSER</span>
        </button>

        <button
          type="button"
          onClick={() => {
            playUiSound("open", soundEnabled);
            onOpenPhone();
          }}
          className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border-2 border-[#111218] bg-[#1f2435] px-4 font-mono text-[11px] font-semibold tracking-[1.1px] text-[#f4f0e6] shadow-md transition-transform hover:scale-105 active:scale-95"
        >
          <Smartphone className="size-3.5 text-[#df575c]" />
          <span>{phoneHandled ? "PHONE ✓" : "PHONE (1 SMS)"}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            playUiSound("paper", soundEnabled);
            onOpenCalendar();
          }}
          className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border-2 border-[#111218] bg-[#f4f0e6] px-4 font-mono text-[11px] font-semibold tracking-[1.1px] text-[#111218] shadow-md transition-transform hover:scale-105 active:scale-95"
        >
          <Calendar className="size-3.5 text-[#b3262d]" />
          <span>CALENDAR</span>
        </button>

        <span className="hidden items-center gap-1.5 rounded-full border border-border-subtle/70 bg-bg-primary/70 px-3.5 py-2 font-mono text-[10px] tracking-[1.2px] text-text-secondary xl:inline-flex">
          <ShieldCheck className="size-3.5 text-[#4ea86d]" />
          <span>
            {hoveredItem ??
              `SAFE HABITS: ${checkedTipsCount} / ${PROTECTION_TIPS.length}`}
          </span>
        </span>
      </div>
    </motion.div>
  );
}
