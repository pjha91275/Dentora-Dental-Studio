# Business Brief, Sitemap & Layout — DENTORA – Dental Studio (WEB-052)

> **Fictional Business Disclaimer:** All business details, clinicians, testimonials, and appointment submissions are 100% fictional and synthetic for Assessment WEB-052.

---

## 1. Fictional Business Profile

- **Brand:** DENTORA – Dental Studio (`"Your Smile, Our Passion."`)
- **Address:** 101, Smile Avenue, Mumbai, Maharashtra, India.
- **Phone:** `+91 98765 43210`
- **Email:** `hello@dentora.demo`
- **Working Hours:** Monday – Saturday, 9:00 AM – 8:00 PM
- **Clinical Specialists:**
  - **Dr. Aarav Mehta** — MDS (Prosthodontics & Implantology), Clinical Director (14 yrs)
  - **Dr. Kavya Sharma** — BDS, Fellowship in Aesthetic Dentistry, Preventive Lead (10 yrs)
  - **Dr. Rohan Deshmukh** — MDS (Orthodontics & Endodontics), Aligner & Root Canal Specialist (11 yrs)

---

## 2. Sitemap & Three-Section Scope

`<main>` contains **strictly three `<section>` elements** (`#home`, `#treatments`, `#contact`), flanked by `<header>` and `<footer>`:

```text
DENTORA – Dental Studio (/)
├── Header (<header>)
│   ├── DENTORA Emblem & Wordmark
│   ├── Navigation Links: Home (#home) | About (#about) | Treatments (#treatments) | Contact (#contact)
│   ├── Primary CTA: Book Appointment
│   └── Responsive Mobile Menu (< 768px)
│
├── Section 1: Hero & Studio Overview (<section id="home">)
│   ├── Label: YOUR TRUSTED DENTAL CARE PARTNER
│   ├── H1: Your Smile Deserves the Best Care.
│   ├── CTAs: Book Your Visit | Explore Treatments
│   ├── Trust Pillars: Personalized Dental Care, Modern Technology, Patient-First Approach
│   ├── Hero Photo: hero-dental.jpg
│   └── #about Band: Studio Stats, 3 Fictional Doctors, 2 Fictional Testimonials
│
├── Section 2: Dental Treatments (<section id="treatments">)
│   ├── H2: Complete Dental Care, All Under One Roof.
│   ├── 6 Treatment Cards (TreatmentCard.tsx):
│   │   ├── General Dentistry (general-dentistry.jpg)
│   │   ├── Teeth Whitening (teeth-whitening.jpg)
│   │   ├── Dental Implants (dental-implants.jpg)
│   │   ├── Orthodontics (orthodontics.jpg)
│   │   ├── Root Canal Treatment (root-canal.jpg)
│   │   └── Cosmetic Dentistry (cosmetic-dentistry.jpg)
│   └── Interaction: "Book This Treatment" pre-selects Section 3 dropdown
│
├── Section 3: Appointment & Contact (<section id="contact">)
│   ├── H2: Let's Make Your Smile Brighter.
│   ├── Left Column: clinic-interior.jpg, Mumbai Contact Info, Fictional Map Preview
│   └── Right Column: Validated 7-Field Appointment Form + Demo Confirmation
│
└── Footer (<footer>)
    └── DENTORA Logo, Tagline, Quick Links, Treatments, Contact, Social Links, Copyright
```
