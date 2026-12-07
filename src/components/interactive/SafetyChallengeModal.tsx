"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CHALLENGE_QUESTIONS, type ChallengeOption } from "@/content/challenge";
import { DocumentaryModal } from "@/components/ui/DocumentaryModal";

type SafetyChallengeModalProps = {
  open: boolean;
  onClose: () => void;
};

type StepState =
  | { phase: "question"; index: number }
  | { phase: "feedback"; index: number; chosenSafe: boolean }
  | { phase: "complete" };

export function SafetyChallengeModal({
  open,
  onClose,
}: SafetyChallengeModalProps) {
  const [step, setStep] = useState<StepState>({ phase: "question", index: 0 });
  const [safeCount, setSafeCount] = useState(0);

  const resetChallenge = () => {
    setStep({ phase: "question", index: 0 });
    setSafeCount(0);
  };

  const handleClose = () => {
    onClose();
    setTimeout(resetChallenge, 220);
  };

  const handleAnswer = (option: ChallengeOption, index: number) => {
    if (option.isSafe) {
      setSafeCount((prev) => prev + 1);
    }
    setStep({ phase: "feedback", index, chosenSafe: option.isSafe });
  };

  const handleContinue = (index: number) => {
    if (index < CHALLENGE_QUESTIONS.length - 1) {
      setStep({ phase: "question", index: index + 1 });
    } else {
      setStep({ phase: "complete" });
    }
  };

  const currentQuestion =
    step.phase !== "complete" ? CHALLENGE_QUESTIONS[step.index] : null;

  return (
    <DocumentaryModal
      open={open}
      onClose={handleClose}
      ariaLabel="3-question digital safety challenge"
    >
      <AnimatePresence mode="wait">
        {step.phase === "question" && currentQuestion ? (
          <motion.div
            key={`q-${step.index}`}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.22 }}
            className="flex flex-col gap-6"
          >
            <div className="flex items-start justify-between gap-4 font-mono text-[11px] tracking-[1.3px]">
              <p className="text-accent-red-soft">
                CYBERSECURITY CHALLENGE / {currentQuestion.indexLabel}
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="cursor-pointer whitespace-nowrap text-text-primary transition-colors hover:text-accent-red-soft"
              >
                CLOSE ×
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {CHALLENGE_QUESTIONS.map((q, idx) => (
                <div
                  key={q.id}
                  className={`h-[2px] ${
                    idx <= step.index ? "bg-accent-red" : "bg-border-subtle"
                  }`}
                />
              ))}
            </div>

            <h2 className="font-display text-[38px] leading-none text-text-primary sm:text-[48px]">
              {currentQuestion.headlineLines[0]}
              <br />
              {currentQuestion.headlineLines[1]}
            </h2>

            <p className="text-base leading-[1.55] text-text-secondary sm:text-[17px]">
              {currentQuestion.prompt}
            </p>

            <div className="flex flex-col gap-3">
              {currentQuestion.options.map((option) => (
                <button
                  key={option.letter}
                  type="button"
                  onClick={() => handleAnswer(option, step.index)}
                  className="group flex w-full cursor-pointer items-start gap-5 bg-[#202020] px-5 py-4 text-left transition-colors hover:bg-[#2a2a2a]"
                >
                  <span className="mt-1 font-mono text-[11px] tracking-[1.3px] text-accent-red-soft">
                    {option.letter}
                  </span>
                  <span className="flex-1 text-base leading-[1.5] text-text-primary">
                    {option.text}
                  </span>
                </button>
              ))}
            </div>
          </motion.div>
        ) : null}

        {step.phase === "feedback" && currentQuestion ? (
          <motion.div
            key={`fb-${step.index}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="flex flex-col gap-6"
          >
            <div className="flex items-start justify-between gap-4 font-mono text-[11px] tracking-[1.3px]">
              <p className="text-accent-red-soft">
                ANSWER EXPLAINED / {currentQuestion.indexLabel}
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="cursor-pointer whitespace-nowrap text-text-primary transition-colors hover:text-accent-red-soft"
              >
                CLOSE ×
              </button>
            </div>

            <p className="font-mono text-[11px] tracking-[1.3px] text-accent-red-soft">
              {step.chosenSafe
                ? "●  GOOD INSTINCT"
                : "●  A SAFER CHOICE IS AVAILABLE"}
            </p>

            <h2 className="font-display text-[48px] leading-none text-text-primary sm:text-[65px]">
              {step.chosenSafe ? (
                <>
                  PAUSE. VERIFY.
                  <br />
                  PROTECT.
                </>
              ) : (
                <>
                  THE PRESSURE
                  <br />
                  IS PART OF THE TRAP.
                </>
              )}
            </h2>

            <p className="font-display text-[26px] leading-none text-text-primary sm:text-[31px]">
              {currentQuestion.feedbackRuleTitle}
            </p>

            <p className="text-base leading-[1.55] text-text-secondary sm:text-[18px]">
              {currentQuestion.feedbackExplanation}
            </p>

            <div className="pt-6">
              <button
                type="button"
                onClick={() => handleContinue(step.index)}
                className="flex w-full cursor-pointer items-center justify-between bg-accent-red px-6 py-5 font-mono text-[12px] tracking-[1.3px] text-text-primary transition-colors hover:bg-[#991f25] sm:w-[290px]"
              >
                <span>
                  {step.index < CHALLENGE_QUESTIONS.length - 1
                    ? "NEXT QUESTION"
                    : "FINISH THE CHALLENGE"}
                </span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </motion.div>
        ) : null}

        {step.phase === "complete" ? (
          <motion.div
            key="complete"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            className="flex flex-col gap-6"
          >
            <div className="flex items-start justify-between gap-4 font-mono text-[11px] tracking-[1.3px]">
              <p className="text-accent-red-soft">
                CYBERSECURITY CHALLENGE / COMPLETE
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="cursor-pointer whitespace-nowrap text-text-primary transition-colors hover:text-accent-red-soft"
              >
                CLOSE ×
              </button>
            </div>

            <p className="font-mono text-[11px] tracking-[1.3px] text-evidence-gold">
              0{safeCount} / 03 · EVERYDAY SAFETY
            </p>

            <h2 className="font-display text-[52px] leading-none text-text-primary sm:text-[68px]">
              THREE DECISIONS.
              <br />A SAFER START.
            </h2>

            <p className="text-xl leading-snug text-text-primary sm:text-2xl">
              The strongest habit is to pause before you trust.
            </p>

            <p className="text-base leading-[1.55] text-text-secondary sm:text-[17px]">
              Verify independently. Use unique passwords and MFA. Never share
              passwords or one-time codes with unsolicited callers or messages.
            </p>

            <div className="flex flex-col items-start gap-4 pt-6">
              <button
                type="button"
                onClick={handleClose}
                className="flex w-full cursor-pointer items-center justify-between bg-accent-red px-6 py-5 font-mono text-[12px] tracking-[1.3px] text-text-primary transition-colors hover:bg-[#991f25] sm:w-[310px]"
              >
                <span>RETURN TO THE DOCUMENTARY</span>
                <span aria-hidden="true">→</span>
              </button>

              <button
                type="button"
                onClick={resetChallenge}
                className="cursor-pointer font-mono text-[11px] tracking-[1.3px] text-text-secondary underline underline-offset-4 transition-colors hover:text-text-primary"
              >
                Retake challenge
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </DocumentaryModal>
  );
}
