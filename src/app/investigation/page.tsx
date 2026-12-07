import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "The Investigation — AFTER THE BREACH",
  description:
    "Chapter-based interactive documentary examining the 2023 PhilHealth Medusa ransomware incident.",
};

export default function InvestigationPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-4xl flex-col justify-center gap-6 px-6 py-20">
      <p className="font-mono text-[11px] tracking-[1.5px] text-accent-red-soft">
        DOCUMENTARY ROUTE / SCAFFOLD
      </p>
      <h1 className="font-display text-6xl leading-none text-text-primary">
        THE INVESTIGATION
      </h1>
      <p className="max-w-xl text-base leading-relaxed text-text-secondary">
        Chapter-based documentary experience will be implemented here using the
        Figma v1 layout and verified content dataset.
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
