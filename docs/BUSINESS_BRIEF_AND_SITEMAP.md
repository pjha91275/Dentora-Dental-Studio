# Day 1 — Fictional Business Brief, Sitemap, Content Outline & Layout Sketches

> **Assessment Reference:** WEB-052 | Individual Assignment — Dental Clinic Website  
> **Note:** All business names, staff profiles, contact details, addresses, pricing, and appointment records in this project are 100% fictional and synthetic for demonstration purposes.

---

## 1. Fictional Business Brief

- **Business Name:** Aurelia Dental Studio  
- **Brand Positioning:** A calm, hospitality-inspired modern dental studio combining gentle preventive care, low-dose digital diagnostics, and transparent treatment planning.  
- **Fictional Locality:** 420 Elmwood Avenue, Suite 210, Brookside, CA 90210  
- **Synthetic Contact Channels:** `(555) 014-8920` • `care@aureliadental.example`  
- **Operating Hours:** Monday – Friday (8:00 AM – 6:30 PM), Saturday (9:00 AM – 3:00 PM), Sunday (Closed)  
- **Target Audience:** Busy adults and families seeking transparent pricing, gentle anxiety-conscious care, and quick online appointment booking.  
- **Primary Business Goal:** Present core dental treatments clearly and convert visitors into validated appointment/enquiry requests without requiring phone calls.

### Fictional Clinical Team
1. **Dr. Elena Vance, DDS** — Preventive & Restorative Lead (12 years experience, gentle minimal-intervention care)  
2. **Dr. Marcus Thorne, DMD** — Implantology & Prosthodontics (3D-guided implant placement)  
3. **Dr. Priya Nair, BDS, MDS** — Cosmetic & Clear Aligner Specialist (biomimetic bonding & digital smile design)

---

## 2. Sitemap & Three-Section Scope

The prototype follows a focused single-page three-section architecture paired with a sticky navigation header and minimal legal/demo footer:

```text
Aurelia Dental Studio (/)
├── Header & Navigation (<header> / <nav>)
│   ├── Brand Mark -> #hero
│   ├── Section Links -> #hero (Overview), #treatments (Treatments), #booking (Book Visit)
│   ├── Primary CTA Button -> #booking
│   └── Mobile Navigation Drawer (< 768px) with focus & Escape-key handling
│
├── Section 1: Hero (#hero)
│   ├── Clinic Status Badge (Accepting New Patients • Synthetic Demo)
│   ├── Primary Headline (<h1>) & Value Proposition
│   ├── Primary & Secondary CTAs ("Book an Appointment" / "Explore Treatments")
│   ├── 3 Synthetic Trust Metrics (Comfort Score, Same-Week Slots, Low-Dose Digital X-Ray)
│   └── Architectural Clinic Visual + Floating Next-Available Card
│
├── Section 2: Treatment Information (#treatments)
│   ├── Section Heading (<h2>) & Introduction
│   ├── Category Filter Tabs (All, Preventive, Cosmetic, Restorative)
│   ├── 6 Treatment Cards (<h3>, category badge, duration, synthetic fee range, highlights, "Select & Book" CTA)
│   └── Clinical Studio & Team Highlight Strip
│
├── Section 3: Booking & Enquiry (#booking)
│   ├── Section Heading (<h2>) & Synthetic Data Disclaimer
│   ├── Studio Information Panel (Hours, Synthetic Address, Phone, Email)
│   └── Validated Booking & Enquiry Form
│       ├── Full Name (required)
│       ├── Email Address (required)
│       ├── Phone Number (required)
│       ├── Preferred Treatment Select (synced from Section 2)
│       ├── Preferred Date & Time Slot (Morning / Midday / Afternoon)
│       ├── Optional Enquiry Notes (with live character count)
│       ├── Demo Consent Checkbox (required)
│       └── Accessible Error Summary + Synthetic Confirmation Receipt
│
└── Footer (<footer>)
    └── Fictional Brand Copyright, Quick Anchor Links & Synthetic Prototype Notice
```

---

## 3. Content Outline

| Section | Semantic Heading | Key Content Elements | Interactive Behaviour |
|---|---|---|---|
| **Navigation** | Brand wordmark | 3 anchor links, 1 CTA button, mobile toggle | Smooth scroll to anchors; mobile drawer opens/closes cleanly |
| **1. Hero** | `<h1>` Calm, Precision Dental Care | Subheadline, 2 CTAs, 3 metric tiles, studio image | CTAs jump to `#booking` or `#treatments` |
| **2. Treatments** | `<h2>` Transparent Treatments & Care | Filter tabs, 6 treatment cards (`<h3>`), team strip | Filter updates visible cards; "Select & Book" pre-fills `#booking` dropdown and scrolls |
| **3. Booking** | `<h2>` Book Your Visit or Send an Enquiry | Clinic info card + 8-field accessible form | Inline + submit validation, error summary alert, local confirmation card |

---

## 4. Desktop (1280px) & Mobile (360px) Layout Sketches

### Desktop Layout (`1280px`)
```text
+--------------------------------------------------------------------------+
| [Logo] Aurelia Dental Studio     Overview   Treatments   [Book Visit]    |
+--------------------------------------------------------------------------+
| [HERO - 2 Columns]                                                       |
|  Left (7 cols): Badge, H1 Headline,      Right (5 cols):                 |
|  Subtext, [Book] [Explore] CTAs,         Rounded clinic photograph +     |
|  3 horizontal trust metric tiles         floating availability card      |
+--------------------------------------------------------------------------+
| [TREATMENTS - Centered Header + 3-Col Grid]                              |
|  H2 Title + [All] [Preventive] [Cosmetic] [Restorative] Filter Pills     |
|  +-----------------+ +-----------------+ +-----------------+             |
|  | Card 1 (H3)     | | Card 2 (H3)     | | Card 3 (H3)     |             |
|  | [Select & Book] | | [Select & Book] | | [Select & Book] |             |
|  +-----------------+ +-----------------+ +-----------------+             |
|  Studio Suite Split Banner (Image Left | Clinical Team Summary Right)    |
+--------------------------------------------------------------------------+
| [BOOKING & ENQUIRY - 2 Columns]                                          |
|  Left (5 cols): H2 Title, Hours,         Right (7 cols):                 |
|  Synthetic Address/Phone/Email,          Accessible Form Card with       |
|  Demo-only Privacy Notice                2-col inputs & Submit CTA       |
+--------------------------------------------------------------------------+
| [Footer] Brand + Quick Links + Synthetic Prototype Disclaimer            |
+--------------------------------------------------------------------------+
```

### Mobile Layout (`360px`)
```text
+----------------------------------+
| [Logo] Aurelia       [Menu ≡]    |
+----------------------------------+
| [HERO - Single Column]           |
|  Badge                           |
|  H1 Headline                     |
|  Subtext                         |
|  [Book an Appointment] (full w)  |
|  [Explore Treatments]  (full w)  |
|  3 stacked/compact metric rows   |
|  Clinic Photograph (16:10)       |
+----------------------------------+
| [TREATMENTS - Single Column]     |
|  H2 Title                        |
|  Wrap-safe Filter Pills          |
|  +----------------------------+  |
|  | Card 1 (H3)                |  |
|  | Price | Duration           |  |
|  | [Select & Book] (full w)   |  |
|  +----------------------------+  |
|  ...                             |
|  Suite Image + Team Summary      |
+----------------------------------+
| [BOOKING - Single Column]        |
|  H2 Title + Studio Hours Card    |
|  Form Card (1-col stacked fields)|
|  [Confirm Booking Request]       |
+----------------------------------+
| [Footer - Centered Stack]        |
+----------------------------------+
```
