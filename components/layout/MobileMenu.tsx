"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { X, Phone, Mail, MapPin, ArrowRight, MessageSquare } from "lucide-react";
import { firmData } from "@/data/firm";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const pathname = usePathname();

  // Close menu on route change or escape key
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
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-navy/60 backdrop-blur-sm md:hidden"
            aria-hidden="true"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-ivory border-l border-borderLight shadow-2xl flex flex-col justify-between p-6 md:hidden overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation Menu"
          >
            {/* Header */}
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-borderLight">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded bg-navy flex items-center justify-center border border-gold/40 text-gold font-serif text-sm font-semibold tracking-wider shadow-sm">
                    MS
                  </div>
                  <div>
                    <span className="block font-serif text-base font-semibold text-navy tracking-tight leading-tight">
                      Mehta & Shah
                    </span>
                    <span className="block text-[10px] uppercase font-medium tracking-[0.2em] text-mutedText">
                      Chartered Accountants
                    </span>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 text-charcoal hover:text-navy hover:bg-beige/60 rounded-full transition-colors"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="py-6 space-y-1">
                {firmData.navLinks.map((link, index) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={onClose}
                      className={`group flex items-center justify-between py-3 px-3 rounded text-base font-medium transition-all ${
                        isActive
                          ? "text-navy bg-beige/70 font-semibold border-l-2 border-gold pl-4"
                          : "text-charcoal hover:text-navy hover:bg-beige/40"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="text-xs font-mono text-gold/70">0{index + 1}.</span>
                        <span>{link.name}</span>
                      </span>
                      <ArrowRight
                        className={`w-4 h-4 transition-transform group-hover:translate-x-1 ${
                          isActive ? "text-gold" : "text-mutedText/40"
                        }`}
                      />
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Quick Actions & Contact Info */}
            <div className="pt-6 border-t border-borderLight space-y-5">
              <Link
                href="/contact"
                onClick={onClose}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded bg-navy text-ivory text-sm font-medium hover:bg-navy-800 transition-colors shadow-sm"
              >
                <span>Book a Consultation</span>
                <ArrowRight className="w-4 h-4 text-gold" />
              </Link>

              <div className="space-y-2.5 text-xs text-mutedText">
                <a
                  href={`tel:${firmData.contact.phoneRaw}`}
                  className="flex items-center gap-2.5 hover:text-navy transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-gold shrink-0" />
                  <span>{firmData.contact.phone}</span>
                </a>
                <a
                  href={`mailto:${firmData.contact.email}`}
                  className="flex items-center gap-2.5 hover:text-navy transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-gold shrink-0" />
                  <span>{firmData.contact.email}</span>
                </a>
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5" />
                  <span>Andheri East, Mumbai, Maharashtra</span>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={firmData.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs text-navy font-medium hover:text-gold transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>Direct WhatsApp Inquiries</span>
                </a>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
