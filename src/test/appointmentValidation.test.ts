import { describe, expect, it } from "vitest";
import {
  getLocalIsoDate,
  isValidIndianMobile,
  validateAppointmentForm,
  type AppointmentFormValues,
} from "@/lib/appointmentValidation";

const TREATMENTS_IDS = [
  "general-dentistry",
  "teeth-whitening",
  "dental-implants",
];
const FRIDAY_REF = new Date(2026, 11, 11, 10, 0, 0); // Dec 11, 2026

function validForm(): AppointmentFormValues {
  return {
    fullName: "Priya Verma",
    email: "priya.verma@example.com",
    phone: "+91 98765 43210",
    treatment: "general-dentistry",
    date: "2026-12-12", // Saturday
    time: "11:00 AM",
    message: "First checkup visit.",
  };
}

describe("isValidIndianMobile", () => {
  it("accepts valid 10-digit Indian mobile numbers with or without +91 / 0", () => {
    expect(isValidIndianMobile("+91 98765 43210")).toBe(true);
    expect(isValidIndianMobile("9876543210")).toBe(true);
    expect(isValidIndianMobile("07890123456")).toBe(true);
    expect(isValidIndianMobile("6123456789")).toBe(true);
  });

  it("rejects non-Indian or malformed phone numbers", () => {
    expect(isValidIndianMobile("1234567890")).toBe(false); // starts with 1
    expect(isValidIndianMobile("555-019-2834")).toBe(false); // starts with 5
    expect(isValidIndianMobile("98765")).toBe(false); // too short
    expect(isValidIndianMobile("98765abcde")).toBe(false);
  });
});

describe("validateAppointmentForm", () => {
  it("returns no errors for valid input", () => {
    expect(
      validateAppointmentForm(validForm(), TREATMENTS_IDS, FRIDAY_REF)
    ).toEqual({});
  });

  it("validates mandatory fields", () => {
    const errors = validateAppointmentForm(
      {
        fullName: " ",
        email: "",
        phone: "",
        treatment: "",
        date: "",
        time: "",
        message: "",
      },
      TREATMENTS_IDS,
      FRIDAY_REF
    );

    expect(errors.fullName).toBeDefined();
    expect(errors.email).toBeDefined();
    expect(errors.phone).toBeDefined();
    expect(errors.treatment).toBeDefined();
    expect(errors.date).toBeDefined();
    expect(errors.time).toBeDefined();
  });

  it("rejects past dates and Sundays", () => {
    const pastErrors = validateAppointmentForm(
      { ...validForm(), date: "2026-12-10" },
      TREATMENTS_IDS,
      FRIDAY_REF
    );
    expect(pastErrors.date).toMatch(/past/i);

    const sundayErrors = validateAppointmentForm(
      { ...validForm(), date: "2026-12-13" },
      TREATMENTS_IDS,
      FRIDAY_REF
    );
    expect(sundayErrors.date).toMatch(/Monday/i);
  });

  it("formats local ISO date accurately", () => {
    expect(getLocalIsoDate(FRIDAY_REF)).toBe("2026-12-11");
  });
});
