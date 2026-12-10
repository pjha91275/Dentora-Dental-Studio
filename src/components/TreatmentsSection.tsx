"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Check, Clock, Sparkles } from "lucide-react";
import {
  CLINICIANS,
  TREATMENTS,
  type TreatmentCategory,
  type TreatmentItem,
} from "@/data/clinicData";

const CATEGORY_OPTIONS: Array<"All" | TreatmentCategory> = [
  "All",
  "Preventive",
  "Cosmetic",
  "Restorative",
];

interface TreatmentsSectionProps {
  selectedTreatmentId: string;
  onSelectTreatment: (treatment: TreatmentItem) => void;
}

export function TreatmentsSection({
  selectedTreatmentId,
  onSelectTreatment,
}: TreatmentsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<
    "All" | TreatmentCategory
  >("All");

  const visibleTreatments =
    activeCategory === "All"
      ? TREATMENTS
      : TREATMENTS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="treatments"
      aria-labelledby="treatments-heading"
      className="border-b border-[#DCD7CE] bg-[#FAF9F6] py-14 sm:py-18 lg:py-22"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Category Filter */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B4693E]">
              Treatment Menu &amp; Transparent Estimates
            </p>
            <h2
              id="treatments-heading"
              className="font-display mt-2 text-2xl font-semibold tracking-tight text-[#162422] sm:text-4xl"
            >
              Thoughtful care tailored to every stage of your smile.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4B5C58] sm:text-base">
              Browse our core clinical services with clear appointment durations
              and synthetic fee ranges. Select any treatment to pre-fill your
              booking enquiry below.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter treatments by category"
            className="flex flex-wrap gap-2"
          >
            {CATEGORY_OPTIONS.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    isSelected
                      ? "bg-[#133C38] text-white shadow-xs"
                      : "border border-[#DCD7CE] bg-white text-[#162422] hover:border-[#133C38] hover:bg-[#F1EEE8]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Treatment Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleTreatments.map((treatment) => {
            const isChosen = selectedTreatmentId === treatment.id;

            return (
              <article
                key={treatment.id}
                className={`flex min-w-0 flex-col justify-between rounded-2xl border p-6 transition-shadow ${
                  isChosen
                    ? "border-[#133C38] bg-[#E3ECE9]/45 shadow-md"
                    : "border-[#DCD7CE] bg-white shadow-xs hover:shadow-md"
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-full bg-[#F1EEE8] px-3 py-1 text-xs font-semibold text-[#133C38]">
                      {treatment.category}
                    </span>
                    {treatment.popular && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#FDF3EC] px-2.5 py-1 text-[11px] font-semibold text-[#9A5129]">
                        <Sparkles className="h-3 w-3" aria-hidden="true" />
                        Most Requested
                      </span>
                    )}
                  </div>

                  <h3 className="font-display mt-4 text-xl font-semibold leading-snug text-[#162422]">
                    {treatment.name}
                  </h3>

                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold text-[#4B5C58]">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-[#133C38]" aria-hidden="true" />
                      {treatment.duration}
                    </span>
                    <span aria-hidden="true" className="text-[#C7C1B6]">
                      •
                    </span>
                    <span className="text-[#133C38]">{treatment.priceRange}</span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#4B5C58]">
                    {treatment.summary}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-[#ECE7DF] pt-4">
                    {treatment.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-xs font-medium text-[#162422] sm:text-sm"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#133C38]"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectTreatment(treatment)}
                  className={`mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                    isChosen
                      ? "bg-[#133C38] text-white"
                      : "border border-[#133C38] bg-transparent text-[#133C38] hover:bg-[#133C38] hover:text-white"
                  }`}
                >
                  <span>
                    {isChosen ? "Selected — Go to Booking" : "Select & Book"}
                  </span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </article>
            );
          })}
        </div>

        {/* Studio Suite & Synthetic Team Overview */}
        <div className="mt-12 grid grid-cols-1 items-center gap-8 overflow-hidden rounded-3xl border border-[#DCD7CE] bg-[#F1EEE8] p-5 sm:p-8 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#DCD7CE]">
              <Image
                src="/images/treatment-suite.jpg"
                alt="Minimalist dental treatment suite with cream ergonomic chair and natural daylight"
                width={960}
                height={540}
                className="aspect-video w-full object-cover"
              />
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <h3 className="font-display text-xl font-semibold text-[#162422] sm:text-2xl">
              Led by specialists committed to unhurried appointments
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#4B5C58]">
              Every suite uses acoustic insulation, warm daylight, and digital
              optical scanning so your visit feels calm from consultation to
              follow-up.
            </p>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {CLINICIANS.map((doctor) => (
                <div
                  key={doctor.name}
                  className="rounded-xl border border-[#DCD7CE] bg-white p-3.5"
                >
                  <p className="text-sm font-semibold text-[#162422]">
                    {doctor.name}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#133C38]">
                    {doctor.specialty}
                  </p>
                  <p className="mt-1 text-[11px] text-[#4B5C58]">
                    {doctor.credentials} • {doctor.experience}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
