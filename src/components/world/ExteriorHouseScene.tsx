"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { playUiSound } from "@/lib/sound";

type ExteriorHouseSceneProps = {
  isNight: boolean;
  isZoomingIn: boolean;
  soundEnabled: boolean;
  onEnterHouse: () => void;
};

/**
 * Walkable neighborhood road + streetlights + cozy study house (inspired by homepage.png).
 * Supports BOTH mouse wheel scrolling AND WASD / Arrow keys to walk the student down the road
 * to the glowing OPEN doors, then click OPEN (or press E/Enter near the door) to zoom inside.
 */
export function ExteriorHouseScene({
  isNight,
  isZoomingIn,
  soundEnabled,
  onEnterHouse,
}: ExteriorHouseSceneProps) {
  // World position 8..88 (clamped inside left/right cul-de-sac street fences; door is ~62)
  const [pos, setPos] = useState(18);
  const [facingLeft, setFacingLeft] = useState(false);
  const [isMoving, setIsMoving] = useState(false);
  const [walkPhase, setWalkPhase] = useState(0);
  const [bubbleText, setBubbleText] = useState<string | null>(
    "Walk to the house and click OPEN!",
  );
  const [mailboxWiggle, setMailboxWiggle] = useState(false);
  const [maxPanPx, setMaxPanPx] = useState(0);

  const stageRef = useRef<HTMLDivElement>(null);
  const touchStartXRef = useRef<number | null>(null);
  const keysRef = useRef<{ left: boolean; right: boolean }>({
    left: false,
    right: false,
  });
  const stopWheelTimer = useRef<number | null>(null);
  const posRef = useRef(pos);

  useEffect(() => {
    posRef.current = pos;
  }, [pos]);

  // Measure exact stage vs viewport width so camera NEVER pans past the road endcaps
  useEffect(() => {
    const updateBounds = () => {
      if (!stageRef.current) return;
      const overflow = Math.max(
        0,
        stageRef.current.offsetWidth - window.innerWidth,
      );
      setMaxPanPx(overflow);
    };
    updateBounds();
    window.addEventListener("resize", updateBounds);
    return () => window.removeEventListener("resize", updateBounds);
  }, []);

  const isNearDoor = pos >= 50 && pos <= 74;

  // WASD + Arrow keys continuous smooth walking loop + Enter/E to open door
  useEffect(() => {
    if (isZoomingIn) return;

    const onKeyDown = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (k === "d" || k === "arrowright" || k === "w" || k === "arrowup") {
        keysRef.current.right = true;
      } else if (
        k === "a" ||
        k === "arrowleft" ||
        k === "s" ||
        k === "arrowdown"
      ) {
        keysRef.current.left = true;
      } else if ((k === "e" || k === "enter") && posRef.current >= 46) {
        playUiSound("open", soundEnabled);
        onEnterHouse();
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (k === "d" || k === "arrowright" || k === "w" || k === "arrowup") {
        keysRef.current.right = false;
      } else if (
        k === "a" ||
        k === "arrowleft" ||
        k === "s" ||
        k === "arrowdown"
      ) {
        keysRef.current.left = false;
      }
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const delta = (e.deltaY + e.deltaX) * 0.032;
      if (Math.abs(delta) < 0.05) return;

      setFacingLeft(delta < 0);
      setIsMoving(true);
      setWalkPhase((p) => p + Math.abs(delta) * 0.55);
      setPos((prev) => Math.max(8, Math.min(88, prev + delta)));
      setBubbleText(null);

      if (stopWheelTimer.current) window.clearTimeout(stopWheelTimer.current);
      stopWheelTimer.current = window.setTimeout(() => {
        setIsMoving(false);
      }, 150);
    };

    let rafId = 0;
    const tick = () => {
      const { left, right } = keysRef.current;
      if (left || right) {
        const dir = right ? 1 : -1;
        setFacingLeft(dir < 0);
        setIsMoving(true);
        setWalkPhase((p) => p + 0.24);
        setPos((prev) => Math.max(8, Math.min(88, prev + dir * 0.55)));
        setBubbleText(null);
      } else if (!stopWheelTimer.current) {
        setIsMoving(false);
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("wheel", onWheel, { passive: false });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("wheel", onWheel);
      window.cancelAnimationFrame(rafId);
      if (stopWheelTimer.current) window.clearTimeout(stopWheelTimer.current);
    };
  }, [isZoomingIn, onEnterHouse, soundEnabled]);

  const showBubble = (text: string) => {
    playUiSound("hover", soundEnabled);
    setBubbleText(text);
  };

  // World is 2200px wide; character walks smoothly between left barrier (x=170) and right barrier (x=1960)
  const normalizedPos = (pos - 8) / 80; // 0..1
  const charWorldX = 175 + normalizedPos * 1760;
  const cameraPanPx = -Math.max(0, Math.min(maxPanPx, normalizedPos * maxPanPx));

  const legSwing = isMoving ? Math.sin(walkPhase) * 18 : 0;
  const walkBob = isMoving ? Math.abs(Math.sin(walkPhase)) * -4 : 0;

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const startX = touchStartXRef.current;
    const currentX = e.touches[0]?.clientX;
    if (startX === null || currentX === undefined) return;
    const dx = startX - currentX;
    if (Math.abs(dx) < 3) return;
    touchStartXRef.current = currentX;

    const step = dx * 0.14;
    setFacingLeft(step < 0);
    setIsMoving(true);
    setWalkPhase((p) => p + Math.abs(step) * 0.55);
    setPos((prev) => Math.max(8, Math.min(88, prev + step)));
    setBubbleText(null);

    if (stopWheelTimer.current) window.clearTimeout(stopWheelTimer.current);
    stopWheelTimer.current = window.setTimeout(() => setIsMoving(false), 150);
  };

  const handleTouchEnd = () => {
    touchStartXRef.current = null;
  };

  return (
    <motion.div
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      initial={{ opacity: 0, scale: 1.04 }}
      animate={
        isZoomingIn ? { opacity: 0, scale: 4.4 } : { opacity: 1, scale: 1 }
      }
      transition={
        isZoomingIn
          ? { duration: 0.85, ease: [0.65, 0, 0.35, 1] }
          : { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
      }
      style={{ transformOrigin: "54% 62%" }}
      className="relative flex h-screen w-screen flex-col justify-end overflow-hidden select-none"
    >
      {/* Sky Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-colors duration-700"
        style={{
          background: isNight
            ? "linear-gradient(180deg, #0a1026 0%, #111c3d 62%, #192549 100%)"
            : "linear-gradient(180deg, #4b6d9b 0%, #7d9ec4 56%, #d4b89c 100%)",
        }}
      />

      {/* Twinkling Night Stars */}
      {isNight ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 420"
          className="pointer-events-none absolute inset-x-0 top-0 h-[58%] w-full opacity-80"
        >
          {[
            [80, 65, 2],
            [170, 130, 1.5],
            [290, 50, 2.2],
            [420, 105, 1.6],
            [560, 60, 2],
            [710, 90, 1.6],
            [860, 55, 2.3],
            [980, 120, 1.8],
            [1100, 70, 2],
            [630, 160, 1.5],
            [350, 175, 1.4],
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

      {/* Wide Scrollable / Walkable Neighborhood Street & House SVG — mathematically clamped to road bounds */}
      <div
        ref={stageRef}
        className="relative z-10 flex h-[88vh] w-[178vw] min-w-[1480px] items-end will-change-transform transition-transform duration-150 ease-out"
        style={{ transform: `translate3d(${cameraPanPx.toFixed(1)}px, 0, 0)` }}
      >
        <svg
          viewBox="0 -90 2200 760"
          preserveAspectRatio="xMinYMax meet"
          className="block size-full"
          role="img"
          aria-label="Walkable dusk neighborhood road with streetlamps and the After the Breach study house"
        >
          <defs>
            <linearGradient id="roadLampCone" x1="0.5" y1="0" x2="0.5" y2="1">
              <stop offset="0%" stopColor="#ffe184" stopOpacity="0.42" />
              <stop offset="100%" stopColor="#ffe184" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="porchGlow2" x1="0.5" y1="0" x2="0.5" y2="1">
              <stop offset="0%" stopColor="#f5c95d" stopOpacity="0.58" />
              <stop offset="100%" stopColor="#f5c95d" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Distant Neighborhood Silhouettes along the road */}
          <g fill={isNight ? "#0f1730" : "#5e7594"} opacity="0.8">
            <rect x="30" y="290" width="210" height="210" />
            <rect x="270" y="250" width="240" height="250" />
            <rect x="560" y="300" width="220" height="200" />
            <rect x="1710" y="260" width="230" height="240" />
            <rect x="1970" y="295" width="210" height="205" />
          </g>

          {/* Sidewalk + Multi-Lane Asphalt Road with Dashed Lines */}
          <g>
            {/* Upper Sidewalk */}
            <rect x="0" y="472" width="2200" height="58" fill="#687082" />
            <line
              x1="0"
              y1="472"
              x2="2200"
              y2="472"
              stroke="#111218"
              strokeWidth="4"
            />
            {/* Sidewalk Curb */}
            <rect x="0" y="530" width="2200" height="12" fill="#4f5666" />
            <line
              x1="0"
              y1="530"
              x2="2200"
              y2="530"
              stroke="#111218"
              strokeWidth="3.5"
            />
            {/* Main Asphalt Road */}
            <rect x="0" y="542" width="2200" height="118" fill="#232630" />
            <line
              x1="0"
              y1="542"
              x2="2200"
              y2="542"
              stroke="#111218"
              strokeWidth="4"
            />
            {/* Dashed Yellow Center Road Markings */}
            <line
              x1="20"
              y1="600"
              x2="2180"
              y2="600"
              stroke="#d5a34a"
              strokeWidth="6"
              strokeDasharray="58 46"
              opacity="0.85"
            />
            {/* Crosswalk near the house */}
            {[552, 568, 584, 616, 632].map((cy) => (
              <rect
                key={cy}
                x="1195"
                y={cy}
                width="95"
                height="9"
                fill="#e2ddd2"
                opacity="0.65"
              />
            ))}
          </g>

          {/* Left & Right Cul-de-Sac Street Barriers (clear max road bounds!) */}
          <g stroke="#111218" strokeWidth="3.5" strokeLinejoin="round">
            {/* Left End Wooden Fence + Barangay Sign */}
            <rect x="20" y="424" width="12" height="62" fill="#6d482e" />
            <rect x="86" y="424" width="12" height="62" fill="#6d482e" />
            <rect x="14" y="434" width="90" height="14" fill="#c9a54c" />
            <rect x="14" y="456" width="90" height="14" fill="#c9a54c" />
            <rect x="46" y="378" width="10" height="96" fill="#383e4f" />
            <rect x="16" y="346" width="76" height="34" rx="4" fill="#2f70a2" />
            <text x="54" y="367" textAnchor="middle" fill="#f4f0e6" stroke="none" fontFamily="monospace" fontSize="9" fontWeight="700">
              START RD
            </text>

            {/* Right End Wooden Barricade + END OF STREET Sign + Bushes */}
            <circle cx="2128" cy="452" r="28" fill="#2c633b" />
            <circle cx="2162" cy="458" r="22" fill="#357a47" />
            <rect x="2060" y="424" width="12" height="62" fill="#6d482e" />
            <rect x="2136" y="424" width="12" height="62" fill="#6d482e" />
            <rect x="2052" y="434" width="104" height="14" fill="#b3262d" />
            <rect x="2052" y="456" width="104" height="14" fill="#ece7dc" />
            <rect x="2096" y="374" width="10" height="100" fill="#383e4f" />
            <rect x="2058" y="342" width="88" height="34" rx="4" fill="#b3262d" />
            <text x="2102" y="363" textAnchor="middle" fill="#f4f0e6" stroke="none" fontFamily="monospace" fontSize="9" fontWeight="700">
              STREET END
            </text>
          </g>

          {/* Street Trees & Bench along the early road */}
          <g stroke="#111218" strokeWidth="3.5" strokeLinejoin="round">
            {/* Tree 1 */}
            <rect x="132" y="390" width="18" height="84" fill="#63422a" />
            <circle cx="141" cy="365" r="42" fill="#2c633b" />
            <circle cx="115" cy="382" r="28" fill="#357a47" />
            <circle cx="168" cy="380" r="28" fill="#2c633b" />

            {/* Wooden Park Bench */}
            <rect x="440" y="438" width="96" height="14" rx="2" fill="#8c5a38" />
            <rect x="436" y="454" width="104" height="10" rx="2" fill="#73482b" />
            <line x1="452" y1="464" x2="452" y2="484" strokeWidth="5" />
            <line x1="524" y1="464" x2="524" y2="484" strokeWidth="5" />

            {/* Tree 2 */}
            <rect x="665" y="392" width="18" height="82" fill="#63422a" />
            <circle cx="674" cy="366" r="40" fill="#2c633b" />
            <circle cx="698" cy="382" r="26" fill="#357a47" />
          </g>

          {/* MULTIPLE GLOWING STREETLAMPS ALONG THE ROAD */}
          {[260, 610, 910, 1680, 1980].map((lx) => (
            <g key={lx}>
              {isNight ? (
                <polygon
                  points={`${lx - 14},236 ${lx - 135},550 ${lx + 135},550 ${lx + 14},236`}
                  fill="url(#roadLampCone)"
                />
              ) : null}
              <g stroke="#111218" strokeWidth="3.5" strokeLinejoin="round">
                <rect x={lx - 6} y="232" width="12" height="244" fill="#383e4f" />
                <rect x={lx - 16} y="466" width="32" height="12" fill="#282d3a" />
                <path
                  d={`M ${lx - 26} 234 Q ${lx} 206 ${lx + 26} 234 Z`}
                  fill="#46a3bf"
                />
                <circle
                  cx={lx}
                  cy="236"
                  r="8"
                  fill={isNight ? "#ffe285" : "#d9e2ec"}
                />
              </g>
            </g>
          ))}

          {/* COZY STUDY HOUSE (homepage.png silhouette at x = 860..1720) */}
          <g transform="translate(860, 14)">
            {/* Rooftop Railing & Planter */}
            <g stroke="#111218" strokeWidth="3">
              <line
                x1="212"
                y1="118"
                x2="672"
                y2="118"
                stroke="#9aa3b4"
                strokeWidth="4"
              />
              {[235, 270, 305, 340, 375, 410, 445, 480, 515, 550, 585, 620, 655].map(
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
              <rect x="546" y="122" width="108" height="22" fill="#8f4c36" />
              <circle cx="568" cy="115" r="14" fill="#2e6b3e" />
              <circle cx="592" cy="108" r="17" fill="#357a47" />
              <circle cx="618" cy="113" r="15" fill="#2e6b3e" />
              <circle cx="638" cy="117" r="13" fill="#357a47" />
            </g>

            {/* Main Roof */}
            <polygon
              points="180,144 705,144 745,232 140,232"
              fill="#2f70a2"
              stroke="#111218"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <g stroke="#1f537d" strokeWidth="3" strokeLinecap="round">
              <line x1="215" y1="175" x2="260" y2="175" />
              <line x1="590" y1="168" x2="650" y2="168" />
              <line x1="615" y1="196" x2="682" y2="196" />
            </g>

            {/* Left Dormer */}
            <g stroke="#111218" strokeWidth="3.5" strokeLinejoin="round">
              <polygon points="215,172 268,128 321,172" fill="#c5ccd6" />
              <rect x="228" y="168" width="80" height="44" fill="#b4bcc8" />
              <rect x="242" y="178" width="22" height="22" fill="#637082" />
              <rect x="272" y="178" width="22" height="22" fill="#637082" />
            </g>

            {/* Walls */}
            <rect
              x="166"
              y="232"
              width="552"
              height="226"
              fill="#aeb6c4"
              stroke="#111218"
              strokeWidth="4"
            />

            {/* Left Window + Striped Awning */}
            <g stroke="#111218" strokeWidth="3.5" strokeLinejoin="round">
              <rect x="196" y="294" width="114" height="86" fill="#4a5366" />
              <rect x="218" y="340" width="26" height="32" fill="#ece7dc" strokeWidth="2.5" />
              <rect x="222" y="346" width="18" height="4" fill="#b3262d" stroke="none" />
              <circle cx="276" cy="348" r="14" fill="#2e6b3e" strokeWidth="2.5" />
              <rect x="268" y="358" width="16" height="14" fill="#8f4c36" strokeWidth="2.5" />
              <polygon points="184,296 322,296 308,266 198,266" fill="#c9a54c" />
              <polygon points="212,296 238,296 234,266 216,266" fill="#465678" />
              <polygon points="264,296 290,296 286,266 268,266" fill="#465678" />
            </g>

            {/* Right Window */}
            <g stroke="#111218" strokeWidth="3.5" strokeLinejoin="round">
              <rect x="572" y="286" width="116" height="94" fill="#7c8a9e" />
              <line x1="630" y1="286" x2="630" y2="380" />
            </g>

            {/* Center Gable */}
            <g stroke="#111218" strokeWidth="4" strokeLinejoin="round">
              <polygon points="304,234 442,130 580,234" fill="#c8cfd9" />
              <rect x="334" y="232" width="216" height="226" fill="#bcc4d1" />
            </g>

            {/* Porch Glow */}
            <polygon
              points="430,194 344,330 540,330 454,194"
              fill="url(#porchGlow2)"
              opacity={isNight ? 0.9 : 0.35}
            />
            <g stroke="#111218" strokeWidth="3.5">
              <path d="M 424 196 Q 442 168 460 196 Z" fill="#46a3bf" />
              <circle cx="442" cy="198" r="7" fill="#ffe285" />
            </g>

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

            {/* CLICKABLE GLOWING DOUBLE DOORS + OPEN SIGN */}
            <g
              onClick={() => {
                playUiSound("open", soundEnabled);
                onEnterHouse();
              }}
              onMouseEnter={() => showBubble("Click OPEN to step inside!")}
              className="group cursor-pointer"
            >
              <rect
                x="366"
                y="264"
                width="152"
                height="194"
                fill="#2970b2"
                stroke="#111218"
                strokeWidth="4"
              />
              <line x1="442" y1="264" x2="442" y2="458" stroke="#111218" strokeWidth="4" />
              <rect
                x="380"
                y="280"
                width="48"
                height="112"
                fill="#f6d573"
                stroke="#111218"
                strokeWidth="3.5"
              />
              <rect
                x="456"
                y="280"
                width="48"
                height="112"
                fill="#f6d573"
                stroke="#111218"
                strokeWidth="3.5"
              />
              <circle cx="432" cy="396" r="4" fill="#111218" />
              <circle cx="452" cy="396" r="4" fill="#111218" />

              {/* Hanging OPEN sign */}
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

            {/* Left Chalkboard */}
            <g
              onClick={() =>
                showBubble("MEDUSA 2023 CASE — Walk to the door and click OPEN!")
              }
              className="cursor-pointer"
              stroke="#111218"
              strokeWidth="3.5"
              strokeLinejoin="round"
            >
              <circle cx="110" cy="444" r="18" fill="#2c633b" />
              <circle cx="136" cy="438" r="22" fill="#357a47" />
              <polygon points="154,386 220,386 208,462 142,462" fill="#c9a54c" />
              <polygon points="160,394 212,394 202,452 150,452" fill="#1b1c20" />
              <text
                x="181"
                y="422"
                textAnchor="middle"
                fill="#f4f0e6"
                stroke="none"
                fontFamily="var(--font-bebas-neue), sans-serif"
                fontSize="14"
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

            {/* Right Mailbox */}
            <g
              onClick={() => {
                setMailboxWiggle(true);
                showBubble("Today's Medusa broadsheet is on the desk inside!");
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
              <circle cx="715" cy="445" r="20" fill="#2c633b" />
              <circle cx="748" cy="440" r="24" fill="#357a47" />
              <circle cx="785" cy="445" r="20" fill="#2c633b" />
              <rect x="740" y="392" width="14" height="66" fill="#6d432e" />
              <path
                d="M 720 396 L 720 344 Q 720 322 746 322 Q 772 322 772 344 L 772 396 Z"
                fill="#8f4c36"
              />
              <rect x="728" y="344" width="34" height="16" rx="2" fill="#ece7dc" strokeWidth="2.5" />
              <rect x="733" y="348" width="18" height="3.5" fill="#b3262d" stroke="none" />
            </g>
          </g>

          {/* WALKABLE FILIPINO STUDENT CHARACTER (Scroll or WASD!) */}
          <g
            transform={`translate(${charWorldX.toFixed(1)}, ${(492 + walkBob).toFixed(1)})`}
          >
            {/* Floating speech bubble above character */}
            {bubbleText && !isZoomingIn ? (
              <g transform="translate(0, -172)">
                <rect
                  x="-118"
                  y="-30"
                  width="236"
                  height="34"
                  rx="10"
                  fill="#f4f0e6"
                  stroke="#111218"
                  strokeWidth="2.5"
                />
                <text
                  x="0"
                  y="-9"
                  textAnchor="middle"
                  fill="#111218"
                  fontFamily="monospace"
                  fontSize="10"
                  fontWeight="600"
                >
                  {bubbleText.slice(0, 38)}
                </text>
              </g>
            ) : null}

            {/* Character flipped when walking left */}
            <g
              transform={`scale(${facingLeft ? -1 : 1}, 1)`}
              stroke="#111218"
              strokeWidth="3.5"
              strokeLinejoin="round"
            >
              {/* Shadow */}
              <ellipse
                cx="0"
                cy="16"
                rx="34"
                ry="7"
                fill="rgba(0,0,0,0.4)"
                stroke="none"
              />

              {/* Back Leg */}
              <g transform={`translate(-8, -16) rotate(${(-legSwing).toFixed(1)})`}>
                <rect x="-8" y="0" width="16" height="26" rx="5" fill="#594735" />
                <rect x="-10" y="20" width="22" height="12" rx="5" fill="#322e2b" />
              </g>

              {/* Front Leg */}
              <g transform={`translate(8, -16) rotate(${legSwing.toFixed(1)})`}>
                <rect x="-8" y="0" width="16" height="26" rx="5" fill="#6f5a44" />
                <rect x="-8" y="20" width="22" height="12" rx="5" fill="#3e3936" />
              </g>

              {/* Backpack */}
              <rect x="-34" y="-76" width="22" height="46" rx="8" fill="#2c2d34" />
              <line x1="-29" y1="-60" x2="-17" y2="-60" stroke="#b3262d" strokeWidth="3" />

              {/* Cozy Hoodie Body */}
              <path
                d="M -26 -82 Q 0 -90 26 -82 L 30 -24 L -30 -24 Z"
                fill="#9ea5b3"
              />
              <line x1="4" y1="-74" x2="4" y2="-56" stroke="#b3262d" strokeWidth="2.5" />
              <line x1="14" y1="-74" x2="14" y2="-56" stroke="#b3262d" strokeWidth="2.5" />

              {/* Head + Hair + Warm Beanie */}
              <circle cx="0" cy="-106" r="25" fill="#d9ad8b" />
              <path
                d="M -25 -106 Q -25 -132 0 -132 Q 25 -132 25 -106 Q 13 -118 0 -117 Q -13 -116 -25 -106 Z"
                fill="#1d1e24"
              />
              <path d="M -23 -118 Q 0 -146 23 -118 Z" fill="#b35f34" />
              <rect x="-25" y="-124" width="50" height="10" rx="4" fill="#9a4e28" />
              {/* Eyes looking forward */}
              <circle cx="7" cy="-102" r="2.4" fill="#111218" stroke="none" />
              <circle cx="17" cy="-102" r="2.4" fill="#111218" stroke="none" />
            </g>
          </g>
        </svg>
      </div>

      {/* Bottom Walk & Enter Controls — Touch-friendly Hold Buttons on Mobile + Keyboard Hint on Desktop */}
      {!isZoomingIn ? (
        <div className="pointer-events-none fixed right-0 bottom-4 left-0 z-20 flex flex-wrap items-center justify-center gap-2.5 px-3 sm:bottom-5 sm:gap-3">
          {/* Mobile / Touch Hold-to-Walk Controls */}
          <div className="pointer-events-auto flex items-center gap-2">
            <button
              type="button"
              onPointerDown={() => {
                keysRef.current.left = true;
              }}
              onPointerUp={() => {
                keysRef.current.left = false;
                setIsMoving(false);
              }}
              onPointerLeave={() => {
                keysRef.current.left = false;
                setIsMoving(false);
              }}
              onPointerCancel={() => {
                keysRef.current.left = false;
                setIsMoving(false);
              }}
              aria-label="Walk left"
              className="flex h-11 cursor-pointer items-center justify-center rounded-full border-2 border-[#111218] bg-[#161c33]/92 px-4 font-mono text-xs font-bold text-[#f4f0e6] shadow-lg active:scale-95"
            >
              ◀ WALK
            </button>

            <button
              type="button"
              onPointerDown={() => {
                keysRef.current.right = true;
              }}
              onPointerUp={() => {
                keysRef.current.right = false;
                setIsMoving(false);
              }}
              onPointerLeave={() => {
                keysRef.current.right = false;
                setIsMoving(false);
              }}
              onPointerCancel={() => {
                keysRef.current.right = false;
                setIsMoving(false);
              }}
              aria-label="Walk right"
              className="flex h-11 cursor-pointer items-center justify-center rounded-full border-2 border-[#111218] bg-[#161c33]/92 px-4 font-mono text-xs font-bold text-[#f4f0e6] shadow-lg active:scale-95"
            >
              WALK ▶
            </button>
          </div>

          <div className="hidden rounded-full border-2 border-[#111218] bg-[#161c33]/90 px-4 py-2 font-mono text-[10px] tracking-[1.3px] text-[#f4f0e6] shadow-lg md:block">
            SCROLL OR <strong className="text-[#f5d76e]">A / D</strong> TO WALK
          </div>

          <button
            type="button"
            onClick={() => {
              playUiSound("open", soundEnabled);
              onEnterHouse();
            }}
            className={`pointer-events-auto flex h-11 cursor-pointer items-center rounded-full border-2 border-[#111218] px-5 font-mono text-[11px] font-semibold tracking-[1.3px] shadow-lg transition-transform hover:scale-105 ${
              isNearDoor
                ? "bg-[#b3262d] text-[#f4f0e6]"
                : "bg-[#f4f0e6] text-[#111218]"
            }`}
          >
            {isNearDoor ? 'ENTER "OPEN" →' : 'OPEN DOOR →'}
          </button>
        </div>
      ) : null}
    </motion.div>
  );
}
