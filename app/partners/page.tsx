import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { partners } from "@/data/partners";
import PartnerCard from "@/components/partners/PartnerCard";

export const metadata: Metadata = {
  title: "Our Partners",
  description:
    "Meet Mitesh Lad and Divya Mistry, the Accounting & Finance Professionals behind MD & ASSOCIATE.",
};

export default function PartnersPage() {
  return (
    <div className="bg-ice">
      <section className="py-6 md:py-20 bg-white border-b border-borderLight">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 md:space-y-6">
          <div className="max-w-3xl space-y-2 md:space-y-4">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-dark block">
              Our Partners
            </span>
            <h1 className="font-serif text-2xl sm:text-3xl md:text-5xl font-semibold text-navy leading-tight">
              Meet the People Behind MD &amp; ASSOCIATE
            </h1>
            <p className="text-xs sm:text-base md:text-lg text-charcoal/85 leading-relaxed">
              Our partners combine hands-on accounting practice with multi-industry experience to support growing MSMEs across India.
            </p>
          </div>
        </div>
      </section>

      <section className="py-6 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 md:space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 md:gap-8">
            {partners.map((partner) => (
              <PartnerCard
                key={partner.id}
                partner={partner}
                variant="light"
                detailed
              />
            ))}
          </div>

          <div className="bg-navy text-white rounded-md p-5 md:p-10 text-center space-y-3 md:space-y-4 border-t-4 border-t-brand">
            <h2 className="font-serif text-2xl md:text-3xl font-semibold text-white">
              Connect With Our Team
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-white/80 max-w-2xl mx-auto">
              Reach out directly via phone or submit an inquiry through our contact form to discuss your business finances.
            </p>
            <div className="pt-1 md:pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 md:px-7 py-3 md:py-3.5 rounded bg-brand text-white text-sm font-semibold hover:bg-brand-hover transition-colors"
              >
                <span>Go to Contact Page</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
