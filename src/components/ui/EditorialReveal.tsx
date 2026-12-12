"use client";

import { motion } from "framer-motion";

interface MaskedHeadlineProps {
  lines: string[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
}

const EDITORIAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Masked editorial line-by-line headline reveal on mount.
 * Each line glides smoothly upward out of an overflow-hidden clip mask.
 */
export function MaskedHeadline({
  lines,
  className = "",
  lineClassName = "",
  delay = 0.08,
  stagger = 0.11,
}: MaskedHeadlineProps) {
  return (
    <h1 className={className}>
      {lines.map((line, index) => (
        <span
          key={`${line}-${index}`}
          className="block overflow-hidden pb-[0.08em]"
        >
          <motion.span
            initial={{ y: "108%", opacity: 0.001 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{
              duration: 0.78,
              delay: delay + index * stagger,
              ease: EDITORIAL_EASE,
            }}
            className={`block will-change-transform ${lineClassName}`}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}

interface EditorialFadeProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function EditorialFade({
  children,
  delay = 0.32,
  className = "",
}: EditorialFadeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
