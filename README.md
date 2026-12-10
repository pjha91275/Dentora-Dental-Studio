# Aurelia Dental Studio — Assessment WEB-052 Prototype

A responsive, accessible three-section dental clinic prototype built with **React**, **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**, designed for deployment on **Vercel**.

> **Synthetic Prototype Notice:** All clinic details, doctors, pricing, schedules, and booking confirmations are 100% fictional and synthetic for demonstration purposes. Form validation runs entirely client-side without transmitting or storing real data.

---

## Live Preview & Deliverables

- **Stack:** Next.js 15 + React 19 + TypeScript + Tailwind CSS v4 + Lucide Icons + Vitest
- **Deliverables in Repository:**
  - Source code (`src/`)
  - Day 1 Business Brief, Sitemap & Wireframes (`docs/BUSINESS_BRIEF_AND_SITEMAP.md`)
  - Detailed Implementation Notes (`docs/IMPLEMENTATION_NOTES.md`)
  - Presentation Deck (`docs/Aurelia_Dental_Studio_Assessment_WEB052.pptx`)

---

## Implemented Three-Section Architecture

1. **Navigation (`src/components/Navbar.tsx`)**
   - Sticky responsive header with smooth section anchors (`#hero`, `#treatments`, `#booking`).
   - Accessible mobile drawer (`aria-expanded`, `aria-controls`, Escape-key dismissal, focus management).
2. **Section 1 — Hero (`src/components/HeroSection.tsx`)**
   - Single semantic `<h1>`, clear value proposition, primary/secondary CTAs, synthetic studio trust metrics, and bespoke fictional interior photography.
3. **Section 2 — Treatments & Care (`src/components/TreatmentsSection.tsx`)**
   - Interactive category filters (`All`, `Preventive`, `Cosmetic`, `Restorative`).
   - 6 treatment cards (`<h3>`) displaying duration, synthetic fee ranges, and highlights.
   - **Select & Book** interaction pre-fills the booking form dropdown and scrolls smoothly to `#booking`.
4. **Section 3 — Booking & Enquiry (`src/components/BookingSection.tsx`)**
   - Validated 8-field form with explicit `<label>` associations, `<fieldset>`/`<legend>` radio windows, inline error alerts, clickable error summary banner (`role="alert"`), and synthetic confirmation summary (`ADS-2026-XXXX`).

---

## Local Development & Verification

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Run unit & component tests
npm test

# Run linter
npm run lint

# Create production build
npm run build
```

---

## Vercel Deployment

This project is configured for zero-config deployment on Vercel:
1. Push this repository to GitHub.
2. Import the GitHub repository in the Vercel dashboard (`Framework Preset: Next.js`).
3. Deploy — `next build` builds cleanly with zero backend secrets required.
