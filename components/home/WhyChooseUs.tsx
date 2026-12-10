import React from "react";
import Image from "next/image";
import {
  Building2,
  Layers,
  ShieldCheck,
  GitCompareArrows,
  Laptop,
  SlidersHorizontal,
} from "lucide-react";
import { companyData } from "@/data/company";

const iconMap = {
  Building2,
  Layers,
  ShieldCheck,
  GitCompareArrows,
  Laptop,
  SlidersHorizontal,
};

export default function WhyChooseUs() {
  return (
    <section className="py-6 md:py-24 bg-white border-b border-borderLight">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-10 lg:gap-14 items-center">
          {/* Left Column: Visual */}
          <div className="lg:col-span-5">
            <div className="relative">
              <div className="relative aspect-[2/1] md:aspect-[4/3] w-full overflow-hidden rounded-md bg-navy border border-borderLight shadow-md">
                <Image
                  src="/images/why-choose-workspace.jpg"
                  alt="Organized financial statements and accounting workspace at MD & ASSOCIATE"
                  fill
                  quality={80}
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>

              <div className="mt-2.5 md:mt-4 p-3 md:p-5 rounded-md bg-ice border border-borderLight border-l-4 border-l-brand">
                <p className="text-[11px] md:text-xs uppercase tracking-[0.2em] text-brand-dark font-semibold mb-1 md:mb-1.5">
                  Built for MSMEs
                </p>
                <p className="text-xs sm:text-sm text-charcoal leading-snug sm:leading-relaxed">
                  {companyData.positioning}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Heading & 6 Points */}
          <div className="lg:col-span-7 space-y-4 md:space-y-8">
            <div className="space-y-1.5 md:space-y-3">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-dark block">
                Why Choose MD &amp; ASSOCIATE
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-semibold text-navy leading-tight text-balance">
                Practical Financial Support. Built Around Your Business.
              </h2>
            </div>

            <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-2.5 md:gap-5">
              {companyData.whyChooseUs.map((item) => {
                const Icon = iconMap[item.iconName] || ShieldCheck;
                return (
                  <div
                    key={item.title}
                    className="p-3 md:p-5 rounded-md bg-ice border border-borderLight hover:border-brand/70 transition-colors space-y-1.5 md:space-y-2.5"
                  >
                    <div className="w-7 h-7 md:w-9 md:h-9 rounded bg-white border border-borderLight flex items-center justify-center text-brand-dark">
                      <Icon className="w-3.5 h-3.5 md:w-4 md:h-4" aria-hidden="true" />
                    </div>
                    <h3 className="font-serif text-sm leading-snug md:text-lg font-semibold text-navy">
                      {item.title}
                    </h3>
                    <p className="text-[11px] sm:text-sm text-charcoal/80 leading-snug">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
