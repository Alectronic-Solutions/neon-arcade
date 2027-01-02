@AGENTS.md
# NEON ARCADE — SYSTEM CONSTITUTION

## 1. AESTHETIC ARCHITECTURE (Upscale Midnight Synthwave)
- **Vibe:** High-end retro arcade & private party venue. Nostalgic, electrifying, boutique, tactile. Zero cheesy vector clip-art.
- **Palette (Tailwind v4 Dark Canvas Natively):**
  - Background: `#0B0A16` (Deep CRT Twilight / Obsidian Purple)
  - Surface/Cards: `#15132B` (Midnight Indigo)
  - Primary Typography: `#F8F8FF` (CRT Phosphor White)
  - Secondary Text: `#A39FD1` (Muted Lavender)
  - Neon Cyan Glow (UI Accents & Borders): `#00F0FF`
  - Neon Magenta Glow (High-Intent Conversion Triggers): `#FF007F`
  - Electric Yellow (Token ledgers / Warnings): `#FFE600`
- **Typography:**
  - Headers: Wide, aggressive, geometric uppercase sans-serif (`font-extrabold tracking-widest uppercase`).
  - Booking Ledgers & Game Specs: Strict monospace (mimicking an old arcade high-score screen).
- **CSS Atmosphere:** 
  - Interactive buttons and active card states must utilize subtle CSS neon glows (e.g., `box-shadow: 0 0 20px rgba(255, 0, 127, 0.3)`).
  - Apply an ultra-subtle CRT scanline CSS overlay across the canvas (1.5% opacity) to give the screen physical arcade monitor depth.

## 2. REVENUE & BOOKING MODULES (Core Features)
- **Tiered Party Package Matrix (`PartyPackages.tsx`):**
  - 3 distinct side-by-side columns: *Player 1* (Kids/Casual), *High Roller* (Teens/Birthdays), and *Arcade Royalty* (Full Venue Buyout).
  - Use glowing 1px cyan borders (`#00F0FF`) for standard tiers, and a glowing magenta border (`#FF007F`) for the featured tier.
- **Private Event Booking Triage (`EventBooking.tsx`):**
  - Step 1: Event Type toggle (Kids Birthday, Adult Milestone, Corporate Buyout).
  - Step 2: Interactive date & time slot selector.
  - Step 3: Guest count slider (10 to 150 guests) that dynamically calculates token bundles and pizza add-ons in real-time monospace type.
- **Game Catalog Matrix (`GameCatalog.tsx`):**
  - Filterable tabs: *All, 1970s Golden Age, 1980s Classics, 90s Fighters, Pinball & Rhythm*.
  - Cards display cabinet names, release year, and player capacity in bright green CRT monospace text.
- **Analog Flash Gallery (`Gallery.tsx`):** Masonry grid showcasing high-contrast, flash-style candid event photos against the dark indigo canvas.

## 3. ANTI-SLOP COPY & LOCAL SEO LAWS
- **Banned Copy:** "Level up your party", "Step into a time machine", "Get your game on", "Nostalgia overload", "Ultimate gaming experience".
- **Approved Tone:** Hospitality-focused, energetic, frictionless, authoritative. (e.g., "Private cabinet access.", "Unlimited free-play card bundles.", "Dedicated party host assigned to every booking.")
- **Local SEO:** Inject JSON-LD schema for `EntertainmentBusiness` and `EventVenue`, defining maximum guest capacity, neighborhood cross-streets, parking details, and deposit structures.

## The opening video

`src/components/OpeningVideo.tsx` plays `public/video/opening.mp4` (and `opening-p.mp4`, an upright cut for phones) behind the home page heading. The first frame is a plain picture (`opening.avif`), so the page is complete without the video. It loads after the page, pauses off screen, has a pause button, and never loads with reduced motion or data saver. Layout is in `opening.css` beside it. The scroll scene sits right below in a `.follow` wrapper that fades it in.

## Forms, chat and security

Asked for by Alec on January 1, 2027. These replace anything older in this file about FormSubmit or other form services.

- Every form ends in `sayThanks()` (`src/components/ThankYou.tsx`): a window that says "Thank you" and how to reach Alec. Nothing is sent or saved, and no form has an `action`.
- The chat opens from a plain text link on a tab at the bottom right, and from "Ask a question" in the footer (`data-ask`). `useAskTab.ts` keeps the tab on top of the phone bar (`data-action-bar`) and hides it while the footer link is on screen.
- `scripts/secure.mjs` runs after every build. It gives each page its own Content-Security-Policy and writes `out/_headers`. Inline event handlers and scripts from other sites will not run. Keep `npm audit` at 0.
- Accessibility target: WCAG 2.2 AA. Windows over the page use a native `<dialog>` or `useModal`.
