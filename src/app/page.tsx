import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col justify-between bg-bg-primary px-6 py-8 md:px-16">
      <header className="flex items-center justify-between border-b border-border-subtle pb-5">
        <div className="flex items-center gap-4">
          <span className="font-display text-2xl leading-none tracking-wide text-text-primary">
            A / B
          </span>
          <span className="font-mono text-[11px] tracking-[1.5px] text-text-secondary">
            AN INTERACTIVE DOCUMENTARY
          </span>
        </div>
        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-6 font-mono text-[11px] tracking-[1.5px] text-text-primary"
        >
          <Link href="/investigation" className="hover:text-accent-red-soft">
            INVESTIGATION
          </Link>
          <Link href="/sources" className="hover:text-accent-red-soft">
            SOURCES
          </Link>
          <Link href="/about" className="hover:text-accent-red-soft">
            ABOUT
          </Link>
        </nav>
      </header>

      <section className="mx-auto flex w-full max-w-5xl flex-col gap-6 py-20">
        <p className="font-mono text-[11px] tracking-[1.5px] text-accent-red-soft">
          ● THE PHILHEALTH FILES / 2023
        </p>
        <div className="flex flex-col gap-3">
          <h1 className="font-display text-7xl leading-[0.86] text-text-primary sm:text-8xl md:text-[128px]">
            AFTER THE
            <br />
            BREACH
          </h1>
          <p className="font-display text-3xl tracking-[4px] text-text-primary">
            THE MEDUSA INCIDENT
          </p>
        </div>
        <p className="max-w-xl text-base leading-relaxed text-text-secondary">
          Project scaffold initialized with Figma v1 design tokens, Next.js App
          Router, and typed documentary architecture. Ready for v1 UI
          implementation.
        </p>
        <div className="pt-2">
          <Link
            href="/investigation"
            className="inline-flex items-center bg-accent-red px-6 py-4 font-mono text-[11px] tracking-[1.5px] text-text-primary transition-opacity hover:opacity-90"
          >
            BEGIN INVESTIGATION →
          </Link>
        </div>
      </section>

      <footer className="border-t border-border-subtle pt-5 font-mono text-[11px] tracking-[1.3px] text-text-secondary">
        AFTER THE BREACH — DIGITAL ADVOCACY PROJECT SCAFFOLD
      </footer>
    </main>
  );
}
