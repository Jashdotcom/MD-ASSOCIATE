"use client";

import React, { useState } from "react";
import { Send, CheckCircle2, AlertCircle, Phone, Loader2 } from "lucide-react";
import { companyData } from "@/data/company";
import { contactServiceOptions } from "@/data/services";

interface FormState {
  fullName: string;
  businessName: string;
  email: string;
  mobile: string;
  serviceRequired: string;
  message: string;
  website: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

interface ContactFormProps {
  defaultService?: string;
}

export default function ContactForm({
  defaultService = contactServiceOptions[0],
}: ContactFormProps) {
  const [formData, setFormData] = useState<FormState>({
    fullName: "",
    businessName: "",
    email: "",
    mobile: "",
    serviceRequired: defaultService,
    message: "",
    website: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "submitted" | "error"
  >("idle");
  const [serverError, setServerError] = useState<string | null>(null);

  const validate = (values: FormState): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!values.fullName.trim() || values.fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name.";
    }

    if (!values.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    const digitsOnly = values.mobile.replace(/\D/g, "");
    if (!digitsOnly) {
      nextErrors.mobile = "Please enter your mobile number.";
    } else if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      nextErrors.mobile = "Please enter a valid 10-digit mobile number.";
    }

    if (!values.serviceRequired) {
      nextErrors.serviceRequired = "Please select a service.";
    }

    if (!values.message.trim() || values.message.trim().length < 10) {
      nextErrors.message =
        "Please provide at least a brief overview (10+ characters) of your requirements.";
    }

    return nextErrors;
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status === "error") {
      setStatus("idle");
      setServerError(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "submitting") return;

    const validationErrors = validate(formData);
    setErrors(validationErrors);
    setServerError(null);

    if (Object.keys(validationErrors).length > 0) {
      setStatus("error");
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: FormErrors;
      } | null;

      if (!response.ok || !data?.ok) {
        if (data?.fieldErrors) {
          setErrors((prev) => ({ ...prev, ...data.fieldErrors }));
        }
        setServerError(
          data?.error ||
            "We could not send your enquiry right now. Please try again or call our team directly."
        );
        setStatus("error");
        return;
      }

      setStatus("submitted");
    } catch {
      setServerError(
        "A network error occurred while sending your enquiry. Please check your connection and try again."
      );
      setStatus("error");
    }
  };

  const handleReset = () => {
    setFormData({
      fullName: "",
      businessName: "",
      email: "",
      mobile: "",
      serviceRequired: defaultService,
      message: "",
      website: "",
    });
    setErrors({});
    setServerError(null);
    setStatus("idle");
  };

  if (status === "submitted") {
    return (
      <div
        role="status"
        className="bg-white rounded-md border border-borderLight p-6 sm:p-8 shadow-sm space-y-5"
      >
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-ice border border-brand/50 flex items-center justify-center text-brand-dark shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div className="space-y-1.5">
            <h3 className="font-serif text-2xl font-semibold text-navy">
              Enquiry Submitted
            </h3>
            <p className="text-sm text-charcoal/90 leading-relaxed">
              Thank you for contacting MD &amp; ASSOCIATE. Your enquiry has been submitted successfully. We will get back to you soon.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          {companyData.partnerContacts.map((contact) => (
            <a
              key={contact.name}
              href={contact.phoneHref}
              className="flex items-center justify-between p-3.5 rounded bg-ice-light border border-borderLight hover:border-brand transition-colors"
            >
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-brand-dark">
                  {contact.name}
                </span>
                <span className="block text-sm font-semibold text-navy tabular-nums mt-0.5">
                  {contact.phone}
                </span>
              </div>
              <Phone className="w-4 h-4 text-brand-dark shrink-0" />
            </a>
          ))}
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="text-xs font-semibold uppercase tracking-wider text-navy hover:text-brand-dark underline underline-offset-4"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white rounded-md border border-borderLight p-3.5 md:p-8 shadow-sm space-y-3 md:space-y-5"
    >
      <div className="space-y-1">
        <h3 className="font-serif text-2xl font-semibold text-navy">
          Send Us Your Requirements
        </h3>
        <p className="text-xs sm:text-sm text-mutedText">
          Share your business or individual accounting requirements below.
        </p>
      </div>

      {/* Honeypot anti-spam trap */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={formData.website}
          onChange={(e) => handleChange("website", e.target.value)}
        />
      </div>

      {status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-2.5 p-3.5 rounded bg-red-50 border border-red-200 text-xs sm:text-sm text-red-800"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>
            {serverError ||
              "Please review and correct the highlighted fields below."}
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-5">
        {/* Full Name */}
        <div>
          <label
            htmlFor="contact-fullName"
            className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5"
          >
            Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id="contact-fullName"
            name="fullName"
            type="text"
            required
            disabled={status === "submitting"}
            value={formData.fullName}
            onChange={(e) => handleChange("fullName", e.target.value)}
            placeholder="Your full name"
            aria-invalid={Boolean(errors.fullName)}
            className={`w-full px-3.5 py-2.5 rounded bg-ice-light border text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-brand/50 disabled:opacity-60 ${
              errors.fullName ? "border-red-400" : "border-borderLight"
            }`}
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
          )}
        </div>

        {/* Business Name */}
        <div>
          <label
            htmlFor="contact-businessName"
            className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5"
          >
            Business Name{" "}
            <span className="text-mutedText font-normal normal-case">
              (Optional for individuals)
            </span>
          </label>
          <input
            id="contact-businessName"
            name="businessName"
            type="text"
            disabled={status === "submitting"}
            value={formData.businessName}
            onChange={(e) => handleChange("businessName", e.target.value)}
            placeholder="Your company or firm name"
            className="w-full px-3.5 py-2.5 rounded bg-ice-light border border-borderLight text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-brand/50 disabled:opacity-60"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-5">
        {/* Email Address */}
        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5"
          >
            Email Address <span className="text-red-600">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            disabled={status === "submitting"}
            value={formData.email}
            onChange={(e) => handleChange("email", e.target.value)}
            placeholder="you@business.com"
            aria-invalid={Boolean(errors.email)}
            className={`w-full px-3.5 py-2.5 rounded bg-ice-light border text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-brand/50 disabled:opacity-60 ${
              errors.email ? "border-red-400" : "border-borderLight"
            }`}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-600">{errors.email}</p>
          )}
        </div>

        {/* Mobile Number */}
        <div>
          <label
            htmlFor="contact-mobile"
            className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5"
          >
            Mobile Number <span className="text-red-600">*</span>
          </label>
          <input
            id="contact-mobile"
            name="mobile"
            type="tel"
            required
            disabled={status === "submitting"}
            value={formData.mobile}
            onChange={(e) => handleChange("mobile", e.target.value)}
            placeholder="+91 XXXXX XXXXX"
            aria-invalid={Boolean(errors.mobile)}
            className={`w-full px-3.5 py-2.5 rounded bg-ice-light border text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-brand/50 disabled:opacity-60 ${
              errors.mobile ? "border-red-400" : "border-borderLight"
            }`}
          />
          {errors.mobile && (
            <p className="mt-1 text-xs text-red-600">{errors.mobile}</p>
          )}
        </div>
      </div>

      {/* Service Required */}
      <div>
        <label
          htmlFor="contact-serviceRequired"
          className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5"
        >
          Service Required <span className="text-red-600">*</span>
        </label>
        <select
          id="contact-serviceRequired"
          name="serviceRequired"
          disabled={status === "submitting"}
          value={formData.serviceRequired}
          onChange={(e) => handleChange("serviceRequired", e.target.value)}
          aria-invalid={Boolean(errors.serviceRequired)}
          className={`w-full px-3.5 py-2.5 rounded bg-ice-light border text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-brand/50 disabled:opacity-60 ${
            errors.serviceRequired ? "border-red-400" : "border-borderLight"
          }`}
        >
          {contactServiceOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {errors.serviceRequired && (
          <p className="mt-1 text-xs text-red-600">{errors.serviceRequired}</p>
        )}
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5"
        >
          Message <span className="text-red-600">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          disabled={status === "submitting"}
          value={formData.message}
          onChange={(e) => handleChange("message", e.target.value)}
          placeholder="Tell us about your business sector, accounting software, or compliance needs..."
          aria-invalid={Boolean(errors.message)}
          className={`w-full px-3 md:px-3.5 py-2 md:py-2.5 min-h-[42px] rounded bg-ice-light border text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-brand/50 disabled:opacity-60 ${
            errors.message ? "border-red-400" : "border-borderLight"
          }`}
        />
        {errors.message && (
          <p className="mt-1 text-xs text-red-600">{errors.message}</p>
        )}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded bg-brand text-white text-sm font-semibold tracking-wide hover:bg-brand-hover transition-colors shadow-sm disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="w-4 h-4 text-white animate-spin" />
              <span>Sending Enquiry...</span>
            </>
          ) : (
            <>
              <span>Submit Inquiry</span>
              <Send className="w-4 h-4 text-white" />
            </>
          )}
        </button>
        <span className="text-xs text-mutedText">
          Or call directly using the partner numbers listed.
        </span>
      </div>
    </form>
  );
}
