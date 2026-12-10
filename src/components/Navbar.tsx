"use client";

import { useEffect, useRef, useState } from "react";
import { CalendarCheck2, Menu, Phone, X } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinicData";

const NAV_LINKS = [
  { href: "#hero", label: "Overview" },
  { href: "#treatments", label: "Treatments" },
  { href: "#booking", label: "Book & Enquire" },
] as const;

interface NavbarProps {
  onNavigateToBooking: () => void;
}

export function Navbar({ onNavigateToBooking }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  const handleToggleMenu = () => {
    setMobileMenuOpen((prev) => {
      const next = !prev;
      if (next) {
        requestAnimationFrame(() => {
          firstMobileLinkRef.current?.focus();
        });
      }
      return next;
    });
  };

  const handleMobileLinkClick = () => {
    setMobileMenuOpen(false);
  };

  const handleBookClick = () => {
    setMobileMenuOpen(false);
    onNavigateToBooking();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#DCD7CE] bg-[#FAF9F6]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Logo & Wordmark */}
        <a
          href="#hero"
          className="flex min-w-0 items-center gap-2.5 rounded-lg text-left transition-opacity hover:opacity-85"
        >
          <span
            aria-hidden="true"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#133C38] text-[#FAF9F6] shadow-sm"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M7.5 4.5C5.2 4.5 3.75 6.45 3.75 8.85C3.75 11.7 5.25 14.3 6.2 17.5C6.65 19.05 7.35 20.25 8.35 20.25C9.3 20.25 9.85 18.7 10.4 16.95C10.8 15.65 11.35 15 12 15C12.65 15 13.2 15.65 13.6 16.95C14.15 18.7 14.7 20.25 15.65 20.25C16.65 20.25 17.35 19.05 17.8 17.5C18.75 14.3 20.25 11.7 20.25 8.85C20.25 6.45 18.8 4.5 16.5 4.5C14.85 4.5 13.55 5.4 12 5.4C10.45 5.4 9.15 4.5 7.5 4.5Z"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M9.5 9.25C10.2 8.75 11.1 8.75 11.8 9.25"
                stroke="#E6B89C"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="min-w-0">
            <span className="font-display block truncate text-base font-semibold tracking-tight text-[#162422] sm:text-lg">
              {CLINIC_INFO.brandName}
            </span>
            <span className="block truncate text-[11px] font-medium uppercase tracking-wider text-[#4B5C58]">
              Brookside • Demo Clinic
            </span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md px-1 py-1 text-sm font-medium text-[#162422] transition-colors hover:text-[#B4693E]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#booking"
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-semibold text-[#133C38] hover:bg-[#E3ECE9]"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{CLINIC_INFO.phone}</span>
          </a>
          <button
            type="button"
            onClick={handleBookClick}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#133C38] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#265953]"
          >
            <CalendarCheck2 className="h-4 w-4" aria-hidden="true" />
            <span>Book Visit</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          ref={toggleBtnRef}
          type="button"
          onClick={handleToggleMenu}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#DCD7CE] bg-white text-[#162422] transition-colors hover:bg-[#F1EEE8] md:hidden"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile navigation"
          className="border-t border-[#DCD7CE] bg-[#FAF9F6] px-4 pb-5 pt-3 shadow-md md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link, index) => (
              <li key={link.href}>
                <a
                  ref={index === 0 ? firstMobileLinkRef : undefined}
                  href={link.href}
                  onClick={handleMobileLinkClick}
                  className="block rounded-xl px-3 py-3 text-base font-medium text-[#162422] transition-colors hover:bg-[#E3ECE9]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex flex-col gap-2.5 border-t border-[#DCD7CE] pt-3">
            <div className="flex items-center gap-2 px-3 text-xs font-medium text-[#4B5C58]">
              <Phone className="h-3.5 w-3.5 text-[#133C38]" aria-hidden="true" />
              <span>Synthetic Reception: {CLINIC_INFO.phone}</span>
            </div>
            <button
              type="button"
              onClick={handleBookClick}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#133C38] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#265953]"
            >
              <CalendarCheck2 className="h-4 w-4" aria-hidden="true" />
              <span>Book an Appointment</span>
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
