import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { industries } from "@/data/industries";

export default function Industries() {
  return (
    <section className="py-20 sm:py-28 bg-ivory border-b border-borderLight">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="max-w-3xl mb-16 space-y-3">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold block">
            CLIENTELE & DOMAINS
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold text-navy tracking-tight text-balance">
            Supporting Businesses Across Their Journey
          </h2>
          <p className="text-base sm:text-lg text-charcoal/80 font-light max-w-2xl">
            Custom financial guidance and compliance frameworks designed around your specific operating model.
          </p>
        </div>

        {/* 6-item Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {industries.map((item) => (
            <div
              key={item.id}
              className="bg-beige/30 hover:bg-beige/60 rounded p-7 border border-borderLight hover:border-gold/50 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs uppercase tracking-wider font-semibold text-gold">
                    {item.subtitle}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-mutedText/40 group-hover:text-gold group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>

                <h3 className="font-serif text-2xl font-semibold text-navy mb-3">
                  {item.name}
                </h3>

                <p className="text-sm text-charcoal/70 leading-relaxed font-light mb-6">
                  {item.description}
                </p>
              </div>

              {/* Focus tags */}
              <div className="pt-4 border-t border-borderLight/60 flex flex-wrap gap-2">
                {item.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="inline-block px-2.5 py-1 rounded bg-ivory text-navy border border-borderLight text-[11px] font-medium"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Consultation Link */}
        <div className="mt-12 p-6 rounded bg-beige border border-borderLight flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <h4 className="font-serif text-lg font-semibold text-navy">
              Unsure which compliance framework aligns with your business?
            </h4>
            <p className="text-xs text-mutedText">
              Schedule a diagnostic review with our partners to evaluate your statutory obligations.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-navy text-ivory text-xs font-semibold tracking-wide hover:bg-charcoal transition-colors shrink-0"
          >
            <span>Consult Our Team</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-gold" />
          </Link>
        </div>

      </div>
    </section>
  );
}
