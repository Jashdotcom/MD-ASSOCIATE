import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { companyData } from "@/data/company";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service for ${companyData.name} website.`,
};

export default function TermsPage() {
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
            Terms of Service
          </h1>
        </div>

        <div className="bg-white rounded-md p-5 md:p-9 border border-borderLight space-y-4 md:space-y-6 text-sm md:text-base text-charcoal/85 leading-relaxed">
          <p>
            Welcome to the website of {companyData.name}. By accessing or browsing this website, you agree to the following general terms.
          </p>

          <h2 className="font-serif text-2xl font-semibold text-navy pt-2">
            1. Informational Purpose
          </h2>
          <p>
            Content on this website provides a general overview of the accounting, payroll, statutory compliance, financial operations, and individual taxation services offered by {companyData.name}. Website content does not by itself create a client engagement or constitute formal tax or legal advice.
          </p>

          <h2 className="font-serif text-2xl font-semibold text-navy pt-2">
            2. Scope of Engagements
          </h2>
          <p>
            Specific service deliverables, timelines, and responsibilities for accounting, payroll, or compliance engagements are mutually agreed upon directly with the client based on business requirements.
          </p>

          <h2 className="font-serif text-2xl font-semibold text-navy pt-2">
            3. Official Government Portals
          </h2>
          <p>
            Links to official government tax and statutory portals are provided purely for convenient reference. Users remain subject to the terms and availability of those respective government portals.
          </p>
        </div>
      </div>
    </div>
  );
}
