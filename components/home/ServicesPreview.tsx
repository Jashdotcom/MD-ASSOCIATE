import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { services } from "@/data/services";
import ServiceIcon from "@/components/services/ServiceIcon";

export default function ServicesPreview() {
  return (
    <section className="py-6 md:py-24 bg-ice border-b border-borderLight">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 md:gap-6 pb-4 md:pb-12 border-b border-borderLight">
          <div className="max-w-2xl space-y-1.5 md:space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-dark block">
              Our Core Services
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-[42px] text-navy font-semibold leading-tight text-balance">
              Comprehensive Financial Solutions for Your Business
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-navy hover:text-brand-dark transition-colors group shrink-0"
          >
            <span>Explore All Services</span>
            <ArrowRight className="w-4 h-4 text-brand-dark group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* 5 Service Cards Grid (2x2 + full-width 5th card on phones >=360px, 3x2 on desktop) */}
        <div className="grid grid-cols-1 min-[360px]:grid-cols-2 lg:grid-cols-3 gap-2.5 md:gap-6 pt-4 md:pt-12">
          {services.map((service, index) => {
            const isLastService = index === services.length - 1;
            return (
              <Link
                key={service.id}
                href={`/services/${service.slug}`}
                className={`group bg-white rounded-md p-3 md:p-7 border border-borderLight hover:border-brand transition-all duration-300 hover:shadow-[0_10px_25px_-10px_rgba(52,44,88,0.12)] flex flex-col justify-between min-w-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                  isLastService ? "min-[360px]:col-span-2 md:col-span-1" : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2 md:mb-5">
                    <div className="w-8 h-8 md:w-11 md:h-11 rounded bg-ice border border-borderLight flex items-center justify-center text-brand-dark group-hover:bg-brand group-hover:text-white group-hover:border-brand transition-colors">
                      <ServiceIcon name={service.iconName} className="w-4 h-4 md:w-5 md:h-5" />
                    </div>
                    <span className="font-mono text-[11px] md:text-xs text-mutedText font-medium">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="font-serif text-[15px] leading-snug md:text-2xl font-semibold text-navy mb-1 md:mb-2.5 group-hover:text-brand-dark transition-colors">
                    {service.name}
                  </h3>

                  <p className="text-[11px] sm:text-sm text-charcoal/85 leading-snug sm:leading-relaxed mb-2 md:mb-5">
                    {service.shortDescription}
                  </p>

                  <ul className="space-y-1 md:space-y-2 mb-2.5 md:mb-6 pt-2 md:pt-4 border-t border-borderLight/70">
                    {service.includedServices.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-1.5 md:gap-2 text-[10px] leading-tight md:text-xs text-charcoal/90"
                      >
                        <Check className="w-3 h-3 md:w-3.5 md:h-3.5 text-brand-dark shrink-0 mt-0.5" />
                        <span className="break-words min-w-0">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 md:pt-4 border-t border-borderLight/70">
                  <span className="inline-flex items-center gap-1 md:gap-1.5 text-[11px] md:text-xs font-semibold uppercase tracking-wider text-navy group-hover:text-brand-dark transition-colors py-1 md:py-0">
                    <span>Learn More</span>
                    <ArrowUpRight className="w-3 h-3 md:w-3.5 md:h-3.5 text-brand-dark group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </span>
                </div>
              </Link>
            );
          })}

          {/* 6th slot: Balanced CTA card inside grid */}
          <div className="min-[360px]:col-span-2 md:col-span-1 bg-navy rounded-md p-3.5 md:p-7 border border-navy-600 border-t-4 border-t-brand text-white flex flex-col justify-between shadow-sm">
            <div className="space-y-1.5 md:space-y-4">
              <span className="text-[10px] md:text-[11px] font-semibold uppercase tracking-[0.16em] md:tracking-[0.22em] text-brand-light block">
                Tailored Engagement
              </span>
              <h3 className="font-serif text-base leading-snug md:text-2xl md:leading-snug font-semibold text-white">
                Need a structured plan for your business?
              </h3>
              <p className="text-[11px] sm:text-sm text-white/80 leading-snug sm:leading-relaxed">
                Whether you need full-charge bookkeeping, payroll management, GST &amp; statutory compliance, or e-commerce reconciliations, we build support around your operations.
              </p>
            </div>

            <div className="pt-3 md:pt-6">
              <Link
                href="/contact"
                className="w-full inline-flex items-center justify-center gap-1.5 md:gap-2 px-3 md:px-5 py-2.5 md:py-3 rounded bg-brand text-white text-[11px] sm:text-sm font-semibold hover:bg-brand-hover transition-colors text-center"
              >
                <span>Discuss Your Requirements</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Dedicated Bottom CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded bg-brand text-white text-sm font-semibold hover:bg-brand-hover transition-colors shadow-sm"
          >
            <span>Discuss Your Requirements</span>
            <ArrowRight className="w-4 h-4 text-white" />
          </Link>
        </div>
      </div>
    </section>
  );
}
