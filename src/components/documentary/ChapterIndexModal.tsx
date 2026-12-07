"use client";

import { DOCUMENTARY_CHAPTERS } from "@/content/chapters";
import { DocumentaryModal } from "@/components/ui/DocumentaryModal";

type ChapterIndexModalProps = {
  open: boolean;
  activeChapterIndex: number;
  onClose: () => void;
  onSelectChapter: (slug: string) => void;
};

export function ChapterIndexModal({
  open,
  activeChapterIndex,
  onClose,
  onSelectChapter,
}: ChapterIndexModalProps) {
  return (
    <DocumentaryModal
      open={open}
      onClose={onClose}
      ariaLabel="After the Breach chapter index"
    >
      <div className="flex flex-col gap-7">
        <div className="flex items-start justify-between gap-4 font-mono text-[11px] tracking-[1.3px]">
          <p className="text-accent-red-soft">
            AFTER THE BREACH / CHAPTER INDEX
          </p>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer whitespace-nowrap text-text-primary transition-colors hover:text-accent-red-soft"
          >
            CLOSE ×
          </button>
        </div>

        <h2 className="font-display text-[44px] leading-none text-text-primary sm:text-[54px]">
          FOLLOW THE INVESTIGATION.
        </h2>

        <nav aria-label="Chapter index" className="flex flex-col">
          {DOCUMENTARY_CHAPTERS.map((chapter, index) => {
            const isCurrent = index === activeChapterIndex;
            return (
              <button
                key={chapter.slug}
                type="button"
                onClick={() => {
                  onClose();
                  onSelectChapter(chapter.slug);
                }}
                className="group flex w-full cursor-pointer items-center gap-6 border-t border-border-subtle py-3.5 text-left transition-colors hover:bg-bg-elevated/70"
              >
                <span className="font-mono text-[11px] tracking-[1.3px] text-accent-red-soft">
                  {chapter.number}
                </span>
                <span
                  className={`flex-1 font-display text-[25px] leading-none transition-colors ${
                    isCurrent
                      ? "text-accent-red-soft"
                      : "text-text-primary group-hover:text-accent-red-soft"
                  }`}
                >
                  {chapter.title}
                </span>
                <span
                  aria-hidden="true"
                  className="font-mono text-[11px] tracking-[1.3px] text-text-primary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  ↗
                </span>
              </button>
            );
          })}
        </nav>
      </div>
    </DocumentaryModal>
  );
}
