import Image from "next/image";
import { ArrowRight, Clock } from "lucide-react";
import type { Treatment } from "@/data/dentoraData";

interface TreatmentCardProps {
  treatment: Treatment;
  isSelected: boolean;
  onBookTreatment: (treatmentId: string) => void;
}

export function TreatmentCard({
  treatment,
  isSelected,
  onBookTreatment,
}: TreatmentCardProps) {
  return (
    <article
      className={`group flex min-w-0 flex-col overflow-hidden rounded-2xl border bg-white transition-all duration-200 ${
        isSelected
          ? "border-[#1677FF] ring-2 ring-[#1677FF]/15 shadow-md"
          : "border-[#E2E8F0] shadow-xs hover:border-[#BFDBFE] hover:shadow-md"
      }`}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F5F7FA]">
        <Image
          src={treatment.image}
          alt={treatment.alt}
          fill
          sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#0756C9]">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{treatment.duration}</span>
          </div>

          <h3 className="mt-3.5 text-xl font-bold tracking-tight text-[#111827]">
            {treatment.title}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
            {treatment.description}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onBookTreatment(treatment.id)}
          className={`mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
            isSelected
              ? "bg-[#1677FF] text-white hover:bg-[#0756C9]"
              : "border border-[#E2E8F0] bg-[#F5F7FA] text-[#111827] hover:border-[#1677FF] hover:bg-[#1677FF] hover:text-white"
          }`}
        >
          <span>
            {isSelected ? "Selected — Book This Treatment" : "Book This Treatment"}
          </span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
