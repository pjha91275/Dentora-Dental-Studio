export interface BookingFormValues {
  fullName: string;
  email: string;
  phone: string;
  treatmentId: string;
  preferredDate: string;
  timeSlot: "morning" | "midday" | "afternoon" | "";
  notes: string;
  consent: boolean;
}

export type BookingFieldName = keyof BookingFormValues;

export type BookingFormErrors = Partial<Record<BookingFieldName, string>>;

export const FIELD_LABELS: Record<BookingFieldName, string> = {
  fullName: "Full name",
  email: "Email address",
  phone: "Phone number",
  treatmentId: "Preferred treatment",
  preferredDate: "Preferred appointment date",
  timeSlot: "Preferred time window",
  notes: "Enquiry notes",
  consent: "Synthetic demo acknowledgement",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const NAME_PATTERN = /^[a-zA-Z\s.'-]+$/;

/**
 * Returns today's local date formatted as YYYY-MM-DD so date validation
 * works predictably across timezones without off-by-one UTC shifts.
 */
export function getTodayIsoDate(referenceDate: Date = new Date()): string {
  const year = referenceDate.getFullYear();
  const month = String(referenceDate.getMonth() + 1).padStart(2, "0");
  const day = String(referenceDate.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * Validates all dental booking and enquiry inputs on the client.
 * No real data is ever transmitted; errors provide accessible feedback.
 */
export function validateBookingForm(
  values: BookingFormValues,
  validTreatmentIds: string[],
  referenceDate: Date = new Date()
): BookingFormErrors {
  const errors: BookingFormErrors = {};

  const trimmedName = values.fullName.trim();
  if (!trimmedName) {
    errors.fullName = "Please enter your full name.";
  } else if (trimmedName.length < 2) {
    errors.fullName = "Full name must be at least 2 characters.";
  } else if (trimmedName.length > 80) {
    errors.fullName = "Full name must be 80 characters or fewer.";
  } else if (!NAME_PATTERN.test(trimmedName)) {
    errors.fullName =
      "Use letters, spaces, apostrophes, periods, or hyphens only.";
  }

  const trimmedEmail = values.email.trim();
  if (!trimmedEmail) {
    errors.email = "Please enter an email address for your confirmation.";
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = "Enter a valid email address (for example, name@example.com).";
  }

  const trimmedPhone = values.phone.trim();
  const digitsOnly = trimmedPhone.replace(/\D/g, "");
  if (!trimmedPhone) {
    errors.phone = "Please enter a contact phone number.";
  } else if (!/^[+\d\s().-]+$/.test(trimmedPhone)) {
    errors.phone =
      "Phone number can only include digits, spaces, +, -, and parentheses.";
  } else if (digitsOnly.length < 7 || digitsOnly.length > 15) {
    errors.phone = "Phone number must contain between 7 and 15 digits.";
  }

  if (!values.treatmentId) {
    errors.treatmentId = "Please select a treatment or consultation type.";
  } else if (!validTreatmentIds.includes(values.treatmentId)) {
    errors.treatmentId = "Please choose a valid treatment from the list.";
  }

  if (!values.preferredDate) {
    errors.preferredDate = "Please choose a preferred appointment date.";
  } else {
    const todayIso = getTodayIsoDate(referenceDate);
    if (values.preferredDate < todayIso) {
      errors.preferredDate = "Appointment date cannot be in the past.";
    } else {
      const [y, m, d] = values.preferredDate.split("-").map(Number);
      const chosen = new Date(y, m - 1, d);
      if (chosen.getDay() === 0) {
        errors.preferredDate =
          "The studio is closed on Sundays. Please pick Monday through Saturday.";
      }
    }
  }

  if (!values.timeSlot) {
    errors.timeSlot = "Please select a preferred time window.";
  }

  if (values.notes.trim().length > 500) {
    errors.notes = "Enquiry notes must be 500 characters or fewer.";
  }

  if (!values.consent) {
    errors.consent =
      "Please confirm you understand this is a fictional demonstration form.";
  }

  return errors;
}

/**
 * Generates a deterministic-looking synthetic booking code for demo feedback.
 */
export function createSyntheticReferenceCode(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `ADS-2026-${randomDigits}`;
}
