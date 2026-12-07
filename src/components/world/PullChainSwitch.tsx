"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { playUiSound } from "@/lib/sound";

type PullChainSwitchProps = {
  isNight: boolean;
  soundEnabled: boolean;
  onToggle: () => void;
};

/**
 * Tactile hanging pull-chain light cord anchored at the top-right of the viewport.
 * Clicking/pulling tugs the cord downward with a spring bounce and switches Night <-> Day.
 */
export function PullChainSwitch({
  isNight,
  soundEnabled,
  onToggle,
}: PullChainSwitchProps) {
  const [pulling, setPulling] = useState(false);

  const handlePull = () => {
    setPulling(true);
    playUiSound("open", soundEnabled);
    onToggle();
    window.setTimeout(() => setPulling(false), 260);
  };

  return (
    <button
      type="button"
      onClick={handlePull}
      aria-label={
        isNight
          ? "Pull light chain to switch to daytime mode"
          : "Pull light chain to switch to night mode"
      }
      title={isNight ? "Pull cord for Day mode" : "Pull cord for Night mode"}
      className="group relative flex cursor-pointer flex-col items-center focus-visible:outline-none"
    >
      {/* Ceiling grommet */}
      <span className="block h-2 w-6 rounded-b-md border-x-2 border-b-2 border-[#111218] bg-[#383e4f]" />

      {/* Spring-animated beaded cord + bulb handle */}
      <motion.div
        animate={{ y: pulling ? 22 : 0 }}
        transition={{ type: "spring", stiffness: 360, damping: 16 }}
        className="flex flex-col items-center"
      >
        {/* Beaded pull chain */}
        <div className="flex flex-col items-center gap-[3px] py-0.5">
          {Array.from({ length: 8 }).map((_, i) => (
            <span
              key={i}
              className="block size-[4px] rounded-full border border-[#111218] bg-[#d8d1bf]"
            />
          ))}
        </div>

        {/* Pull Handle / Glowing Mini Bulb */}
        <span
          className={`flex size-9 items-center justify-center rounded-full border-[2.5px] border-[#111218] shadow-md transition-all group-hover:scale-110 ${
            isNight
              ? "bg-[#1a223d] text-[#f5d76e] shadow-[0_0_16px_rgba(245,215,110,0.45)]"
              : "bg-[#ffe184] text-[#111218] shadow-[0_0_18px_rgba(255,225,132,0.7)]"
          }`}
        >
          {isNight ? <Moon className="size-4" /> : <Sun className="size-4" />}
        </span>

        <span className="mt-1 rounded bg-[#111218]/75 px-1.5 py-0.5 font-mono text-[8px] tracking-wider text-[#f4f0e6] opacity-80 transition-opacity group-hover:opacity-100">
          {isNight ? "PULL · DAY" : "PULL · NIGHT"}
        </span>
      </motion.div>
    </button>
  );
}
