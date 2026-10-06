"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowRight, ShieldCheck, Award } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-ivory pt-8 pb-16 sm:pt-12 sm:pb-24 lg:pt-16 lg:pb-28 border-b border-borderLight">
      {/* Subtle background architectural watermark or grain */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#10212B_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Left Column: Editorial Text (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-8"
          >
            {/* Small Eyebrow */}
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-sm bg-beige border border-borderLight">
              <span className="w-2 h-2 rounded-full bg-gold" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-navy">
                Chartered Accountants
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-[68px] leading-[1.08] text-navy font-semibold tracking-tight text-balance">
              Clarity in Numbers. <br />
              <span className="font-normal italic text-charcoal">Confidence</span> in Decisions.
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-charcoal/80 leading-relaxed max-w-2xl font-light text-balance">
              Professional accounting, taxation, audit and advisory services designed to help businesses, entrepreneurs and individuals move forward with unwavering certainty.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded bg-navy text-ivory text-sm font-medium tracking-wide hover:bg-charcoal transition-all duration-200 shadow-sm group"
              >
                <span>Book a Consultation</span>
                <ArrowRight className="w-4 h-4 text-gold group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded bg-transparent text-navy text-sm font-medium tracking-wide hover:bg-beige/60 border border-borderLight transition-all duration-200"
              >
                <span>Explore Our Services</span>
                <ArrowUpRight className="w-4 h-4 text-mutedText" />
              </Link>
            </div>

            {/* Editorial Footnote / Value Markers */}
            <div className="pt-6 border-t border-borderLight/80 grid grid-cols-2 sm:grid-cols-2 gap-6 text-xs text-mutedText">
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-navy font-semibold text-xs">Direct Partner Involvement</strong>
                  <span className="text-charcoal/70">Personalized senior oversight on every engagement.</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Award className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-navy font-semibold text-xs">Regulatory Rigour</strong>
                  <span className="text-charcoal/70">Meticulous alignment with statutory standards.</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Architectural / Office Imagery (5 cols) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer decorative frame */}
              <div className="absolute -inset-2 rounded border border-gold/30 -z-10 translate-x-2 translate-y-2 hidden sm:block" />

              {/* Main Image Container */}
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded bg-navy shadow-xl border border-borderLight">
                <Image
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80"
                  alt="Modern corporate financial architecture reflecting structural integrity and precision"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />

                {/* Subtle vignette gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent" />

                {/* Floating Editorial Badge inside image */}
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded bg-ivory/95 backdrop-blur-md border border-borderLight shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-navy text-gold flex items-center justify-center font-serif text-sm font-semibold border border-gold/40 shrink-0">
                      M&S
                    </div>
                    <div>
                      <p className="text-xs font-serif font-semibold text-navy leading-snug">
                        Mumbai Practice Headquarters
                      </p>
                      <p className="text-[10px] text-mutedText tracking-wider uppercase">
                        Taxation • Assurance • Governance
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
