export interface AppointmentFormValues {
  fullName: string;
  email: string;
  phone: string;
  treatment: string;
  date: string;
  time: string;
  message: string;
}

export type AppointmentField = keyof AppointmentFormValues;

export type AppointmentFormErrors = Partial<Record<AppointmentField, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const NAME_REGEX = /^[a-zA-Z\s.'-]+$/;

/**
 * Formats a Date as YYYY-MM-DD in local time.
 */
export function getLocalIsoDate(referenceDate: Date = new Date()): string {
  const year = referenceDate.getFullYear();
  const month = String(referenceDate.getMonth() + 1).padStart(2, "0");
  const day = String(referenceDate.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * Validates an Indian mobile phone number.
 * Accepts 10-digit numbers starting with 6-9, with optional +91 / 91 / 0 prefix
 * and optional spaces, hyphens, or parentheses.
 */
export function isValidIndianMobile(rawPhone: string): boolean {
  const trimmed = rawPhone.trim();
  if (!trimmed || !/^[+\d\s()-]+$/.test(trimmed)) {
    return false;
  }

  let digits = trimmed.replace(/\D/g, "");
  if (digits.startsWith("91") && digits.length === 12) {
    digits = digits.slice(2);
  } else if (digits.startsWith("0") && digits.length === 11) {
    digits = digits.slice(1);
  }

  return /^[6-9]\d{9}$/.test(digits);
}

/**
 * Validates all appointment booking form inputs on the client.
 * Returns a dictionary of field errors; empty object means valid.
 */
export function validateAppointmentForm(
  values: AppointmentFormValues,
  validTreatmentIds: string[],
  referenceDate: Date = new Date()
): AppointmentFormErrors {
  const errors: AppointmentFormErrors = {};

  const fullName = values.fullName.trim();
  if (!fullName) {
    errors.fullName = "Full name is required.";
  } else if (fullName.length < 2) {
    errors.fullName = "Full name must be at least 2 characters.";
  } else if (!NAME_REGEX.test(fullName)) {
    errors.fullName =
      "Please enter a valid name using letters and spaces only.";
  }

  const email = values.email.trim();
  if (!email) {
    errors.email = "Email address is required.";
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = "Please enter a valid email address (e.g., name@example.com).";
  }

  const phone = values.phone.trim();
  if (!phone) {
    errors.phone = "Phone number is required.";
  } else if (!isValidIndianMobile(phone)) {
    errors.phone =
      "Enter a valid 10-digit Indian mobile number (e.g., +91 98765 43210).";
  }

  if (!values.treatment) {
    errors.treatment = "Please select a treatment.";
  } else if (!validTreatmentIds.includes(values.treatment)) {
    errors.treatment = "Please select a valid treatment from the list.";
  }

  if (!values.date) {
    errors.date = "Preferred appointment date is required.";
  } else {
    const todayIso = getLocalIsoDate(referenceDate);
    if (values.date < todayIso) {
      errors.date = "Appointment date cannot be in the past.";
    } else {
      const [year, month, day] = values.date.split("-").map(Number);
      const picked = new Date(year, month - 1, day);
      if (picked.getDay() === 0) {
        errors.date =
          "Our studio is open Monday – Saturday. Please select another day.";
      }
    }
  }

  if (!values.time.trim()) {
    errors.time = "Please choose a preferred appointment time.";
  }

  if (values.message.trim().length > 500) {
    errors.message = "Message must be 500 characters or fewer.";
  }

  return errors;
}
