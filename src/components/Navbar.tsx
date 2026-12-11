"use client";

import { useEffect, useRef, useState } from "react";
import { Calendar, Menu, X } from "lucide-react";

export type NavSectionId = "home" | "about" | "treatments" | "contact";

const NAV_ITEMS: Array<{ id: NavSectionId; label: string; href: string }> = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "treatments", label: "Treatments", href: "#treatments" },
  { id: "contact", label: "Contact", href: "#contact" },
];

interface NavbarProps {
  activeSection: NavSectionId;
  onSelectSection: (sectionId: NavSectionId) => void;
  onBookAppointment: () => void;
}

export function Navbar({
  activeSection,
  onSelectSection,
  onBookAppointment,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        menuToggleRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  const handleToggleMobile = () => {
    setMobileOpen((prev) => {
      const next = !prev;
      if (next) {
        requestAnimationFrame(() => {
          firstMobileLinkRef.current?.focus();
        });
      }
      return next;
    });
  };

  const handleNavClick = (sectionId: NavSectionId) => {
    setMobileOpen(false);
    onSelectSection(sectionId);
  };

  const handleBookClick = () => {
    setMobileOpen(false);
    onBookAppointment();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Left: DENTORA Brand Symbol & Wordmark */}
        <a
          href="#home"
          onClick={() => handleNavClick("home")}
          className="flex min-w-0 items-center gap-2.5 rounded-lg transition-opacity hover:opacity-90"
        >
          <span
            aria-hidden="true"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1677FF] text-white shadow-xs"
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
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M9.4 9.4C10.2 8.8 11.1 8.8 11.9 9.4"
                stroke="#DBEAFE"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="min-w-0">
            <span className="block truncate text-base font-extrabold tracking-tight text-[#111827] sm:text-lg">
              DENTORA
            </span>
            <span className="block truncate text-[11px] font-medium tracking-wide text-[#64748B]">
              Dental Studio
            </span>
          </span>
        </a>

        {/* Right: Desktop Navigation + Book Appointment CTA */}
        <div className="hidden items-center gap-7 md:flex">
          <nav aria-label="Primary navigation" className="flex items-center gap-6">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative py-1.5 text-sm font-semibold transition-colors ${
                    isActive
                      ? "text-[#1677FF]"
                      : "text-[#111827] hover:text-[#1677FF]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[#1677FF]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={handleBookClick}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#1677FF] px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#0756C9]"
          >
            <Calendar className="h-4 w-4" aria-hidden="true" />
            <span>Book Appointment</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          ref={menuToggleRef}
          type="button"
          onClick={handleToggleMobile}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-menu"
          aria-label={
            mobileOpen ? "Close navigation menu" : "Open navigation menu"
          }
          className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-[#111827] transition-colors hover:bg-[#F5F7FA] md:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation-menu"
          aria-label="Mobile navigation"
          className="border-t border-[#E2E8F0] bg-white px-4 pb-5 pt-3 shadow-lg md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item, idx) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    ref={idx === 0 ? firstMobileLinkRef : undefined}
                    href={item.href}
                    onClick={() => handleNavClick(item.id)}
                    aria-current={isActive ? "page" : undefined}
                    className={`block rounded-xl px-3.5 py-3 text-base font-semibold transition-colors ${
                      isActive
                        ? "bg-[#EFF6FF] text-[#1677FF]"
                        : "text-[#111827] hover:bg-[#F5F7FA]"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="mt-3 border-t border-[#E2E8F0] pt-3">
            <button
              type="button"
              onClick={handleBookClick}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#1677FF] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0756C9]"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>Book Appointment</span>
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
