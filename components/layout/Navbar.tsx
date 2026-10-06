"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ArrowUpRight } from "lucide-react";
import { firmData } from "@/data/firm";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? "bg-ivory/95 backdrop-blur-md border-b border-borderLight shadow-[0_4px_20px_-4px_rgba(16,33,43,0.05)] py-3.5"
            : "bg-ivory/90 backdrop-blur-sm border-b border-borderLight/80 py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Left: Brand Monogram & Name */}
            <Link
              href="/"
              className="flex items-center gap-3.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded"
              aria-label="Mehta & Shah Chartered Accountants Home"
            >
              <div className="relative w-10 h-10 rounded bg-navy flex items-center justify-center border border-gold/40 shadow-sm transition-transform duration-300 group-hover:scale-105">
                <span className="font-serif text-gold text-base font-semibold tracking-wider">
                  MS
                </span>
                <span className="absolute -bottom-1 -right-1 w-2 h-2 rounded-full bg-gold"></span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-navy leading-none group-hover:text-gold transition-colors">
                  Mehta & Shah
                </span>
                <span className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.22em] text-mutedText mt-1">
                  Chartered Accountants
                </span>
              </div>
            </Link>

            {/* Center: Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1 lg:gap-2">
              {firmData.navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`relative px-3.5 py-2 text-sm font-medium transition-colors rounded-sm ${
                      isActive
                        ? "text-navy font-semibold"
                        : "text-charcoal/80 hover:text-navy hover:bg-beige/50"
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <span className="absolute bottom-0.5 left-3.5 right-3.5 h-[2px] bg-gold rounded-full" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right: CTA & Mobile Toggle */}
            <div className="flex items-center gap-3">
              <Link
                href="/contact"
                className="hidden sm:inline-flex items-center gap-1.5 px-4 lg:px-5 py-2.5 rounded text-xs lg:text-sm font-medium tracking-wide bg-navy text-ivory hover:bg-charcoal transition-all duration-200 border border-navy shadow-sm group"
              >
                <span>Book a Consultation</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-gold group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>

              {/* Mobile menu trigger */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="md:hidden p-2 text-navy hover:text-charcoal hover:bg-beige rounded focus:outline-none focus:ring-2 focus:ring-gold"
                aria-label="Open navigation menu"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </>
  );
}
