import React from "react";
import Link from "next/link";
import { ArrowRight, Phone, Mail, MapPin } from "lucide-react";
import { firmData } from "@/data/firm";

export default function CTASection() {
  return (
    <section className="py-20 sm:py-28 bg-navy text-ivory relative overflow-hidden">
      {/* Background glow and subtle geometry */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#FFFFFF_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">

        <span className="text-xs font-semibold uppercase tracking-[0.24em] text-gold block mb-4">
          TAKE THE NEXT STEP
        </span>

        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-white tracking-tight max-w-3xl mx-auto leading-[1.15] text-balance mb-6">
          Let&apos;s Build Your Financial Future With Confidence.
        </h2>

        <p className="text-base sm:text-lg text-ivory/80 max-w-2xl mx-auto font-light leading-relaxed mb-10 text-balance">
          Whether you require a statutory audit, strategic tax restructuring, or comprehensive accounting support, our partners are ready to assist.
        </p>

        {/* CTA Button */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <Link
            href="/contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded bg-gold text-navy font-semibold text-sm tracking-wide hover:bg-gold-light transition-all duration-200 shadow-lg group"
          >
            <span>Book a Consultation</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>

          <a
            href={`tel:${firmData.contact.phoneRaw}`}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded bg-white/5 border border-white/10 text-ivory font-medium text-sm tracking-wide hover:bg-white/10 transition-colors"
          >
            <Phone className="w-4 h-4 text-gold" />
            <span>Call +91 98765 43210</span>
          </a>
        </div>

        {/* Quick Contact Bar */}
        <div className="pt-10 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-ivory/60">
          <div className="flex items-center justify-center gap-2">
            <MapPin className="w-4 h-4 text-gold shrink-0" />
            <span>Andheri East, Mumbai</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <Mail className="w-4 h-4 text-gold shrink-0" />
            <span>info@mehtashahca.com</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#25D366]" />
            <span>Direct WhatsApp Support</span>
          </div>
        </div>

      </div>
    </section>
  );
}
