"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Calendar } from "lucide-react";
import { TIMELINE_EVENTS } from "@/content/timeline";
import { SOURCE_MAP } from "@/content/sources";
import { playUiSound } from "@/lib/sound";

type CalendarModalProps = {
  open: boolean;
  soundEnabled: boolean;
  onClose: () => void;
};

type MonthKey = "sep" | "oct";

const MONTHS: Record<
  MonthKey,
  {
    label: string;
    startOffset: number; // 0 = Sun, 5 = Fri (Sep 1, 2023 was Friday; Oct 1, 2023 was Sunday)
    days: number;
    markedDays: Record<number, number>; // day -> TIMELINE_EVENTS index
  }
> = {
  sep: {
    label: "SEPTEMBER 2023",
    startOffset: 5,
    days: 30,
    markedDays: { 22: 0, 25: 1 },
  },
  oct: {
    label: "OCTOBER 2023",
    startOffset: 0,
    days: 31,
    markedDays: { 2: 2, 6: 3 },
  },
};

const WEEKDAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

export function CalendarModal({
  open,
  soundEnabled,
  onClose,
}: CalendarModalProps) {
  const [month, setMonth] = useState<MonthKey>("sep");
  const [selectedEventIdx, setSelectedEventIdx] = useState(0);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const currentMonth = MONTHS[month];
  const activeEvent = TIMELINE_EVENTS[selectedEventIdx] ?? TIMELINE_EVENTS[0];
  const activeSource = SOURCE_MAP[activeEvent.sourceIds[0]];

  const handleSelectMonth = (nextMonth: MonthKey) => {
    playUiSound("paper", soundEnabled);
    setMonth(nextMonth);
    setSelectedEventIdx(nextMonth === "sep" ? 0 : 2);
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="September and October 2023 Incident Wall Calendar"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 18 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] w-full max-w-[820px] flex-col overflow-hidden rounded-xl border-[3px] border-[#111218] bg-[#f4f0e6] text-[#141312] shadow-[0_28px_90px_rgba(0,0,0,0.85)]"
          >
            {/* Red Wall Calendar Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#111218] bg-[#b3262d] px-6 py-4 text-[#f4f0e6]">
              <div className="flex items-center gap-2.5">
                <Calendar className="size-5" />
                <span className="font-display text-[28px] leading-none tracking-wider">
                  {currentMonth.label} · INCIDENT CALENDAR
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleSelectMonth("sep")}
                  className={`cursor-pointer rounded px-3 py-1 font-mono text-[10px] font-semibold tracking-wider ${
                    month === "sep"
                      ? "bg-[#f4f0e6] text-[#141312]"
                      : "bg-[#8d1d22] text-[#f4f0e6] hover:bg-[#75171b]"
                  }`}
                >
                  SEP 2023
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectMonth("oct")}
                  className={`cursor-pointer rounded px-3 py-1 font-mono text-[10px] font-semibold tracking-wider ${
                    month === "oct"
                      ? "bg-[#f4f0e6] text-[#141312]"
                      : "bg-[#8d1d22] text-[#f4f0e6] hover:bg-[#75171b]"
                  }`}
                >
                  OCT 2023
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="ml-2 cursor-pointer font-mono text-[11px] font-semibold text-[#f4f0e6] hover:opacity-80"
                >
                  CLOSE ×
                </button>
              </div>
            </div>

            <div className="grid flex-1 grid-cols-1 gap-6 overflow-y-auto p-6 md:grid-cols-12">
              {/* Calendar Grid */}
              <div className="flex flex-col gap-2 md:col-span-7">
                <div className="grid grid-cols-7 gap-1 text-center font-mono text-[10px] font-bold text-[#5a554c]">
                  {WEEKDAYS.map((d) => (
                    <span key={d}>{d}</span>
                  ))}
                </div>

                <div className="grid grid-cols-7 gap-1.5">
                  {Array.from({ length: currentMonth.startOffset }).map(
                    (_, i) => (
                      <div key={`empty-${i}`} className="h-10" />
                    ),
                  )}
                  {Array.from({ length: currentMonth.days }).map((_, i) => {
                    const day = i + 1;
                    const eventIdx = currentMonth.markedDays[day];
                    const hasEvent = eventIdx !== undefined;
                    const isSelected = hasEvent && eventIdx === selectedEventIdx;

                    if (hasEvent) {
                      return (
                        <button
                          key={day}
                          type="button"
                          onClick={() => {
                            playUiSound("check", soundEnabled);
                            setSelectedEventIdx(eventIdx);
                          }}
                          className={`relative flex h-10 cursor-pointer items-center justify-center rounded-full border-2 font-mono text-xs font-bold transition-transform hover:scale-110 ${
                            isSelected
                              ? "border-[#b3262d] bg-[#b3262d] text-[#f4f0e6]"
                              : "border-[#b3262d] bg-[#f4e4e2] text-[#b3262d]"
                          }`}
                        >
                          {day}
                        </button>
                      );
                    }

                    return (
                      <div
                        key={day}
                        className="flex h-10 items-center justify-center rounded border border-[#141312]/10 font-mono text-xs text-[#6d685e]"
                      >
                        {day}
                      </div>
                    );
                  })}
                </div>

                <p className="pt-1 font-mono text-[10px] text-[#5a554c]">
                  CLICK ANY RED-CIRCLED DATE TO INSPECT THE OFFICIAL RECORD.
                </p>
              </div>

              {/* Selected Date Event Detail */}
              <div className="flex flex-col justify-between gap-4 rounded-lg border-2 border-[#141312] bg-[#ece6d8] p-5 md:col-span-5">
                <div className="flex flex-col gap-3">
                  <span className="font-mono text-[10px] font-bold tracking-wider text-[#b3262d]">
                    {activeEvent.fullDate} · CONFIRMED
                  </span>
                  <h3 className="font-display text-[32px] leading-[0.94] text-[#141312]">
                    {activeEvent.modalTitle}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#2b2927]">
                    {activeEvent.modalSummary}
                  </p>
                  {activeEvent.contextNote ? (
                    <p className="border-l-2 border-[#b3262d] pl-3 text-[11px] leading-relaxed text-[#141312]">
                      {activeEvent.contextNote}
                    </p>
                  ) : null}
                </div>

                {activeSource ? (
                  <a
                    href={activeSource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-fit items-center gap-1.5 bg-[#141312] px-3.5 py-2 font-mono text-[10px] tracking-wider text-[#f4f0e6] hover:bg-[#b3262d]"
                  >
                    <span>OFFICIAL SOURCE</span>
                    <ExternalLink className="size-3" />
                  </a>
                ) : null}
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
