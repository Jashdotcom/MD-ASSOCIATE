import React from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Scale,
  FileSpreadsheet,
  BookOpenCheck,
  Briefcase,
  Building2,
  TrendingUp,
  ArrowUpRight,
  ArrowRight,
} from "lucide-react";
import { services } from "@/data/services";

// Helper map for icons
const iconMap = {
  ShieldCheck,
  Scale,
  FileSpreadsheet,
  BookOpenCheck,
  Briefcase,
  Building2,
  TrendingUp,
};

export default function ServicesPreview() {
  return (
    <section className="py-20 sm:py-28 bg-beige/40 border-b border-borderLight">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-14 border-b border-borderLight">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold block">
              OUR AREAS OF EXPERTISE
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-navy font-semibold leading-tight text-balance">
              Professional expertise for every stage of your journey.
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-gold transition-colors group shrink-0"
          >
            <span>View All Practice Areas</span>
            <ArrowRight className="w-4 h-4 text-gold group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 pt-12">
          {services.map((service) => {
            const Icon = iconMap[service.iconName] || Briefcase;

            return (
              <div
                key={service.id}
                className="group relative bg-ivory rounded p-8 border border-borderLight hover:border-gold/60 transition-all duration-300 hover:shadow-[0_12px_30px_-10px_rgba(16,33,43,0.08)] flex flex-col justify-between"
              >
                <div>
                  {/* Top Bar: Icon + Number */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded bg-beige/80 border border-borderLight flex items-center justify-center text-navy group-hover:bg-navy group-hover:text-gold group-hover:border-navy transition-all duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-xs text-mutedText/60 tracking-wider">
                      {service.number}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-navy mb-3 group-hover:text-gold transition-colors">
                    {service.name}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-charcoal/70 leading-relaxed font-light mb-6">
                    {service.shortDescription}
                  </p>
                </div>

                {/* Card Action Link */}
                <div className="pt-4 border-t border-borderLight/60">
                  <Link
                    href={`/services#${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-navy group-hover:text-gold transition-colors"
                  >
                    <span>Read Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            );
          })}

          {/* Consultation Promo Card (Fill grid nicely to 8 slots or balanced layout) */}
          <div className="bg-navy rounded p-8 border border-borderDark flex flex-col justify-between text-ivory relative overflow-hidden md:col-span-2 lg:col-span-2">
            <div className="absolute -right-8 -bottom-8 w-48 h-48 rounded-full bg-gold/10 pointer-events-none blur-2xl" />

            <div className="space-y-4 max-w-xl relative z-10">
              <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold block">
                TAILORED ENGAGEMENTS
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-white leading-snug">
                Need specialized financial or compliance counsel?
              </h3>
              <p className="text-sm text-ivory/70 leading-relaxed font-light">
                We design custom advisory engagements tailored to your entity&apos;s corporate structure, industry nuances, and compliance calendar.
              </p>
            </div>

            <div className="pt-8 relative z-10">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded bg-gold text-navy text-xs sm:text-sm font-semibold tracking-wide hover:bg-gold-light transition-colors"
              >
                <span>Schedule an Initial Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
