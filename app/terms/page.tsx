import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { firmData } from "@/data/firm";

export const metadata = {
  title: "Terms of Service | Mehta & Shah Chartered Accountants",
  description: "Terms of Service and professional engagement terms for Mehta & Shah Chartered Accountants.",
};

export default function TermsPage() {
  return (
    <div className="py-20 sm:py-28 bg-ivory">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-mutedText hover:text-navy transition-colors"
        >
          <ArrowLeft className="w-4 h-4 text-gold" />
          <span>Back to Home</span>
        </Link>

        <div className="space-y-4">
          <span className="text-xs font-semibold uppercase tracking-[0.24em] text-gold block">
            LEGAL & COMPLIANCE
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-navy">
            Terms of Service
          </h1>
          <p className="text-xs text-mutedText">Last updated: October 2026</p>
        </div>

        <div className="space-y-6 text-sm text-charcoal/80 leading-relaxed font-light">
          <p>
            Welcome to the website of Mehta & Shah Chartered Accountants (&quot;the Firm&quot;). By browsing or using this website, you acknowledge and agree to comply with the following terms and conditions.
          </p>

          <h2 className="font-serif text-2xl font-semibold text-navy pt-4">
            1. Nature of Content
          </h2>
          <p>
            The information presented on this website is for general informational purposes only. Nothing on this website constitutes legal, taxation, audit, or financial advice. Engagement of our professional services occurs strictly upon execution of a formal engagement letter.
          </p>

          <h2 className="font-serif text-2xl font-semibold text-navy pt-4">
            2. Professional Governance
          </h2>
          <p>
            All professional engagements are governed by the standards, ethical codes, and guidelines issued by the Institute of Chartered Accountants of India (ICAI).
          </p>

          <h2 className="font-serif text-2xl font-semibold text-navy pt-4">
            3. Inquiries
          </h2>
          <p>
            For questions regarding our terms or engagement procedures, please reach out to us at{" "}
            <a href={`mailto:${firmData.contact.email}`} className="text-gold font-medium hover:underline">
              {firmData.contact.email}
            </a>.
          </p>
        </div>
      </div>
    </div>
  );
}
