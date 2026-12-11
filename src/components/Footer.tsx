import { Instagram, Linkedin, Mail, MapPin, Phone, Youtube } from "lucide-react";
import { STUDIO_INFO, TREATMENTS } from "@/data/dentoraData";

interface FooterProps {
  onSelectTreatment: (treatmentId: string) => void;
}

export function Footer({ onSelectTreatment }: FooterProps) {
  return (
    <footer className="bg-[#111827] text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Summary */}
          <div>
            <a href="#home" className="inline-flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1677FF] text-white"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M7.5 4.5C5.2 4.5 3.75 6.45 3.75 8.85C3.75 11.7 5.25 14.3 6.2 17.5C6.65 19.05 7.35 20.25 8.35 20.25C9.3 20.25 9.85 18.7 10.4 16.95C10.8 15.65 11.35 15 12 15C12.65 15 13.2 15.65 13.6 16.95C14.15 18.7 14.7 20.25 15.65 20.25C16.65 20.25 17.35 19.05 17.8 17.5C18.75 14.3 20.25 11.7 20.25 8.85C20.25 6.45 18.8 4.5 16.5 4.5C14.85 4.5 13.55 5.4 12 5.4C10.45 5.4 9.15 4.5 7.5 4.5Z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="text-lg font-extrabold tracking-tight">
                {STUDIO_INFO.name}
              </span>
            </a>
            <p className="mt-3 text-sm font-medium text-[#93C5FD]">
              {STUDIO_INFO.tagline}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">
              Modern, comfort-focused dentistry powered by digital diagnostics
              and experienced specialists in a fictional Mumbai studio demo.
            </p>

            {/* Social Media Links */}
            <div className="mt-5 flex items-center gap-3">
              <a
                href="#contact"
                aria-label="Dentora on Instagram (scrolls to studio contact)"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-[#CBD5E1] transition-colors hover:border-[#1677FF] hover:bg-[#1677FF] hover:text-white"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                aria-label="Dentora on LinkedIn (scrolls to studio contact)"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-[#CBD5E1] transition-colors hover:border-[#1677FF] hover:bg-[#1677FF] hover:text-white"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                aria-label="Dentora on YouTube (scrolls to studio contact)"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-[#CBD5E1] transition-colors hover:border-[#1677FF] hover:bg-[#1677FF] hover:text-white"
              >
                <Youtube className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#94A3B8]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E2E8F0]">
              <li>
                <a href="#home" className="hover:text-[#60A5FA]">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#60A5FA]">
                  About Studio
                </a>
              </li>
              <li>
                <a href="#treatments" className="hover:text-[#60A5FA]">
                  Treatments
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#60A5FA]">
                  Book Appointment
                </a>
              </li>
            </ul>
          </div>

          {/* Treatment Links */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#94A3B8]">
              Treatments
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E2E8F0]">
              {TREATMENTS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onSelectTreatment(item.id)}
                    className="cursor-pointer text-left hover:text-[#60A5FA]"
                  >
                    {item.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#94A3B8]">
              Contact Details
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#E2E8F0]">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]"
                  aria-hidden="true"
                />
                <span>{STUDIO_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone
                  className="h-4 w-4 shrink-0 text-[#60A5FA]"
                  aria-hidden="true"
                />
                <a href={STUDIO_INFO.phoneHref} className="hover:text-[#60A5FA]">
                  {STUDIO_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail
                  className="h-4 w-4 shrink-0 text-[#60A5FA]"
                  aria-hidden="true"
                />
                <a
                  href={STUDIO_INFO.emailHref}
                  className="break-all hover:text-[#60A5FA]"
                >
                  {STUDIO_INFO.email}
                </a>
              </li>
            </ul>
            <p className="mt-3 text-xs text-[#94A3B8]">{STUDIO_INFO.hours}</p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-[#94A3B8] sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 Dentora Dental Studio. All Rights Reserved.</p>
          <p>
            Fictional prototype built for Assessment WEB-052 • Synthetic content
            only.
          </p>
        </div>
      </div>
    </footer>
  );
}
