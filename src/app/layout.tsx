import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const plusJakartaSans = localFont({
  src: "./fonts/PlusJakartaSans-Latin.woff2",
  variable: "--font-plus-jakarta",
  display: "swap",
  weight: "400 800",
});

export const metadata: Metadata = {
  title: "DENTORA – Dental Studio | Your Smile, Our Passion.",
  description:
    "DENTORA Dental Studio in Mumbai offers modern preventive, cosmetic, orthodontic, implant, and root canal care with transparent appointment booking.",
  keywords: [
    "Dentora Dental Studio",
    "Dental Clinic Mumbai",
    "Teeth Whitening",
    "Dental Implants",
    "Orthodontics",
    "Root Canal Treatment",
    "Cosmetic Dentistry",
  ],
  openGraph: {
    title: "DENTORA – Dental Studio | Your Smile, Our Passion.",
    description:
      "Experience personalized dental care with modern technology, experienced professionals, and a gentle patient-first approach.",
    type: "website",
    locale: "en_IN",
    siteName: "DENTORA – Dental Studio",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <body className="min-h-screen bg-white text-[#111827] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#1677FF] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
