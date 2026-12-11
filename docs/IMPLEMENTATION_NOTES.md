# Detailed Implementation Notes — DENTORA Dental Studio (WEB-052)

## 1. Project Architecture

The application uses **Next.js 15 App Router** and **React 19** with a clean separation between data, validation rules, and UI presentation:

- **`src/app/layout.tsx` & `src/app/globals.css`:** Configures SEO metadata (`title`, `description`, `keywords`, `openGraph`), loads `Plus Jakarta Sans` via Next.js `next/font/local` (`src/app/fonts/PlusJakartaSans-Latin.woff2`), applies the `#1677FF` / `#0756C9` / `#111827` / `#FFFFFF` / `#EFF6FF` / `#F5F7FA` / `#64748B` design tokens, and honors `prefers-reduced-motion`.
- **`src/components/DentoraClinic.tsx`:** Coordinates shared `selectedTreatment` state between Section 2 (`Treatments`) and Section 3 (`Appointment`), tracks scroll position to highlight active navigation links, and manages smooth scrolling + keyboard focus transfer.
- **`src/components/SectionHeading.tsx` & `src/components/TreatmentCard.tsx`:** Reusable UI primitives keeping layout hierarchy and card styling consistent without duplicated JSX.
- **`src/data/dentoraData.ts`:** Centralized synthetic studio info, 6 treatments, 3 fictional clinicians, 2 patient testimonials, and studio time slots.
- **`src/lib/appointmentValidation.ts`:** Pure TypeScript validation logic decoupled from React UI state.

---

## 2. Design System & Visual Direction

- **Palette:** Bright Blue (`#1677FF`) primary actions and active states; Deep Blue (`#0756C9`) hover/badge emphasis; Black (`#111827`) headings; White (`#FFFFFF`) primary canvas; Light Blue (`#EFF6FF`) trust surfaces and active highlights; Light Grey (`#F5F7FA`) alternating bands; Slate (`#64748B`) secondary text.
- **Imagery:** Eight distinct, high-resolution dental photographs stored locally under `public/images/` (`hero-dental.jpg`, `clinic-interior.jpg`, `general-dentistry.jpg`, `teeth-whitening.jpg`, `dental-implants.jpg`, `orthodontics.jpg`, `root-canal.jpg`, `cosmetic-dentistry.jpg`), rendered with `next/image` (`sizes`, `priority` on Hero, lazy loading on lower sections, descriptive `alt` text).

---

## 3. Form Validation Implementation (`src/lib/appointmentValidation.ts`)

All validation executes strictly on the client with `noValidate` on `<form>`:
- **Full Name:** Mandatory, minimum 2 characters, letters/spaces/punctuation check.
- **Email Address:** Mandatory, standard email format validation.
- **Phone Number (`isValidIndianMobile`):** Strips spaces/hyphens/parentheses, handles optional `+91` / `91` / `0` prefix, and verifies a valid 10-digit Indian mobile number beginning with `6`, `7`, `8`, or `9`.
- **Select Treatment:** Mandatory, verified against valid treatment IDs; automatically synced when clicking **Book This Treatment**.
- **Preferred Appointment Date:** Mandatory, uses local ISO date (`getLocalIsoDate`) to reject past dates and rejects Sundays (clinic open Monday – Saturday).
- **Preferred Time:** Mandatory selection from clinic operating windows (`09:30 AM` – `06:30 PM`).
- **Message:** Optional, capped at 500 characters with live counter.
- **Feedback & Demo Privacy:** Invalid submissions highlight failing inputs (`aria-invalid="true"`), display inline errors linked via `aria-describedby`, and focus an accessible `role="alert"` error summary banner. Valid submissions display `"Thank you for choosing Dentora! Your appointment request has been recorded in this demo. Our team would get in touch with you shortly."` with zero network requests.

---

## 4. Responsive Design & Verified Acceptance Results

Verified after final edits across automated unit/UI tests, linting, production build, and live headless Chromium (`next start`):

| Check | Scope / Tool | Observed Result |
|---|---|---|
| **Unit & Component Tests** | `npm test` (`vitest run`) | **10 / 10 passed** across `appointmentValidation.test.ts` (6) and `DentoraClinic.test.tsx` (4) |
| **ESLint** | `npm run lint` | **0 errors, 0 warnings** |
| **Production Build** | `npm run build` | Compiled cleanly (`/` prerendered `17.5 kB`, First Load JS `120 kB`) |
| **Three-Section DOM** | Playwright & Vitest | `main > section` count = **3** (`home`, `treatments`, `contact`), `1` `<h1>` |
| **Image Loading** | Playwright (`1280×800`) | All **8 / 8** images loaded (`complete: true`, `naturalWidth` 1200–1400) |
| **Viewport Overflow** | Playwright (`360px`, `390px`, `768px`, `1280px`, `1440px`) | `scrollWidth === innerWidth` at every width (**0px horizontal overflow**) |
| **Mobile Navigation** | Playwright (`360×780`) | Drawer opens, closes on section link click & `Escape` key |
| **Keyboard Navigation** | Playwright `Tab` sequence | Reaches skip link, logo, `Home`, `About`, `Treatments`, `Contact`, `Book Appointment` |
| **Validation & Privacy** | Playwright form test | Invalid Indian mobile/email trigger `#contact` `role="alert"`; valid submit shows exact demo confirmation with **0** non-GET requests and **0** console errors |

---

## 5. Vercel Deployment Instructions

1. Push the repository to GitHub (`git push -u origin main`).
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Deploy using the default Next.js build command (`npm run build`).
