"use client";

import { AnimatePresence, motion } from "framer-motion";
import { RISK_CATEGORIES, type RiskCategoryId } from "@/content/risks";
import { DocumentaryModal } from "@/components/ui/DocumentaryModal";

type RiskExplorerModalProps = {
  open: boolean;
  activeCategory: RiskCategoryId;
  onSelectCategory: (id: RiskCategoryId) => void;
  onClose: () => void;
};

export function RiskExplorerModal({
  open,
  activeCategory,
  onSelectCategory,
  onClose,
}: RiskExplorerModalProps) {
  const category =
    RISK_CATEGORIES.find((item) => item.id === activeCategory) ??
    RISK_CATEGORIES[0];

  return (
    <DocumentaryModal
      open={open}
      onClose={onClose}
      ariaLabel={`Privacy risk explorer: ${category.listLabel}`}
    >
      <div className="flex flex-col gap-7">
        <div className="flex items-start justify-between gap-4 font-mono text-[11px] tracking-[1.3px]">
          <p className="text-accent-red-soft">
            DATA RISK / NO LEAKED RECORDS
          </p>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer whitespace-nowrap text-text-primary transition-colors hover:text-accent-red-soft"
          >
            CLOSE ×
          </button>
        </div>

        <div
          role="tablist"
          aria-label="Data risk categories"
          className="grid grid-cols-1 gap-3 sm:grid-cols-3"
        >
          {RISK_CATEGORIES.map((item) => {
            const isSelected = item.id === category.id;
            return (
              <button
                key={item.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => onSelectCategory(item.id)}
                className={`cursor-pointer px-5 py-[18px] text-left font-mono text-[11px] tracking-[1.3px] text-text-primary transition-colors ${
                  isSelected
                    ? "bg-accent-red"
                    : "bg-bg-button-muted hover:bg-border-subtle"
                }`}
              >
                {item.tabLabel}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={category.id}
            role="tabpanel"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-7"
          >
            <h2 className="font-display text-[44px] leading-none text-text-primary sm:text-[59px]">
              {category.headlineLines[0]}
              <br />
              {category.headlineLines[1]}
            </h2>

            <p className="text-base leading-[1.55] text-text-secondary sm:text-[17px]">
              {category.summary}
            </p>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-12">
              <div className="flex flex-col gap-3">
                <p className="font-mono text-[11px] tracking-[1.3px] text-accent-red-soft">
                  POTENTIAL MISUSE · HYPOTHETICAL RISK
                </p>
                <p className="text-base leading-[1.55] text-text-primary">
                  {category.misuse}
                </p>
              </div>
              <div className="flex flex-col gap-3">
                <p className="font-mono text-[11px] tracking-[1.3px] text-accent-red-soft">
                  PROTECTIVE ACTION
                </p>
                <p className="text-base leading-[1.55] text-text-primary">
                  {category.action}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <p className="font-mono text-[11px] tracking-[1.3px] text-text-secondary">
          EDUCATIONAL CATEGORIES / NOT A FORENSIC INVENTORY
        </p>
      </div>
    </DocumentaryModal>
  );
}
