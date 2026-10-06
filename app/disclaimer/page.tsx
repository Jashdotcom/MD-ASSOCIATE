import React from "react";
import Link from "next/link";
import { ArrowLeft, ShieldAlert } from "lucide-react";
import { firmData } from "@/data/firm";

export const metadata = {
  title: "ICAI Disclaimer | Mehta & Shah Chartered Accountants",
  description: "ICAI regulatory disclaimer for Mehta & Shah Chartered Accountants website.",
};

export default function DisclaimerPage() {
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
            REGULATORY NOTICE
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-navy">
            ICAI Regulatory Disclaimer
          </h1>
          <p className="text-xs text-mutedText">Compliance with ICAI Guidelines</p>
        </div>

        <div className="p-6 rounded bg-beige/50 border border-borderLight flex items-start gap-4">
          <ShieldAlert className="w-6 h-6 text-gold shrink-0 mt-1" />
          <p className="text-sm text-charcoal/80 leading-relaxed">
            In accordance with the guidelines and Code of Ethics prescribed by the Institute of Chartered Accountants of India (ICAI), Chartered Accountants are prohibited from soliciting work or advertising their professional services.
          </p>
        </div>

        <div className="space-y-6 text-sm text-charcoal/80 leading-relaxed font-light">
          <h2 className="font-serif text-2xl font-semibold text-navy pt-2">
            Purpose of this Website
          </h2>
          <p>
            This website has been developed solely to provide basic, objective information about the profile, practice areas, and contact details of Mehta & Shah Chartered Accountants upon the voluntary request of the viewer.
          </p>

          <h2 className="font-serif text-2xl font-semibold text-navy pt-2">
            No Solicitation or Advisory
          </h2>
          <p>
            By accessing this site, the user acknowledges that there has been no advertisement, personal communication, solicitation, invitation, or inducement of any sort whatsoever by or on behalf of Mehta & Shah or its partners. The information on this website does not constitute formal legal, accounting, tax, or financial counsel.
          </p>

          <div className="pt-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded bg-navy text-ivory text-xs font-semibold uppercase tracking-wider hover:bg-charcoal transition-colors"
            >
              <span>Accept & Continue to Home</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
