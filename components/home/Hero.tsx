import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, CheckCircle2, Phone } from "lucide-react";
import { companyData } from "@/data/company";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy-hero text-white pt-4 pb-6 md:pt-14 md:pb-20 lg:pt-16 lg:pb-24 border-b-4 border-brand">
      <div className="absolute inset-0 opacity-[0.06] pointer-events-none bg-[radial-gradient(#00A0E3_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-3 md:space-y-7 animate-hero-fade-up">
            <div className="inline-flex items-center gap-2 md:gap-2.5 px-2.5 py-1 md:px-3.5 md:py-1.5 rounded bg-white/10 border border-brand-light/40">
              <span className="w-2 h-2 rounded-full bg-brand-light" />
              <span className="text-[10px] md:text-[11px] font-semibold uppercase tracking-[0.14em] md:tracking-[0.2em] text-brand-light">
                {companyData.tagline}
              </span>
            </div>

            <h1 className="font-serif text-[26px] leading-[1.12] sm:text-4xl md:text-5xl md:leading-none lg:text-[58px] text-white font-semibold tracking-tight text-balance">
              {companyData.heroHeadline}
            </h1>

            <p className="text-xs sm:text-base md:text-lg text-white/85 leading-relaxed max-w-2xl">
              {companyData.heroDescription}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="grid grid-cols-1 min-[360px]:grid-cols-2 sm:flex sm:flex-row items-stretch sm:items-center gap-2 md:gap-3.5 pt-0.5 md:pt-1">
              <Link
                href="/services"
                prefetch={true}
                className="inline-flex items-center justify-center gap-1.5 md:gap-2.5 px-3 md:px-7 py-2.5 md:py-3.5 rounded bg-brand text-white text-xs sm:text-sm font-semibold tracking-wide hover:bg-brand-hover transition-colors shadow-sm group"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="w-3.5 h-3.5 md:w-4 md:h-4 text-white group-hover:translate-x-0.5 transition-transform shrink-0" />
              </Link>

              <Link
                href="/contact"
                prefetch={true}
                className="inline-flex items-center justify-center gap-1.5 md:gap-2 px-3 md:px-7 py-2.5 md:py-3.5 rounded bg-white/10 text-white text-xs sm:text-sm font-semibold tracking-wide hover:bg-white/20 border border-white/25 transition-colors"
              >
                <span>Contact Our Team</span>
                <ArrowUpRight className="w-3.5 h-3.5 md:w-4 md:h-4 text-brand-light shrink-0" />
              </Link>
            </div>

            {/* Key Pillars & Direct Numbers */}
            <div className="pt-3 md:pt-5 border-t border-white/15 grid grid-cols-1 min-[360px]:grid-cols-2 gap-2.5 md:gap-4 text-[11px] md:text-sm">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-brand-light shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-white font-semibold">
                    MSME Financial Operations
                  </strong>
                  <span className="text-white/75 text-xs">
                    {companyData.supportingTagline}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-brand-light shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <strong className="block text-white font-semibold">
                    Speak Directly With a Partner
                  </strong>
                  <div className="flex flex-wrap gap-x-3 gap-y-0.5 text-xs text-white/85">
                    {companyData.partnerContacts.map((p) => (
                      <a
                        key={p.name}
                        href={p.phoneHref}
                        className="hover:text-brand-light underline decoration-brand-light/60 underline-offset-2 tabular-nums transition-colors"
                      >
                        {p.name.split(" ")[0]}: {p.phone}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Business & Finance Visual */}
          <div className="lg:col-span-5 animate-hero-scale-in">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="absolute -inset-2 rounded-md border border-brand-light/35 -z-10 translate-x-2 translate-y-2 hidden sm:block" />

              <div className="relative aspect-[2/1] md:aspect-[4/5] w-full overflow-hidden rounded-md bg-navy-800 shadow-xl border border-white/15">
                <Image
                  src="/images/hero-finance-office.jpg"
                  alt="Modern accounting and financial operations desk at MD & ASSOCIATE"
                  fill
                  priority
                  quality={82}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 45vw, 480px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy/25 to-transparent" />

                <div className="absolute bottom-2 left-2 right-2 p-2 md:bottom-5 md:left-5 md:right-5 md:p-4 rounded bg-white/95 backdrop-blur-md border border-borderLight shadow-md">
                  <div className="flex items-center gap-3">
                    <div className="rounded bg-white p-1 border border-borderLight shrink-0 flex items-center justify-center">
                      <Image
                        src="/logos/md-logo.png"
                        alt={`${companyData.name} logo`}
                        width={75}
                        height={56}
                        className="h-7 w-auto object-contain"
                      />
                    </div>
                    <div>
                      <p className="text-sm font-serif font-bold text-navy leading-snug">
                        {companyData.name}
                      </p>
                      <p className="text-[11px] text-brand-dark uppercase tracking-wider font-medium">
                        Accounting • Compliance • Financial Operations
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
