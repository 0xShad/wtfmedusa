---
description: Next.js 16 App Router architecture, Server/Client component boundaries, and static-first conventions.
---

# Architecture & Next.js 16 Rules

1. **Verify Next.js 16 APIs first:** Before using routing, metadata, caching, or layout APIs, consult `node_modules/next/dist/docs/` rather than relying on older Next.js conventions.
2. **Static, content-driven architecture:** Do not add a backend API, database, authentication, or user accounts. Keep documentary copy, timelines, quiz questions, and citations in typed files under `src/content/` using types from `src/types/content.ts`.
3. **Server Components by default:** Keep pages and structural sections as Server Components. Add `"use client"` only to components that require browser state, scroll listeners, GSAP/Framer Motion animations, or interactive controls (e.g., under `src/components/interactive/`).
4. **Route map:** Preserve the PRD routes (`/`, `/investigation`, `/sources`, `/about`). Chapters may be anchored within the main documentary experience rather than split into separate routes per chapter.
5. **Accessibility & resilience:** Use semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), logical heading hierarchy, visible `:focus-visible` states, and keyboard-accessible drawers/modals. Content must remain readable if JavaScript animations fail or reduced motion is enabled.
6. **Zero PII collection:** Never add forms, inputs, or telemetry that collect PhilHealth PINs, passwords, health records, or personal visitor details.
