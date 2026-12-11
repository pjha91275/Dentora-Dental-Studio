# DENTORA – Dental Studio (`Your Smile, Our Passion.`)

A modern, responsive three-section dental clinic website built with **Next.js (App Router)**, **React**, **Tailwind CSS**, and **Plus Jakarta Sans** font optimization for **Assessment WEB-052**.

> **Frontend Prototype Notice:** All clinic profiles, doctors, testimonials, treatment durations, and booking confirmations are synthetic demonstration data. Form validation executes locally in the browser without sending real patient data to any server.

---

## Features

- **Sticky & Mobile Navigation (`Navbar.tsx`):** `DENTORA` emblem and wordmark, active section indicators (`Home`, `About`, `Treatments`, `Contact`), prominent **Book Appointment** button, accessible mobile menu drawer with auto-close on section selection and `Escape`-key support.
- **Section 1 — Hero & Studio Overview (`Hero.tsx`):** Two-column split layout featuring `"Your Smile Deserves the Best Care."`, trust pillars, real dentist-patient consultation photography, plus an integrated `#about` band showcasing fictional doctors, clinic stats, and patient testimonials.
- **Section 2 — Dental Treatments (`Treatments.tsx` & `TreatmentCard.tsx`):** Six core services (`General Dentistry`, `Teeth Whitening`, `Dental Implants`, `Orthodontics`, `Root Canal Treatment`, `Cosmetic Dentistry`) with distinct real photographs and **Book This Treatment** buttons that pre-select the dropdown in Section 3.
- **Section 3 — Appointment Booking & Contact (`Appointment.tsx`):** Validated 7-field appointment form enforcing Indian mobile number validation (`+91 98765 43210` / 10 digits starting `6–9`), email format, mandatory treatment selection, non-past/Monday–Saturday date checks, inline error alerts, and a synthetic demo confirmation banner, paired with clickable Mumbai clinic contact links and a fictional location map preview.
- **Footer (`Footer.tsx`):** Brand mark, tagline, quick navigation, clickable treatment links, Mumbai clinic details, social links, and copyright.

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

## Project Structure

```text
src/
├── app/
│   ├── fonts/PlusJakartaSans-Latin.woff2
│   ├── globals.css
│   ├── icon.svg
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Appointment.tsx
│   ├── DentoraClinic.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── Navbar.tsx
│   ├── SectionHeading.tsx
│   └── TreatmentCard.tsx
├── data/
│   └── dentoraData.ts
├── lib/
│   └── appointmentValidation.ts
└── test/
    ├── appointmentValidation.test.ts
    ├── DentoraClinic.test.tsx
    └── setup.ts
public/
└── images/
    ├── clinic-interior.jpg
    ├── cosmetic-dentistry.jpg
    ├── dental-implants.jpg
    ├── general-dentistry.jpg
    ├── hero-dental.jpg
    ├── orthodontics.jpg
    ├── root-canal.jpg
    └── teeth-whitening.jpg
```

---

## Vercel Deployment

1. Push this repository to GitHub (`git push -u origin main`).
2. Visit [vercel.com/new](https://vercel.com/new) and import the GitHub repository.
3. Keep the default **Next.js** framework preset and click **Deploy**.
