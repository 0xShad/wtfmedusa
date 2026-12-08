"use client";

import { motion } from "framer-motion";

interface OdometerCounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}

/**
 * Counter-FX style mechanical odometer rolling digit wheels powered by Framer Motion.
 * Each digit position spins through intermediate 0–9 digits with a vertical edge-fade mask.
 */
function DigitWheel({
  targetDigit,
  wheelIndex,
  duration,
}: {
  targetDigit: number;
  wheelIndex: number;
  duration: number;
}) {
  // Spin through at least one full 0–9 cycle + land cleanly on targetDigit
  const spins = 1 + (wheelIndex % 2);
  const sequence: number[] = [];
  for (let s = 0; s < spins; s++) {
    for (let d = 0; d <= 9; d++) {
      sequence.push(d);
    }
  }
  for (let d = 0; d <= targetDigit; d++) {
    sequence.push(d);
  }

  const finalIndex = sequence.length - 1;

  return (
    <span
      className="relative inline-block h-[1.12em] w-[0.62em] overflow-hidden align-top"
      style={{
        WebkitMaskImage:
          "linear-gradient(to bottom, transparent 0%, black 16%, black 84%, transparent 100%)",
        maskImage:
          "linear-gradient(to bottom, transparent 0%, black 16%, black 84%, transparent 100%)",
      }}
    >
      <motion.span
        initial={{ y: "0%" }}
        animate={{ y: `-${(finalIndex / sequence.length) * 100}%` }}
        transition={{
          duration: duration + wheelIndex * 0.14,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="flex flex-col items-center will-change-transform"
      >
        {sequence.map((digit, idx) => (
          <span
            key={idx}
            className="flex h-[1.12em] items-center justify-center leading-none"
          >
            {digit}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

export function OdometerCounter({
  value,
  prefix = "",
  suffix = "",
  duration = 1.25,
  className = "",
}: OdometerCounterProps) {
  const formatted = Math.max(0, Math.round(value)).toLocaleString("en-US");
  const chars = formatted.split("");
  let digitWheelCount = 0;

  return (
    <span
      className={`inline-flex items-baseline tabular-nums ${className}`}
      aria-label={`${prefix}${formatted}${suffix}`}
    >
      {prefix ? <span className="mr-[0.04em] leading-none">{prefix}</span> : null}
      <span className="inline-flex items-center">
        {chars.map((char, idx) => {
          if (char >= "0" && char <= "9") {
            const wIdx = digitWheelCount++;
            return (
              <DigitWheel
                key={`${idx}-${char}-${value}`}
                targetDigit={Number(char)}
                wheelIndex={wIdx}
                duration={duration}
              />
            );
          }
          return (
            <span
              key={`sep-${idx}`}
              className="inline-block px-[0.02em] leading-none opacity-60"
            >
              {char}
            </span>
          );
        })}
      </span>
      {suffix ? <span className="ml-[0.06em] leading-none">{suffix}</span> : null}
    </span>
  );
}
