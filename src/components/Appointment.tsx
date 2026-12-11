"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Info,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { STUDIO_INFO, TIME_SLOTS, TREATMENTS } from "@/data/dentoraData";
import {
  getLocalIsoDate,
  validateAppointmentForm,
  type AppointmentField,
  type AppointmentFormErrors,
  type AppointmentFormValues,
} from "@/lib/appointmentValidation";
import { SectionHeading } from "@/components/SectionHeading";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/mbgygagl";

interface AppointmentProps {
  selectedTreatment: string;
  selectionNonce?: number;
  onTreatmentChange: (treatmentId: string) => void;
}

interface SubmittedDemoRecord {
  patientName: string;
  treatmentTitle: string;
  date: string;
  time: string;
}

const FIELD_ORDER: Array<{ key: AppointmentField; id: string; label: string }> = [
  { key: "fullName", id: "full-name", label: "Full Name" },
  { key: "email", id: "email-address", label: "Email Address" },
  { key: "phone", id: "phone-number", label: "Phone Number" },
  { key: "treatment", id: "select-treatment", label: "Select Treatment" },
  { key: "date", id: "preferred-date", label: "Preferred Appointment Date" },
  { key: "time", id: "preferred-time", label: "Preferred Time" },
  { key: "message", id: "appointment-message", label: "Message" },
];

export function Appointment({
  selectedTreatment,
  selectionNonce = 0,
  onTreatmentChange,
}: AppointmentProps) {
  const [values, setValues] = useState<AppointmentFormValues>({
    fullName: "",
    email: "",
    phone: "",
    treatment: selectedTreatment,
    date: "",
    time: "",
    message: "",
  });

  const [errors, setErrors] = useState<AppointmentFormErrors>({});
  const [submittedOnce, setSubmittedOnce] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [demoRecord, setDemoRecord] = useState<SubmittedDemoRecord | null>(null);

  const errorSummaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const validTreatmentIds = TREATMENTS.map((t) => t.id);
  const minDate = getLocalIsoDate();

  // Keep treatment dropdown synced and reopen the form when user clicks "Book This Treatment"
  useEffect(() => {
    if (!selectedTreatment) return;
    if (selectionNonce > 0) {
      setDemoRecord(null);
      setSubmittedOnce(false);
    }
    setValues((prev) => ({ ...prev, treatment: selectedTreatment }));
    setErrors((prev) => {
      if (!prev.treatment) return prev;
      const next = { ...prev };
      delete next.treatment;
      return next;
    });
  }, [selectedTreatment, selectionNonce]);

  const handleFieldChange = (field: AppointmentField, value: string) => {
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);

    if (field === "treatment") {
      onTreatmentChange(value);
    }

    if (submittedOnce) {
      setErrors(validateAppointmentForm(nextValues, validTreatmentIds));
    } else if (errors[field]) {
      const next = { ...errors };
      delete next[field];
      setErrors(next);
    }
  };

  const handleBlur = (field: AppointmentField) => {
    const validation = validateAppointmentForm(values, validTreatmentIds);
    if (validation[field]) {
      setErrors((prev) => ({ ...prev, [field]: validation[field] }));
    } else {
      setErrors((prev) => {
        if (!prev[field]) return prev;
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmittedOnce(true);
    setSubmitError(null);

    const validationErrors = validateAppointmentForm(values, validTreatmentIds);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      requestAnimationFrame(() => {
        errorSummaryRef.current?.focus();
      });
      return;
    }

    const treatmentTitle =
      TREATMENTS.find((item) => item.id === values.treatment)?.title ??
      values.treatment;

    setIsSubmitting(true);
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          fullName: values.fullName.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          treatment: treatmentTitle,
          preferredDate: values.date,
          preferredTime: values.time,
          message: values.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}`);
      }

      setDemoRecord({
        patientName: values.fullName.trim(),
        treatmentTitle,
        date: values.date,
        time: values.time,
      });

      requestAnimationFrame(() => {
        successRef.current?.focus();
      });
    } catch {
      setSubmitError(
        "Unable to send your appointment request right now. Please try again or call +91 98765 43210."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setDemoRecord(null);
    setSubmittedOnce(false);
    setSubmitError(null);
    setErrors({});
    setValues({
      fullName: "",
      email: "",
      phone: "",
      treatment: selectedTreatment || "",
      date: "",
      time: "",
      message: "",
    });
  };

  const activeErrorItems = FIELD_ORDER.filter((f) => Boolean(errors[f.key]));

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#F5F7FA] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="contact-heading"
          eyebrow="Appointment & Contact"
          title="Let's Make Your Smile Brighter."
          description="Have a question or ready to schedule your visit? Get in touch with our team."
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Clinic Photography, Contact Info & Fictional Location Card */}
          <div className="min-w-0 space-y-6 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-xs">
              <div className="relative aspect-[16/10] w-full bg-[#EFF6FF]">
                <Image
                  src="/images/clinic-interior.jpg"
                  alt="Clean, bright modern dental treatment room at Dentora Dental Studio"
                  fill
                  sizes="(max-width: 1023px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>

              <div className="space-y-4 p-6">
                <h3 className="text-lg font-bold text-[#111827]">
                  Visit {STUDIO_INFO.fullName}
                </h3>

                <ul className="space-y-3 text-sm text-[#111827]">
                  <li className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#1677FF]"
                      aria-hidden="true"
                    />
                    <span>{STUDIO_INFO.address}</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone
                      className="h-4 w-4 shrink-0 text-[#1677FF]"
                      aria-hidden="true"
                    />
                    <a
                      href={STUDIO_INFO.phoneHref}
                      className="font-semibold text-[#111827] hover:text-[#1677FF] hover:underline"
                    >
                      {STUDIO_INFO.phoneDisplay}
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Mail
                      className="h-4 w-4 shrink-0 text-[#1677FF]"
                      aria-hidden="true"
                    />
                    <a
                      href={STUDIO_INFO.emailHref}
                      className="break-all font-semibold text-[#111827] hover:text-[#1677FF] hover:underline"
                    >
                      {STUDIO_INFO.email}
                    </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#1677FF]"
                      aria-hidden="true"
                    />
                    <span>{STUDIO_INFO.hours}</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Fictional Map-Style Location Card */}
            <div className="overflow-hidden rounded-2xl border border-[#DBEAFE] bg-[#EFF6FF] p-5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0756C9]">
                  Studio Location Preview (Fictional)
                </p>
                <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#1677FF]">
                  Mumbai
                </span>
              </div>

              <div
                aria-hidden="true"
                className="relative mt-3 h-32 w-full overflow-hidden rounded-xl border border-[#BFDBFE] bg-white"
              >
                <svg
                  viewBox="0 0 400 140"
                  className="h-full w-full"
                  preserveAspectRatio="xMidYMid slice"
                >
                  <rect width="400" height="140" fill="#F8FAFC" />
                  <path
                    d="M0 38 H400 M0 92 H400 M95 0 V140 M230 0 V140 M335 0 V140"
                    stroke="#E2E8F0"
                    strokeWidth="6"
                  />
                  <path
                    d="M0 64 Q180 50 400 72"
                    stroke="#DBEAFE"
                    strokeWidth="10"
                    fill="none"
                  />
                  <circle cx="200" cy="64" r="18" fill="#1677FF" fillOpacity="0.16" />
                  <circle cx="200" cy="64" r="7" fill="#1677FF" />
                </svg>
                <div className="absolute bottom-2.5 left-3 rounded-lg border border-[#E2E8F0] bg-white/95 px-3 py-1 text-xs font-semibold text-[#111827] shadow-xs">
                  101, Smile Avenue, Mumbai
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Appointment Request Form */}
          <div className="min-w-0 lg:col-span-7">
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
              {demoRecord ? (
                <div
                  ref={successRef}
                  tabIndex={-1}
                  role="status"
                  aria-live="polite"
                  className="space-y-6 py-4"
                >
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#1677FF]">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#1677FF]">
                      Demo Appointment Recorded
                    </p>
                    <h3 className="mt-1.5 text-2xl font-bold text-[#111827]">
                      Thank you for choosing Dentora!
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#64748B] sm:text-base">
                      Thank you for choosing Dentora! Your appointment request has
                      been recorded in this demo. Our team would get in touch
                      with you shortly.
                    </p>
                  </div>

                  <dl className="grid grid-cols-1 gap-3 rounded-xl border border-[#E2E8F0] bg-[#F5F7FA] p-5 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs font-medium text-[#64748B]">
                        Patient Name
                      </dt>
                      <dd className="mt-0.5 font-semibold text-[#111827]">
                        {demoRecord.patientName}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-[#64748B]">
                        Selected Treatment
                      </dt>
                      <dd className="mt-0.5 font-semibold text-[#111827]">
                        {demoRecord.treatmentTitle}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-[#64748B]">
                        Preferred Date
                      </dt>
                      <dd className="mt-0.5 font-semibold text-[#111827]">
                        {demoRecord.date}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-[#64748B]">
                        Preferred Time
                      </dt>
                      <dd className="mt-0.5 font-semibold text-[#111827]">
                        {demoRecord.time}
                      </dd>
                    </div>
                  </dl>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex cursor-pointer items-center justify-center rounded-xl bg-[#1677FF] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0756C9]"
                  >
                    Book Another Demo Visit
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  aria-labelledby="appointment-form-heading"
                >
                  <div className="border-b border-[#E2E8F0] pb-4">
                    <h3
                      id="appointment-form-heading"
                      className="text-xl font-bold text-[#111827]"
                    >
                      Book Your Appointment
                    </h3>
                    <p className="mt-1 text-xs text-[#64748B]">
                      Fields marked with <span className="text-[#DC2626]">*</span>{" "}
                      are mandatory.
                    </p>
                  </div>

                  {activeErrorItems.length > 0 && (
                    <div
                      ref={errorSummaryRef}
                      tabIndex={-1}
                      role="alert"
                      aria-live="assertive"
                      className="mt-5 rounded-xl border border-[#FECACA] bg-[#FEF2F2] p-4 text-sm text-[#991B1B]"
                    >
                      <div className="flex items-start gap-2.5">
                        <AlertCircle
                          className="mt-0.5 h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="font-semibold">
                            Please correct {activeErrorItems.length}{" "}
                            {activeErrorItems.length === 1 ? "field" : "fields"}{" "}
                            before submitting:
                          </p>
                          <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs">
                            {activeErrorItems.map((item) => (
                              <li key={item.key}>
                                <button
                                  type="button"
                                  onClick={() =>
                                    document.getElementById(item.id)?.focus()
                                  }
                                  className="cursor-pointer text-left underline hover:no-underline"
                                >
                                  <strong>{item.label}:</strong>{" "}
                                  {errors[item.key]}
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
                        htmlFor="full-name"
                        className="block text-sm font-semibold text-[#111827]"
                      >
                        Full Name <span className="text-[#DC2626]">*</span>
                      </label>
                      <input
                        id="full-name"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        placeholder="e.g., Priya Verma"
                        value={values.fullName}
                        onChange={(e) =>
                          handleFieldChange("fullName", e.target.value)
                        }
                        onBlur={() => handleBlur("fullName")}
                        aria-required="true"
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={
                          errors.fullName ? "full-name-error" : undefined
                        }
                        className={`mt-1.5 block w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#94A3B8] ${
                          errors.fullName
                            ? "border-[#DC2626] bg-[#FEF2F2]"
                            : "border-[#CBD5E1] bg-white"
                        }`}
                      />
                      {errors.fullName && (
                        <p
                          id="full-name-error"
                          className="mt-1.5 text-xs font-medium text-[#DC2626]"
                        >
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    {/* Email Address */}
                    <div>
                      <label
                        htmlFor="email-address"
                        className="block text-sm font-semibold text-[#111827]"
                      >
                        Email Address <span className="text-[#DC2626]">*</span>
                      </label>
                      <input
                        id="email-address"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="priya@example.com"
                        value={values.email}
                        onChange={(e) =>
                          handleFieldChange("email", e.target.value)
                        }
                        onBlur={() => handleBlur("email")}
                        aria-required="true"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? "email-address-error" : undefined
                        }
                        className={`mt-1.5 block w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#94A3B8] ${
                          errors.email
                            ? "border-[#DC2626] bg-[#FEF2F2]"
                            : "border-[#CBD5E1] bg-white"
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="email-address-error"
                          className="mt-1.5 text-xs font-medium text-[#DC2626]"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label
                        htmlFor="phone-number"
                        className="block text-sm font-semibold text-[#111827]"
                      >
                        Phone Number <span className="text-[#DC2626]">*</span>
                      </label>
                      <input
                        id="phone-number"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="+91 98765 43210"
                        value={values.phone}
                        onChange={(e) =>
                          handleFieldChange("phone", e.target.value)
                        }
                        onBlur={() => handleBlur("phone")}
                        aria-required="true"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={
                          errors.phone ? "phone-number-error" : "phone-hint"
                        }
                        className={`mt-1.5 block w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#94A3B8] ${
                          errors.phone
                            ? "border-[#DC2626] bg-[#FEF2F2]"
                            : "border-[#CBD5E1] bg-white"
                        }`}
                      />
                      <p id="phone-hint" className="mt-1 text-[11px] text-[#64748B]">
                        10-digit Indian mobile number (with or without +91).
                      </p>
                      {errors.phone && (
                        <p
                          id="phone-number-error"
                          className="mt-1 text-xs font-medium text-[#DC2626]"
                        >
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    {/* Select Treatment */}
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="select-treatment"
                        className="block text-sm font-semibold text-[#111827]"
                      >
                        Select Treatment{" "}
                        <span className="text-[#DC2626]">*</span>
                      </label>
                      <select
                        id="select-treatment"
                        name="treatment"
                        value={values.treatment}
                        onChange={(e) =>
                          handleFieldChange("treatment", e.target.value)
                        }
                        onBlur={() => handleBlur("treatment")}
                        aria-required="true"
                        aria-invalid={Boolean(errors.treatment)}
                        aria-describedby={
                          errors.treatment ? "select-treatment-error" : undefined
                        }
                        className={`mt-1.5 block w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#111827] ${
                          errors.treatment
                            ? "border-[#DC2626] bg-[#FEF2F2]"
                            : "border-[#CBD5E1] bg-white"
                        }`}
                      >
                        <option value="">Choose a treatment…</option>
                        {TREATMENTS.map((treatment) => (
                          <option key={treatment.id} value={treatment.id}>
                            {treatment.title}
                          </option>
                        ))}
                      </select>
                      {errors.treatment && (
                        <p
                          id="select-treatment-error"
                          className="mt-1.5 text-xs font-medium text-[#DC2626]"
                        >
                          {errors.treatment}
                        </p>
                      )}
                    </div>

                    {/* Preferred Appointment Date */}
                    <div>
                      <label
                        htmlFor="preferred-date"
                        className="block text-sm font-semibold text-[#111827]"
                      >
                        Preferred Appointment Date{" "}
                        <span className="text-[#DC2626]">*</span>
                      </label>
                      <input
                        id="preferred-date"
                        name="date"
                        type="date"
                        min={minDate}
                        value={values.date}
                        onChange={(e) =>
                          handleFieldChange("date", e.target.value)
                        }
                        onBlur={() => handleBlur("date")}
                        aria-required="true"
                        aria-invalid={Boolean(errors.date)}
                        aria-describedby={
                          errors.date ? "preferred-date-error" : "date-hint"
                        }
                        className={`mt-1.5 block w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#111827] ${
                          errors.date
                            ? "border-[#DC2626] bg-[#FEF2F2]"
                            : "border-[#CBD5E1] bg-white"
                        }`}
                      />
                      <p id="date-hint" className="mt-1 text-[11px] text-[#64748B]">
                        Open Monday – Saturday.
                      </p>
                      {errors.date && (
                        <p
                          id="preferred-date-error"
                          className="mt-1 text-xs font-medium text-[#DC2626]"
                        >
                          {errors.date}
                        </p>
                      )}
                    </div>

                    {/* Preferred Time */}
                    <div>
                      <label
                        htmlFor="preferred-time"
                        className="block text-sm font-semibold text-[#111827]"
                      >
                        Preferred Time <span className="text-[#DC2626]">*</span>
                      </label>
                      <select
                        id="preferred-time"
                        name="time"
                        value={values.time}
                        onChange={(e) =>
                          handleFieldChange("time", e.target.value)
                        }
                        onBlur={() => handleBlur("time")}
                        aria-required="true"
                        aria-invalid={Boolean(errors.time)}
                        aria-describedby={
                          errors.time ? "preferred-time-error" : undefined
                        }
                        className={`mt-1.5 block w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#111827] ${
                          errors.time
                            ? "border-[#DC2626] bg-[#FEF2F2]"
                            : "border-[#CBD5E1] bg-white"
                        }`}
                      >
                        <option value="">Select time slot…</option>
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                      {errors.time && (
                        <p
                          id="preferred-time-error"
                          className="mt-1.5 text-xs font-medium text-[#DC2626]"
                        >
                          {errors.time}
                        </p>
                      )}
                    </div>

                    {/* Message (optional) */}
                    <div className="sm:col-span-2">
                      <div className="flex items-center justify-between gap-2">
                        <label
                          htmlFor="appointment-message"
                          className="block text-sm font-semibold text-[#111827]"
                        >
                          Message (Optional)
                        </label>
                        <span className="text-xs text-[#64748B]">
                          {values.message.trim().length}/500
                        </span>
                      </div>
                      <textarea
                        id="appointment-message"
                        name="message"
                        rows={3}
                        placeholder="Share symptoms, questions, or comfort preferences…"
                        value={values.message}
                        onChange={(e) =>
                          handleFieldChange("message", e.target.value)
                        }
                        onBlur={() => handleBlur("message")}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={
                          errors.message
                            ? "appointment-message-error"
                            : undefined
                        }
                        className={`mt-1.5 block w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#94A3B8] ${
                          errors.message
                            ? "border-[#DC2626] bg-[#FEF2F2]"
                            : "border-[#CBD5E1] bg-white"
                        }`}
                      />
                      {errors.message && (
                        <p
                          id="appointment-message-error"
                          className="mt-1.5 text-xs font-medium text-[#DC2626]"
                        >
                          {errors.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex w-full cursor-pointer items-center justify-center rounded-xl bg-[#1677FF] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0756C9] disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
                    >
                      {isSubmitting
                        ? "Submitting Request..."
                        : "Submit Appointment Request"}
                    </button>

                    <p className="inline-flex items-center gap-1.5 text-xs text-[#64748B]">
                      <Info className="h-3.5 w-3.5 shrink-0 text-[#1677FF]" aria-hidden="true" />
                      <span>Demo enquiry form — synthetic test details only.</span>
                    </p>
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      aria-live="assertive"
                      className="mt-4 rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-xs font-medium text-[#991B1B]"
                    >
                      {submitError}
                    </div>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
