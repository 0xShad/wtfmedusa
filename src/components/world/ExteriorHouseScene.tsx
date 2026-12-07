"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { playUiSound } from "@/lib/sound";

type ExteriorHouseSceneProps = {
  isNight: boolean;
  isZoomingIn: boolean;
  soundEnabled: boolean;
  onEnterHouse: () => void;
};

export function ExteriorHouseScene({
  isNight,
  isZoomingIn,
  soundEnabled,
  onEnterHouse,
}: ExteriorHouseSceneProps) {
  const [bubbleText, setBubbleText] = useState<string | null>(null);
  const [mailboxWiggle, setMailboxWiggle] = useState(false);

  const showBubble = (text: string) => {
    playUiSound("hover", soundEnabled);
    setBubbleText(text);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.04 }}
      animate={
        isZoomingIn
          ? { opacity: 0, scale: 4.4 }
          : { opacity: 1, scale: 1 }
      }
      transition={
        isZoomingIn
          ? { duration: 0.85, ease: [0.65, 0, 0.35, 1] }
          : { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
      }
      style={{ transformOrigin: "45% 63%" }}
      className="relative flex h-screen w-screen flex-col justify-end overflow-hidden select-none"
    >
      {/* Sky Background (Night vs Dusk/Day) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-colors duration-700"
        style={{
          background: isNight
            ? "linear-gradient(180deg, #0b122b 0%, #111c3d 65%, #172347 100%)"
            : "linear-gradient(180deg, #4b6d9b 0%, #7d9ec4 58%, #d4b89c 100%)",
        }}
      />

      {/* Twinkling Stars (Night) */}
      {isNight ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 500"
          className="pointer-events-none absolute inset-x-0 top-0 h-[65%] w-full opacity-75"
        >
          {[
            [90, 70, 2],
            [180, 140, 1.5],
            [270, 55, 2.2],
            [380, 110, 1.6],
            [520, 65, 2],
            [680, 95, 1.5],
            [820, 50, 2.3],
            [930, 125, 1.7],
            [1060, 75, 2],
            [1140, 150, 1.5],
            [440, 185, 1.4],
            [750, 165, 1.6],
          ].map(([cx, cy, r], i) => (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r={r}
              fill="#f1efe9"
              className={i % 3 === 0 ? "animate-pulse-dot" : ""}
            />
          ))}
        </svg>
      ) : null}

      {/* Main Centered Illustrated House & Street Canvas */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1160px] flex-1 items-end justify-center px-4">
        <div className="relative w-full max-w-[920px]">
          {/* Interactive Speech Bubble above the student or props */}
          {bubbleText && !isZoomingIn ? (
            <motion.div
              key={bubbleText}
              initial={{ opacity: 0, y: 8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className="pointer-events-none absolute bottom-[34%] left-[52%] z-30 max-w-[230px] -translate-x-1/2 rounded-xl border-[2.5px] border-[#111218] bg-[#f4f0e6] px-3.5 py-2 text-center font-mono text-[11px] font-medium text-[#111218] shadow-lg"
            >
              {bubbleText}
            </motion.div>
          ) : null}

          {/* Full Bold-Outlined 2D Storybook House SVG (inspired by homepage.png) */}
          <svg
            viewBox="0 0 960 540"
            className="block h-auto w-full drop-shadow-[0_18px_40px_rgba(0,0,0,0.45)]"
            role="img"
            aria-label="Cozy illustrated study house at night with glowing OPEN doors and a student standing outside"
          >
            {/* Sidewalk Base */}
            <rect x="0" y="458" width="960" height="82" fill="#636b7d" />
            <line
              x1="0"
              y1="458"
              x2="960"
              y2="458"
              stroke="#111218"
              strokeWidth="4"
            />

            {/* Rooftop Railing & Potted Plants */}
            <g stroke="#111218" strokeWidth="3">
              <line x1="212" y1="118" x2="672" y2="118" stroke="#9aa3b4" strokeWidth="4" />
              {[230, 260, 290, 320, 350, 380, 410, 440, 470, 500, 530, 560, 590, 620, 650].map(
                (rx) => (
                  <line
                    key={rx}
                    x1={rx}
                    y1="118"
                    x2={rx}
                    y2="146"
                    stroke="#8e97a8"
                    strokeWidth="3"
                  />
                ),
              )}
              {/* Rooftop planter box + bushes */}
              <rect x="546" y="122" width="108" height="22" fill="#8f4c36" />
              <circle cx="566" cy="116" r="14" fill="#2e6b3e" />
              <circle cx="590" cy="108" r="17" fill="#357a47" />
              <circle cx="615" cy="113" r="15" fill="#2e6b3e" />
              <circle cx="636" cy="117" r="13" fill="#357a47" />
            </g>

            {/* Main Roof */}
            <polygon
              points="180,144 705,144 745,232 140,232"
              fill="#2f70a2"
              stroke="#111218"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            {/* Roof shingle lines */}
            <g stroke="#1f537d" strokeWidth="3" strokeLinecap="round">
              <line x1="215" y1="175" x2="260" y2="175" />
              <line x1="590" y1="168" x2="650" y2="168" />
              <line x1="615" y1="196" x2="682" y2="196" />
              <line x1="200" y1="205" x2="250" y2="205" />
            </g>

            {/* Left Dormer Window */}
            <g stroke="#111218" strokeWidth="3.5" strokeLinejoin="round">
              <polygon points="215,172 268,128 321,172" fill="#c5ccd6" />
              <rect x="228" y="168" width="80" height="44" fill="#b4bcc8" />
              <rect x="242" y="178" width="22" height="22" fill="#637082" />
              <rect x="272" y="178" width="22" height="22" fill="#637082" />
            </g>

            {/* Main House Walls */}
            <rect
              x="166"
              y="232"
              width="552"
              height="226"
              fill="#aeb6c4"
              stroke="#111218"
              strokeWidth="4"
            />

            {/* Left Shop Window + Striped Awning */}
            <g stroke="#111218" strokeWidth="3.5" strokeLinejoin="round">
              <rect x="196" y="294" width="114" height="86" fill="#2c3548" />
              {/* Warm interior glow inside left window */}
              <rect
                x="202"
                y="300"
                width="102"
                height="74"
                fill={isNight ? "#4a5366" : "#7e8ea8"}
                stroke="none"
              />
              {/* Little newspaper & plant silhouette on windowsill */}
              <rect x="218" y="340" width="26" height="32" fill="#ece7dc" strokeWidth="2.5" />
              <rect x="222" y="346" width="18" height="4" fill="#b3262d" stroke="none" />
              <circle cx="276" cy="348" r="14" fill="#2e6b3e" strokeWidth="2.5" />
              <rect x="268" y="358" width="16" height="14" fill="#8f4c36" strokeWidth="2.5" />

              {/* Awning */}
              <polygon points="184,296 322,296 308,266 198,266" fill="#c9a54c" />
              <polygon points="212,296 238,296 234,266 216,266" fill="#465678" />
              <polygon points="264,296 290,296 286,266 268,266" fill="#465678" />
            </g>

            {/* Right Window */}
            <g stroke="#111218" strokeWidth="3.5" strokeLinejoin="round">
              <rect x="572" y="286" width="116" height="94" fill="#7c8a9e" />
              <line x1="630" y1="286" x2="630" y2="380" />
              {/* Diagonal glass shine */}
              <line x1="586" y1="306" x2="606" y2="326" stroke="#c5d0df" strokeWidth="3" />
              <line x1="646" y1="312" x2="668" y2="334" stroke="#c5d0df" strokeWidth="3" />
            </g>

            {/* Center Gable Entryway */}
            <g stroke="#111218" strokeWidth="4" strokeLinejoin="round">
              <polygon points="304,234 442,130 580,234" fill="#c8cfd9" />
              <polygon
                points="290,236 442,120 594,236 576,246 442,144 308,246"
                fill="#c8cfd9"
              />
              <rect x="334" y="232" width="216" height="226" fill="#bcc4d1" />
            </g>

            {/* Warm Porch Lamp Glow Cone */}
            <polygon
              points="430,194 344,330 540,330 454,194"
              fill="url(#porchGlow)"
              opacity={isNight ? 0.9 : 0.35}
            />
            <defs>
              <linearGradient id="porchGlow" x1="0.5" y1="0" x2="0.5" y2="1">
                <stop offset="0%" stopColor="#f5c95d" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#f5c95d" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Porch Lamp Fixture */}
            <g stroke="#111218" strokeWidth="3.5">
              <path d="M 424 196 Q 442 168 460 196 Z" fill="#46a3bf" />
              <circle cx="442" cy="198" r="7" fill="#ffe285" />
            </g>

            {/* Glowing House Sign ("AFTER THE BREACH") */}
            <text
              x="442"
              y="246"
              textAnchor="middle"
              fill="#df575c"
              stroke="#111218"
              strokeWidth="1.2"
              fontFamily="var(--font-bebas-neue), sans-serif"
              fontSize="31"
              letterSpacing="2.5"
            >
              AFTER THE BREACH
            </text>

            {/* CLICKABLE GLOWING DOUBLE DOORS + SWINGING "OPEN" SIGN */}
            <g
              onClick={() => {
                playUiSound("open", soundEnabled);
                onEnterHouse();
              }}
              onMouseEnter={() =>
                showBubble("Click OPEN to step inside the study!")
              }
              className="group cursor-pointer"
            >
              {/* Door frame */}
              <rect
                x="366"
                y="264"
                width="152"
                height="194"
                fill="#2970b2"
                stroke="#111218"
                strokeWidth="4"
              />
              {/* Center split */}
              <line
                x1="442"
                y1="264"
                x2="442"
                y2="458"
                stroke="#111218"
                strokeWidth="4"
              />
              {/* Warm glowing door glass panes */}
              <rect
                x="380"
                y="280"
                width="48"
                height="112"
                fill="#f6d573"
                stroke="#111218"
                strokeWidth="3.5"
                className="transition-opacity duration-200 group-hover:opacity-90"
              />
              <rect
                x="456"
                y="280"
                width="48"
                height="112"
                fill="#f6d573"
                stroke="#111218"
                strokeWidth="3.5"
                className="transition-opacity duration-200 group-hover:opacity-90"
              />
              {/* Door handles */}
              <circle cx="432" cy="396" r="4" fill="#111218" />
              <circle cx="452" cy="396" r="4" fill="#111218" />

              {/* Hanging OPEN Sign (exact homepage.png homage!) */}
              <g className="origin-[404px_304px] transition-transform duration-300 group-hover:rotate-3 group-hover:scale-105">
                <circle cx="404" cy="302" r="4" fill="#b3262d" stroke="#111218" strokeWidth="2" />
                <line x1="404" y1="306" x2="386" y2="322" stroke="#111218" strokeWidth="2.5" />
                <line x1="404" y1="306" x2="422" y2="322" stroke="#111218" strokeWidth="2.5" />
                <rect
                  x="372"
                  y="322"
                  width="64"
                  height="32"
                  rx="4"
                  fill="#f4f0e6"
                  stroke="#111218"
                  strokeWidth="3.5"
                />
                <text
                  x="404"
                  y="344"
                  textAnchor="middle"
                  fill="#b3262d"
                  fontFamily="var(--font-bebas-neue), sans-serif"
                  fontSize="22"
                  letterSpacing="2"
                >
                  OPEN
                </text>
              </g>
            </g>

            {/* Left A-Frame Chalkboard Sign (Interactive) */}
            <g
              onClick={() =>
                showBubble("MEDUSA FILES (2023) — Verified public record inside.")
              }
              className="cursor-pointer"
              stroke="#111218"
              strokeWidth="3.5"
              strokeLinejoin="round"
            >
              {/* Bushes behind board */}
              <circle cx="110" cy="444" r="18" fill="#2c633b" />
              <circle cx="136" cy="438" r="22" fill="#357a47" />
              {/* Board */}
              <polygon points="154,386 220,386 208,462 142,462" fill="#c9a54c" />
              <polygon points="160,394 212,394 202,452 150,452" fill="#1b1c20" />
              <line x1="220" y1="386" x2="232" y2="462" stroke="#c9a54c" strokeWidth="6" />
              <line x1="220" y1="386" x2="232" y2="462" stroke="#111218" strokeWidth="3.5" />
              <text
                x="181"
                y="422"
                textAnchor="middle"
                fill="#f4f0e6"
                stroke="none"
                fontFamily="var(--font-bebas-neue), sans-serif"
                fontSize="14"
                letterSpacing="1"
              >
                MEDUSA
              </text>
              <text
                x="180"
                y="438"
                textAnchor="middle"
                fill="#df575c"
                stroke="none"
                fontFamily="monospace"
                fontSize="9"
              >
                2023 CASE
              </text>
            </g>

            {/* Right Mailbox with Newspaper sticking out (Interactive) */}
            <g
              onClick={() => {
                setMailboxWiggle(true);
                showBubble("Fresh Medusa special edition is already on the desk!");
                window.setTimeout(() => setMailboxWiggle(false), 400);
              }}
              className="cursor-pointer"
              style={{
                transformOrigin: "745px 455px",
                transform: mailboxWiggle ? "rotate(-4deg)" : "rotate(0deg)",
                transition: "transform 0.2s ease",
              }}
              stroke="#111218"
              strokeWidth="3.5"
              strokeLinejoin="round"
            >
              {/* Bushes + tiny fireflies */}
              <circle cx="710" cy="445" r="20" fill="#2c633b" />
              <circle cx="745" cy="440" r="25" fill="#357a47" />
              <circle cx="786" cy="444" r="21" fill="#2c633b" />
              <circle cx="816" cy="448" r="15" fill="#357a47" />
              <circle cx="728" cy="436" r="3" fill="#f5c95d" stroke="none" />
              <circle cx="776" cy="434" r="3" fill="#f5c95d" stroke="none" />

              {/* Post + Mailbox */}
              <rect x="740" y="392" width="14" height="66" fill="#6d432e" />
              <path
                d="M 720 396 L 720 344 Q 720 322 746 322 Q 772 322 772 344 L 772 396 Z"
                fill="#8f4c36"
              />
              {/* Folded Newspaper sticking out of slot */}
              <rect
                x="728"
                y="344"
                width="34"
                height="16"
                rx="2"
                fill="#ece7dc"
                strokeWidth="2.5"
              />
              <rect x="733" y="348" width="18" height="3.5" fill="#b3262d" stroke="none" />
            </g>

            {/* Cute Bold-Outlined Filipino Student Character standing outside (homepage.png style!) */}
            <g
              onClick={() =>
                showBubble("Click OPEN on the door to check my desk & newspaper!")
              }
              className="cursor-pointer"
              stroke="#111218"
              strokeWidth="3.5"
              strokeLinejoin="round"
            >
              {/* Ground shadow */}
              <ellipse cx="534" cy="466" rx="34" ry="7" fill="rgba(0,0,0,0.35)" stroke="none" />

              {/* Shoes & Pants */}
              <rect x="512" y="446" width="18" height="18" rx="6" fill="#3e3936" />
              <rect x="536" y="446" width="18" height="18" rx="6" fill="#3e3936" />
              <path d="M 508 424 L 558 424 L 554 450 L 512 450 Z" fill="#6f5a44" />

              {/* Backpack peek */}
              <rect x="550" y="384" width="20" height="44" rx="8" fill="#2c2d34" />
              <line x1="556" y1="398" x2="566" y2="398" stroke="#b3262d" strokeWidth="3" />

              {/* Cozy Hoodie Body */}
              <path
                d="M 506 376 Q 533 368 560 376 L 564 428 L 502 428 Z"
                fill="#9ea5b3"
              />
              {/* Hoodie pocket & crimson cord */}
              <line x1="526" y1="382" x2="526" y2="398" stroke="#b3262d" strokeWidth="2.5" />
              <line x1="538" y1="382" x2="538" y2="398" stroke="#b3262d" strokeWidth="2.5" />

              {/* Head + Hair + Warm Beanie */}
              <circle cx="533" cy="352" r="25" fill="#d9ad8b" />
              <path
                d="M 508 352 Q 508 326 533 326 Q 558 326 558 352 Q 546 340 533 341 Q 520 342 508 352 Z"
                fill="#1d1e24"
              />
              {/* Beanie */}
              <path
                d="M 510 340 Q 533 312 556 340 Z"
                fill="#b35f34"
              />
              <rect x="508" y="334" width="50" height="10" rx="4" fill="#9a4e28" />
              {/* Cute minimal eyes */}
              <circle cx="523" cy="356" r="2.3" fill="#111218" stroke="none" />
              <circle cx="541" cy="356" r="2.3" fill="#111218" stroke="none" />
            </g>
          </svg>
        </div>
      </div>

      {/* Subtle bottom prompt */}
      {!isZoomingIn ? (
        <div className="pointer-events-none fixed right-0 bottom-5 left-0 z-20 flex justify-center">
          <button
            type="button"
            onClick={() => {
              playUiSound("open", soundEnabled);
              onEnterHouse();
            }}
            className="pointer-events-auto cursor-pointer rounded-full border-2 border-[#111218] bg-[#f4f0e6] px-5 py-2 font-mono text-[11px] font-semibold tracking-[1.4px] text-[#111218] shadow-lg transition-transform hover:scale-105"
          >
            CLICK &quot;OPEN&quot; TO STEP INSIDE →
          </button>
        </div>
      ) : null}
    </motion.div>
  );
}
