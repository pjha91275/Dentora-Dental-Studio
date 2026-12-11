# Testing and Acceptance Report — DENTORA – Dental Studio (Assessment WEB-052)

**Project:** DENTORA – Dental Studio (`"Your Smile, Our Passion."`)  
**Repository:** https://github.com/pjha91275/Dentora-Dental-Studio  
**Live Prototype:** https://dentora-dentalstudio.vercel.app/  
**Test Environment:** Next.js `15.5.29` production build (`next build` + `next start`), Vitest `3.2.7`, ESLint `9`, Headless Chromium via Playwright

---

## 1. Automated & Technical Verification Summary

| Check | Command / Tool | Outcome | Evidence |
|---|---|---|---|
| Unit & Component Tests | `npm test` (`vitest run`) | **PASS** | `2` test files, `10 / 10` tests passed (`appointmentValidation.test.ts`: 6, `DentoraClinic.test.tsx`: 4) |
| Linting | `npm run lint` (`eslint .`) | **PASS** | `0` errors, `0` warnings |
| Production Build | `npm run build` | **PASS** | Compiled cleanly (`/` prerendered at `17.9 kB`, First Load JS `121 kB`, `/icon.svg` built) |
| Image Asset Check | Playwright DOM audit | **PASS** | All `8 / 8` local dental photos loaded (`complete: true`, `naturalWidth` 1200–1400) |
| Console & Hydration | Playwright `console` & `pageerror` | **PASS** | `0` console errors, `0` page/hydration errors |
| Link & Asset Integrity | Playwright DOM & Nav checks | **PASS** | All anchor targets (`#home`, `#about`, `#treatments`, `#contact`) and `tel:` / `mailto:` links resolve cleanly |

---

## 2. Responsive Testing Results

Verified live in headless Chromium against `next start` across all five required viewport widths:

| Device | Width | `scrollWidth` | `innerWidth` | Horizontal Overflow | Status |
|---|---:|---:|---:|---|---|
| Mobile | `360px` | `360` | `360` | None (`false`) | **PASS** |
| Mobile | `390px` | `390` | `390` | None (`false`) | **PASS** |
| Tablet | `768px` | `768` | `768` | None (`false`) | **PASS** |
| Laptop | `1280px` | `1280` | `1280` | None (`false`) | **PASS** |
| Desktop | `1440px` | `1440` | `1440` | None (`false`) | **PASS** |

---

## 3. Functional & Form Validation Test Cases

| Scenario | Input / Action | Expected Behavior | Observed Result | Status |
|---|---|---|---|---|
| Navigation Links & Smooth Scroll | Click `Home`, `About`, `Treatments`, `Contact`, `Book Appointment` | Scrolls smoothly to target section and updates active nav state | Verified in browser (`#contact` active at `1440×900` via bottom-scroll check) | **FIXED AND VERIFIED** |
| Mobile Hamburger Drawer | Open menu at `360px`, click `Treatments`, re-open & press `Escape` | Drawer opens, closes on link selection, and closes on `Escape` | Verified in Playwright & `DentoraClinic.test.tsx` (`aria-expanded` toggles cleanly) | **PASS** |
| Treatment Selection Sync | Click **Book This Treatment** on `Dental Implants` | Scrolls to `#contact` and selects `dental-implants` in `#select-treatment` | Verified (`input_value() === "dental-implants"`) | **PASS** |
| Re-Booking After Prior Submit | Submit valid form, then click **Book This Treatment** on another card | Form reopens from confirmation view with new treatment pre-selected | Initial QA caught confirmation card staying visible; fixed via `selectionNonce` and re-verified | **FIXED AND VERIFIED** |
| 1. Empty Form Submit | Click **Submit Appointment Request** with blank fields | Blocks submit; shows `role="alert"` summary and inline errors | Displayed `"Please correct 6 fields before submitting"`, `0` network POSTs | **PASS** |
| 2. Invalid Email | Enter `priya-invalid` | Blocks submit; highlights `#email-address` and shows inline error | `"Please enter a valid email address (e.g., name@example.com)."`, `0` network POSTs | **PASS** |
| 3. Invalid Phone Number | Enter `12345` | Blocks submit; enforces 10-digit Indian mobile validation | `"Enter a valid 10-digit Indian mobile number (e.g., +91 98765 43210)."`, `0` network POSTs | **PASS** |
| 4. Treatment Unselected | Leave `Select Treatment` on default empty option | Blocks submit; shows inline error | `"Please select a treatment."`, `0` network POSTs | **PASS** |
| 5. Past Appointment Date | Enter `2025-01-10` | Blocks submit; rejects past date | `"Appointment date cannot be in the past."`, `0` network POSTs | **PASS** |
| 6 & 7. Valid Info & Submit | Enter valid name, email, `+91 98765 43210`, treatment, valid Mon–Sat date, time | Submits payload to Formspree (`https://formspree.io/f/mbgygagl`) and displays confirmation | Formspree POST intercepted cleanly (`200 OK` in QA); exact confirmation message rendered | **PASS** |

---

## 4. Issues Identified, Fixed, and Re-Verified

1. **Post-Submission Treatment Re-Selection (`DentoraClinic.tsx` & `Appointment.tsx`):**
   - *Problem:* If a user submitted an appointment and then scrolled up to click **Book This Treatment** on a treatment card, the previous confirmation card remained visible instead of reopening the form.
   - *Fix:* Added `selectionNonce` state in `DentoraClinic.tsx` passed to `Appointment.tsx`, which clears `demoRecord` and `submittedOnce` whenever a treatment CTA is clicked.
   - *Verification:* Added an automated regression assertion in `DentoraClinic.test.tsx` and re-verified in Playwright (`rebook_after_submit_fixed: true`).
2. **Active Navigation State at Viewport Bottom (`DentoraClinic.tsx`):**
   - *Problem:* On tall desktop screens (`1440×900`), scrolling to the bottom of the page could leave `Treatments` active if `#contact` sat below the top `140px` threshold.
   - *Fix:* Added a bottom-of-page scroll check (`window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40`) to activate `contact`.
   - *Verification:* Verified in Playwright at `1440×900` (`contact_nav_active_at_1440: "#contact"`).
3. **Stale Corepack Field in `package.json`:**
   - *Problem:* `package.json` carried an unused `"packageManager": "pnpm@..."` field even though the project uses `npm` (`package-lock.json`).
   - *Fix:* Removed the unused `packageManager` property and verified `npm test`, `npm run lint`, and `npm run build` pass cleanly.

---

## 5. Final Assessment Acceptance Checklist

| Requirement | Status | Verification Evidence |
|---|---|---|
| 1. Build a responsive three-section business website | **PASS** | `main > section` count = `3` (`home`, `treatments`, `contact`); `0px` overflow at `360px`, `390px`, `768px`, `1280px`, `1440px` |
| 2. Include treatment/service information | **PASS** | 6 dental services rendered via `Treatments.tsx` & `TreatmentCard.tsx` with descriptions, durations, and photos |
| 3. Include appointment booking or enquiry functionality | **PASS** | `Appointment.tsx` implements 7-field booking form wired to `https://formspree.io/f/mbgygagl` |
| 4. Validate enquiry form inputs | **PASS** | `appointmentValidation.ts` validates all mandatory fields, email format, Indian mobile numbers, and dates (`6` unit tests + Playwright) |
| 5. Use fictional business information and content | **PASS** | Synthetic brand (`DENTORA`), Mumbai address, clinicians, and testimonials used throughout |
| 6. Include mobile navigation | **PASS** | Hamburger menu in `Navbar.tsx` opens, closes on section link click, and closes on `Escape` |
| 7. Use semantic headings | **PASS** | Single `<h1>` in `Hero.tsx`, `<h2>` section headings, `<h3>` treatment/card headings |
| 8. Include accessible form labels | **PASS** | All `7` form inputs match `7` explicit `<label htmlFor>` elements with `aria-invalid` and `aria-describedby` |
| 9. Use fictional assets/content | **PASS** | All `8` local images in `public/images/` load with descriptive `alt` text and `0` broken assets |
| 10. Keyboard navigation & visible focus states | **PASS** | Playwright `Tab` traversal verified across skip link, nav links, CTAs, and form controls; `3px solid #1677FF` focus ring |
| 11. Accessible color contrast & reduced motion | **PASS** | `#111827` / `#0756C9` on `#FFFFFF` / `#EFF6FF` and `prefers-reduced-motion` rules in `globals.css` |
| 12. Production build passes cleanly | **PASS** | `npm run build` exited `0` after final code edits |
| 13. Unused `packageManager` & post-submit rebook bug | **FIXED AND VERIFIED** | Fixed in `package.json`, `DentoraClinic.tsx`, and `Appointment.tsx`; re-tested via Vitest & Playwright |
| 14. Backend database / auth / payment gateway | **NOT APPLICABLE** | Excluded by Assessment WEB-052 standalone frontend scope |
