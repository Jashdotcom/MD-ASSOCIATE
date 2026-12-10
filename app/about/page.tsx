import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { companyData } from "@/data/company";
import { services } from "@/data/services";
import { industries } from "@/data/industries";
import { partners } from "@/data/partners";
import ServiceIcon from "@/components/services/ServiceIcon";
import IndustryIcon from "@/components/ui/IndustryIcon";
import PartnerCard from "@/components/partners/PartnerCard";

export const metadata: Metadata = {
  title: "About Us",
  description: companyData.introduction,
};

export default function AboutPage() {
  return (
    <div className="bg-ice">
      {/* Page Hero */}
      <section className="py-6 md:py-20 bg-white border-b border-borderLight">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 md:space-y-6">
          <div className="max-w-4xl space-y-2 md:space-y-4">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-dark block">
              About Us
            </span>
            <h1 className="font-serif text-2xl sm:text-3xl md:text-5xl font-semibold text-navy leading-tight">
              Financial Clarity for Growing Businesses
            </h1>
            <p className="text-xs sm:text-base md:text-lg text-charcoal/90 leading-relaxed">
              {companyData.introduction}
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach & Focus on MSMEs */}
      <section className="py-6 md:py-20 border-b border-borderLight">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-8">
          {/* Our Approach */}
          <div className="bg-white rounded-md p-4 md:p-9 border border-borderLight space-y-3 md:space-y-5">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-dark block">
              Our Approach
            </span>
            <h2 className="font-serif text-2xl md:text-3xl font-semibold text-navy">
              Structured, Practical Financial Operations
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-charcoal/85 leading-relaxed">
              We align day-to-day bookkeeping, periodic reporting, payroll operations, and statutory compliance into one dependable workflow—so business owners spend less time managing paperwork and more time growing their enterprise.
            </p>
            <ul className="space-y-2 md:space-y-3 pt-1 md:pt-2">
              {companyData.approachPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-navy font-medium"
                >
                  <CheckCircle2 className="w-4 h-4 text-brand-dark shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Focus on MSMEs */}
          <div className="bg-navy text-white rounded-md p-5 md:p-9 border border-navy-600 border-l-4 border-l-brand space-y-3.5 md:space-y-5">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-light block">
              Our Focus on MSMEs
            </span>
            <h2 className="font-serif text-2xl md:text-3xl font-semibold text-white">
              Dedicated to Micro, Small &amp; Medium Enterprises
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-white/85 leading-relaxed">
              {companyData.positioning}
            </p>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed sm:leading-relaxed">
              Every MSME operates with distinct billing volumes, vendor networks, payroll structures, and compliance schedules. Our support is tailored around your actual operational requirements rather than a one-size-fits-all checklist.
            </p>
            <div className="pt-1 md:pt-2">
              <p className="text-xs uppercase tracking-[0.18em] text-brand-light font-semibold">
                {companyData.tagline}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Accounting & Compliance Services */}
      <section className="py-8 md:py-20 bg-white border-b border-borderLight">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 md:space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2.5 md:gap-4">
            <div className="space-y-1.5 md:space-y-2 max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-dark block">
                Our Accounting &amp; Compliance Services
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-semibold text-navy">
                Five Core Areas of Support
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-brand-dark transition-colors"
            >
              <span>View All Services</span>
              <ArrowRight className="w-4 h-4 text-brand-dark" />
            </Link>
          </div>

          <div className="grid grid-cols-1 min-[360px]:grid-cols-2 lg:grid-cols-3 gap-2.5 md:gap-6">
            {services.map((service) => (
              <Link
                key={service.id}
                href={`/services/${service.slug}`}
                className="p-3 md:p-6 rounded-md bg-ice border border-borderLight hover:border-brand transition-colors space-y-1.5 md:space-y-3 group"
              >
                <div className="w-8 h-8 md:w-10 md:h-10 rounded bg-white border border-borderLight flex items-center justify-center text-brand-dark group-hover:bg-brand group-hover:text-white group-hover:border-brand transition-colors">
                  <ServiceIcon name={service.iconName} className="w-4 h-4 md:w-5 md:h-5" />
                </div>
                <h3 className="font-serif text-base leading-snug md:text-xl font-semibold text-navy group-hover:text-brand-dark transition-colors">
                  {service.name}
                </h3>
                <p className="text-[11px] sm:text-sm text-charcoal/80 leading-snug sm:leading-relaxed">
                  {service.shortDescription}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Experience */}
      <section className="py-8 md:py-20 bg-ice border-b border-borderLight">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 md:space-y-10">
          <div className="space-y-1.5 md:space-y-2 max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-dark block">
              Industry Experience
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-semibold text-navy">
              Sectors We Support
            </h2>
          </div>

          <div className="grid grid-cols-1 min-[360px]:grid-cols-2 lg:grid-cols-3 gap-2.5 md:gap-4">
            {industries.map((industry) => (
              <div
                key={industry.id}
                className="flex items-center gap-2.5 md:gap-3.5 p-3 md:p-4 rounded-md bg-white border border-borderLight"
              >
                <div className="w-8 h-8 md:w-9 md:h-9 rounded bg-ice flex items-center justify-center text-brand-dark shrink-0">
                  <IndustryIcon name={industry.iconName} className="w-4 h-4" />
                </div>
                <span className="font-serif text-sm sm:text-base md:text-lg font-semibold text-navy">
                  {industry.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner Profiles */}
      <section className="py-8 md:py-20 bg-white border-b border-borderLight">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 md:space-y-10">
          <div className="space-y-1.5 md:space-y-2">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-dark block">
              Leadership
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-semibold text-navy">
              Meet the Partners
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 md:gap-8">
            {partners.map((partner) => (
              <PartnerCard key={partner.id} partner={partner} variant="light" />
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-9 md:py-20 bg-navy text-white text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3.5 md:space-y-5">
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-semibold text-white">
            Let&apos;s Simplify Your Business Finances
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-white/80 leading-relaxed">
            Tell us about your business requirements. Our team will help you understand the accounting and financial support you may need.
          </p>
          <div className="pt-1 md:pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 md:px-7 py-3 md:py-3.5 rounded bg-brand text-white text-sm font-semibold hover:bg-brand-hover transition-colors shadow-sm"
            >
              <span>Get in Touch</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
