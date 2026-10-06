import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { services } from "@/data/services";

export const metadata = {
  title: "Services & Practice Areas | Mehta & Shah Chartered Accountants",
  description: "Comprehensive taxation, audit & assurance, GST, accounting, and business advisory services in Mumbai, India.",
};

export default function ServicesPage() {
  return (
    <div className="py-20 sm:py-28 bg-ivory">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-mutedText hover:text-navy transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4 text-gold" />
            <span>Back to Home</span>
          </Link>

          <span className="text-xs font-semibold uppercase tracking-[0.24em] text-gold block mb-2">
            PRACTICE AREAS
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-navy mb-4">
            Our Services
          </h1>
          <p className="text-base sm:text-lg text-charcoal/80 max-w-2xl font-light">
            Comprehensive financial, taxation, and statutory assurance services tailored to corporate entities, entrepreneurs, and individuals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              id={service.slug}
              className="p-8 rounded bg-beige/30 border border-borderLight space-y-4"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-gold font-semibold tracking-wider">
                  {service.number}
                </span>
              </div>
              <h2 className="font-serif text-2xl font-semibold text-navy">
                {service.name}
              </h2>
              <p className="text-sm text-charcoal/75 leading-relaxed font-light">
                {service.fullDescription}
              </p>
              <div className="pt-2 border-t border-borderLight/60">
                <span className="text-xs uppercase tracking-wider font-semibold text-gold block mb-2">
                  Scope Includes:
                </span>
                <ul className="space-y-1.5 text-xs text-charcoal/80">
                  {service.keyAreas.map((area) => (
                    <li key={area} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center pt-8">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded bg-navy text-ivory text-sm font-medium hover:bg-charcoal transition-colors"
          >
            <span>Discuss Your Requirements</span>
            <ArrowRight className="w-4 h-4 text-gold" />
          </Link>
        </div>
      </div>
    </div>
  );
}
