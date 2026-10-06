import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Award, Check } from "lucide-react";
import { partners } from "@/data/partners";

export default function PartnersPreview() {
  return (
    <section className="py-20 sm:py-28 bg-navy text-ivory border-b border-borderDark relative overflow-hidden">
      {/* Subtle background ambient light */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-navy-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-semibold uppercase tracking-[0.24em] text-gold block">
            OUR TEAM
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold text-white tracking-tight">
            Meet the Founding Partners.
          </h2>
          <p className="text-sm sm:text-base text-ivory/70 font-light max-w-lg mx-auto">
            Two professionals. A shared vision. A stronger tomorrow.
          </p>
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
          {partners.map((partner) => (
            <div
              key={partner.id}
              className="bg-charcoal rounded border border-white/10 hover:border-gold/50 transition-all duration-300 overflow-hidden flex flex-col justify-between group shadow-xl"
            >
              <div>
                {/* Image Section with Overlay */}
                <div className="relative aspect-[4/3] sm:aspect-[16/11] w-full overflow-hidden bg-navy-950">
                  <Image
                    src={partner.image}
                    alt={partner.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105 filter brightness-[0.92] contrast-[1.05]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent opacity-90" />

                  {/* Experience Badge */}
                  <div className="absolute top-4 right-4 px-3 py-1 rounded bg-navy/90 backdrop-blur-md border border-gold/30 text-gold text-xs font-medium tracking-wide flex items-center gap-1.5 shadow-md">
                    <Award className="w-3.5 h-3.5" />
                    <span>{partner.experience} Exp</span>
                  </div>

                  {/* Name & Title Overlay */}
                  <div className="absolute bottom-4 left-6 right-6">
                    <span className="text-xs uppercase tracking-[0.2em] text-gold font-semibold block mb-1">
                      {partner.qualification}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-white group-hover:text-gold transition-colors">
                      {partner.prefix} {partner.name}
                    </h3>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-6 sm:p-8 space-y-6">
                  {/* Bio */}
                  <p className="text-sm text-ivory/80 leading-relaxed font-light">
                    {partner.bio}
                  </p>

                  {/* Specializations */}
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold/90 block mb-3">
                      Key Practice Areas
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {partner.specializations.map((spec) => (
                        <div
                          key={spec}
                          className="flex items-center gap-2 text-xs text-ivory/70"
                        >
                          <Check className="w-3 h-3 text-gold shrink-0" />
                          <span>{spec}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer / Link */}
              <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-2 border-t border-white/5 flex items-center justify-between">
                <Link
                  href={`/partners#${partner.id}`}
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-gold hover:text-white transition-colors"
                >
                  <span>View Full Profile</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

                <Link
                  href="/contact"
                  className="text-xs text-ivory/60 hover:text-ivory inline-flex items-center gap-1 transition-colors"
                >
                  <span>Consult</span>
                  <ArrowUpRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom prompt */}
        <div className="text-center mt-12">
          <Link
            href="/partners"
            className="inline-flex items-center gap-2 text-sm text-ivory/80 hover:text-gold transition-colors font-medium"
          >
            <span>Learn more about our team&apos;s credentials and philosophy</span>
            <ArrowRight className="w-4 h-4 text-gold" />
          </Link>
        </div>

      </div>
    </section>
  );
}
