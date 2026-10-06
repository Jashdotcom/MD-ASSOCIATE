import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { firmData } from "@/data/firm";

export const metadata = {
  title: "About Us | Mehta & Shah Chartered Accountants",
  description: "Learn about Mehta & Shah Chartered Accountants, our founding philosophy, integrity, and client commitment.",
};

export default function AboutPage() {
  return (
    <div className="py-20 sm:py-28 bg-ivory">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-mutedText hover:text-navy transition-colors"
        >
          <ArrowLeft className="w-4 h-4 text-gold" />
          <span>Back to Home</span>
        </Link>

        <div className="space-y-4">
          <span className="text-xs font-semibold uppercase tracking-[0.24em] text-gold block">
            ABOUT OUR FIRM
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-navy">
            Built on Trust. Driven by Expertise.
          </h1>
        </div>

        <p className="text-lg text-charcoal/80 leading-relaxed font-light">
          {firmData.extendedDescription}
        </p>

        <div className="p-8 rounded bg-beige/50 border border-borderLight space-y-4">
          <h2 className="font-serif text-2xl font-semibold text-navy">
            Practice Values & Integrity
          </h2>
          <p className="text-sm text-charcoal/70 leading-relaxed">
            At Mehta & Shah, we place technical accuracy and transparency above all. Our partners lead each client engagement with dedicated oversight and tailored solutions.
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-gold transition-colors"
            >
              <span>Get in touch with our partners</span>
              <ArrowRight className="w-4 h-4 text-gold" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
