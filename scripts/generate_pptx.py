from pathlib import Path
from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.util import Inches, Pt

# DENTORA Brand Palette
BLUE_BRIGHT = RGBColor(0x16, 0x77, 0xFF)
BLUE_DEEP = RGBColor(0x07, 0x56, 0xC9)
BLUE_LIGHT = RGBColor(0xEF, 0xF6, 0xFF)
BG_WHITE = RGBColor(0xFF, 0xFF, 0xFF)
BG_GREY = RGBColor(0xF5, 0xF7, 0xFA)
INK_HEADING = RGBColor(0x11, 0x18, 0x27)
INK_SECONDARY = RGBColor(0x64, 0x74, 0x8B)
BORDER_SUBTLE = RGBColor(0xE2, 0xE8, 0xF0)


def set_bg(slide, color: RGBColor) -> None:
    fill = slide.background.fill
    fill.solid()
    fill.fore_color.rgb = color


def add_card(slide, x, y, w, h, fill=BG_WHITE, border=BORDER_SUBTLE):
    shape = slide.shapes.add_shape(
        MSO_SHAPE.ROUNDED_RECTANGLE, Inches(x), Inches(y), Inches(w), Inches(h)
    )
    shape.adjustments[0] = 0.04
    shape.fill.solid()
    shape.fill.fore_color.rgb = fill
    shape.line.color.rgb = border
    shape.line.width = Pt(1)
    return shape


def add_header(slide, eyebrow: str, title: str, num: int) -> None:
    bar = slide.shapes.add_shape(
        MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), Inches(13.333), Inches(0.09)
    )
    bar.fill.solid()
    bar.fill.fore_color.rgb = BLUE_BRIGHT
    bar.line.fill.background()

    tb_e = slide.shapes.add_textbox(Inches(0.75), Inches(0.32), Inches(9.5), Inches(0.3))
    tf_e = tb_e.text_frame
    tf_e.margin_left = tf_e.margin_top = tf_e.margin_right = tf_e.margin_bottom = 0
    pe = tf_e.paragraphs[0]
    pe.text = eyebrow.upper()
    pe.font.name = "Calibri"
    pe.font.size = Pt(11)
    pe.font.bold = True
    pe.font.color.rgb = BLUE_BRIGHT

    tb_t = slide.shapes.add_textbox(Inches(0.75), Inches(0.62), Inches(11.6), Inches(0.6))
    tf_t = tb_t.text_frame
    tf_t.margin_left = tf_t.margin_top = tf_t.margin_right = tf_t.margin_bottom = 0
    pt = tf_t.paragraphs[0]
    pt.text = title
    pt.font.name = "Calibri"
    pt.font.size = Pt(26)
    pt.font.bold = True
    pt.font.color.rgb = INK_HEADING

    tb_f = slide.shapes.add_textbox(Inches(0.75), Inches(7.05), Inches(11.8), Inches(0.3))
    tf_f = tb_f.text_frame
    tf_f.margin_left = tf_f.margin_top = tf_f.margin_right = tf_f.margin_bottom = 0
    pf = tf_f.paragraphs[0]
    pf.text = f"DENTORA – Dental Studio  |  Your Smile, Our Passion.  |  Assessment WEB-052        {num} / 10"
    pf.font.name = "Calibri"
    pf.font.size = Pt(10)
    pf.font.color.rgb = INK_SECONDARY


def add_bullets(slide, x, y, w, h, title: str, items: list[str], title_color=BLUE_DEEP, body_size=13):
    tb = slide.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    tf = tb.text_frame
    tf.word_wrap = True
    tf.margin_left = tf.margin_right = tf.margin_top = tf.margin_bottom = 0

    p0 = tf.paragraphs[0]
    p0.text = title
    p0.font.name = "Calibri"
    p0.font.size = Pt(16)
    p0.font.bold = True
    p0.font.color.rgb = title_color
    p0.space_after = Pt(8)

    for text in items:
        p = tf.add_paragraph()
        p.text = f"•  {text}"
        p.font.name = "Calibri"
        p.font.size = Pt(body_size)
        p.font.color.rgb = INK_HEADING
        p.space_after = Pt(6)


def build_deck(output_path: Path, root: Path) -> None:
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    blank = prs.slide_layouts[6]

    hero_img = root / "public" / "images" / "hero-dental.jpg"
    clinic_img = root / "public" / "images" / "clinic-interior.jpg"

    # Slide 1: Cover
    s1 = prs.slides.add_slide(blank)
    set_bg(s1, INK_HEADING)
    pill = add_card(s1, 0.85, 1.05, 4.3, 0.42, fill=BLUE_DEEP, border=BLUE_BRIGHT)
    tfp = pill.text_frame
    tfp.vertical_anchor = MSO_ANCHOR.MIDDLE
    pp = tfp.paragraphs[0]
    pp.text = "ASSESSMENT WEB-052  •  INDIVIDUAL ASSIGNMENT"
    pp.font.name = "Calibri"
    pp.font.size = Pt(11)
    pp.font.bold = True
    pp.font.color.rgb = BLUE_LIGHT
    pp.alignment = PP_ALIGN.CENTER

    tb1 = s1.shapes.add_textbox(Inches(0.85), Inches(1.75), Inches(6.9), Inches(2.6))
    tf1 = tb1.text_frame
    tf1.word_wrap = True
    p1 = tf1.paragraphs[0]
    p1.text = "DENTORA – Dental Studio"
    p1.font.name = "Calibri"
    p1.font.size = Pt(42)
    p1.font.bold = True
    p1.font.color.rgb = BG_WHITE

    p2 = tf1.add_paragraph()
    p2.text = '"Your Smile, Our Passion."'
    p2.font.name = "Calibri"
    p2.font.size = Pt(22)
    p2.font.bold = True
    p2.font.color.rgb = RGBColor(0x60, 0xA5, 0xFA)
    p2.space_before = Pt(8)

    p3 = tf1.add_paragraph()
    p3.text = (
        "Modern, responsive three-section dental studio prototype built with "
        "Next.js (App Router), React, Tailwind CSS, and Plus Jakarta Sans."
    )
    p3.font.name = "Calibri"
    p3.font.size = Pt(15)
    p3.font.color.rgb = BORDER_SUBTLE
    p3.space_before = Pt(14)

    add_card(s1, 0.85, 5.35, 6.8, 1.25, fill=RGBColor(0x1E, 0x29, 0x3B), border=BLUE_DEEP)
    add_bullets(
        s1,
        1.1,
        5.52,
        6.3,
        0.95,
        "Project Highlights",
        [
            "Stack: Next.js 15 + React 19 + TypeScript + Tailwind CSS v4 + Vitest",
            "Design: #1677FF Bright Blue, #0756C9 Deep Blue, #FFFFFF, #EFF6FF, #F5F7FA",
        ],
        title_color=RGBColor(0x93, 0xC5, 0xFD),
        body_size=12,
    )

    if hero_img.exists():
        add_card(s1, 8.15, 1.25, 4.45, 5.1, fill=BG_WHITE, border=BLUE_BRIGHT)
        s1.shapes.add_picture(str(hero_img), Inches(8.3), Inches(1.4), width=Inches(4.15))
        cap = s1.shapes.add_textbox(Inches(8.35), Inches(4.5), Inches(4.05), Inches(1.6))
        tfc = cap.text_frame
        tfc.word_wrap = True
        pc1 = tfc.paragraphs[0]
        pc1.text = "Patient-First Studio Experience"
        pc1.font.name = "Calibri"
        pc1.font.size = Pt(16)
        pc1.font.bold = True
        pc1.font.color.rgb = INK_HEADING
        pc2 = tfc.add_paragraph()
        pc2.text = "Eight distinct genuine dental photographs, clean white editorial layout, and client-side validated booking."
        pc2.font.name = "Calibri"
        pc2.font.size = Pt(12)
        pc2.font.color.rgb = INK_SECONDARY
        pc2.space_before = Pt(6)

    # Slide 2: Fictional Brand & Clinic Overview
    s2 = prs.slides.add_slide(blank)
    set_bg(s2, BG_WHITE)
    add_header(s2, "Project Overview", "Fictional Business Identity & Clinical Specialists", 2)

    add_card(s2, 0.75, 1.45, 5.8, 5.25, fill=BG_GREY)
    add_bullets(
        s2,
        1.05,
        1.7,
        5.2,
        4.75,
        "DENTORA – Dental Studio (Synthetic Profile)",
        [
            "Tagline: Your Smile, Our Passion.",
            "Address: 101, Smile Avenue, Mumbai, Maharashtra, India.",
            "Phone: +91 98765 43210  |  Email: hello@dentora.demo",
            "Working Hours: Monday – Saturday, 9:00 AM – 8:00 PM",
            "Synthetic Trust Metrics: 15+ Years Combined Experience, 12,000+ Happy Smiles, 4.9/5 Comfort Rating",
        ],
        body_size=14,
    )

    add_card(s2, 6.85, 1.45, 5.75, 2.55, fill=BLUE_LIGHT, border=RGBColor(0xBF, 0xDB, 0xFE))
    add_bullets(
        s2,
        7.15,
        1.68,
        5.2,
        2.15,
        "Fictional Dental Professionals",
        [
            "Dr. Aarav Mehta, MDS — Clinical Director & Implant Specialist (14 yrs)",
            "Dr. Kavya Sharma, BDS — Cosmetic & Preventive Care Lead (10 yrs)",
            "Dr. Rohan Deshmukh, MDS — Aligner & Pain-Free Root Canal Specialist (11 yrs)",
        ],
        body_size=13,
    )

    add_card(s2, 6.85, 4.25, 5.75, 2.45)
    add_bullets(
        s2,
        7.15,
        4.48,
        5.2,
        2.05,
        "Brand Goals & Prototype Boundaries",
        [
            "Communicates clinical trust, gentle comfort & modern diagnostics.",
            "Frontend-only standalone prototype — zero backend, auth, or real data storage.",
        ],
        body_size=13,
    )

    # Slide 3: Design System & Visual Direction
    s3 = prs.slides.add_slide(blank)
    set_bg(s3, BG_GREY)
    add_header(s3, "Design System", "Color Palette, Typography & Editorial Standards", 3)

    swatches = [
        ("Bright Blue", "#1677FF", BLUE_BRIGHT, BG_WHITE),
        ("Deep Blue", "#0756C9", BLUE_DEEP, BG_WHITE),
        ("Heading Black", "#111827", INK_HEADING, BG_WHITE),
        ("Light Blue", "#EFF6FF", BLUE_LIGHT, INK_HEADING),
        ("Light Grey", "#F5F7FA", BG_GREY, INK_HEADING),
    ]
    for i, (name, hex_c, col, txt_col) in enumerate(swatches):
        x = 0.75 + i * 2.42
        card = add_card(s3, x, 1.45, 2.2, 1.5, fill=col, border=BORDER_SUBTLE)
        tf = card.text_frame
        tf.vertical_anchor = MSO_ANCHOR.MIDDLE
        p = tf.paragraphs[0]
        p.text = f"{name}\n{hex_c}"
        p.font.name = "Calibri"
        p.font.size = Pt(13)
        p.font.bold = True
        p.font.color.rgb = txt_col
        p.alignment = PP_ALIGN.CENTER

    add_card(s3, 0.75, 3.25, 11.85, 3.45)
    add_bullets(
        s3,
        1.05,
        3.5,
        11.2,
        3.0,
        "UI/UX Craft Principles Applied",
        [
            "Font Optimization: Plus Jakarta Sans loaded locally via next/font/local for crisp editorial hierarchy and zero offline build errors.",
            "Clean Visual Restraint: No cartoon graphics, no emojis, no generic gradients, no cluttered floating badges.",
            "Photography First: 8 distinct real dental photographs with next/image optimization, responsive sizes, and descriptive alt text.",
            "Motion Discipline: Subtle card image zoom (scale 1.03) and smooth scrolling, honoring prefers-reduced-motion.",
        ],
        body_size=14,
    )

    # Slide 4: Three-Section Sitemap
    s4 = prs.slides.add_slide(blank)
    set_bg(s4, BG_WHITE)
    add_header(s4, "Architecture", "Single-Page Three-Section Structure & Navigation", 4)

    nav = add_card(s4, 0.75, 1.45, 11.85, 0.72, fill=BLUE_BRIGHT, border=BLUE_BRIGHT)
    tfn = nav.text_frame
    tfn.vertical_anchor = MSO_ANCHOR.MIDDLE
    pn = tfn.paragraphs[0]
    pn.text = "Sticky Navbar:  DENTORA Logo   |   Home   •   About   •   Treatments   •   Contact   |   [Book Appointment]   |   Mobile Drawer"
    pn.font.name = "Calibri"
    pn.font.size = Pt(13)
    pn.font.bold = True
    pn.font.color.rgb = BG_WHITE
    pn.alignment = PP_ALIGN.CENTER

    cols = [
        ("1. Hero / Home (#home)", [
            "Label: YOUR TRUSTED DENTAL CARE PARTNER",
            "H1: Your Smile Deserves the Best Care.",
            "CTAs: Book Your Visit & Explore Treatments",
            "3 Trust Pillars + hero-dental.jpg",
            "Integrated #about showcase (doctors & reviews)",
        ]),
        ("2. Treatments (#treatments)", [
            "H2: Complete Dental Care, All Under One Roof.",
            "6 distinct photographic TreatmentCard items",
            "General Dentistry, Whitening, Implants, Orthodontics, Root Canal, Cosmetic",
            "'Book This Treatment' pre-selects Section 3",
        ]),
        ("3. Appointment (#contact)", [
            "H2: Let's Make Your Smile Brighter.",
            "Mumbai clinic photo, map card & tel/mailto links",
            "7-field accessible form with Indian mobile validation",
            "Exact frontend-only demo confirmation state",
        ]),
    ]
    for i, (t, b) in enumerate(cols):
        x = 0.75 + i * 4.05
        add_card(s4, x, 2.4, 3.75, 3.7, fill=BG_GREY)
        add_bullets(s4, x + 0.25, 2.65, 3.25, 3.2, t, b, body_size=13)

    foot = add_card(s4, 0.75, 6.28, 11.85, 0.55, fill=INK_HEADING, border=INK_HEADING)
    tff = foot.text_frame
    tff.vertical_anchor = MSO_ANCHOR.MIDDLE
    pft = tff.paragraphs[0]
    pft.text = "Footer: DENTORA Logo • Quick Links • Treatment Shortcuts • Mumbai Contact • Social Icons • © 2026 Dentora Dental Studio"
    pft.font.name = "Calibri"
    pft.font.size = Pt(12)
    pft.font.color.rgb = BG_WHITE
    pft.alignment = PP_ALIGN.CENTER

    # Slide 5: Component Structure
    s5 = prs.slides.add_slide(blank)
    set_bg(s5, BG_WHITE)
    add_header(s5, "Code Quality", "Scalable Component & Data Organization", 5)

    add_card(s5, 0.75, 1.45, 5.8, 5.25, fill=BG_GREY)
    add_bullets(
        s5,
        1.05,
        1.7,
        5.2,
        4.75,
        "Modular Components (src/components/)",
        [
            "Navbar.tsx — Sticky header, active scroll state & Escape-aware mobile drawer",
            "Hero.tsx — Section 1 hero split, trust indicators & #about doctors/reviews",
            "Treatments.tsx & TreatmentCard.tsx — Section 2 grid & pre-selection trigger",
            "Appointment.tsx — Section 3 clinic card, fictional map & validated form",
            "SectionHeading.tsx — Reusable eyebrow, H2 & description header",
            "Footer.tsx — Dark navy footer with treatment shortcuts & social links",
            "DentoraClinic.tsx — Client state coordinator linking Section 2 -> Section 3",
        ],
        body_size=12,
    )

    add_card(s5, 6.85, 1.45, 5.75, 5.25, fill=BLUE_LIGHT, border=RGBColor(0xBF, 0xDB, 0xFE))
    add_bullets(
        s5,
        7.15,
        1.7,
        5.2,
        4.75,
        "Data, Validation & Test Modules",
        [
            "src/data/dentoraData.ts — Typed clinic info, 6 treatments, 3 doctors, 2 reviews",
            "src/lib/appointmentValidation.ts — Pure client validation & Indian mobile check",
            "src/app/layout.tsx — SEO metadata, Open Graph & Plus Jakarta Sans optimization",
            "src/app/icon.svg — Minimal geometric blue dental studio favicon",
            "src/test/appointmentValidation.test.ts — 6 unit tests for validation rules",
            "src/test/DentoraClinic.test.tsx — 4 integration tests for UI & booking flow",
        ],
        body_size=13,
    )

    # Slide 6: Section 2 Treatments & Photos
    s6 = prs.slides.add_slide(blank)
    set_bg(s6, BG_WHITE)
    add_header(s6, "Section 2 • Treatments", "Six Core Dental Services with Real Photography", 6)

    treatments_summary = [
        ("General Dentistry", "Routine dental checkups, consultations, cleaning, and preventive care (general-dentistry.jpg)."),
        ("Teeth Whitening", "Professional treatments designed to enhance your natural smile (teeth-whitening.jpg)."),
        ("Dental Implants", "Advanced solutions for replacing missing teeth (dental-implants.jpg)."),
        ("Orthodontics", "Personalized teeth alignment and bite correction treatments (orthodontics.jpg)."),
        ("Root Canal Treatment", "Modern procedures focused on preserving natural teeth (root-canal.jpg)."),
        ("Cosmetic Dentistry", "Smile enhancement and aesthetic dental procedures (cosmetic-dentistry.jpg)."),
    ]
    for i, (tt, td) in enumerate(treatments_summary):
        col = i % 2
        row = i // 2
        x = 0.75 + col * 6.05
        y = 1.45 + row * 1.8
        add_card(s6, x, y, 5.8, 1.58, fill=BG_GREY)
        add_bullets(s6, x + 0.25, y + 0.2, 5.3, 1.2, tt, [td], body_size=12)

    # Slide 7: Section 3 Validation & Contact
    s7 = prs.slides.add_slide(blank)
    set_bg(s7, BG_WHITE)
    add_header(s7, "Section 3 • Booking & Contact", "Client-Side Validation & Synthetic Confirmation", 7)

    add_card(s7, 0.75, 1.45, 6.2, 5.25, fill=BG_GREY)
    add_bullets(
        s7,
        1.05,
        1.7,
        5.6,
        4.75,
        "Strict Frontend Validation Rules",
        [
            "Full Name: Non-empty, minimum 2 characters, alphabetic/punctuation check.",
            "Email Address: Valid email format verification.",
            "Phone Number: Valid Indian mobile number (10 digits starting 6–9, optional +91 or 0).",
            "Select Treatment: Mandatory dropdown synced with 'Book This Treatment' buttons.",
            "Preferred Date: Mandatory, blocks past dates & Sundays (open Mon–Sat).",
            "Preferred Time: Mandatory studio time slot between 9:30 AM and 6:30 PM.",
            "Confirmation: Displays exact demo message without any server/API call.",
        ],
        body_size=13,
    )

    if clinic_img.exists():
        add_card(s7, 7.25, 1.45, 5.35, 5.25)
        s7.shapes.add_picture(str(clinic_img), Inches(7.45), Inches(1.65), width=Inches(4.95))
        add_bullets(
            s7,
            7.45,
            4.85,
            4.95,
            1.65,
            "Mumbai Studio Contact & Map Card",
            [
                "Clickable tel:+919876543210 & mailto:hello@dentora.demo links",
                "101, Smile Avenue, Mumbai • Mon–Sat, 9:00 AM – 8:00 PM",
            ],
            body_size=12,
        )

    # Slide 8: Responsive & Accessibility
    s8 = prs.slides.add_slide(blank)
    set_bg(s8, BG_GREY)
    add_header(s8, "Responsive & A11y", "Multi-Device Layout & Accessibility Engineering", 8)

    add_card(s8, 0.75, 1.45, 5.8, 5.25)
    add_bullets(
        s8,
        1.05,
        1.7,
        5.2,
        4.75,
        "Responsive Breakpoints Verified",
        [
            "360px & 390px Mobile: Single-column stacks, 44×44px menu button, 0px overflow.",
            "768px Tablet: Two-column treatment grid & clean card spacing.",
            "1280px Laptop & 1440px+ Desktop: Two-column hero, 3-column treatments, two-column contact/form.",
            "overflow-x: clip + min-w-0 flex/grid safeguards prevent horizontal scrollbars.",
        ],
        body_size=13,
    )

    add_card(s8, 6.85, 1.45, 5.75, 5.25)
    add_bullets(
        s8,
        7.15,
        1.7,
        5.2,
        4.75,
        "Accessibility Standards Implemented",
        [
            "Semantic landmarks (<header>, <main>, 3 <section>s, <footer>) & clean heading levels.",
            "Skip-to-main-content keyboard link & high-contrast #1677FF focus rings.",
            "Explicit <label htmlFor>, aria-required, aria-invalid, and aria-describedby.",
            "Accessible role='alert' error summary with click-to-focus field links.",
        ],
        body_size=13,
    )

    # Slide 9: Acceptance Checks & Verification
    s9 = prs.slides.add_slide(blank)
    set_bg(s9, BG_WHITE)
    add_header(s9, "Verification", "Production Build, Automated Tests & Browser QA Results", 9)

    results = [
        ("Vitest Suite (npm test)", "PASS — 10 / 10 tests passed across appointmentValidation.test.ts (6) and DentoraClinic.test.tsx (4)."),
        ("ESLint & Next Build", "PASS — 0 lint errors/warnings; Next.js 15.5.29 production build prerendered / cleanly (120 kB First Load JS)."),
        ("All 8 Real Images", "PASS — Playwright verified all 8 dental photos complete=true with naturalWidth 1200–1400 and 0 console errors."),
        ("360px / 1280px / 1440px", "PASS — scrollWidth === innerWidth at 360px, 390px, 768px, 1280px, and 1440px (zero horizontal overflow)."),
        ("Validation & Keyboard", "PASS — Tab/Escape verified; invalid Indian phone flagged; valid submit shows demo confirmation with 0 POST calls."),
    ]
    for i, (k, v) in enumerate(results):
        y = 1.45 + i * 1.06
        add_card(s9, 0.75, y, 11.85, 0.9, fill=BG_GREY)
        pill = add_card(s9, 0.95, y + 0.2, 2.8, 0.5, fill=BLUE_LIGHT, border=RGBColor(0xBF, 0xDB, 0xFE))
        tfp = pill.text_frame
        tfp.vertical_anchor = MSO_ANCHOR.MIDDLE
        pp = tfp.paragraphs[0]
        pp.text = k
        pp.font.name = "Calibri"
        pp.font.size = Pt(12)
        pp.font.bold = True
        pp.font.color.rgb = BLUE_DEEP
        pp.alignment = PP_ALIGN.CENTER

        tbd = s9.shapes.add_textbox(Inches(3.98), Inches(y + 0.14), Inches(8.4), Inches(0.62))
        tfd = tbd.text_frame
        tfd.word_wrap = True
        tfd.vertical_anchor = MSO_ANCHOR.MIDDLE
        pd = tfd.paragraphs[0]
        pd.text = v
        pd.font.name = "Calibri"
        pd.font.size = Pt(13)
        pd.font.color.rgb = INK_HEADING

    # Slide 10: Deliverables & Vercel Deployment
    s10 = prs.slides.add_slide(blank)
    set_bg(s10, INK_HEADING)
    tb10 = s10.shapes.add_textbox(Inches(0.85), Inches(0.8), Inches(11.5), Inches(1.0))
    tf10 = tb10.text_frame
    p10a = tf10.paragraphs[0]
    p10a.text = "DELIVERABLES & DEPLOYMENT"
    p10a.font.name = "Calibri"
    p10a.font.size = Pt(12)
    p10a.font.bold = True
    p10a.font.color.rgb = RGBColor(0x60, 0xA5, 0xFA)
    p10b = tf10.add_paragraph()
    p10b.text = "GitHub Repository, Documentation & Vercel Ready"
    p10b.font.name = "Calibri"
    p10b.font.size = Pt(30)
    p10b.font.bold = True
    p10b.font.color.rgb = BG_WHITE
    p10b.space_before = Pt(6)

    boxes = [
        ("1. Next.js Source & Tests", [
            "Complete Next.js App Router codebase",
            "8 verified local dental photos",
            "Vitest suite & ESLint passing",
        ]),
        ("2. Documentation", [
            "README.md setup & Vercel guide",
            "docs/BUSINESS_BRIEF_AND_SITEMAP.md",
            "docs/IMPLEMENTATION_NOTES.md",
        ]),
        ("3. Presentation & Deploy", [
            "docs/DENTORA_Dental_Studio_Assessment_WEB052.pptx",
            "Push main branch to GitHub",
            "One-click import & deploy on Vercel",
        ]),
    ]
    for i, (bt, bi) in enumerate(boxes):
        x = 0.85 + i * 4.0
        add_card(s10, x, 2.2, 3.7, 3.6, fill=BG_WHITE)
        add_bullets(s10, x + 0.25, 2.48, 3.2, 3.0, bt, bi, body_size=13)

    output_path.parent.mkdir(parents=True, exist_ok=True)
    prs.save(str(output_path))
    print(f"Saved {output_path}")


if __name__ == "__main__":
    project = Path(__file__).resolve().parent.parent
    build_deck(project / "docs" / "DENTORA_Dental_Studio_Assessment_WEB052.pptx", project)
