"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { usePathname, useRouter } from "next/navigation";
import { Menu, Phone, ChevronDown, ArrowUpRight } from "lucide-react";
import { companyData } from "@/data/company";
import { mainNavLinks } from "@/data/navigation";
import { services } from "@/data/services";
import BrandLogo from "@/components/ui/BrandLogo";

const MobileMenu = dynamic(() => import("./MobileMenu"), {
  ssr: false,
});

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileMenuMounted, setMobileMenuMounted] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const servicesPrefetchedRef = useRef(false);
  const pathname = usePathname();
  const router = useRouter();

  const prefetchServiceRoutes = useCallback(() => {
    if (servicesPrefetchedRef.current) return;
    servicesPrefetchedRef.current = true;
    for (const service of services) {
      router.prefetch(`/services/${service.slug}`);
    }
  }, [router]);

  const ensureMobileMenuLoaded = useCallback(() => {
    if (!mobileMenuMounted) {
      setMobileMenuMounted(true);
    }
  }, [mobileMenuMounted]);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 24;
      setIsScrolled((prev) => (prev === scrolled ? prev : scrolled));
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setServicesOpen(false);
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!servicesOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [servicesOpen]);

  return (
    <>
      {/* Section 1: Slim Top Contact Bar */}
      <div className="bg-navy text-white border-b border-brand/40">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-1 md:py-2 flex flex-col sm:flex-row items-center justify-between gap-0.5 md:gap-2 text-[10px] md:text-xs">
          <div className="flex items-center gap-2.5 text-white/95">
            <span className="font-semibold tracking-wider text-brand-light uppercase">
              {companyData.name}
            </span>
            <span className="hidden md:inline text-white/30" aria-hidden="true">
              |
            </span>
            <span className="hidden md:inline text-white/80">
              {companyData.tagline}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-0.5 md:gap-x-5 md:gap-y-1">
            {companyData.partnerContacts.map((contact) => (
              <a
                key={contact.name}
                href={contact.phoneHref}
                className="inline-flex items-center gap-1 md:gap-1.5 text-white/90 hover:text-brand-light transition-colors py-0.5 md:py-0"
              >
                <Phone className="w-3 h-3 text-brand-light shrink-0" />
                <span className="font-medium">{contact.name}:</span>
                <span className="tabular-nums">{contact.phone}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation Header */}
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md border-b border-borderLight shadow-[0_4px_20px_-4px_rgba(52,44,88,0.1)] py-1.5 md:py-3"
            : "bg-white border-b border-borderLight py-2 md:py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            {/* Brand Logo */}
            <BrandLogo variant="light" />

            {/* Desktop Navigation */}
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-1"
            >
              {mainNavLinks.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);

                if (link.hasDropdown) {
                  return (
                    <div
                      key={link.name}
                      ref={dropdownRef}
                      className="relative"
                      onMouseEnter={() => {
                        prefetchServiceRoutes();
                        setServicesOpen(true);
                      }}
                      onMouseLeave={() => setServicesOpen(false)}
                      onFocus={prefetchServiceRoutes}
                    >
                      <div className="flex items-center">
                        <Link
                          href={link.href}
                          prefetch={true}
                          className={`relative inline-flex items-center gap-1 px-3 py-2 text-sm font-medium transition-colors rounded-sm ${
                            isActive
                              ? "text-brand-dark font-semibold"
                              : "text-navy hover:text-brand-dark hover:bg-ice"
                          }`}
                        >
                          <span>{link.name}</span>
                          {isActive && (
                            <span className="absolute bottom-0.5 left-3 right-3 h-[2px] bg-brand rounded-full" />
                          )}
                        </Link>
                        <button
                          type="button"
                          onClick={() => {
                            prefetchServiceRoutes();
                            setServicesOpen((prev) => !prev);
                          }}
                          aria-expanded={servicesOpen}
                          aria-label="Toggle Our Services submenu"
                          className="p-1 text-navy/80 hover:text-brand-dark rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                        >
                          <ChevronDown
                            className={`w-3.5 h-3.5 transition-transform duration-200 ${
                              servicesOpen ? "rotate-180 text-brand" : ""
                            }`}
                          />
                        </button>
                      </div>

                      {servicesOpen && (
                        <div className="absolute left-0 top-full pt-2 w-80 z-50">
                          <div className="bg-white rounded-md border border-borderLight shadow-xl p-2 space-y-1">
                            {services.map((service) => (
                              <Link
                                key={service.id}
                                href={`/services/${service.slug}`}
                                prefetch={true}
                                onClick={() => setServicesOpen(false)}
                                className="block px-3.5 py-2.5 rounded hover:bg-ice transition-colors group"
                              >
                                <span className="block text-sm font-semibold text-navy group-hover:text-brand-dark transition-colors">
                                  {service.name}
                                </span>
                                <span className="block text-xs text-mutedText line-clamp-1 mt-0.5">
                                  {service.shortDescription}
                                </span>
                              </Link>
                            ))}
                            <div className="pt-1 mt-1 border-t border-borderLight">
                              <Link
                                href="/services"
                                prefetch={true}
                                onClick={() => setServicesOpen(false)}
                                className="flex items-center justify-between px-3.5 py-2 rounded text-xs font-semibold uppercase tracking-wider text-navy hover:bg-navy hover:text-white transition-colors"
                              >
                                <span>View All Services</span>
                                <ArrowUpRight className="w-3.5 h-3.5 text-brand" />
                              </Link>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    prefetch={true}
                    className={`relative px-3 py-2 text-sm font-medium transition-colors rounded-sm whitespace-nowrap ${
                      isActive
                        ? "text-brand-dark font-semibold"
                        : "text-navy hover:text-brand-dark hover:bg-ice"
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <span className="absolute bottom-0.5 left-3 right-3 h-[2px] bg-brand rounded-full" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right: Mobile Toggle */}
            <button
              type="button"
              onMouseEnter={ensureMobileMenuLoaded}
              onFocus={ensureMobileMenuLoaded}
              onTouchStart={ensureMobileMenuLoaded}
              onClick={() => {
                ensureMobileMenuLoaded();
                setMobileMenuOpen(true);
              }}
              className="lg:hidden p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center text-navy hover:bg-ice rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {mobileMenuMounted && (
        <MobileMenu
          isOpen={mobileMenuOpen}
          onClose={() => setMobileMenuOpen(false)}
        />
      )}
    </>
  );
}
