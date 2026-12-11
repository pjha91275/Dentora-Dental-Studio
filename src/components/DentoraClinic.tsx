"use client";

import { useEffect, useState } from "react";
import { Navbar, type NavSectionId } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Treatments } from "@/components/Treatments";
import { Appointment } from "@/components/Appointment";
import { Footer } from "@/components/Footer";

export function DentoraClinic() {
  const [selectedTreatment, setSelectedTreatment] = useState<string>("");
  const [selectionNonce, setSelectionNonce] = useState<number>(0);
  const [activeSection, setActiveSection] = useState<NavSectionId>("home");

  useEffect(() => {
    const ids: NavSectionId[] = ["home", "about", "treatments", "contact"];

    const updateActiveOnScroll = () => {
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        setActiveSection("contact");
        return;
      }

      const scrollMarker = window.scrollY + 140;
      let current: NavSectionId = "home";

      for (const id of ids) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (scrollMarker >= top) {
            current = id;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", updateActiveOnScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateActiveOnScroll);
  }, []);

  const scrollToAppointment = (focusFieldId: string) => {
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
    setActiveSection("contact");
    window.setTimeout(() => {
      document.getElementById(focusFieldId)?.focus({ preventScroll: true });
    }, 320);
  };

  const handleBookTreatment = (treatmentId: string) => {
    setSelectedTreatment(treatmentId);
    setSelectionNonce((n) => n + 1);
    scrollToAppointment("select-treatment");
  };

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        onBookAppointment={() => scrollToAppointment("full-name")}
      />

      <main id="main-content" className="flex-1">
        <Hero onBookVisit={() => scrollToAppointment("full-name")} />
        <Treatments
          selectedTreatment={selectedTreatment}
          onBookTreatment={handleBookTreatment}
        />
        <Appointment
          selectedTreatment={selectedTreatment}
          selectionNonce={selectionNonce}
          onTreatmentChange={setSelectedTreatment}
        />
      </main>

      <Footer onSelectTreatment={handleBookTreatment} />
    </div>
  );
}
