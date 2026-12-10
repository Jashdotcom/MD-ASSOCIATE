import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { partners } from "@/data/partners";
import PartnerCard from "@/components/partners/PartnerCard";

export default function PartnersPreview() {
  return (
    <section className="py-6 md:py-24 bg-navy text-white border-b border-white/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-5 md:mb-14 space-y-1.5 md:space-y-3">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-light block">
            Our Partners
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-semibold text-white">
            Meet the People Behind MD &amp; ASSOCIATE
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-white/80">
            Experienced accounting and finance professionals supporting MSMEs across diverse industries.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-8 max-w-6xl mx-auto">
          {partners.map((partner) => (
            <PartnerCard key={partner.id} partner={partner} variant="dark" />
          ))}
        </div>

        <div className="text-center mt-5 md:mt-12 grid grid-cols-1 min-[360px]:grid-cols-2 sm:flex sm:flex-row items-stretch sm:items-center justify-center gap-2.5 md:gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-1.5 md:gap-2 px-3 md:px-7 py-2.5 md:py-3.5 rounded bg-brand text-white text-xs sm:text-sm font-semibold hover:bg-brand-hover transition-colors shadow-sm text-center"
          >
            <span>Connect With Our Team</span>
            <ArrowRight className="w-3.5 h-3.5 md:w-4 md:h-4 shrink-0" />
          </Link>
          <Link
            href="/partners"
            className="inline-flex items-center justify-center gap-2 px-3 md:px-6 py-2.5 md:py-3.5 rounded border border-white/25 text-white text-xs sm:text-sm font-medium hover:bg-white/10 transition-colors text-center"
          >
            <span>View Detailed Partner Profiles</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
