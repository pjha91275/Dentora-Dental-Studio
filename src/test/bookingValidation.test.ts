import { describe, expect, it } from "vitest";
import {
  getTodayIsoDate,
  validateBookingForm,
  type BookingFormValues,
} from "@/lib/bookingValidation";

const VALID_TREATMENT_IDS = ["comprehensive-exam", "enamel-whitening"];
const WEDNESDAY_REF = new Date(2026, 11, 9, 10, 0, 0); // Dec 9, 2026 (Wednesday)

function buildValidValues(): BookingFormValues {
  return {
    fullName: "Jordan Alvarez",
    email: "jordan.alvarez@example.com",
    phone: "(555) 019-2834",
    treatmentId: "comprehensive-exam",
    preferredDate: "2026-12-12", // Saturday
    timeSlot: "morning",
    notes: "Prefer afternoon reminders by email.",
    consent: true,
  };
}

describe("validateBookingForm", () => {
  it("passes with valid synthetic booking input", () => {
    const errors = validateBookingForm(
      buildValidValues(),
      VALID_TREATMENT_IDS,
      WEDNESDAY_REF
    );
    expect(errors).toEqual({});
  });

  it("rejects empty fields and missing consent", () => {
    const errors = validateBookingForm(
      {
        fullName: " ",
        email: "",
        phone: "",
        treatmentId: "",
        preferredDate: "",
        timeSlot: "",
        notes: "",
        consent: false,
      },
      VALID_TREATMENT_IDS,
      WEDNESDAY_REF
    );

    expect(errors.fullName).toBeDefined();
    expect(errors.email).toBeDefined();
    expect(errors.phone).toBeDefined();
    expect(errors.treatmentId).toBeDefined();
    expect(errors.preferredDate).toBeDefined();
    expect(errors.timeSlot).toBeDefined();
    expect(errors.consent).toBeDefined();
  });

  it("rejects invalid email and too-short phone numbers", () => {
    const values = {
      ...buildValidValues(),
      email: "invalid-email",
      phone: "12345",
    };
    const errors = validateBookingForm(values, VALID_TREATMENT_IDS, WEDNESDAY_REF);
    expect(errors.email).toMatch(/valid email/i);
    expect(errors.phone).toMatch(/7 and 15 digits/i);
  });

  it("rejects past dates and Sundays when clinic is closed", () => {
    const pastErrors = validateBookingForm(
      { ...buildValidValues(), preferredDate: "2026-12-08" },
      VALID_TREATMENT_IDS,
      WEDNESDAY_REF
    );
    expect(pastErrors.preferredDate).toMatch(/past/i);

    const sundayErrors = validateBookingForm(
      { ...buildValidValues(), preferredDate: "2026-12-13" },
      VALID_TREATMENT_IDS,
      WEDNESDAY_REF
    );
    expect(sundayErrors.preferredDate).toMatch(/Sundays/i);
  });

  it("rejects notes longer than 500 characters", () => {
    const values = {
      ...buildValidValues(),
      notes: "a".repeat(501),
    };
    const errors = validateBookingForm(values, VALID_TREATMENT_IDS, WEDNESDAY_REF);
    expect(errors.notes).toMatch(/500 characters/i);
  });

  it("formats local ISO date accurately", () => {
    expect(getTodayIsoDate(WEDNESDAY_REF)).toBe("2026-12-09");
  });
});
