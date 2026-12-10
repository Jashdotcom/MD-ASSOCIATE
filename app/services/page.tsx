import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { services } from "@/data/services";
import ServiceIcon from "@/components/services/ServiceIcon";
import MobileSectionAccordion from "@/components/ui/MobileSectionAccordion";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Accounting & Financial Reporting, Payroll Management, Statutory Compliance & Tax Filing, Specialized Financial Operations, and Individual Taxation for MSMEs and individuals.",
};

export default function ServicesPage() {
  return (
    <div className="bg-ice">
      {/* Header */}
      <section className="py-6 md:py-20 bg-white border-b border-borderLight">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 md:space-y-6">
          <div className="max-w-3xl space-y-2 md:space-y-4">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-dark block">
              Our Services
            </span>
            <h1 className="font-serif text-2xl sm:text-3xl md:text-5xl font-semibold text-navy leading-tight">
              Comprehensive Financial Solutions for Your Business
            </h1>
            <p className="text-xs sm:text-base md:text-lg text-charcoal/85 leading-relaxed">
              End-to-end accounting, payroll management, statutory compliance, specialized industry financial operations, and individual taxation services.
            </p>
          </div>
        </div>
      </section>

      {/* Detailed Service Cards */}
      <section className="py-6 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3.5 md:space-y-8">
          {services.map((service) => (
            <article
              key={service.id}
              id={service.slug}
              className="bg-white rounded-md border border-borderLight p-3.5 md:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-3.5 md:gap-8 items-start"
            >
              <div className="lg:col-span-7 space-y-3 md:space-y-4">
                <div className="flex items-center gap-3 md:gap-3.5">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded bg-navy text-brand-light flex items-center justify-center shrink-0">
                    <ServiceIcon name={service.iconName} className="w-5 h-5 md:w-6 md:h-6" />
                  </div>
                  <div>
                    <span className="font-mono text-xs font-semibold text-brand-dark block">
                      SERVICE {service.number}
                    </span>
                    <h2 className="font-serif text-xl sm:text-2xl md:text-3xl font-semibold text-navy">
                      {service.name}
                    </h2>
                  </div>
                </div>

                <p className="text-sm md:text-base font-medium text-navy">
                  {service.intro}
                </p>

                <p className="text-xs sm:text-sm md:text-base text-charcoal/85 leading-relaxed">
                  {service.detailedExplanation}
                </p>

                <div className="flex flex-wrap items-center gap-3 md:gap-4 pt-1 md:pt-2">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-2 px-4 md:px-5 py-2.5 rounded bg-brand text-white text-xs sm:text-sm font-semibold hover:bg-brand-hover transition-colors"
                  >
                    <span>View Service Details</span>
                    <ArrowUpRight className="w-4 h-4 text-white" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 py-2 md:py-0 text-xs sm:text-sm font-semibold text-navy hover:text-brand-dark transition-colors"
                  >
                    <span>Discuss This Service</span>
                    <ArrowRight className="w-4 h-4 text-brand-dark" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 bg-ice rounded-md p-3.5 md:p-6 border border-borderLight">
                <MobileSectionAccordion
                  mobileLabel="Included Services"
                  labelClassName="text-xs font-semibold uppercase tracking-[0.18em] text-brand-dark"
                  chevronClassName="w-4 h-4 text-brand-dark shrink-0"
                  contentClassName="space-y-3 md:space-y-4"
                  desktopHeading={
                    <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-dark mb-4">
                      Included Services
                    </h3>
                  }
                >
                  <ul className="space-y-2 md:space-y-2.5">
                    {service.includedServices.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-charcoal"
                      >
                        <Check className="w-4 h-4 text-brand-dark shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-3 border-t border-borderLight">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-mutedText block mb-1">
                      Designed For
                    </span>
                    <p className="text-xs text-charcoal/85 leading-relaxed">
                      {service.whoItHelps}
                    </p>
                  </div>
                </MobileSectionAccordion>
              </div>
            </article>
          ))}

          {/* Bottom CTA */}
          <div className="bg-navy text-white rounded-md p-5 md:p-10 text-center space-y-3 md:space-y-4 border-t-4 border-t-brand">
            <h2 className="font-serif text-2xl md:text-3xl font-semibold text-white">
              Need Integrated Support Across Multiple Services?
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-white/80 max-w-2xl mx-auto">
              Tell us about your business requirements and our team will outline the right combination of accounting, payroll, and compliance support.
            </p>
            <div className="pt-1 md:pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 md:px-7 py-3 md:py-3.5 rounded bg-brand text-white text-sm font-semibold hover:bg-brand-hover transition-colors"
              >
                <span>Get in Touch</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
