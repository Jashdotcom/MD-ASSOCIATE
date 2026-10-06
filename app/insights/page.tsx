import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export const metadata = {
  title: "Insights & Regulatory Updates | Mehta & Shah Chartered Accountants",
  description: "Expert analysis, tax updates, and regulatory compliance advisories from Mehta & Shah Chartered Accountants.",
};

export default function InsightsPage() {
  const articles = [
    {
      date: "October 2026",
      category: "Direct Taxation",
      title: "Navigating Advance Tax Provisions & Statutory Timelines for Corporate Entities",
      summary: "Key statutory thresholds, interest calculation mechanics under sections 234B & 234C, and strategic estimation techniques.",
    },
    {
      date: "September 2026",
      category: "GST Advisory",
      title: "Input Tax Credit (ITC) Reconciliation Best Practices for Growing SMEs",
      summary: "Practical methods to handle GSTR-2B discrepancies, vendor compliance monitoring, and audit-ready documentation.",
    },
    {
      date: "August 2026",
      category: "Corporate Governance",
      title: "Annual ROC Filings & Board Reporting: A Compliance Checklist for Private Limited Companies",
      summary: "Comprehensive checklist covering AOC-4, MGT-7, Director KYC, and secretarial requirements under Companies Act 2013.",
    },
  ];

  return (
    <div className="py-20 sm:py-28 bg-ivory">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-mutedText hover:text-navy transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4 text-gold" />
            <span>Back to Home</span>
          </Link>

          <span className="text-xs font-semibold uppercase tracking-[0.24em] text-gold block mb-2">
            THOUGHT LEADERSHIP
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-navy mb-4">
            Insights & Regulatory Updates
          </h1>
          <p className="text-base sm:text-lg text-charcoal/80 max-w-2xl font-light">
            Analysis, regulatory updates, and commentary on Indian taxation, corporate compliance, and accounting standards.
          </p>
        </div>

        <div className="space-y-6">
          {articles.map((item) => (
            <div
              key={item.title}
              className="p-8 rounded bg-beige/30 border border-borderLight hover:border-gold/50 transition-colors space-y-3"
            >
              <div className="flex items-center gap-3 text-xs text-mutedText">
                <span className="text-gold font-semibold uppercase tracking-wider">
                  {item.category}
                </span>
                <span>•</span>
                <span>{item.date}</span>
              </div>
              <h2 className="font-serif text-2xl font-semibold text-navy">
                {item.title}
              </h2>
              <p className="text-sm text-charcoal/75 leading-relaxed font-light">
                {item.summary}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
