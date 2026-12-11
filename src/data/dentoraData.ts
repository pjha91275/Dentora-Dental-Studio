export interface Treatment {
  id: string;
  title: string;
  description: string;
  duration: string;
  image: string;
  alt: string;
}

export interface Doctor {
  name: string;
  qualification: string;
  role: string;
  experience: string;
}

export interface Testimonial {
  quote: string;
  patientName: string;
  treatment: string;
}

export const STUDIO_INFO = {
  name: "DENTORA",
  fullName: "DENTORA – Dental Studio",
  tagline: "Your Smile, Our Passion.",
  address: "101, Smile Avenue, Mumbai, Maharashtra, India.",
  phoneDisplay: "+91 98765 43210",
  phoneHref: "tel:+919876543210",
  email: "hello@dentora.demo",
  emailHref: "mailto:hello@dentora.demo",
  hours: "Monday – Saturday, 9:00 AM – 8:00 PM",
  trustStats: [
    { value: "15+ Years", label: "Combined Clinical Experience" },
    { value: "12,000+", label: "Happy Smiles Restored" },
    { value: "4.9 / 5", label: "Patient Comfort Rating" },
  ],
  heroTrustPillars: [
    "Personalized Dental Care",
    "Modern Technology",
    "Patient-First Approach",
  ],
} as const;

export const TREATMENTS: Treatment[] = [
  {
    id: "general-dentistry",
    title: "General Dentistry",
    description:
      "Routine dental checkups, consultations, cleaning, and preventive care.",
    duration: "45 min session",
    image: "/images/general-dentistry.jpg",
    alt: "Dentist performing a gentle routine dental checkup with a mirror and explorer",
  },
  {
    id: "teeth-whitening",
    title: "Teeth Whitening",
    description:
      "Professional treatments designed to enhance your natural smile.",
    duration: "60 min session",
    image: "/images/teeth-whitening.jpg",
    alt: "Close-up of bright, healthy natural white teeth after professional whitening",
  },
  {
    id: "dental-implants",
    title: "Dental Implants",
    description: "Advanced solutions for replacing missing teeth.",
    duration: "60 min consultation",
    image: "/images/dental-implants.jpg",
    alt: "Precision dental implant model showing titanium root fixtures and ceramic crowns",
  },
  {
    id: "orthodontics",
    title: "Orthodontics",
    description:
      "Personalized teeth alignment and bite correction treatments.",
    duration: "45 min scan & plan",
    image: "/images/orthodontics.jpg",
    alt: "Clear orthodontic aligner tray alongside a dental alignment arch model",
  },
  {
    id: "root-canal-treatment",
    title: "Root Canal Treatment",
    description: "Modern procedures focused on preserving natural teeth.",
    duration: "75 min gentle care",
    image: "/images/root-canal.jpg",
    alt: "Dental specialists reviewing a digital panoramic X-ray with a patient in clinic",
  },
  {
    id: "cosmetic-dentistry",
    title: "Cosmetic Dentistry",
    description: "Smile enhancement and aesthetic dental procedures.",
    duration: "60 min smile design",
    image: "/images/cosmetic-dentistry.jpg",
    alt: "Radiant natural smile showcasing precision cosmetic dental aesthetics",
  },
];

export const DOCTORS: Doctor[] = [
  {
    name: "Dr. Aarav Mehta",
    qualification: "MDS (Prosthodontics & Implantology)",
    role: "Clinical Director & Implant Specialist",
    experience: "14 yrs experience",
  },
  {
    name: "Dr. Kavya Sharma",
    qualification: "BDS, Fellowship in Aesthetic Dentistry",
    role: "Cosmetic & Preventive Care Lead",
    experience: "10 yrs experience",
  },
  {
    name: "Dr. Rohan Deshmukh",
    qualification: "MDS (Orthodontics & Endodontics)",
    role: "Aligner & Pain-Free Root Canal Specialist",
    experience: "11 yrs experience",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "The digital scan and gentle root canal session completely changed how I feel about dental visits. Everything was explained clearly before we started.",
    patientName: "Ananya Kulkarni",
    treatment: "Root Canal & Ceramic Crown",
  },
  {
    quote:
      "Warm staff, zero waiting time, and super clean suites. My clear aligner progress matched the 3D preview right on schedule.",
    patientName: "Vikramaditya Nair",
    treatment: "Clear Aligner Orthodontics",
  },
];

export const TIME_SLOTS = [
  "09:30 AM",
  "11:00 AM",
  "12:30 PM",
  "02:30 PM",
  "04:30 PM",
  "06:30 PM",
] as const;
