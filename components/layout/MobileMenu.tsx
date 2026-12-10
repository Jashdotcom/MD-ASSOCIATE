"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { X, Phone, ArrowRight, ChevronDown } from "lucide-react";
import { companyData } from "@/data/company";
import { mainNavLinks } from "@/data/navigation";
import { services } from "@/data/services";
import BrandLogo from "@/components/ui/BrandLogo";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const pathname = usePathname();
  const [servicesExpanded, setServicesExpanded] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-navy/60 backdrop-blur-sm lg:hidden"
            aria-hidden="true"
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-white border-l border-borderLight shadow-2xl flex flex-col justify-between p-4 sm:p-6 lg:hidden overflow-y-auto overflow-x-hidden overscroll-contain"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation Menu"
          >
            <div>
              {/* Drawer Header */}
              <div className="flex items-center justify-between pb-3.5 sm:pb-5 border-b border-borderLight">
                <BrandLogo size="sm" showSubtitle={false} />
                <button
                  type="button"
                  onClick={onClose}
                  className="p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center text-navy hover:text-brand-dark hover:bg-ice rounded-full transition-colors"
                  aria-label="Close navigation menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Links */}
              <nav aria-label="Mobile Navigation" className="py-3 sm:py-5 space-y-0.5 sm:space-y-1">
                {mainNavLinks.map((link, index) => {
                  const isActive =
                    link.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(link.href);

                  if (link.hasDropdown) {
                    return (
                      <div key={link.name} className="space-y-1">
                        <div className="flex items-center justify-between rounded hover:bg-ice">
                          <Link
                            href={link.href}
                            onClick={onClose}
                            className={`flex-1 flex items-center gap-3 py-3 px-3 text-base font-medium transition-colors ${
                              isActive
                                ? "text-brand-dark font-semibold"
                                : "text-navy hover:text-brand-dark"
                            }`}
                          >
                            <span className="text-xs font-mono text-brand-dark">
                              0{index + 1}.
                            </span>
                            <span>{link.name}</span>
                          </Link>
                          <button
                            type="button"
                            onClick={() =>
                              setServicesExpanded((prev) => !prev)
                            }
                            aria-expanded={servicesExpanded}
                            aria-label="Toggle services list"
                            className="p-3 text-navy hover:text-brand-dark"
                          >
                            <ChevronDown
                              className={`w-4 h-4 transition-transform ${
                                servicesExpanded ? "rotate-180 text-brand" : ""
                              }`}
                            />
                          </button>
                        </div>

                        {servicesExpanded && (
                          <div className="ml-6 pl-3 border-l-2 border-brand/40 space-y-1 pb-2">
                            {services.map((service) => (
                              <Link
                                key={service.id}
                                href={`/services/${service.slug}`}
                                onClick={onClose}
                                className="block py-2 px-2 text-sm text-charcoal hover:text-brand-dark hover:bg-ice rounded transition-colors"
                              >
                                {service.name}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  }

                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={onClose}
                      className={`group flex items-center justify-between py-3 px-3 rounded text-base font-medium transition-all ${
                        isActive
                          ? "text-brand-dark bg-ice font-semibold border-l-2 border-brand pl-4"
                          : "text-navy hover:text-brand-dark hover:bg-ice"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="text-xs font-mono text-brand-dark">
                          0{index + 1}.
                        </span>
                        <span>{link.name}</span>
                      </span>
                      <ArrowRight
                        className={`w-4 h-4 transition-transform group-hover:translate-x-1 ${
                          isActive ? "text-brand" : "text-mutedText/40"
                        }`}
                      />
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Bottom Direct Partner Contacts */}
            <div className="pt-3.5 sm:pt-5 border-t border-borderLight">
              <div className="space-y-2 text-xs text-charcoal">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-mutedText">
                  Direct Partner Contacts
                </p>
                {companyData.partnerContacts.map((contact) => (
                  <a
                    key={contact.name}
                    href={contact.phoneHref}
                    className="flex items-center justify-between py-2.5 px-3 rounded bg-ice border border-borderLight hover:border-brand transition-colors"
                  >
                    <span className="flex items-center gap-2 font-medium text-navy">
                      <Phone className="w-3.5 h-3.5 text-brand-dark shrink-0" />
                      <span>{contact.name}</span>
                    </span>
                    <span className="tabular-nums text-charcoal">
                      {contact.phone}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
