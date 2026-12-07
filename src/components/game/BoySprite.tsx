"use client";

import React from "react";

export type BoyPose = "idle" | "walking" | "picking" | "holding";

type BoySpriteProps = {
  /** Continuous walk phase in radians driven by scroll distance */
  walkPhase: number;
  pose: BoyPose;
  facingLeft?: boolean;
  className?: string;
};

/**
 * Hand-crafted dark-noir 2D graphic-novel character sprite with articulated
 * legs, arms, jacket hem, backpack, and held newspaper driven by scroll phase.
 */
export function BoySprite({
  walkPhase,
  pose,
  facingLeft = false,
  className = "",
}: BoySpriteProps) {
  const isWalking = pose === "walking";
  const isPicking = pose === "picking";
  const isHolding = pose === "holding";

  // Smooth sinusoidal limb swings while walking
  const stride = isWalking ? Math.sin(walkPhase) : 0;
  const bounce = isWalking ? Math.abs(Math.sin(walkPhase)) * -5 : 0;

  const frontLegAngle = isWalking ? stride * 28 : isPicking ? 10 : 0;
  const backLegAngle = isWalking ? -stride * 28 : isPicking ? -12 : 0;

  const frontArmAngle = isPicking
    ? -52
    : isHolding
      ? -44
      : isWalking
        ? -stride * 24
        : 4;
  const backArmAngle = isHolding
    ? -38
    : isWalking
      ? stride * 24
      : isPicking
        ? 14
        : -6;

  const torsoLean = isPicking ? 14 : isWalking ? 5 : 0;
  const headTilt = isPicking ? 16 : isHolding ? 12 : 0;

  return (
    <svg
      viewBox="0 0 180 240"
      className={className}
      aria-hidden="true"
      style={{
        transform: `scaleX(${facingLeft ? -1 : 1})`,
      }}
    >
      {/* Ground contact shadow */}
      <ellipse cx="90" cy="226" rx="40" ry="7" fill="rgba(0, 0, 0, 0.65)" />

      <g transform={`translate(0, ${bounce.toFixed(1)})`}>
        {/* BACK ARM */}
        <g
          transform={`translate(90, 96) rotate(${backArmAngle.toFixed(1)})`}
        >
          <path
            d="M -6 0 L -14 48 L -2 50 L 6 4 Z"
            fill="#151416"
            stroke="#2a2829"
            strokeWidth="1.5"
          />
          <circle cx="-8" cy="51" r="6" fill="#c79b7c" />
        </g>

        {/* BACK LEG */}
        <g
          transform={`translate(86, 146) rotate(${backLegAngle.toFixed(1)})`}
        >
          <path
            d="M -9 0 L -13 68 L 4 68 L 8 0 Z"
            fill="#111114"
            stroke="#242429"
            strokeWidth="1.5"
          />
          {/* Sneaker */}
          <path
            d="M -14 66 L 14 66 L 18 76 L -15 76 Z"
            fill="#1e1d1c"
            stroke="#f1efe9"
            strokeOpacity="0.25"
            strokeWidth="1.2"
          />
          <line
            x1="-15"
            y1="75"
            x2="18"
            y2="75"
            stroke="#d5a34a"
            strokeOpacity="0.45"
            strokeWidth="2"
          />
        </g>

        {/* FRONT LEG */}
        <g
          transform={`translate(94, 146) rotate(${frontLegAngle.toFixed(1)})`}
        >
          <path
            d="M -8 0 L -10 68 L 8 68 L 10 0 Z"
            fill="#1a1a1f"
            stroke="#343331"
            strokeWidth="1.5"
          />
          {/* Sneaker */}
          <path
            d="M -11 66 L 17 66 L 22 76 L -12 76 Z"
            fill="#282625"
            stroke="#f1efe9"
            strokeOpacity="0.35"
            strokeWidth="1.2"
          />
          <line
            x1="-12"
            y1="75"
            x2="22"
            y2="75"
            stroke="#f1efe9"
            strokeOpacity="0.55"
            strokeWidth="2"
          />
        </g>

        {/* TORSO + BACKPACK + HEAD */}
        <g transform={`translate(90, 144) rotate(${torsoLean.toFixed(1)})`}>
          {/* Backpack (dark canvas with crimson zipper accent) */}
          <path
            d="M -36 -54 Q -44 -54 -44 -42 L -42 -6 Q -42 2 -32 2 L -16 2 L -16 -54 Z"
            fill="#181515"
            stroke="#343331"
            strokeWidth="1.5"
          />
          <line
            x1="-38"
            y1="-32"
            x2="-20"
            y2="-32"
            stroke="#b3262d"
            strokeWidth="2.5"
          />

          {/* Hoodie / Jacket Torso */}
          <path
            d="M -18 -58 L 16 -58 L 22 4 L -22 4 Z"
            fill="#201f22"
            stroke="#3b3938"
            strokeWidth="1.5"
          />
          {/* Jacket rim lighting from warm streetlamp */}
          <path
            d="M 12 -56 L 19 2"
            stroke="#d5a34a"
            strokeOpacity="0.45"
            strokeWidth="2"
          />
          {/* Hoodie collar & subtle crimson drawstring */}
          <path
            d="M -10 -58 Q 2 -48 14 -58"
            fill="none"
            stroke="#343331"
            strokeWidth="4"
          />
          <line
            x1="4"
            y1="-50"
            x2="5"
            y2="-32"
            stroke="#b3262d"
            strokeWidth="2"
          />

          {/* HEAD */}
          <g transform={`translate(2, -74) rotate(${headTilt.toFixed(1)})`}>
            {/* Neck */}
            <rect x="-6" y="8" width="12" height="12" fill="#b88a6a" />
            {/* Face profile */}
            <circle cx="0" cy="-4" r="19" fill="#d2a584" />
            {/* Dark hair stylized graphic-novel cut */}
            <path
              d="M -20 -6 Q -21 -26 2 -26 Q 22 -26 20 -10 Q 12 -14 2 -13 Q -8 -12 -12 -2 Q -14 4 -18 4 Z"
              fill="#121113"
            />
            {/* Rim light on forehead/hair */}
            <path
              d="M 10 -22 Q 19 -18 19 -8"
              fill="none"
              stroke="#f1efe9"
              strokeOpacity="0.35"
              strokeWidth="1.8"
            />
            {/* Eye */}
            <circle cx="10" cy="-5" r="2" fill="#141312" />
            {/* Subtle brow */}
            <line
              x1="6"
              y1="-10"
              x2="14"
              y2="-9.5"
              stroke="#141312"
              strokeWidth="1.6"
            />
          </g>

          {/* FRONT ARM */}
          <g
            transform={`translate(2, -48) rotate(${frontArmAngle.toFixed(1)})`}
          >
            <path
              d="M -6 0 L -4 46 L 10 46 L 8 0 Z"
              fill="#262428"
              stroke="#3f3d3b"
              strokeWidth="1.5"
            />
            {/* Hand */}
            <circle cx="3" cy="50" r="6.5" fill="#d2a584" />

            {/* Folded Newspaper in hand when picking or holding */}
            {isHolding || isPicking ? (
              <g transform="translate(8, 36) rotate(24)">
                <rect
                  x="-4"
                  y="-16"
                  width="34"
                  height="26"
                  fill="#ece8df"
                  stroke="#141312"
                  strokeWidth="1.5"
                />
                <rect x="0" y="-12" width="26" height="4" fill="#b3262d" />
                <line
                  x1="0"
                  y1="-4"
                  x2="24"
                  y2="-4"
                  stroke="#141312"
                  strokeOpacity="0.45"
                  strokeWidth="2"
                />
                <line
                  x1="0"
                  y1="1"
                  x2="18"
                  y2="1"
                  stroke="#141312"
                  strokeOpacity="0.35"
                  strokeWidth="2"
                />
              </g>
            ) : null}
          </g>
        </g>
      </g>
    </svg>
  );
}
