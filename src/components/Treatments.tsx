import { TREATMENTS } from "@/data/dentoraData";
import { SectionHeading } from "@/components/SectionHeading";
import { TreatmentCard } from "@/components/TreatmentCard";

interface TreatmentsProps {
  selectedTreatment: string;
  onBookTreatment: (treatmentId: string) => void;
}

export function Treatments({
  selectedTreatment,
  onBookTreatment,
}: TreatmentsProps) {
  return (
    <section
      id="treatments"
      aria-labelledby="treatments-heading"
      className="border-b border-[#E2E8F0] bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="treatments-heading"
          eyebrow="Our Dental Services"
          title="Complete Dental Care, All Under One Roof."
          description="From routine checkups to advanced smile transformations, we provide personalized treatments for every stage of your dental journey."
        />

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TREATMENTS.map((treatment) => (
            <TreatmentCard
              key={treatment.id}
              treatment={treatment}
              isSelected={selectedTreatment === treatment.id}
              onBookTreatment={onBookTreatment}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
