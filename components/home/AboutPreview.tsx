import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { companyData } from "@/data/company";

export default function AboutPreview() {
  return (
    <section className="py-6 md:py-24 bg-white border-b border-borderLight">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-10 lg:gap-14 items-center">
          {/* Left: Core Focus Summary Card */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="rounded-md bg-navy text-white p-3.5 md:p-9 border border-navy-600 border-l-4 border-l-brand shadow-md space-y-2.5 md:space-y-6">
              <div className="space-y-1 md:space-y-2 border-b border-white/15 pb-2.5 md:pb-5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-light block">
                  MSME Financial Partner
                </span>
                <h3 className="font-serif text-lg md:text-3xl font-semibold text-white">
                  {companyData.tagline}
                </h3>
              </div>

              <ul className="grid grid-cols-1 min-[360px]:grid-cols-2 md:grid-cols-1 gap-x-2.5 gap-y-1.5 md:gap-0 md:space-y-3.5">
                {companyData.approachPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2 md:gap-3 text-xs sm:text-sm">
                    <CheckCircle2 className="w-3.5 h-3.5 md:w-4 md:h-4 text-brand-light shrink-0 mt-0.5" />
                    <span className="text-white/90">{point}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2.5 md:pt-4 border-t border-white/15">
                <p className="text-[11px] md:text-xs text-white/75 leading-relaxed">
                  Serving MSMEs across wholesale, retail, e-commerce, media production, manufacturing, industrial distribution, and service sectors.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Editorial Introduction */}
          <div className="lg:col-span-7 space-y-3 md:space-y-6 order-1 lg:order-2">
            <div className="space-y-1.5 md:space-y-3">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-dark block">
                About MD &amp; ASSOCIATE
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-[42px] text-navy font-semibold leading-[1.15] text-balance">
                Financial Clarity for Growing Businesses
              </h2>
            </div>

            <p className="text-xs sm:text-base md:text-lg text-charcoal leading-relaxed">
              {companyData.introduction}
            </p>

            <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-1.5 md:gap-3 pt-0.5 md:pt-1">
              {companyData.approachPoints.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 md:gap-2.5 px-2.5 md:px-3.5 py-1.5 md:py-2.5 rounded bg-ice border border-borderLight text-[11px] sm:text-sm font-medium text-navy"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-brand shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-1 md:pt-2">
              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2.5 px-5 md:px-6 py-2.5 md:py-3 rounded bg-brand text-white text-sm font-semibold hover:bg-brand-hover transition-colors shadow-sm group"
              >
                <span>Know More About Us</span>
                <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
