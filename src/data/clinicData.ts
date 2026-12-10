export type TreatmentCategory = "Preventive" | "Cosmetic" | "Restorative";

export interface TreatmentItem {
  id: string;
  name: string;
  category: TreatmentCategory;
  duration: string;
  priceRange: string;
  summary: string;
  highlights: string[];
  popular?: boolean;
}

export interface ClinicianProfile {
  name: string;
  credentials: string;
  specialty: string;
  experience: string;
}

export interface TimeSlotOption {
  id: "morning" | "midday" | "afternoon";
  label: string;
  window: string;
}

export const CLINIC_INFO = {
  brandName: "Aurelia Dental Studio",
  tagline: "Calm, precision dentistry in the heart of Brookside.",
  phone: "(555) 014-8920",
  email: "care@aureliadental.example",
  addressLine1: "420 Elmwood Avenue, Suite 210",
  addressLine2: "Brookside, CA 90210 (Fictional Demo Clinic)",
  hours: [
    { days: "Monday – Friday", time: "8:00 AM – 6:30 PM" },
    { days: "Saturday", time: "9:00 AM – 3:00 PM" },
    { days: "Sunday", time: "Closed (Emergency Triage Only)" },
  ],
  metrics: [
    { value: "4.9 / 5", label: "Patient Comfort Rating" },
    { value: "48 hrs", label: "Typical New-Patient Wait" },
    { value: "90% Less", label: "Digital X-Ray Exposure" },
  ],
} as const;

export const TREATMENTS: TreatmentItem[] = [
  {
    id: "comprehensive-exam",
    name: "Comprehensive Exam & Guided Hygiene",
    category: "Preventive",
    duration: "60 mins",
    priceRange: "$165 – $210",
    summary:
      "Warm-water biofilm polishing, gentle ultrasonic scaling, oral cancer screening, and low-dose 3D digital diagnostics.",
    highlights: [
      "Low-dose digital X-rays",
      "Guided biofilm therapy",
      "Personalized prevention plan",
    ],
    popular: true,
  },
  {
    id: "enamel-whitening",
    name: "Enamel-Safe Studio Whitening",
    category: "Cosmetic",
    duration: "75 mins",
    priceRange: "$390 – $480",
    summary:
      "Sensitivity-buffered clinical brightening paired with mineral desensitizing serum for up to 5 shades of natural lift.",
    highlights: [
      "Desensitizing hydroxyapatite gel",
      "Custom shade mapping",
      "Take-home touch-up kit",
    ],
  },
  {
    id: "clear-aligners",
    name: "Digital Clear Aligner Therapy",
    category: "Cosmetic",
    duration: "45 min consult",
    priceRange: "$3,400 – $5,200",
    summary:
      "Radiation-free optical intraoral scanning and staged transparent aligners engineered for predictable bite alignment.",
    highlights: [
      "3D outcome preview",
      "No messy putty impressions",
      "Retainers included",
    ],
    popular: true,
  },
  {
    id: "ceramic-crown",
    name: "Same-Day Ceramic Restoration",
    category: "Restorative",
    duration: "90 mins",
    priceRange: "$1,150 – $1,450",
    summary:
      "Metal-free, shade-matched porcelain crowns and onlays milled digitally in-house for natural strength in one visit.",
    highlights: [
      "Optical 3D crown design",
      "Biocompatible ceramic",
      "Single-visit seating",
    ],
  },
  {
    id: "dental-implant",
    name: "3D-Guided Single Dental Implant",
    category: "Restorative",
    duration: "60 min consult",
    priceRange: "$2,800 – $3,600",
    summary:
      "CBCT-guided titanium or zirconia root replacement designed for gentle healing and lifelike chewing stability.",
    highlights: [
      "3D surgical stent precision",
      "Local comfort sedation options",
      "Custom ceramic crown",
    ],
  },
  {
    id: "emergency-relief",
    name: "Same-Day Comfort & Urgent Care",
    category: "Preventive",
    duration: "45 mins",
    priceRange: "$140 – $240",
    summary:
      "Rapid diagnostic triage for acute toothache, chipped enamel, or lost fillings with calm pain-relief options.",
    highlights: [
      "Reserved daily urgent slots",
      "Targeted digital imaging",
      "Transparent repair quote",
    ],
  },
];

export const CLINICIANS: ClinicianProfile[] = [
  {
    name: "Dr. Elena Vance, DDS",
    credentials: "UCSF School of Dentistry",
    specialty: "Preventive & Biomimetic Care",
    experience: "12 yrs clinical practice",
  },
  {
    name: "Dr. Marcus Thorne, DMD",
    credentials: "UPenn Dental Medicine",
    specialty: "3D Implantology & Crowns",
    experience: "15 yrs surgical focus",
  },
  {
    name: "Dr. Priya Nair, BDS, MDS",
    credentials: "Cosmetic & Orthodontic Fellow",
    specialty: "Clear Aligners & Smile Design",
    experience: "9 yrs aesthetic dentistry",
  },
];

export const TIME_SLOTS: TimeSlotOption[] = [
  { id: "morning", label: "Morning", window: "8:30 AM – 11:30 AM" },
  { id: "midday", label: "Midday", window: "12:00 PM – 2:30 PM" },
  { id: "afternoon", label: "Afternoon", window: "3:00 PM – 6:00 PM" },
];
