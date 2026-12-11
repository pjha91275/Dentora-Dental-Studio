# DENTORA – Dental Studio (`Your Smile, Our Passion.`)

A modern, responsive three-section dental clinic website built with **Next.js (App Router)**, **React**, **Tailwind CSS**, and **Plus Jakarta Sans** font optimization for **Assessment WEB-052**.

- **GitHub Repository:** https://github.com/pjha91275/Dentora-Dental-Studio
- **Live Website (Vercel):** https://dentora-dentalstudio.vercel.app/

> **Assessment Notice:** Clinic details (`101, Smile Avenue, Mumbai`), doctors, testimonials, and sample scenarios are fictional demonstration content. Client-side validation runs before submitting valid enquiries to the configured Formspree endpoint (`https://formspree.io/f/mbgygagl`).

---

## Features

- **Sticky & Mobile Navigation (`Navbar.tsx`):** `DENTORA` emblem and wordmark, active section indicators (`Home`, `About`, `Treatments`, `Contact`), prominent **Book Appointment** button, and an accessible mobile menu drawer that closes on section selection or `Escape`.
- **Section 1 — Hero & Studio Overview (`Hero.tsx`):** Two-column desktop layout featuring `"Your Smile Deserves the Best Care."`, trust pillars, dentist-patient consultation photography, and an integrated `#about` band showcasing fictional doctors, studio metrics, and patient testimonials.
- **Section 2 — Dental Treatments (`Treatments.tsx` & `TreatmentCard.tsx`):** Six core dental services (`General Dentistry`, `Teeth Whitening`, `Dental Implants`, `Orthodontics`, `Root Canal Treatment`, `Cosmetic Dentistry`) with distinct real photography and **Book This Treatment** buttons that pre-select the appointment dropdown in Section 3.
- **Section 3 — Appointment Booking & Contact (`Appointment.tsx`):** Validated 7-field appointment form enforcing Indian mobile number validation (`+91 98765 43210` / 10 digits starting `6–9`), email format, mandatory treatment and time selection, non-past/Monday–Saturday date checks, inline error alerts, and Formspree submission confirmation, paired with clickable Mumbai contact links and a fictional location map preview.
- **Footer (`Footer.tsx`):** Brand mark, tagline, quick navigation, treatment shortcuts, Mumbai contact details, social icon links, and copyright notice.

---

## Technology Stack

- **Framework:** Next.js 15 (App Router) & React 19
- **Language:** TypeScript / ES6+ JavaScript
- **Styling & Icons:** Tailwind CSS v4 & Lucide React
- **Optimization:** Next.js `Image` component (`next/image`) and `next/font/local` (`Plus Jakarta Sans`)
- **Testing & QA:** Vitest, React Testing Library, ESLint, and Playwright
- **Hosting:** Vercel

---

## Local Setup & Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run unit & component tests (Vitest)
npm test

# Run ESLint
npm run lint

# Build production bundle
npm run build
```

---

## Submission Deliverables (`FINAL_SUBMISSION/`)

- `FINAL_SUBMISSION/Presentation/DENTORA_Project_Presentation.pptx` (5-slide project presentation with live screenshots)
- `FINAL_SUBMISSION/Documentation/Detailed_Implementation_Notes.pdf` (3-page technical implementation notes)
- `FINAL_SUBMISSION/Testing/Testing_and_Acceptance_Report.md` (full QA & acceptance report)
- `FINAL_SUBMISSION/Screenshots/` (`homepage.png`, `treatments.png`, `appointment.png`, `form-validation.png`, `mobile-view.png`)

---

## Vercel Deployment

1. Push the repository to GitHub (`git push -u origin main`).
2. Import **`pjha91275/Dentora-Dental-Studio`** at [vercel.com/new](https://vercel.com/new).
3. Keep the default **Next.js** build command (`npm run build`) and deploy to `https://dentora-dentalstudio.vercel.app/`.
