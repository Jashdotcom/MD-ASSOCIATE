import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Info } from "lucide-react";
import { companyData } from "@/data/company";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: `General website disclaimer for ${companyData.name}.`,
};

export default function DisclaimerPage() {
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
            Notice
          </span>
          <h1 className="font-serif text-3xl md:text-5xl font-semibold text-navy">
            Website Disclaimer
          </h1>
        </div>

        <div className="p-4 md:p-6 rounded-md bg-white border border-borderLight border-l-4 border-l-brand flex items-start gap-3 md:gap-4">
          <Info className="w-5 h-5 text-brand-dark shrink-0 mt-1" />
          <p className="text-xs sm:text-sm text-charcoal/90 leading-relaxed sm:leading-relaxed">
            The information on this website is intended strictly as a general introduction to the accounting, payroll, statutory compliance, and financial operations services provided by {companyData.name}.
          </p>
        </div>

        <div className="bg-white rounded-md p-5 md:p-9 border border-borderLight space-y-4 md:space-y-5 text-sm md:text-base text-charcoal/85 leading-relaxed">
          <p>
            Nothing on this website constitutes formal statutory, legal, or tax advice. Reference links to official government portals are provided for general convenience and should not be treated as formal advisory recommendations.
          </p>
          <p>
            For guidance tailored to your business or individual tax situation, please contact Mitesh Lad or Divya Mistry directly.
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded bg-brand text-white text-xs font-semibold uppercase tracking-wider hover:bg-brand-hover transition-colors"
            >
              <span>Contact Our Team</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
