import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Phone } from "lucide-react";
import { companyData } from "@/data/company";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${companyData.name}.`,
};

export default function PrivacyPolicyPage() {
  return (
    <div className="py-8 md:py-24 bg-ice">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 md:space-y-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-mutedText hover:text-navy transition-colors"
        >
          <ArrowLeft className="w-4 h-4 text-brand-dark" />
          <span>Back to Home</span>
        </Link>

        <div className="space-y-2 md:space-y-3">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-dark block">
            Website Information
          </span>
          <h1 className="font-serif text-3xl md:text-5xl font-semibold text-navy">
            Privacy Policy
          </h1>
        </div>

        <div className="bg-white rounded-md p-5 md:p-9 border border-borderLight space-y-4 md:space-y-6 text-sm md:text-base text-charcoal/85 leading-relaxed">
          <p>
            {companyData.name} respects the privacy of visitors and businesses who reach out to us regarding accounting, payroll, statutory compliance, and financial operations services.
          </p>

          <h2 className="font-serif text-2xl font-semibold text-navy pt-2">
            1. Information Provided Through Inquiries
          </h2>
          <p>
            When you submit details through our inquiry form or contact our partners directly, information such as your name, business name, contact number, email address, and service requirement is used solely to understand and respond to your inquiry.
          </p>

          <h2 className="font-serif text-2xl font-semibold text-navy pt-2">
            2. Confidentiality
          </h2>
          <p>
            We treat business and personal financial details shared during client discussions with strict confidentiality and do not sell or distribute contact details to unrelated third parties.
          </p>

          <h2 className="font-serif text-2xl font-semibold text-navy pt-2">
            3. Contact
          </h2>
          <p>
            For questions regarding your inquiry information, please contact our partners directly:
          </p>
          <div className="flex flex-wrap gap-4 pt-1">
            {companyData.partnerContacts.map((contact) => (
              <a
                key={contact.name}
                href={contact.phoneHref}
                className="inline-flex items-center gap-2 px-4 py-2 rounded bg-ice-light border border-borderLight text-sm font-semibold text-navy hover:border-brand transition-colors tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-brand-dark" />
                <span>
                  {contact.name}: {contact.phone}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
