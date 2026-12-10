from pathlib import Path
from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.util import Inches, Pt

# Palette matching Aurelia Dental Studio web theme
BG_ALABASTER = RGBColor(0xFA, 0xF9, 0xF6)
BG_SAND = RGBColor(0xF1, 0xEE, 0xE8)
TEAL_DEEP = RGBColor(0x13, 0x3C, 0x38)
TEAL_SOFT = RGBColor(0x26, 0x59, 0x53)
SAGE_TINT = RGBColor(0xE3, 0xEC, 0xE9)
TERRACOTTA = RGBColor(0xB4, 0x69, 0x3E)
INK_PRIMARY = RGBColor(0x16, 0x24, 0x22)
INK_MUTED = RGBColor(0x4B, 0x5C, 0x58)
BORDER_STONE = RGBColor(0xDC, 0xD7, 0xCE)
WHITE = RGBColor(0xFF, 0xFF, 0xFF)


def set_slide_bg(slide, color: RGBColor) -> None:
    background = slide.background
    fill = background.fill
    fill.solid()
    fill.fore_color.rgb = color


def add_header(slide, eyebrow: str, title: str, slide_num: int) -> None:
    # Top accent bar
    bar = slide.shapes.add_shape(
        MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), Inches(13.333), Inches(0.1)
    )
    bar.fill.solid()
    bar.fill.fore_color.rgb = TEAL_DEEP
    bar.line.fill.background()

    # Eyebrow
    tb_eye = slide.shapes.add_textbox(Inches(0.75), Inches(0.32), Inches(9.5), Inches(0.3))
    tf_eye = tb_eye.text_frame
    tf_eye.word_wrap = True
    tf_eye.margin_left = tf_eye.margin_top = tf_eye.margin_right = tf_eye.margin_bottom = 0
    p_eye = tf_eye.paragraphs[0]
    p_eye.text = eyebrow.upper()
    p_eye.font.name = "Calibri"
    p_eye.font.size = Pt(11)
    p_eye.font.bold = True
    p_eye.font.color.rgb = TERRACOTTA

    # Title
    tb_title = slide.shapes.add_textbox(Inches(0.75), Inches(0.62), Inches(11.2), Inches(0.6))
    tf_title = tb_title.text_frame
    tf_title.word_wrap = True
    tf_title.margin_left = tf_title.margin_top = tf_title.margin_right = tf_title.margin_bottom = 0
    p_title = tf_title.paragraphs[0]
    p_title.text = title
    p_title.font.name = "Georgia"
    p_title.font.size = Pt(26)
    p_title.font.bold = True
    p_title.font.color.rgb = INK_PRIMARY

    # Footer line & slide number
    footer_tb = slide.shapes.add_textbox(Inches(0.75), Inches(7.05), Inches(11.8), Inches(0.3))
    tf_f = footer_tb.text_frame
    tf_f.margin_left = tf_f.margin_top = tf_f.margin_right = tf_f.margin_bottom = 0
    pf = tf_f.paragraphs[0]
    pf.text = f"Aurelia Dental Studio • Assessment WEB-052 (Synthetic Prototype)        {slide_num} / 10"
    pf.font.name = "Calibri"
    pf.font.size = Pt(10)
    pf.font.color.rgb = INK_MUTED


def add_card(
    slide,
    left: float,
    top: float,
    width: float,
    height: float,
    fill_color: RGBColor = WHITE,
    border_color: RGBColor = BORDER_STONE,
):
    shape = slide.shapes.add_shape(
        MSO_SHAPE.ROUNDED_RECTANGLE, Inches(left), Inches(top), Inches(width), Inches(height)
    )
    shape.adjustments[0] = 0.04
    shape.fill.solid()
    shape.fill.fore_color.rgb = fill_color
    shape.line.color.rgb = border_color
    shape.line.width = Pt(1)
    return shape


def add_bullets(
    slide,
    left: float,
    top: float,
    width: float,
    height: float,
    title: str,
    bullets: list[str],
    title_color: RGBColor = TEAL_DEEP,
    body_size: int = 13,
) -> None:
    tb = slide.shapes.add_textbox(Inches(left), Inches(top), Inches(width), Inches(height))
    tf = tb.text_frame
    tf.word_wrap = True
    tf.margin_left = tf.margin_right = tf.margin_top = tf.margin_bottom = 0

    p0 = tf.paragraphs[0]
    p0.text = title
    p0.font.name = "Georgia"
    p0.font.size = Pt(16)
    p0.font.bold = True
    p0.font.color.rgb = title_color
    p0.space_after = Pt(8)

    for item in bullets:
        p = tf.add_paragraph()
        p.text = f"•  {item}"
        p.font.name = "Calibri"
        p.font.size = Pt(body_size)
        p.font.color.rgb = INK_PRIMARY
        p.space_after = Pt(6)


def build_presentation(output_path: Path, project_root: Path) -> None:
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    blank_layout = prs.slide_layouts[6]

    hero_img = project_root / "public" / "images" / "hero-clinic.jpg"
    suite_img = project_root / "public" / "images" / "treatment-suite.jpg"

    # ------------------------------------------------------------------
    # SLIDE 1: Title Slide
    # ------------------------------------------------------------------
    s1 = prs.slides.add_slide(blank_layout)
    set_slide_bg(s1, TEAL_DEEP)

    badge = add_card(s1, 0.85, 1.1, 4.4, 0.42, fill_color=TEAL_SOFT, border_color=TEAL_SOFT)
    tf_b = badge.text_frame
    tf_b.vertical_anchor = MSO_ANCHOR.MIDDLE
    pb = tf_b.paragraphs[0]
    pb.text = "ASSESSMENT WEB-052  |  INDIVIDUAL ASSIGNMENT"
    pb.font.name = "Calibri"
    pb.font.size = Pt(11)
    pb.font.bold = True
    pb.font.color.rgb = RGBColor(0xE6, 0xB8, 0x9C)
    pb.alignment = PP_ALIGN.CENTER

    tb1 = s1.shapes.add_textbox(Inches(0.85), Inches(1.85), Inches(7.1), Inches(2.4))
    tf1 = tb1.text_frame
    tf1.word_wrap = True
    p_main = tf1.paragraphs[0]
    p_main.text = "Aurelia Dental Studio"
    p_main.font.name = "Georgia"
    p_main.font.size = Pt(44)
    p_main.font.bold = True
    p_main.font.color.rgb = WHITE

    p_sub = tf1.add_paragraph()
    p_sub.text = "Responsive Three-Section Dental Clinic Website Prototype"
    p_sub.font.name = "Calibri"
    p_sub.font.size = Pt(22)
    p_sub.font.color.rgb = SAGE_TINT
    p_sub.space_before = Pt(10)

    p_desc = tf1.add_paragraph()
    p_desc.text = (
        "Built with React, Next.js 15, TypeScript, and Tailwind CSS for Vercel deployment.\n"
        "Featuring transparent treatment information, mobile navigation, and validated local booking."
    )
    p_desc.font.name = "Calibri"
    p_desc.font.size = Pt(14)
    p_desc.font.color.rgb = RGBColor(0xC9, 0xD8, 0xD3)
    p_desc.space_before = Pt(18)

    # Meta strip bottom-left
    meta_card = add_card(s1, 0.85, 5.4, 7.0, 1.15, fill_color=RGBColor(0x1A, 0x4B, 0x46), border_color=TEAL_SOFT)
    add_bullets(
        s1,
        1.1,
        5.55,
        6.5,
        0.9,
        "Submission Details",
        [
            "Stack: React 19 + Next.js 15 + TypeScript + Tailwind CSS v4 + Vitest",
            "Data Policy: 100% Fictional Clinic Brand & Synthetic Data Only",
        ],
        title_color=RGBColor(0xE6, 0xB8, 0x9C),
        body_size=12,
    )

    if hero_img.exists():
        pic_frame = add_card(s1, 8.35, 1.35, 4.2, 4.9, fill_color=BG_ALABASTER, border_color=SAGE_TINT)
        s1.shapes.add_picture(str(hero_img), Inches(8.5), Inches(1.5), width=Inches(3.9))
        cap = s1.shapes.add_textbox(Inches(8.55), Inches(4.65), Inches(3.8), Inches(1.3))
        tf_cap = cap.text_frame
        tf_cap.word_wrap = True
        pc1 = tf_cap.paragraphs[0]
        pc1.text = "Warm Clinical Editorial Theme"
        pc1.font.name = "Georgia"
        pc1.font.size = Pt(15)
        pc1.font.bold = True
        pc1.font.color.rgb = INK_PRIMARY
        pc2 = tf_cap.add_paragraph()
        pc2.text = "Bespoke generated clinic imagery paired with high-contrast alabaster and deep teal typography."
        pc2.font.name = "Calibri"
        pc2.font.size = Pt(12)
        pc2.font.color.rgb = INK_MUTED
        pc2.space_before = Pt(6)

    # ------------------------------------------------------------------
    # SLIDE 2: Fictional Business Brief & Clinical Team
    # ------------------------------------------------------------------
    s2 = prs.slides.add_slide(blank_layout)
    set_slide_bg(s2, BG_ALABASTER)
    add_header(s2, "Day 1 • Business Brief", "Fictional Business Scenario & Patient Goals", 2)

    add_card(s2, 0.75, 1.45, 5.8, 5.25)
    add_bullets(
        s2,
        1.05,
        1.7,
        5.2,
        4.75,
        "Aurelia Dental Studio (Synthetic Brand)",
        [
            "Fictional Locality: 420 Elmwood Ave, Suite 210, Brookside, CA",
            "Synthetic Contact: (555) 014-8920  |  care@aureliadental.example",
            "Operating Hours: Mon–Fri 8:00 AM–6:30 PM; Sat 9:00 AM–3:00 PM",
            "Target Audience: Busy adults & families seeking transparent pricing and anxiety-conscious care.",
            "Core Prototype Goal: Present treatments clearly and validate appointment enquiries without transmitting real patient data.",
        ],
        body_size=14,
    )

    add_card(s2, 6.85, 1.45, 5.75, 2.5, fill_color=SAGE_TINT, border_color=BORDER_STONE)
    add_bullets(
        s2,
        7.15,
        1.68,
        5.2,
        2.1,
        "Fictional Clinical Specialists",
        [
            "Dr. Elena Vance, DDS — Preventive & Biomimetic Care (12 yrs)",
            "Dr. Marcus Thorne, DMD — 3D Implantology & Crowns (15 yrs)",
            "Dr. Priya Nair, BDS, MDS — Clear Aligners & Smile Design (9 yrs)",
        ],
        body_size=13,
    )

    add_card(s2, 6.85, 4.2, 5.75, 2.5)
    add_bullets(
        s2,
        7.15,
        4.42,
        5.2,
        2.1,
        "Synthetic Trust Metrics Highlighted in Hero",
        [
            "4.9 / 5 Patient Comfort Rating (synthetic demonstration metric)",
            "48 hrs Typical New-Patient Wait Window",
            "90% Less Radiation with Low-Dose Digital X-Ray Diagnostics",
        ],
        body_size=13,
    )

    # ------------------------------------------------------------------
    # SLIDE 3: Sitemap & Three-Section Scope
    # ------------------------------------------------------------------
    s3 = prs.slides.add_slide(blank_layout)
    set_slide_bg(s3, BG_ALABASTER)
    add_header(s3, "Day 1 • Information Architecture", "Focused Three-Section Sitemap & User Flow", 3)

    # Top nav bar representation
    nav_box = add_card(s3, 0.75, 1.45, 11.85, 0.75, fill_color=TEAL_DEEP, border_color=TEAL_DEEP)
    tf_nav = nav_box.text_frame
    tf_nav.vertical_anchor = MSO_ANCHOR.MIDDLE
    pn = tf_nav.paragraphs[0]
    pn.text = "Sticky Header (<header> / <nav>):  Brand Mark  •  Overview (#hero)  •  Treatments (#treatments)  •  Book & Enquire (#booking)  •  Accessible Mobile Drawer"
    pn.font.name = "Calibri"
    pn.font.size = Pt(13)
    pn.font.bold = True
    pn.font.color.rgb = WHITE
    pn.alignment = PP_ALIGN.CENTER

    sections = [
        (
            "Section 1: Hero (#hero)",
            [
                "Single semantic <h1> headline",
                "Patient-friendly value proposition",
                "Primary CTA: Book an Appointment",
                "Secondary CTA: Explore Treatments",
                "3 synthetic trust metric tiles",
                "Lounge visual + availability badge",
            ],
        ),
        (
            "Section 2: Treatments (#treatments)",
            [
                "Semantic <h2> heading",
                "Category filter pills (All, Preventive, Cosmetic, Restorative)",
                "6 treatment cards (<h3> headings)",
                "Duration, synthetic fees & highlights",
                "'Select & Book' pre-fills Section 3",
                "Suite showcase & clinical team strip",
            ],
        ),
        (
            "Section 3: Booking (#booking)",
            [
                "Semantic <h2> heading",
                "Clinic hours & synthetic contact card",
                "8-field accessible enquiry form",
                "Explicit labels & radio <fieldset>",
                "Real-time + submit validation alerts",
                "Synthetic confirmation (ADS-2026-XXXX)",
            ],
        ),
    ]

    for idx, (sec_title, items) in enumerate(sections):
        x = 0.75 + idx * 4.05
        add_card(s3, x, 2.45, 3.75, 3.65, fill_color=WHITE)
        add_bullets(s3, x + 0.25, 2.68, 3.25, 3.2, sec_title, items, body_size=13)

    foot_box = add_card(s3, 0.75, 6.3, 11.85, 0.55, fill_color=BG_SAND)
    tf_fb = foot_box.text_frame
    tf_fb.vertical_anchor = MSO_ANCHOR.MIDDLE
    pfb = tf_fb.paragraphs[0]
    pfb.text = "Footer (<footer>): Fictional brand disclaimer, synthetic studio address, and quick section anchor navigation."
    pfb.font.name = "Calibri"
    pfb.font.size = Pt(12)
    pfb.font.color.rgb = INK_PRIMARY
    pfb.alignment = PP_ALIGN.CENTER

    # ------------------------------------------------------------------
    # SLIDE 4: Desktop (1280px) & Mobile (360px) Layout Design
    # ------------------------------------------------------------------
    s4 = prs.slides.add_slide(blank_layout)
    set_slide_bg(s4, BG_ALABASTER)
    add_header(s4, "Day 1 • Responsive Layout", "Desktop (1280px) vs. Mobile (360px) Wireframe Strategy", 4)

    add_card(s4, 0.75, 1.45, 6.5, 5.25)
    add_bullets(
        s4,
        1.05,
        1.7,
        5.9,
        4.75,
        "Desktop Layout (1280px)",
        [
            "12-column Hero grid: 7 cols copy & metrics / 5 cols clinic photo",
            "3-column Treatment card grid with balanced card heights",
            "Horizontal top navigation bar with phone link and Book CTA",
            "2-column Booking section: Studio hours left / 2-col form right",
            "Generous max-w-6xl container (1152px) keeps reading lines crisp",
        ],
        body_size=14,
    )

    add_card(s4, 7.55, 1.45, 5.05, 5.25, fill_color=SAGE_TINT)
    add_bullets(
        s4,
        7.85,
        1.7,
        4.45,
        4.75,
        "Mobile Layout (360px)",
        [
            "Hamburger drawer button (44x44px touch target) replaces desktop links",
            "Single-column stacked grids (grid-cols-1) across all 3 sections",
            "min-w-0 & overflow-x-clip prevent any horizontal scrollbars",
            "Floating hero badge stays inside image container bounds",
            "Full-width CTAs & stacked radio time-slot buttons for easy tapping",
        ],
        body_size=14,
    )

    # ------------------------------------------------------------------
    # SLIDE 5: Technology Stack & Architecture
    # ------------------------------------------------------------------
    s5 = prs.slides.add_slide(blank_layout)
    set_slide_bg(s5, BG_ALABASTER)
    add_header(s5, "Architecture", "Technology Stack & Modular Code Organization", 5)

    add_card(s5, 0.75, 1.45, 5.8, 5.25)
    add_bullets(
        s5,
        1.05,
        1.7,
        5.2,
        4.75,
        "Chosen Stack & Tooling",
        [
            "React 19 + Next.js 15 (App Router) for clean component composition",
            "TypeScript (strict mode) for strongly typed clinic data & form validation",
            "Tailwind CSS v4 for responsive utility styling & custom CSS tokens",
            "Google Fonts (Fraunces + Plus Jakarta Sans) via next/font/google",
            "Vitest + React Testing Library for automated unit & UI behavior tests",
            "Vercel-ready production build (next build) & Git version control",
        ],
        body_size=13,
    )

    add_card(s5, 6.85, 1.45, 5.75, 5.25, fill_color=BG_SAND)
    add_bullets(
        s5,
        7.15,
        1.7,
        5.2,
        4.75,
        "Key Source Modules",
        [
            "src/data/clinicData.ts — Synthetic treatments, clinicians & clinic hours",
            "src/lib/bookingValidation.ts — Pure client-side validation & date checks",
            "src/components/Navbar.tsx — Sticky header & Escape-aware mobile drawer",
            "src/components/HeroSection.tsx — Section 1 hero & trust metrics",
            "src/components/TreatmentsSection.tsx — Section 2 filters & treatment cards",
            "src/components/BookingSection.tsx — Section 3 form, alerts & receipt",
            "src/components/DentalClinicApp.tsx — Shared state linking Section 2 -> 3",
        ],
        body_size=13,
    )

    # ------------------------------------------------------------------
    # SLIDE 6: Hero & Treatments Implementation
    # ------------------------------------------------------------------
    s6 = prs.slides.add_slide(blank_layout)
    set_slide_bg(s6, BG_ALABASTER)
    add_header(s6, "Day 2 • Sections 1 & 2", "Treatment Information & Cross-Section Booking Flow", 6)

    add_card(s6, 0.75, 1.45, 6.5, 5.25)
    add_bullets(
        s6,
        1.05,
        1.7,
        5.9,
        4.75,
        "Interactive Treatment Experience",
        [
            "Category Filters: Instant filtering across All, Preventive, Cosmetic, and Restorative treatments using aria-pressed toggle buttons.",
            "Transparent Estimates: Each card displays appointment duration, synthetic fee range, and 3 clinical highlights.",
            "Seamless 'Select & Book' Flow: Clicking any card's CTA updates selectedTreatmentId, pre-selects the dropdown in Section 3, scrolls smoothly to #booking, and shifts focus.",
            "Visual Polish: Paired custom architectural lounge and treatment suite imagery generated locally with zero external dependencies.",
        ],
        body_size=13,
    )

    if suite_img.exists():
        add_card(s6, 7.55, 1.45, 5.05, 5.25, fill_color=WHITE)
        s6.shapes.add_picture(str(suite_img), Inches(7.75), Inches(1.68), width=Inches(4.65))
        add_bullets(
            s6,
            7.8,
            4.55,
            4.55,
            1.95,
            "6 Synthetic Treatments Covered",
            [
                "Comprehensive Exam & Guided Hygiene ($165–$210)",
                "Enamel-Safe Studio Whitening & Clear Aligners",
                "Same-Day Ceramic Crown, 3D Implant & Urgent Care",
            ],
            body_size=12,
        )

    # ------------------------------------------------------------------
    # SLIDE 7: Booking Validation & Feedback
    # ------------------------------------------------------------------
    s7 = prs.slides.add_slide(blank_layout)
    set_slide_bg(s7, BG_ALABASTER)
    add_header(s7, "Day 2 • Section 3", "Client-Side Enquiry Validation Without Real Data Transfer", 7)

    add_card(s7, 0.75, 1.45, 5.8, 5.25)
    add_bullets(
        s7,
        1.05,
        1.7,
        5.2,
        4.75,
        "Validation Rules (bookingValidation.ts)",
        [
            "Full Name: Required, 2–80 chars, alphabetic/punctuation pattern check.",
            "Email Address: Required, strict email format regex.",
            "Phone Number: Required, allowed phone symbols & 7–15 digit count check.",
            "Preferred Treatment: Required, verified against valid treatment IDs.",
            "Preferred Date: Required, rejects past dates & Sundays (studio closed).",
            "Time Window & Consent: Required morning/midday/afternoon slot & demo checkbox.",
            "Notes: Optional up to 500 chars with live character counter.",
        ],
        body_size=13,
    )

    add_card(s7, 6.85, 1.45, 5.75, 2.45, fill_color=RGBColor(0xFE, 0xF3, 0xF2), border_color=RGBColor(0xF3, 0xB7, 0xB1))
    add_bullets(
        s7,
        7.15,
        1.68,
        5.2,
        2.0,
        "On Invalid Submission",
        [
            "Focus shifts to an accessible Error Summary Banner (role='alert').",
            "Each listed error is a button that jumps focus straight to the field.",
            "Inline error text updates live as the user corrects each input.",
        ],
        title_color=RGBColor(0x91, 0x20, 0x18),
        body_size=13,
    )

    add_card(s7, 6.85, 4.15, 5.75, 2.55, fill_color=SAGE_TINT)
    add_bullets(
        s7,
        7.15,
        4.38,
        5.2,
        2.1,
        "On Valid Submission (Synthetic Confirmation)",
        [
            "Generates a local synthetic reference code (e.g., ADS-2026-4821).",
            "Displays confirmation summary inside a polite aria-live status card.",
            "Zero network POSTs or database writes — safe for demonstration use.",
        ],
        body_size=13,
    )

    # ------------------------------------------------------------------
    # SLIDE 8: Accessibility & Semantic HTML
    # ------------------------------------------------------------------
    s8 = prs.slides.add_slide(blank_layout)
    set_slide_bg(s8, BG_ALABASTER)
    add_header(s8, "Quality & Compliance", "Accessibility, Keyboard Navigation & Semantic Structure", 8)

    cards_s8 = [
        (
            "Semantic Landmarks & Headings",
            [
                "Clean landmark hierarchy: <header>, <main>, 3 <section>s, <footer>",
                "Strict heading outline: single <h1> -> <h2> per section -> <h3> cards",
                "Skip-to-main-content link visible on keyboard focus",
            ],
        ),
        (
            "Accessible Forms & Alerts",
            [
                "Every input linked to an explicit <label htmlFor=...>",
                "Radio time slots grouped inside <fieldset> and <legend>",
                "aria-invalid, aria-required, and aria-describedby error binding",
            ],
        ),
        (
            "Keyboard & Mobile Drawer UX",
            [
                "High-contrast terracotta focus-visible outlines (3px solid)",
                "Mobile drawer sets aria-expanded & aria-controls cleanly",
                "Pressing Escape closes mobile drawer and restores button focus",
            ],
        ),
        (
            "Visual Contrast & Ergonomics",
            [
                "Dark ink (#162422) on alabaster (#FAF9F6) exceeds WCAG AA",
                "44px+ touch targets on mobile navigation and filter controls",
                "scroll-margin-top prevents sticky header overlap on anchor jumps",
            ],
        ),
    ]

    for i, (ctitle, citems) in enumerate(cards_s8):
        col = i % 2
        row = i // 2
        x = 0.75 + col * 6.05
        y = 1.45 + row * 2.72
        add_card(s8, x, y, 5.8, 2.45)
        add_bullets(s8, x + 0.28, y + 0.22, 5.25, 2.0, ctitle, citems, body_size=13)

    # ------------------------------------------------------------------
    # SLIDE 9: Day 3 Testing & Acceptance Checks
    # ------------------------------------------------------------------
    s9 = prs.slides.add_slide(blank_layout)
    set_slide_bg(s9, BG_ALABASTER)
    add_header(s9, "Day 3 • Verification", "Acceptance Gate Results & Automated Test Coverage", 9)

    checks = [
        ("360px Mobile Viewport", "PASS — All 3 sections stack cleanly; scrollWidth <= innerWidth (0px horizontal overflow); mobile drawer toggles smoothly."),
        ("1280px Desktop Viewport", "PASS — 12-column Hero, 3-column Treatments grid, and 2-column Booking layout render with 0px overflow."),
        ("Keyboard Navigation", "PASS — Tab order reaches skip-link, nav links, category pills, Select & Book buttons, form inputs, and Escape closes drawer."),
        ("Invalid & Valid Form Inputs", "PASS — Empty, bad email, short phone, past/Sunday dates show alert errors without network calls; valid inputs show confirmation."),
        ("Automated Vitest + Next Build", "PASS — Unit/component tests, ESLint, TypeScript check, and production `next build` all completed with 0 errors."),
    ]

    for idx, (label, detail) in enumerate(checks):
        y = 1.45 + idx * 1.06
        add_card(s9, 0.75, y, 11.85, 0.9, fill_color=WHITE)
        pill = add_card(s9, 0.95, y + 0.2, 2.75, 0.5, fill_color=SAGE_TINT, border_color=SAGE_TINT)
        tfp = pill.text_frame
        tfp.vertical_anchor = MSO_ANCHOR.MIDDLE
        pp = tfp.paragraphs[0]
        pp.text = label
        pp.font.name = "Calibri"
        pp.font.size = Pt(12)
        pp.font.bold = True
        pp.font.color.rgb = TEAL_DEEP
        pp.alignment = PP_ALIGN.CENTER

        tb_d = s9.shapes.add_textbox(Inches(3.95), Inches(y + 0.16), Inches(8.4), Inches(0.6))
        tfd = tb_d.text_frame
        tfd.word_wrap = True
        tfd.vertical_anchor = MSO_ANCHOR.MIDDLE
        pd = tfd.paragraphs[0]
        pd.text = detail
        pd.font.name = "Calibri"
        pd.font.size = Pt(13)
        pd.font.color.rgb = INK_PRIMARY

    # ------------------------------------------------------------------
    # SLIDE 10: Deliverables & Deployment Summary
    # ------------------------------------------------------------------
    s10 = prs.slides.add_slide(blank_layout)
    set_slide_bg(s10, TEAL_DEEP)

    tb_end = s10.shapes.add_textbox(Inches(0.85), Inches(0.75), Inches(11.5), Inches(1.0))
    tfe = tb_end.text_frame
    p_e1 = tfe.paragraphs[0]
    p_e1.text = "DELIVERABLES & DEPLOYMENT READINESS"
    p_e1.font.name = "Calibri"
    p_e1.font.size = Pt(12)
    p_e1.font.bold = True
    p_e1.font.color.rgb = RGBColor(0xE6, 0xB8, 0x9C)
    p_e2 = tfe.add_paragraph()
    p_e2.text = "Ready for GitHub Evaluation & Vercel Preview"
    p_e2.font.name = "Georgia"
    p_e2.font.size = Pt(30)
    p_e2.font.bold = True
    p_e2.font.color.rgb = WHITE
    p_e2.space_before = Pt(6)

    deliverables = [
        (
            "1. Source Code & Git Repository",
            [
                "Complete Next.js + React + TypeScript codebase",
                "Vitest unit & component tests + ESLint config",
                "README.md with setup & Vercel deployment steps",
            ],
        ),
        (
            "2. Detailed Implementation Notes",
            [
                "docs/BUSINESS_BRIEF_AND_SITEMAP.md (Day 1)",
                "docs/IMPLEMENTATION_NOTES.md (Architecture, Validation & Testing)",
                "Documents 360px / 1280px & keyboard verification",
            ],
        ),
        (
            "3. PowerPoint Presentation (PPTX)",
            [
                "docs/Aurelia_Dental_Studio_Assessment_WEB052.pptx",
                "Covers business brief, sitemap, architecture, validation & checks",
                "Reproducible generator script included in scripts/",
            ],
        ),
    ]

    for idx, (d_title, d_items) in enumerate(deliverables):
        x = 0.85 + idx * 4.0
        add_card(s10, x, 2.2, 3.7, 3.7, fill_color=BG_ALABASTER, border_color=SAGE_TINT)
        add_bullets(s10, x + 0.25, 2.48, 3.2, 3.2, d_title, d_items, body_size=13)

    note_tb = s10.shapes.add_textbox(Inches(0.85), Inches(6.25), Inches(11.6), Inches(0.6))
    tf_n = note_tb.text_frame
    pn1 = tf_n.paragraphs[0]
    pn1.text = "Thank you for reviewing Aurelia Dental Studio • Built independently for Assessment WEB-052 (Deadline: 13 Dec 2026)"
    pn1.font.name = "Calibri"
    pn1.font.size = Pt(13)
    pn1.font.color.rgb = SAGE_TINT
    pn1.alignment = PP_ALIGN.CENTER

    output_path.parent.mkdir(parents=True, exist_ok=True)
    prs.save(str(output_path))
    print(f"Saved presentation to {output_path}")


if __name__ == "__main__":
    root = Path(__file__).resolve().parent.parent
    out = root / "docs" / "Aurelia_Dental_Studio_Assessment_WEB052.pptx"
    build_presentation(out, root)
