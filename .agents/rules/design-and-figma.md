---
description: Figma v1 design tokens, typography, imagery restrictions, and motion restraint rules.
---

# Design System & Figma v1 Rules

## Figma Authority

- **Primary Figma File:** `https://www.figma.com/design/hdzPKrFTzDBZ9G5Oc8XahB/medusa?node-id=0-1` (`fileKey: hdzPKrFTzDBZ9G5Oc8XahB`).
- When visual tokens or layouts differ between Figma v1 and the PRD, **Figma v1 wins** for styling and layout.
- Always fetch live design context via Figma MCP (`get_design_context`) before implementing a frame, and download any referenced static assets locally into `public/` rather than leaving temporary Figma URLs in code.

## Color Tokens (`src/app/globals.css`)

Use the semantic Tailwind theme classes defined in `src/app/globals.css` rather than arbitrary hex values:

- Surfaces: `bg-bg-primary` (`#080808`), `bg-bg-secondary` (`#101010`), `bg-bg-panel` (`#111111`), `bg-bg-elevated` (`#141414`), `bg-bg-surface-warm` (`#1c1919`), `bg-bg-button-muted` (`#222222`), `bg-bg-tint-dark` (`#131010`), `bg-bg-tint-crimson` (`#211315`)
- Borders: `border-border-subtle` (`#343331`), `border-border-muted` (`#62605c`)
- Text: `text-text-primary` (`#f1efe9`), `text-text-secondary` (`#a4a29e`)
- Accents: `bg-accent-red` / `text-accent-red` (`#b3262d`), `text-accent-red-soft` (`#df575c`), `text-evidence-gold` (`#d5a34a`)

Use red sparingly. Avoid neon glows, excessive gradients, or generic cybersecurity dashboard aesthetics.

## Typography

- **Display / Headlines:** `font-display` (`Bebas Neue`)
- **Body copy:** `font-sans` (`Inter`)
- **Technical / Evidence kickers & buttons:** `font-mono` (`IBM Plex Mono`)
- **Selective editorial emphasis:** `font-serif` (`Playfair Display`)

## Imagery & Motion

- **Allowed imagery:** Atmospheric server rooms, institutional architecture, anonymous human silhouettes, restrained documentary compositions.
- **Forbidden imagery:** Hooded hacker stock clichés, Matrix code rain, fake screenshots of leaked records, fabricated evidence, or unrelated cyberattack photos presented as the actual PhilHealth incident.
- **Motion restraint:** Use GSAP + ScrollTrigger for restrained scrollytelling and Framer Motion for UI transitions. Never hide critical content behind animations, avoid scroll hijacking, and always honor `prefers-reduced-motion`.
