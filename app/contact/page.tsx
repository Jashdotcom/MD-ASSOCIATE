import React from "react";
import type { Metadata } from "next";
import { Phone, MapPin } from "lucide-react";
import { companyData } from "@/data/company";
import ContactForm from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact MD & ASSOCIATE. Reach Mitesh Lad (+91 75069 75815) or Divya Mistry (+91 88791 21125) for accounting, payroll, and compliance support.",
};

export default function ContactPage() {
  return (
    <div className="bg-ice">
      <section className="py-6 md:py-20 bg-white border-b border-borderLight">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 md:space-y-6">
          <div className="max-w-3xl space-y-2 md:space-y-4">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-dark block">
              Contact Us
            </span>
            <h1 className="font-serif text-2xl sm:text-3xl md:text-5xl font-semibold text-navy leading-tight">
              Get in Touch With MD &amp; ASSOCIATE
            </h1>
            <p className="text-xs sm:text-base md:text-lg text-charcoal/85 leading-relaxed">
              Tell us about your business requirements. Our team will help you understand the accounting and financial support you may need.
            </p>
          </div>
        </div>
      </section>

      <section className="py-6 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-10 lg:gap-12 items-start">
          {/* Left: Partner Contacts */}
          <div className="lg:col-span-5 space-y-3 md:space-y-6">
            <div className="bg-white rounded-md p-3.5 md:p-7 border border-borderLight shadow-sm space-y-3 md:space-y-5">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-dark block">
                  {companyData.name}
                </span>
                <h2 className="font-serif text-xl sm:text-2xl md:text-3xl font-semibold text-navy mt-0.5 md:mt-1">
                  Partner Contact Details
                </h2>
                <p className="text-xs sm:text-sm text-charcoal/80 mt-1 md:mt-2 leading-relaxed sm:leading-relaxed">
                  Click either number below to call directly from your phone or calling application.
                </p>
              </div>

              <div className="grid grid-cols-1 min-[360px]:grid-cols-2 md:grid-cols-1 gap-2.5 md:gap-3.5">
                {companyData.partnerContacts.map((contact) => (
                  <div
                    key={contact.name}
                    className="p-3 md:p-4 rounded bg-ice-light border border-borderLight space-y-1 md:space-y-1.5"
                  >
                    <span className="text-[10px] md:text-[11px] font-semibold uppercase tracking-wider text-brand-dark block">
                      {contact.role}
                    </span>
                    <h3 className="font-serif text-base md:text-xl font-semibold text-navy">
                      {contact.name}
                    </h3>
                    <a
                      href={contact.phoneHref}
                      className="inline-flex items-center gap-1.5 md:gap-2 py-0.5 md:py-0 text-xs sm:text-sm font-semibold text-navy hover:text-brand-dark transition-colors tabular-nums"
                    >
                      <Phone className="w-3.5 h-3.5 md:w-4 md:h-4 text-brand-dark shrink-0" />
                      <span>{contact.phone}</span>
                    </a>
                  </div>
                ))}
              </div>

              {/* Office Address */}
              <div className="pt-3 md:pt-4 border-t border-borderLight">
                <div className="p-3.5 md:p-4 rounded bg-ice-light border border-borderLight flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-brand-dark shrink-0 mt-1" />
                  <div className="space-y-1">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-dark block">
                      Office Address
                    </span>
                    <address className="not-italic text-sm text-navy font-medium leading-relaxed">
                      {companyData.officeAddress.lines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                  </div>
                </div>
              </div>

              {/* Render optional confirmed contact details automatically when added in data/company.ts */}
              {(companyData.optionalContact.email ||
                companyData.optionalContact.workingHours) && (
                <div className="pt-4 border-t border-borderLight space-y-2 text-sm text-charcoal">
                  {companyData.optionalContact.email && (
                    <p>
                      <strong className="text-navy">Email:</strong>{" "}
                      <a
                        href={`mailto:${companyData.optionalContact.email}`}
                        className="hover:text-brand-dark underline"
                      >
                        {companyData.optionalContact.email}
                      </a>
                    </p>
                  )}
                  {companyData.optionalContact.workingHours && (
                    <p>
                      <strong className="text-navy">Hours:</strong>{" "}
                      {companyData.optionalContact.workingHours}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
