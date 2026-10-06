import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, ArrowUpRight, Instagram, Linkedin, MessageSquare } from "lucide-react";
import { firmData } from "@/data/firm";
import { services } from "@/data/services";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy text-ivory/80 border-t border-borderDark pt-16 sm:pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-white/10">
          {/* Column 1: Brand & Bio (4 cols) */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              href="/"
              className="inline-flex items-center gap-3.5 group"
              aria-label="Mehta & Shah Chartered Accountants Home"
            >
              <div className="w-10 h-10 rounded bg-charcoal flex items-center justify-center border border-gold/40 shadow-sm text-gold font-serif text-base font-semibold tracking-wider">
                MS
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-bold tracking-tight text-white group-hover:text-gold transition-colors">
                  Mehta & Shah
                </span>
                <span className="text-[10px] uppercase font-medium tracking-[0.22em] text-ivory/60 mt-0.5">
                  Chartered Accountants
                </span>
              </div>
            </Link>

            <p className="text-sm text-ivory/70 leading-relaxed max-w-sm">
              {firmData.description}
            </p>

            <div className="pt-2">
              <span className="text-xs uppercase tracking-[0.18em] text-gold font-medium block mb-3">
                Connect With Us
              </span>
              <div className="flex items-center gap-3">
                <a
                  href={firmData.socials.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded bg-white/5 border border-white/10 flex items-center justify-center text-ivory/80 hover:text-white hover:bg-gold hover:border-gold transition-all duration-200"
                  aria-label="LinkedIn profile"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={firmData.socials.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded bg-white/5 border border-white/10 flex items-center justify-center text-ivory/80 hover:text-white hover:bg-gold hover:border-gold transition-all duration-200"
                  aria-label="Instagram profile"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href={firmData.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded bg-white/5 border border-white/10 flex items-center justify-center text-ivory/80 hover:text-white hover:bg-[#25D366] hover:border-[#25D366] transition-all duration-200"
                  aria-label="WhatsApp chat"
                >
                  <MessageSquare className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-serif text-base text-white font-medium tracking-wide">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {firmData.navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-ivory/70 hover:text-gold transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-serif text-base text-white font-medium tracking-wide">
              Practice Areas
            </h3>
            <ul className="space-y-2.5 text-sm">
              {services.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="text-ivory/70 hover:text-gold transition-colors truncate block"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-serif text-base text-white font-medium tracking-wide">
              Office Location
            </h3>
            <div className="space-y-3.5 text-sm text-ivory/70">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-1" />
                <span>{firmData.contact.address.full}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <a
                  href={`tel:${firmData.contact.phoneRaw}`}
                  className="hover:text-gold transition-colors"
                >
                  {firmData.contact.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-gold shrink-0" />
                <a
                  href={`mailto:${firmData.contact.email}`}
                  className="hover:text-gold transition-colors"
                >
                  {firmData.contact.email}
                </a>
              </div>
              <div className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold text-gold hover:text-white transition-colors"
                >
                  <span>Request Meeting</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Regulatory Disclaimer & Legal */}
        <div className="pt-8 space-y-4">
          <p className="text-xs text-ivory/50 leading-relaxed max-w-4xl text-balance">
            <strong className="text-ivory/70 font-normal">ICAI Compliance Note:</strong> In accordance with the guidelines prescribed by the Institute of Chartered Accountants of India (ICAI), this website is intended solely for general informational purposes and not for solicitation, advertisement, or personal inducement.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/5 text-xs text-ivory/50">
            <div>
              &copy; {currentYear} Mehta & Shah Chartered Accountants. All rights reserved.
            </div>
            <div className="flex items-center gap-6">
              <Link href="/privacy-policy" className="hover:text-ivory/80 transition-colors">
                Privacy Policy
              </Link>
              <span className="text-white/20">|</span>
              <Link href="/terms" className="hover:text-ivory/80 transition-colors">
                Terms of Service
              </Link>
              <span className="text-white/20">|</span>
              <Link href="/disclaimer" className="hover:text-ivory/80 transition-colors">
                ICAI Disclaimer
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
