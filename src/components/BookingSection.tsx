"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  ShieldAlert,
} from "lucide-react";
import { CLINIC_INFO, TIME_SLOTS, TREATMENTS } from "@/data/clinicData";
import {
  createSyntheticReferenceCode,
  FIELD_LABELS,
  getTodayIsoDate,
  validateBookingForm,
  type BookingFieldName,
  type BookingFormErrors,
  type BookingFormValues,
} from "@/lib/bookingValidation";

interface BookingSectionProps {
  selectedTreatmentId: string;
  onTreatmentChange: (treatmentId: string) => void;
}

interface SubmittedReceipt {
  referenceCode: string;
  patientName: string;
  patientEmail: string;
  treatmentName: string;
  preferredDate: string;
  timeWindowLabel: string;
}

export function BookingSection({
  selectedTreatmentId,
  onTreatmentChange,
}: BookingSectionProps) {
  const [values, setValues] = useState<BookingFormValues>({
    fullName: "",
    email: "",
    phone: "",
    treatmentId: selectedTreatmentId,
    preferredDate: "",
    timeSlot: "",
    notes: "",
    consent: false,
  });

  const [errors, setErrors] = useState<BookingFormErrors>({});
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);
  const [receipt, setReceipt] = useState<SubmittedReceipt | null>(null);

  const errorBannerRef = useRef<HTMLDivElement>(null);
  const confirmationRef = useRef<HTMLDivElement>(null);

  // Sync treatment dropdown whenever a visitor clicks "Select & Book" in Section 2
  useEffect(() => {
    if (!selectedTreatmentId) return;
    setValues((prev) => ({ ...prev, treatmentId: selectedTreatmentId }));
    setErrors((prev) => {
      if (!prev.treatmentId) return prev;
      const next = { ...prev };
      delete next.treatmentId;
      return next;
    });
  }, [selectedTreatmentId]);

  const validTreatmentIds = TREATMENTS.map((item) => item.id);
  const minDate = getTodayIsoDate();

  const updateField = <K extends BookingFieldName>(
    field: K,
    value: BookingFormValues[K]
  ) => {
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);

    if (field === "treatmentId" && typeof value === "string") {
      onTreatmentChange(value);
    }

    // Once user has submitted once, validate interactively so fixes clear immediately
    if (hasAttemptedSubmit) {
      const nextErrors = validateBookingForm(nextValues, validTreatmentIds);
      setErrors(nextErrors);
    } else if (errors[field]) {
      const next = { ...errors };
      delete next[field];
      setErrors(next);
    }
  };

  const handleFieldBlur = (field: BookingFieldName) => {
    const fieldValidation = validateBookingForm(values, validTreatmentIds);
    if (fieldValidation[field]) {
      setErrors((prev) => ({ ...prev, [field]: fieldValidation[field] }));
    } else {
      setErrors((prev) => {
        if (!prev[field]) return prev;
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const focusFieldById = (fieldId: string) => {
    const element = document.getElementById(fieldId);
    if (element) {
      element.focus();
    }
  };

  const fieldIdMap: Record<BookingFieldName, string> = {
    fullName: "patient-name",
    email: "patient-email",
    phone: "patient-phone",
    treatmentId: "treatment-select",
    preferredDate: "preferred-date",
    timeSlot: "slot-morning",
    notes: "enquiry-notes",
    consent: "demo-consent",
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setHasAttemptedSubmit(true);

    const validationErrors = validateBookingForm(values, validTreatmentIds);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      requestAnimationFrame(() => {
        errorBannerRef.current?.focus();
      });
      return;
    }

    const chosenTreatment =
      TREATMENTS.find((item) => item.id === values.treatmentId)?.name ??
      "General Consultation";
    const chosenSlot =
      TIME_SLOTS.find((slot) => slot.id === values.timeSlot)?.window ??
      values.timeSlot;

    // Synthetic local confirmation only: zero external network requests or real data storage.
    setReceipt({
      referenceCode: createSyntheticReferenceCode(),
      patientName: values.fullName.trim(),
      patientEmail: values.email.trim(),
      treatmentName: chosenTreatment,
      preferredDate: values.preferredDate,
      timeWindowLabel: chosenSlot,
    });

    requestAnimationFrame(() => {
      confirmationRef.current?.focus();
    });
  };

  const handleReset = () => {
    setReceipt(null);
    setHasAttemptedSubmit(false);
    setErrors({});
    setValues({
      fullName: "",
      email: "",
      phone: "",
      treatmentId: selectedTreatmentId || TREATMENTS[0].id,
      preferredDate: "",
      timeSlot: "",
      notes: "",
      consent: false,
    });
  };

  const errorEntries = Object.entries(errors) as Array<[BookingFieldName, string]>;

  return (
    <section
      id="booking"
      aria-labelledby="booking-heading"
      className="bg-[#F1EEE8]/65 py-14 sm:py-18 lg:py-22"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Studio Info Column */}
        <div className="min-w-0 lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B4693E]">
            Appointment Request &amp; Enquiry
          </p>
          <h2
            id="booking-heading"
            className="font-display mt-2 text-2xl font-semibold tracking-tight text-[#162422] sm:text-4xl"
          >
            Book your visit or ask our care coordinator.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4B5C58] sm:text-base">
            Complete the validated enquiry form to simulate scheduling a visit.
            Invalid or incomplete entries are flagged clearly before any
            confirmation is shown.
          </p>

          <div className="mt-7 space-y-4 rounded-2xl border border-[#DCD7CE] bg-white p-6 shadow-xs">
            <h3 className="font-display text-lg font-semibold text-[#162422]">
              Clinic Contact &amp; Hours (Synthetic)
            </h3>

            <ul className="space-y-3 text-sm text-[#162422]">
              <li className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#133C38]"
                  aria-hidden="true"
                />
                <span>
                  {CLINIC_INFO.addressLine1}
                  <br />
                  <span className="text-[#4B5C58]">
                    {CLINIC_INFO.addressLine2}
                  </span>
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone
                  className="h-4 w-4 shrink-0 text-[#133C38]"
                  aria-hidden="true"
                />
                <span>{CLINIC_INFO.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail
                  className="h-4 w-4 shrink-0 text-[#133C38]"
                  aria-hidden="true"
                />
                <span className="break-all">{CLINIC_INFO.email}</span>
              </li>
            </ul>

            <div className="border-t border-[#ECE7DF] pt-4">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#133C38]">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Studio Hours</span>
              </p>
              <dl className="mt-2.5 space-y-1.5 text-xs sm:text-sm">
                {CLINIC_INFO.hours.map((row) => (
                  <div
                    key={row.days}
                    className="flex flex-wrap justify-between gap-2"
                  >
                    <dt className="font-medium text-[#4B5C58]">{row.days}</dt>
                    <dd className="font-semibold text-[#162422]">{row.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="mt-4 flex items-start gap-3 rounded-2xl border border-[#C9D8D3] bg-[#E3ECE9]/70 p-4 text-xs leading-relaxed text-[#133C38]">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <p>
              <strong>Prototype Privacy Notice:</strong> All validation runs
              locally in your browser. Submitted details generate a synthetic
              confirmation summary and are never sent to a real server or stored
              externally.
            </p>
          </div>
        </div>

        {/* Right Interactive Booking Form Column */}
        <div className="min-w-0 lg:col-span-7">
          <div className="rounded-3xl border border-[#DCD7CE] bg-white p-5 shadow-sm sm:p-8">
            {receipt ? (
              <div
                ref={confirmationRef}
                tabIndex={-1}
                role="status"
                aria-live="polite"
                className="space-y-6 py-4"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E3ECE9] text-[#133C38]">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#B4693E]">
                    Synthetic Request Confirmed (No Real Data Sent)
                  </p>
                  <h3 className="font-display mt-1 text-2xl font-semibold text-[#162422]">
                    Thank you, {receipt.patientName}.
                  </h3>
                  <p className="mt-2 text-sm text-[#4B5C58]">
                    Your demonstration appointment enquiry has passed all
                    validation checks. Reference details are summarized below.
                  </p>
                </div>

                <dl className="grid grid-cols-1 gap-3 rounded-2xl border border-[#DCD7CE] bg-[#FAF9F6] p-5 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs font-medium text-[#4B5C58]">
                      Reference Code
                    </dt>
                    <dd className="mt-0.5 font-semibold text-[#133C38]">
                      {receipt.referenceCode}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-[#4B5C58]">
                      Confirmation Email
                    </dt>
                    <dd className="mt-0.5 break-all font-semibold text-[#162422]">
                      {receipt.patientEmail}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-[#4B5C58]">
                      Selected Treatment
                    </dt>
                    <dd className="mt-0.5 font-semibold text-[#162422]">
                      {receipt.treatmentName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-[#4B5C58]">
                      Requested Date &amp; Window
                    </dt>
                    <dd className="mt-0.5 font-semibold text-[#162422]">
                      {receipt.preferredDate} • {receipt.timeWindowLabel}
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex cursor-pointer items-center justify-center rounded-xl bg-[#133C38] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#265953]"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                aria-labelledby="booking-form-title"
              >
                <div className="flex items-start justify-between gap-3 border-b border-[#ECE7DF] pb-4">
                  <div className="min-w-0">
                    <h3
                      id="booking-form-title"
                      className="font-display text-xl font-semibold text-[#162422]"
                    >
                      Patient Booking &amp; Enquiry Form
                    </h3>
                    <p className="mt-1 text-xs text-[#4B5C58]">
                      Fields marked with <span className="text-[#B42318]">*</span>{" "}
                      are required.
                    </p>
                  </div>
                  <Calendar
                    className="mt-1 h-5 w-5 shrink-0 text-[#133C38]"
                    aria-hidden="true"
                  />
                </div>

                {/* Accessible Validation Error Summary */}
                {errorEntries.length > 0 && (
                  <div
                    ref={errorBannerRef}
                    tabIndex={-1}
                    role="alert"
                    aria-live="assertive"
                    className="mt-5 rounded-2xl border border-[#F3B7B1] bg-[#FEF3F2] p-4 text-sm text-[#912018]"
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-semibold">
                          Please fix {errorEntries.length}{" "}
                          {errorEntries.length === 1 ? "issue" : "issues"} before
                          submitting:
                        </p>
                        <ul className="mt-2 list-disc space-y-1 pl-4 text-xs">
                          {errorEntries.map(([field, message]) => (
                            <li key={field}>
                              <button
                                type="button"
                                onClick={() => focusFieldById(fieldIdMap[field])}
                                className="cursor-pointer text-left underline hover:no-underline"
                              >
                                <strong>{FIELD_LABELS[field]}:</strong> {message}
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}

                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Full Name */}
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="patient-name"
                      className="block text-sm font-semibold text-[#162422]"
                    >
                      Full Name <span className="text-[#B42318]">*</span>
                    </label>
                    <input
                      id="patient-name"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      placeholder="e.g., Jordan Alvarez"
                      value={values.fullName}
                      onChange={(e) => updateField("fullName", e.target.value)}
                      onBlur={() => handleFieldBlur("fullName")}
                      aria-required="true"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={
                        errors.fullName ? "patient-name-error" : undefined
                      }
                      className={`mt-1.5 block w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#162422] placeholder:text-[#7D8C88] ${
                        errors.fullName
                          ? "border-[#D92D20] bg-[#FEF3F2]/50"
                          : "border-[#C7C1B6] bg-[#FAF9F6]"
                      }`}
                    />
                    {errors.fullName && (
                      <p
                        id="patient-name-error"
                        className="mt-1.5 text-xs font-medium text-[#B42318]"
                      >
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="patient-email"
                      className="block text-sm font-semibold text-[#162422]"
                    >
                      Email Address <span className="text-[#B42318]">*</span>
                    </label>
                    <input
                      id="patient-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="jordan@example.com"
                      value={values.email}
                      onChange={(e) => updateField("email", e.target.value)}
                      onBlur={() => handleFieldBlur("email")}
                      aria-required="true"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? "patient-email-error" : undefined
                      }
                      className={`mt-1.5 block w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#162422] placeholder:text-[#7D8C88] ${
                        errors.email
                          ? "border-[#D92D20] bg-[#FEF3F2]/50"
                          : "border-[#C7C1B6] bg-[#FAF9F6]"
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="patient-email-error"
                        className="mt-1.5 text-xs font-medium text-[#B42318]"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label
                      htmlFor="patient-phone"
                      className="block text-sm font-semibold text-[#162422]"
                    >
                      Phone Number <span className="text-[#B42318]">*</span>
                    </label>
                    <input
                      id="patient-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="(555) 019-2834"
                      value={values.phone}
                      onChange={(e) => updateField("phone", e.target.value)}
                      onBlur={() => handleFieldBlur("phone")}
                      aria-required="true"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={
                        errors.phone ? "patient-phone-error" : undefined
                      }
                      className={`mt-1.5 block w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#162422] placeholder:text-[#7D8C88] ${
                        errors.phone
                          ? "border-[#D92D20] bg-[#FEF3F2]/50"
                          : "border-[#C7C1B6] bg-[#FAF9F6]"
                      }`}
                    />
                    {errors.phone && (
                      <p
                        id="patient-phone-error"
                        className="mt-1.5 text-xs font-medium text-[#B42318]"
                      >
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  {/* Preferred Treatment */}
                  <div>
                    <label
                      htmlFor="treatment-select"
                      className="block text-sm font-semibold text-[#162422]"
                    >
                      Preferred Treatment{" "}
                      <span className="text-[#B42318]">*</span>
                    </label>
                    <select
                      id="treatment-select"
                      name="treatmentId"
                      value={values.treatmentId}
                      onChange={(e) => updateField("treatmentId", e.target.value)}
                      onBlur={() => handleFieldBlur("treatmentId")}
                      aria-required="true"
                      aria-invalid={Boolean(errors.treatmentId)}
                      aria-describedby={
                        errors.treatmentId ? "treatment-select-error" : undefined
                      }
                      className={`mt-1.5 block w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#162422] ${
                        errors.treatmentId
                          ? "border-[#D92D20] bg-[#FEF3F2]/50"
                          : "border-[#C7C1B6] bg-[#FAF9F6]"
                      }`}
                    >
                      <option value="">Choose a treatment…</option>
                      {TREATMENTS.map((treatment) => (
                        <option key={treatment.id} value={treatment.id}>
                          {treatment.name} ({treatment.priceRange})
                        </option>
                      ))}
                    </select>
                    {errors.treatmentId && (
                      <p
                        id="treatment-select-error"
                        className="mt-1.5 text-xs font-medium text-[#B42318]"
                      >
                        {errors.treatmentId}
                      </p>
                    )}
                  </div>

                  {/* Preferred Date */}
                  <div>
                    <label
                      htmlFor="preferred-date"
                      className="block text-sm font-semibold text-[#162422]"
                    >
                      Preferred Date <span className="text-[#B42318]">*</span>
                    </label>
                    <input
                      id="preferred-date"
                      name="preferredDate"
                      type="date"
                      min={minDate}
                      value={values.preferredDate}
                      onChange={(e) =>
                        updateField("preferredDate", e.target.value)
                      }
                      onBlur={() => handleFieldBlur("preferredDate")}
                      aria-required="true"
                      aria-invalid={Boolean(errors.preferredDate)}
                      aria-describedby={
                        errors.preferredDate
                          ? "preferred-date-error"
                          : "preferred-date-hint"
                      }
                      className={`mt-1.5 block w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#162422] ${
                        errors.preferredDate
                          ? "border-[#D92D20] bg-[#FEF3F2]/50"
                          : "border-[#C7C1B6] bg-[#FAF9F6]"
                      }`}
                    />
                    <p
                      id="preferred-date-hint"
                      className="mt-1 text-[11px] text-[#4B5C58]"
                    >
                      Open Monday through Saturday.
                    </p>
                    {errors.preferredDate && (
                      <p
                        id="preferred-date-error"
                        className="mt-1 text-xs font-medium text-[#B42318]"
                      >
                        {errors.preferredDate}
                      </p>
                    )}
                  </div>

                  {/* Time Slot Radio Group */}
                  <fieldset
                    className="sm:col-span-2"
                    aria-invalid={Boolean(errors.timeSlot)}
                    aria-describedby={
                      errors.timeSlot ? "time-slot-error" : undefined
                    }
                  >
                    <legend className="block text-sm font-semibold text-[#162422]">
                      Preferred Time Window{" "}
                      <span className="text-[#B42318]">*</span>
                    </legend>
                    <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      {TIME_SLOTS.map((slot) => {
                        const checked = values.timeSlot === slot.id;
                        const inputId = `slot-${slot.id}`;
                        return (
                          <label
                            key={slot.id}
                            htmlFor={inputId}
                            className={`flex cursor-pointer flex-col rounded-xl border px-3.5 py-3 transition-colors ${
                              checked
                                ? "border-[#133C38] bg-[#E3ECE9]/60"
                                : "border-[#C7C1B6] bg-[#FAF9F6] hover:border-[#133C38]"
                            }`}
                          >
                            <span className="flex items-center gap-2 text-sm font-semibold text-[#162422]">
                              <input
                                id={inputId}
                                type="radio"
                                name="timeSlot"
                                value={slot.id}
                                checked={checked}
                                onChange={() => updateField("timeSlot", slot.id)}
                                className="h-4 w-4 accent-[#133C38]"
                              />
                              <span>{slot.label}</span>
                            </span>
                            <span className="mt-1 pl-6 text-xs text-[#4B5C58]">
                              {slot.window}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                    {errors.timeSlot && (
                      <p
                        id="time-slot-error"
                        className="mt-1.5 text-xs font-medium text-[#B42318]"
                      >
                        {errors.timeSlot}
                      </p>
                    )}
                  </fieldset>

                  {/* Enquiry Notes */}
                  <div className="sm:col-span-2">
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor="enquiry-notes"
                        className="block text-sm font-semibold text-[#162422]"
                      >
                        Enquiry Notes or Comfort Preferences (Optional)
                      </label>
                      <span className="text-xs text-[#4B5C58]">
                        {values.notes.trim().length}/500
                      </span>
                    </div>
                    <textarea
                      id="enquiry-notes"
                      name="notes"
                      rows={3}
                      placeholder="Share sensitivity notes, insurance questions, or scheduling preferences…"
                      value={values.notes}
                      onChange={(e) => updateField("notes", e.target.value)}
                      onBlur={() => handleFieldBlur("notes")}
                      aria-invalid={Boolean(errors.notes)}
                      aria-describedby={
                        errors.notes ? "enquiry-notes-error" : undefined
                      }
                      className={`mt-1.5 block w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#162422] placeholder:text-[#7D8C88] ${
                        errors.notes
                          ? "border-[#D92D20] bg-[#FEF3F2]/50"
                          : "border-[#C7C1B6] bg-[#FAF9F6]"
                      }`}
                    />
                    {errors.notes && (
                      <p
                        id="enquiry-notes-error"
                        className="mt-1.5 text-xs font-medium text-[#B42318]"
                      >
                        {errors.notes}
                      </p>
                    )}
                  </div>

                  {/* Consent Checkbox */}
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="demo-consent"
                      className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#DCD7CE] bg-[#FAF9F6] p-3.5 text-xs leading-relaxed text-[#162422]"
                    >
                      <input
                        id="demo-consent"
                        name="consent"
                        type="checkbox"
                        checked={values.consent}
                        onChange={(e) =>
                          updateField("consent", e.target.checked)
                        }
                        aria-required="true"
                        aria-invalid={Boolean(errors.consent)}
                        aria-describedby={
                          errors.consent ? "demo-consent-error" : undefined
                        }
                        className="mt-0.5 h-4 w-4 shrink-0 accent-[#133C38]"
                      />
                      <span>
                        I understand this is a fictional dental clinic prototype
                        using synthetic data, and submitting validates my inputs
                        locally without sending real patient records.{" "}
                        <span className="text-[#B42318]">*</span>
                      </span>
                    </label>
                    {errors.consent && (
                      <p
                        id="demo-consent-error"
                        className="mt-1.5 text-xs font-medium text-[#B42318]"
                      >
                        {errors.consent}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    className="inline-flex w-full cursor-pointer items-center justify-center rounded-xl bg-[#133C38] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#265953] sm:w-auto"
                  >
                    Request Appointment
                  </button>
                  <p className="text-xs text-[#4B5C58]">
                    Instant local validation • Zero external transmission
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
