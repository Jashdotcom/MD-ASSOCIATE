import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Award, Check } from "lucide-react";
import { partners } from "@/data/partners";

export const metadata = {
  title: "Partners | Mehta & Shah Chartered Accountants",
  description: "Meet our founding partners CA Arjun Mehta and CA Riya Shah.",
};

export default function PartnersPage() {
  return (
    <div className="py-20 sm:py-28 bg-ivory">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-mutedText hover:text-navy transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4 text-gold" />
            <span>Back to Home</span>
          </Link>

          <span className="text-xs font-semibold uppercase tracking-[0.24em] text-gold block mb-2">
            LEADERSHIP
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-navy mb-4">
            Founding Partners
          </h1>
          <p className="text-base sm:text-lg text-charcoal/80 max-w-2xl font-light">
            Experienced Chartered Accountants committed to integrity, technical scrutiny, and actionable commercial advice.
          </p>
        </div>

        <div className="space-y-12">
          {partners.map((partner) => (
            <div
              key={partner.id}
              id={partner.id}
              className="grid grid-cols-1 md:grid-cols-12 gap-8 p-8 sm:p-10 rounded bg-beige/30 border border-borderLight items-start"
            >
              <div className="md:col-span-5 relative aspect-[4/5] rounded overflow-hidden bg-navy shadow">
                <Image
                  src={partner.image}
                  alt={partner.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover object-top"
                />
              </div>

              <div className="md:col-span-7 space-y-4">
                <div>
                  <span className="text-xs uppercase tracking-[0.2em] text-gold font-semibold block">
                    {partner.qualification} • {partner.experience}
                  </span>
                  <h2 className="font-serif text-3xl font-semibold text-navy mt-1">
                    {partner.prefix} {partner.name}
                  </h2>
                  <p className="text-xs font-medium uppercase tracking-wider text-mutedText mt-0.5">
                    {partner.title}
                  </p>
                </div>

                <p className="text-sm text-charcoal/80 leading-relaxed font-light">
                  {partner.bio}
                </p>

                {partner.detailedBio && (
                  <div className="space-y-2 text-xs text-charcoal/70 leading-relaxed">
                    {partner.detailedBio.map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>
                )}

                <div className="pt-2">
                  <span className="text-xs uppercase tracking-wider font-semibold text-navy block mb-2">
                    Core Specializations
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {partner.specializations.map((spec) => (
                      <div key={spec} className="flex items-center gap-2 text-xs text-charcoal/80">
                        <Check className="w-3.5 h-3.5 text-gold shrink-0" />
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-navy hover:text-gold transition-colors"
                  >
                    <span>Schedule Consultation with {partner.prefix} {partner.name}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-gold" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
