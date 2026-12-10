"use client";

import { useState } from "react";
import { TREATMENTS, type TreatmentItem } from "@/data/clinicData";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { TreatmentsSection } from "@/components/TreatmentsSection";
import { BookingSection } from "@/components/BookingSection";
import { Footer } from "@/components/Footer";

export function DentalClinicApp() {
  const [selectedTreatmentId, setSelectedTreatmentId] = useState<string>(
    TREATMENTS[0].id
  );

  const scrollToBookingAndFocus = (focusSelect = false) => {
    const bookingEl = document.getElementById("booking");
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: "smooth" });
    }
    const targetId = focusSelect ? "treatment-select" : "patient-name";
    window.setTimeout(() => {
      document.getElementById(targetId)?.focus({ preventScroll: true });
    }, 350);
  };

  const handleSelectTreatment = (treatment: TreatmentItem) => {
    setSelectedTreatmentId(treatment.id);
    scrollToBookingAndFocus(true);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar onNavigateToBooking={() => scrollToBookingAndFocus(false)} />

      <main id="main-content" className="flex-1">
        <HeroSection onBookClick={() => scrollToBookingAndFocus(false)} />
        <TreatmentsSection
          selectedTreatmentId={selectedTreatmentId}
          onSelectTreatment={handleSelectTreatment}
        />
        <BookingSection
          selectedTreatmentId={selectedTreatmentId}
          onTreatmentChange={setSelectedTreatmentId}
        />
      </main>

      <Footer />
    </div>
  );
}
