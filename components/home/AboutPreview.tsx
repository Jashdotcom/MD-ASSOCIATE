import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { firmData } from "@/data/firm";

export default function AboutPreview() {
  const pillars = [
    "Principled Advisory rooted in statutory accuracy and commercial foresight.",
    "Bespoke attention delivered directly by qualified Chartered Accountants.",
    "Integrated services from bookkeeping to high-stakes tax scrutiny defense.",
  ];

  return (
    <section className="py-20 sm:py-28 bg-ivory border-b border-borderLight overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Left: Editorial Image (5 cols) */}
          <div className="lg:col-span-5 relative order-2 lg:order-1">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer decorative border */}
              <div className="absolute -inset-2.5 rounded border border-borderLight -z-10 -translate-x-2.5 translate-y-2.5" />

              <div className="relative aspect-[4/5] overflow-hidden rounded bg-navy shadow-lg border border-borderLight">
                <Image
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80"
                  alt="Modern executive office meeting space at Mehta & Shah"
                  fill
                  sizes="(max-width: 768px) 100vw, 45vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" />

                {/* Overlay Quote Badge */}
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded bg-navy/90 backdrop-blur-md border border-white/10 text-ivory">
                  <p className="font-serif italic text-sm text-ivory/90 leading-relaxed">
                    &ldquo;Our commitment is simple: turning regulatory complexity into strategic advantage for our clients.&rdquo;
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-gold mt-2 font-medium">
                    Mehta & Shah Leadership
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Editorial Content (7 cols) */}
          <div className="lg:col-span-7 space-y-6 order-1 lg:order-2">
            <div className="space-y-3">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold block">
                ABOUT OUR FIRM
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-navy font-semibold leading-[1.15] text-balance">
                Built on Trust. <br />
                Driven by <span className="font-normal italic text-charcoal">Expertise</span>.
              </h2>
            </div>

            <p className="text-base sm:text-lg text-charcoal/80 leading-relaxed font-light">
              {firmData.extendedDescription}
            </p>

            <div className="pt-2 pb-4 space-y-3">
              {pillars.map((pillar) => (
                <div key={pillar} className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-1" />
                  <span className="text-sm text-charcoal/90 leading-normal">{pillar}</span>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2.5 text-sm font-semibold text-navy hover:text-gold transition-colors group"
              >
                <span className="underline decoration-gold/60 underline-offset-8 group-hover:decoration-gold">
                  Learn More About Us
                </span>
                <ArrowRight className="w-4 h-4 text-gold group-hover:translate-x-1.5 transition-transform" />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
