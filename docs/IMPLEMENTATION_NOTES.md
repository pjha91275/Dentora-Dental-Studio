# Detailed Implementation Notes — Aurelia Dental Studio (WEB-052)

**Project:** Responsive Dental Clinic Website Prototype  
**Assessment:** WEB-052 | Individual Assignment  
**Chosen Stack:** React 19, Next.js 15 (App Router), TypeScript, Tailwind CSS v4, Vitest, Lucide Icons, Vercel Hosting  
**Data Policy:** 100% fictional business brand, synthetic clinicians, synthetic pricing, and client-side-only validation (no real patient data collected or transmitted).

---

## 1. Engineering Approach & Architecture

The application was architected as a focused, single-page three-section prototype matching the mandatory assessment scope without bloated sub-pages or unnecessary backend complexity:

1. **Coordinated Cross-Section State (`src/components/DentalClinicApp.tsx`)**  
   - Holds `selectedTreatmentId` in React state and passes it down to both Section 2 (`TreatmentsSection`) and Section 3 (`BookingSection`).  
   - Clicking **Select & Book** on any treatment card updates `selectedTreatmentId`, smoothly scrolls `#booking` into view, and moves focus to `#treatment-select` so keyboard and screen-reader users experience seamless continuity.

2. **Strict Separation of Data, Validation & Presentation**  
   - `src/data/clinicData.ts`: Typed catalog of 6 fictional dental treatments (`Preventive`, `Cosmetic`, `Restorative`), 3 fictional clinicians, synthetic clinic hours, and studio trust metrics.  
   - `src/lib/bookingValidation.ts`: Pure validation module (`validateBookingForm`, `getTodayIsoDate`, `createSyntheticReferenceCode`) decoupled from React state so business rules can be tested deterministically in isolation and reused cleanly across field blur and form submission.  
   - `src/components/*`: Modular UI components (`Navbar`, `HeroSection`, `TreatmentsSection`, `BookingSection`, `Footer`).

3. **Zero-Network-Dependency Build & Bespoke Local Assets**  
   - Custom architectural clinic lounge (`public/images/hero-clinic.jpg`) and treatment suite (`public/images/treatment-suite.jpg`) photography were generated locally and stored under `public/images/`, eliminating external stock URL dependencies.  
   - Typography uses CSS font stacks (`--font-display` and `--font-sans` in `src/app/globals.css`) so `next build` compiles deterministically both offline and on Vercel without external font-fetch failures.

---

## 2. Tools & Dependencies Used

| Category | Tool / Library | Purpose |
|---|---|---|
| Framework | Next.js `15.5.29` & React `19.1.0` | App Router structure, static prerendering, Vercel deployment target |
| Language | TypeScript `5.8.3` | Strict compile-time contracts for clinic data and validation errors |
| Styling | Tailwind CSS `4.1.8` (`@tailwindcss/postcss`) | Responsive grids, mobile-first breakpoints, custom design tokens |
| Icons | `lucide-react` `0.511.0` | Accessible UI icons with `aria-hidden="true"` |
| Unit/UI Tests | Vitest `3.2.7` + `@testing-library/react` + `jsdom` | Automated validation and component interaction testing |
| Browser QA | Playwright (Headless Chromium) | Live `360px` & `1280px` viewport, overflow, keyboard, and DOM verification |
| Linting | ESLint `9` + `eslint-config-next` | Code quality and React/Next best-practice checks |
| Deck Authoring | Python `python-pptx` | Programmatic generation of the submission PowerPoint presentation |

---

## 3. Key Features Implemented

### A. Sticky Navigation & Accessible Mobile Drawer (`src/components/Navbar.tsx`)
- Sticky top bar with custom inline SVG dental mark, section anchor links (`#hero`, `#treatments`, `#booking`), synthetic phone link, and **Book Visit** CTA.
- Mobile viewports (`< 768px`) collapse links into a `44×44px` hamburger toggle (`aria-expanded`, `aria-controls="mobile-navigation-drawer"`).
- Opening the drawer moves focus to the first link; pressing `Escape` closes the drawer and restores focus to the toggle button.

### B. Section 1 — Hero (`src/components/HeroSection.tsx`)
- Single semantic `<h1>` heading (`#hero-heading`), concise studio overview, primary/secondary action buttons, 3 synthetic comfort/access/radiation metrics, and framed lounge photograph with an interior availability badge kept strictly inside container bounds to avoid mobile overflow.

### C. Section 2 — Treatment Information & Filtering (`src/components/TreatmentsSection.tsx`)
- Category filter pill group (`All`, `Preventive`, `Cosmetic`, `Restorative`) using `aria-pressed` state.
- 6 treatment cards (`<h3>`) displaying duration, synthetic price range, summary, and 3 included clinical highlights.
- **Select & Book** button highlights the active treatment card and synchronizes `#treatment-select` in Section 3.
- Studio Suite showcase banner highlighting the treatment suite photo and synthetic clinical specialists.

### D. Section 3 — Booking & Input Validation (`src/components/BookingSection.tsx`)
- Studio info panel displaying synthetic address (`420 Elmwood Avenue, Suite 210, Brookside, CA 90210`), synthetic phone/email, operating hours, and an explicit prototype privacy notice.
- 8-field accessible enquiry form (`noValidate` for consistent custom feedback):
  - **Full Name:** Required, 2–80 characters, alphabetic/punctuation check.
  - **Email Address:** Required, format validation (`/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/`).
  - **Phone Number:** Required, allowed characters + 7–15 digits.
  - **Preferred Treatment:** Required, validated against known treatment IDs.
  - **Preferred Date:** Required, rejects past dates via local ISO date (`getTodayIsoDate`) and rejects Sundays (clinic closed).
  - **Preferred Time Window:** Required `<fieldset>`/`<legend>` radio group (`Morning`, `Midday`, `Afternoon`).
  - **Enquiry Notes:** Optional up to 500 characters with live character counter (`0/500`).
  - **Consent Checkbox:** Required acknowledgement that the form is a fictional demonstration.
- **Error Feedback:** Submitting invalid entries triggers an accessible Error Summary Banner (`role="alert"`, `aria-live="assertive"`) listing each problem as a focus-jump button, alongside inline field messages linked via `aria-invalid="true"` and `aria-describedby`.
- **Synthetic Confirmation:** Valid submission renders an `aria-live="polite"` confirmation receipt with a generated synthetic reference code (`ADS-2026-XXXX`) and zero network `POST` requests.

---

## 4. Three-Day Execution Log & Verification Results

### Day 1 — Brief, Sitemap & Layout Planning
- Authored fictional business brief, clinical profiles, sitemap, and `1280px` / `360px` wireframe outlines in `docs/BUSINESS_BRIEF_AND_SITEMAP.md`.
- Generated two bespoke local studio images (`hero-clinic.jpg`, `treatment-suite.jpg`).

### Day 2 — Implementation & Validation
- Implemented all three sections, sticky/mobile navigation, treatment-to-booking synchronization, and `bookingValidation.ts` rules.
- Added automated unit tests (`src/test/bookingValidation.test.ts`) and React Testing Library interaction tests (`src/test/DentalClinicApp.test.tsx`).

### Day 3 — Responsive, Keyboard & Form Testing
All checks were re-executed after the final UI polish edits:

| Check | Method | Observed Result |
|---|---|---|
| **Unit & Component Tests** | `npm test` (`vitest run`) | **10 / 10 tests passed** across 2 test files (`bookingValidation.test.ts`: 6, `DentalClinicApp.test.tsx`: 4) |
| **Linting & Type Safety** | `npm run lint` (`eslint .`) | **0 errors, 0 warnings** |
| **Production Build** | `npm run build` (`next build`) | Compiled cleanly; route `/` prerendered (`17.4 kB` route, `120 kB` First Load JS) |
| **Desktop Width (`1280px`)** | Headless Playwright (`1280×800`) | `scrollWidth: 1280`, `innerWidth: 1280` (**0px horizontal overflow**); both images loaded (`naturalWidth` 1152 & 1344) |
| **Mobile Width (`360px`)** | Headless Playwright (`360×780`) | `scrollWidth: 360`, `innerWidth: 360` (**0px horizontal overflow**); mobile drawer opens and closes via `Escape` |
| **Keyboard Navigation** | Playwright `Tab` & `Escape` | Sequential focus reaches skip-to-content link, brand, all nav links, CTAs, and form inputs |
| **Invalid Form Feedback** | Playwright invalid submit | `#booking` `role="alert"` banner displayed 6 field issues, `aria-invalid="true"` set, **0** non-GET network requests |
| **Valid Synthetic Submit** | Playwright valid submit | Confirmation card rendered (`ADS-2026-7207`), **0** non-GET network requests, **0** browser console errors |

---

## 5. Issues Found & Resolved During Testing

1. **Offline Font Fetch Failure in `next build`:** `next/font/google` attempted to fetch Google Fonts over the network during build. Replaced with clean local CSS font variables in `src/app/globals.css` so builds succeed reliably offline and on Vercel.
2. **`360px` Mobile Polish:** Visual screenshot inspection at `360px` caught minor badge ellipsis truncation in `HeroSection` and wrapped calendar icon alignment in `BookingSection`. Shortened the hero badge copy and switched the form header to `items-start justify-between` with `shrink-0`, verified via fresh screenshots and Playwright assertions.
