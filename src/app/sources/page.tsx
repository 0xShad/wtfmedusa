import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sources & Evidence Archive — AFTER THE BREACH",
  description:
    "Verified official statements, government advisories, laws, and reputable reporting supporting AFTER THE BREACH.",
};

export default function SourcesPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-4xl flex-col justify-center gap-6 px-6 py-20">
      <p className="font-mono text-[11px] tracking-[1.5px] text-evidence-gold">
        EVIDENCE ARCHIVE / SCAFFOLD
      </p>
      <h1 className="font-display text-6xl leading-none text-text-primary">
        SOURCES &amp; REFERENCES
      </h1>
      <p className="max-w-xl text-base leading-relaxed text-text-secondary">
        Traceable primary sources from NPC, PhilHealth, DICT, Philippine laws,
        and credible reporting will be cataloged here.
      </p>
      <div>
        <Link
          href="/"
          className="font-mono text-[11px] tracking-[1.5px] text-text-primary underline underline-offset-4 hover:text-accent-red-soft"
        >
          ← BACK TO OPENING
        </Link>
      </div>
    </main>
  );
}
