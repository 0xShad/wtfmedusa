"use client";

import { AnimatePresence, motion } from "framer-motion";
import { TIMELINE_EVENTS } from "@/content/timeline";
import { SOURCE_MAP } from "@/content/sources";
import { DocumentaryModal } from "@/components/ui/DocumentaryModal";

type TimelineEvidenceModalProps = {
  eventIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
};

export function TimelineEvidenceModal({
  eventIndex,
  onClose,
  onSelectIndex,
}: TimelineEvidenceModalProps) {
  const isOpen = eventIndex !== null;
  const activeIndex = eventIndex ?? 0;
  const event = TIMELINE_EVENTS[activeIndex] ?? TIMELINE_EVENTS[0];
  const primarySource = SOURCE_MAP[event.sourceIds[0]];
  const isLast = activeIndex === TIMELINE_EVENTS.length - 1;
  const nextIndex = isLast ? 0 : activeIndex + 1;

  return (
    <DocumentaryModal
      open={isOpen}
      onClose={onClose}
      ariaLabel={`Timeline evidence ${event.indexLabel}: ${event.modalTitle}`}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={event.id}
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -16 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-7"
        >
          <div className="flex items-start justify-between gap-4 font-mono text-[11px] tracking-[1.3px]">
            <p className="text-accent-red-soft">
              EVIDENCE / {event.indexLabel}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer whitespace-nowrap text-text-primary transition-colors hover:text-accent-red-soft"
            >
              CLOSE ×
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[1.3px]">
            <span className="text-text-primary">{event.fullDate}</span>
            <span className="border border-evidence-gold/50 px-2 py-0.5 text-[10px] text-evidence-gold">
              CONFIRMED
            </span>
          </div>

          <h2 className="font-display text-[44px] leading-none text-text-primary sm:text-[61px]">
            {event.modalTitle}
          </h2>

          <p className="text-base leading-[1.55] text-text-secondary sm:text-[18px]">
            {event.modalSummary}
          </p>

          {event.contextLabel && event.contextNote ? (
            <div className="flex flex-col gap-3 border-l-2 border-accent-red pl-5">
              <p className="font-mono text-[11px] tracking-[1.3px] text-accent-red-soft">
                {event.contextLabel}
              </p>
              <p className="text-[15px] leading-[1.55] text-text-primary">
                {event.contextNote}
              </p>
            </div>
          ) : null}

          <div className="flex flex-col gap-4 pt-6 sm:flex-row sm:gap-6">
            {primarySource ? (
              <a
                href={primarySource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-between bg-bg-button-muted px-5 py-[18px] font-mono text-[11px] tracking-[1.3px] text-text-primary transition-colors hover:bg-border-subtle sm:max-w-[290px]"
              >
                <span>READ OFFICIAL SOURCE</span>
                <span aria-hidden="true">↗</span>
              </a>
            ) : null}

            <button
              type="button"
              onClick={() => onSelectIndex(nextIndex)}
              className="flex flex-1 cursor-pointer items-center justify-between bg-accent-red px-5 py-[18px] font-mono text-[11px] tracking-[1.3px] text-text-primary transition-colors hover:bg-[#991f25] sm:max-w-[290px]"
            >
              <span>{isLast ? "BACK TO FIRST EVENT" : "NEXT EVENT"}</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </DocumentaryModal>
  );
}
