import Image from "next/image";
import { ArrowRight, CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinicData";

interface HeroSectionProps {
  onBookClick: () => void;
}

export function HeroSection({ onBookClick }: HeroSectionProps) {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative border-b border-[#DCD7CE] bg-gradient-to-b from-[#FAF9F6] via-[#FAF9F6] to-[#F1EEE8]/70 py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left Content Column */}
        <div className="min-w-0 lg:col-span-7">
          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#C9D8D3] bg-[#E3ECE9] px-3.5 py-1.5 text-xs font-semibold text-[#133C38]">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#B4693E]" aria-hidden="true" />
            <span>Accepting New Patients • Demo Studio</span>
          </div>

          <h1
            id="hero-heading"
            className="font-display mt-5 text-3xl font-semibold leading-[1.14] tracking-tight text-[#162422] sm:text-5xl lg:text-[3.35rem]"
          >
            Calm, precision dental care designed around your comfort.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4B5C58] sm:text-lg">
            Welcome to {CLINIC_INFO.brandName} in Brookside. From gentle guided
            hygiene to digital clear aligners and same-day ceramic restorations,
            every visit pairs transparent fees with anxiety-free hospitality.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={onBookClick}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#133C38] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#265953] sm:w-auto"
            >
              <span>Book an Appointment</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href="#treatments"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#C7C1B6] bg-white px-6 py-3.5 text-sm font-semibold text-[#162422] transition-colors hover:border-[#133C38] hover:bg-[#F1EEE8] sm:w-auto"
            >
              <span>Explore Treatments</span>
            </a>
          </div>

          {/* Trust Metrics */}
          <dl className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
            {CLINIC_INFO.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl border border-[#DCD7CE] bg-white/90 px-4 py-3.5 shadow-xs"
              >
                <dt className="text-xs font-medium text-[#4B5C58]">
                  {metric.label}
                </dt>
                <dd className="font-display mt-1 text-xl font-semibold text-[#133C38] sm:text-2xl">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right Architectural Visual Column */}
        <div className="min-w-0 lg:col-span-5">
          <div className="relative overflow-hidden rounded-3xl border border-[#DCD7CE] bg-[#E3ECE9] shadow-md">
            <Image
              src="/images/hero-clinic.jpg"
              alt="Sunlit reception lounge at Aurelia Dental Studio with warm oak slats and sage seating"
              width={960}
              height={720}
              priority
              className="aspect-[4/3] w-full object-cover"
            />

            {/* Floating Availability Summary Card inside container bounds */}
            <div className="inset-x-3 bottom-3 rounded-2xl border border-white/60 bg-[#FAF9F6]/95 p-4 shadow-lg backdrop-blur-sm sm:absolute sm:inset-x-4 sm:bottom-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#133C38]">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#B4693E]" aria-hidden="true" />
                    <span>Next Synthetic Opening</span>
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#162422]">
                    Tomorrow • Morning &amp; Midday Windows
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#E3ECE9] px-2.5 py-1 text-[11px] font-semibold text-[#133C38]">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  No Referral Needed
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
