import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { firmData } from "@/data/firm";

export const metadata = {
  title: "Privacy Policy | Mehta & Shah Chartered Accountants",
  description: "Privacy Policy and data protection standards of Mehta & Shah Chartered Accountants.",
};

export default function PrivacyPolicyPage() {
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
            Privacy Policy
          </h1>
          <p className="text-xs text-mutedText">Last updated: October 2026</p>
        </div>

        <div className="space-y-6 text-sm text-charcoal/80 leading-relaxed font-light">
          <p>
            Mehta & Shah Chartered Accountants (&quot;the Firm&quot;) is committed to upholding the confidentiality, integrity, and security of all client information entrusted to us in the course of our professional engagements.
          </p>

          <h2 className="font-serif text-2xl font-semibold text-navy pt-4">
            1. Information We Collect
          </h2>
          <p>
            We collect personal and corporate information provided voluntarily through consultation requests, client onboarding documents, and correspondence. This includes contact information, identification proofs, and financial records necessary for statutory taxation, audit, and regulatory compliance.
          </p>

          <h2 className="font-serif text-2xl font-semibold text-navy pt-4">
            2. Professional Confidentiality
          </h2>
          <p>
            As Chartered Accountants governed by the Institute of Chartered Accountants of India (ICAI) Code of Ethics, we maintain strict confidentiality regarding all client affairs. We do not disclose client data to third parties except where required by applicable laws or regulatory authorities.
          </p>

          <h2 className="font-serif text-2xl font-semibold text-navy pt-4">
            3. Contact Information
          </h2>
          <p>
            For any queries regarding our data handling or privacy standards, please write to us at{" "}
            <a href={`mailto:${firmData.contact.email}`} className="text-gold font-medium hover:underline">
              {firmData.contact.email}
            </a>.
          </p>
        </div>
      </div>
    </div>
  );
}
