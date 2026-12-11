import Image from "next/image";
import { ArrowRight, Award, CheckCircle2, ShieldCheck } from "lucide-react";
import { DOCTORS, STUDIO_INFO, TESTIMONIALS } from "@/data/dentoraData";

interface HeroProps {
  onBookVisit: () => void;
}

export function Hero({ onBookVisit }: HeroProps) {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="border-b border-[#E2E8F0] bg-white"
    >
      {/* Hero Primary Split Layout */}
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
        {/* Left: Copy, CTAs, Trust Indicators */}
        <div className="min-w-0 lg:col-span-6">
          <p className="inline-flex items-center gap-2 rounded-full bg-[#EFF6FF] px-3.5 py-1.5 text-xs font-semibold tracking-[0.12em] text-[#0756C9]">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#1677FF]" aria-hidden="true" />
            <span>YOUR TRUSTED DENTAL CARE PARTNER</span>
          </p>

          <h1
            id="hero-heading"
            className="mt-5 text-3xl font-extrabold leading-[1.12] tracking-tight text-[#111827] sm:text-5xl lg:text-[3.25rem]"
          >
            Your Smile Deserves the Best Care.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#64748B] sm:text-lg">
            Experience personalized dental care with modern technology,
            experienced professionals, and a gentle approach that puts your
            comfort first.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={onBookVisit}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#1677FF] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0756C9] sm:w-auto"
            >
              <span>Book Your Visit</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href="#treatments"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#CBD5E1] bg-white px-6 py-3.5 text-sm font-semibold text-[#111827] transition-colors hover:border-[#1677FF] hover:bg-[#EFF6FF] hover:text-[#0756C9] sm:w-auto"
            >
              <span>Explore Treatments</span>
            </a>
          </div>

          {/* Trust Indicators */}
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 border-t border-[#E2E8F0] pt-6">
            {STUDIO_INFO.heroTrustPillars.map((pillar) => (
              <li
                key={pillar}
                className="flex items-center gap-2 text-sm font-medium text-[#111827]"
              >
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-[#1677FF]"
                  aria-hidden="true"
                />
                <span>{pillar}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: High-Quality Real Dentist & Patient Photograph */}
        <div className="min-w-0 lg:col-span-6">
          <div className="relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F5F7FA] shadow-lg">
            <Image
              src="/images/hero-dental.jpg"
              alt="Dentora dentist consulting warmly with a smiling patient in a bright modern dental clinic"
              width={1400}
              height={933}
              priority
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#EFF6FF]/75 px-4 py-3 text-xs sm:text-sm">
            <span className="flex items-center gap-2 font-semibold text-[#111827]">
              <Award className="h-4 w-4 shrink-0 text-[#1677FF]" aria-hidden="true" />
              <span>{STUDIO_INFO.fullName} • {STUDIO_INFO.tagline}</span>
            </span>
            <span className="font-medium text-[#0756C9]">
              Mumbai • Demo Studio
            </span>
          </div>
        </div>
      </div>

      {/* Integrated About & Clinical Trust Band (#about anchor within Section 1) */}
      <div
        id="about"
        className="border-t border-[#E2E8F0] bg-[#F5F7FA] py-12 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1677FF]">
                About Dentora Dental Studio
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
                Gentle expertise built on transparency and patient comfort.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#64748B] sm:text-base">
                Every treatment suite combines low-dose digital diagnostics,
                calm ergonomics, and unhurried specialist consultations so you
                always feel informed and at ease.
              </p>

              {/* Fictional Experience & Trust Stats */}
              <dl className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {STUDIO_INFO.trustStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-[#E2E8F0] bg-white p-3.5"
                  >
                    <dd className="text-xl font-extrabold text-[#1677FF]">
                      {stat.value}
                    </dd>
                    <dt className="mt-0.5 text-xs font-medium text-[#64748B]">
                      {stat.label}
                    </dt>
                  </div>
                ))}
              </dl>
            </div>

            <div className="min-w-0 space-y-5 lg:col-span-7">
              {/* Fictional Doctors Grid */}
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                {DOCTORS.map((doc) => (
                  <div
                    key={doc.name}
                    className="rounded-xl border border-[#E2E8F0] bg-white p-4"
                  >
                    <p className="text-sm font-bold text-[#111827]">
                      {doc.name}
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-[#1677FF]">
                      {doc.role}
                    </p>
                    <p className="mt-2 text-xs text-[#64748B]">
                      {doc.qualification}
                    </p>
                    <p className="mt-1 text-[11px] font-medium text-[#64748B]">
                      {doc.experience}
                    </p>
                  </div>
                ))}
              </div>

              {/* Fictional Patient Testimonials */}
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {TESTIMONIALS.map((item) => (
                  <blockquote
                    key={item.patientName}
                    className="rounded-xl border border-[#DBEAFE] bg-[#EFF6FF]/65 p-4"
                  >
                    <p className="text-xs leading-relaxed text-[#111827] sm:text-sm">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                    <footer className="mt-2.5 text-xs font-semibold text-[#0756C9]">
                      {item.patientName} •{" "}
                      <span className="font-medium text-[#64748B]">
                        {item.treatment}
                      </span>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
