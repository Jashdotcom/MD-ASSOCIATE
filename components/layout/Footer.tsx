import React from "react";
import Link from "next/link";
import { Phone, MapPin, ArrowUpRight } from "lucide-react";
import { companyData } from "@/data/company";
import { mainNavLinks } from "@/data/navigation";
import { services } from "@/data/services";
import BrandLogo from "@/components/ui/BrandLogo";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white/85 border-t-4 border-brand pt-7 pb-5 md:pt-16 md:pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-12 gap-x-4 gap-y-5 md:gap-10 lg:gap-8 pb-6 md:pb-12 border-b border-white/15">
          {/* Column 1: Company */}
          <div className="col-span-2 md:col-span-1 lg:col-span-4 space-y-3 md:space-y-4">
            <BrandLogo variant="dark" />
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed sm:leading-relaxed max-w-sm">
              {companyData.introduction}
            </p>
            <p className="text-xs font-medium tracking-wider uppercase text-brand-light pt-1">
              {companyData.tagline}
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="col-span-1 lg:col-span-2 space-y-3 md:space-y-4">
            <h3 className="font-serif text-base md:text-lg text-white font-semibold tracking-wide">
              Quick Links
            </h3>
            <ul className="space-y-2 md:space-y-2.5 text-xs sm:text-sm">
              {mainNavLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-white/80 hover:text-brand-light transition-colors inline-block py-0.5 md:py-0"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div className="col-span-1 lg:col-span-3 space-y-3 md:space-y-4">
            <h3 className="font-serif text-base md:text-lg text-white font-semibold tracking-wide">
              Our Services
            </h3>
            <ul className="space-y-2 md:space-y-2.5 text-xs sm:text-sm">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-white/80 hover:text-brand-light transition-colors inline-block py-0.5 md:py-0"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className="col-span-2 md:col-span-1 lg:col-span-3 space-y-3 md:space-y-4">
            <h3 className="font-serif text-base md:text-lg text-white font-semibold tracking-wide">
              Contact
            </h3>
            <div className="space-y-2 md:space-y-3 text-xs sm:text-sm text-white/85">
              <div className="grid grid-cols-1 min-[360px]:grid-cols-2 md:grid-cols-1 gap-2 md:gap-3">
                {companyData.partnerContacts.map((contact) => (
                  <div
                    key={contact.name}
                    className="p-2.5 md:p-3 rounded bg-white/5 border border-white/15 space-y-1"
                  >
                    <p className="text-[11px] md:text-xs uppercase tracking-wider text-brand-light font-semibold">
                      {contact.name}
                    </p>
                    <a
                      href={contact.phoneHref}
                      className="inline-flex items-center gap-1.5 md:gap-2 text-white hover:text-brand-light transition-colors tabular-nums"
                    >
                      <Phone className="w-3.5 h-3.5 text-brand-light shrink-0" />
                      <span>{contact.phone}</span>
                    </a>
                  </div>
                ))}
              </div>

              <div className="p-2.5 md:p-3 rounded bg-white/5 border border-white/15 space-y-1 md:space-y-1.5">
                <p className="text-xs uppercase tracking-wider text-brand-light font-semibold">
                  Office Address
                </p>
                <div className="flex items-start gap-2 text-xs sm:text-sm text-white/85 leading-relaxed">
                  <MapPin className="w-3.5 h-3.5 text-brand-light shrink-0 mt-1" />
                  <address className="not-italic">
                    {companyData.officeAddress.lines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold text-brand-light hover:text-white transition-colors"
                >
                  <span>Send an Inquiry</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal */}
        <div className="pt-6 md:pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 md:gap-4 text-xs text-white/65 text-center sm:text-left">
          <p>&copy; {currentYear} {companyData.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link
              href="/privacy-policy"
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <span className="text-white/25" aria-hidden="true">
              |
            </span>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <span className="text-white/25" aria-hidden="true">
              |
            </span>
            <Link
              href="/disclaimer"
              className="hover:text-white transition-colors"
            >
              Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
