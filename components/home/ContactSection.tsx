import React from "react";
import { Phone, MapPin } from "lucide-react";
import { companyData } from "@/data/company";
import ContactForm from "@/components/contact/ContactForm";

export default function ContactSection() {
  return (
    <section id="contact-form" className="py-6 md:py-24 bg-ice">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-10 lg:gap-12 items-start">
          {/* Left: Direct Partner Contact Details */}
          <div className="lg:col-span-5 space-y-3 md:space-y-6">
            <div className="space-y-1.5 md:space-y-3">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-dark block">
                Contact Us
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-semibold text-navy leading-tight">
                Talk Directly With Our Team
              </h2>
              <p className="text-xs sm:text-sm md:text-base text-charcoal/85 leading-relaxed">
                Reach out by phone or submit your details through the inquiry form to discuss accounting, payroll, statutory compliance, or specialized financial operations for your business.
              </p>
            </div>

            <div className="space-y-2 md:space-y-4">
              {companyData.partnerContacts.map((contact) => (
                <div
                  key={contact.name}
                  className="p-3 md:p-5 rounded-md bg-white border border-borderLight shadow-sm flex items-center justify-between gap-3 md:gap-4"
                >
                  <div>
                    <span className="text-[10px] md:text-[11px] font-semibold uppercase tracking-wider text-brand-dark block">
                      {contact.role}
                    </span>
                    <h3 className="font-serif text-base md:text-xl font-semibold text-navy mt-0.5">
                      {contact.name}
                    </h3>
                    <a
                      href={contact.phoneHref}
                      className="inline-flex items-center gap-1.5 md:gap-2 text-xs sm:text-sm font-semibold text-navy hover:text-brand-dark transition-colors mt-0.5 md:mt-1.5 tabular-nums"
                    >
                      <Phone className="w-3.5 h-3.5 md:w-4 md:h-4 text-brand-dark shrink-0" />
                      <span>{contact.phone}</span>
                    </a>
                  </div>

                  <a
                    href={contact.phoneHref}
                    className="px-3.5 md:px-4 py-2 rounded bg-brand text-white text-xs font-semibold hover:bg-brand-hover transition-colors shrink-0"
                  >
                    Call Now
                  </a>
                </div>
              ))}

              <div className="p-3 md:p-5 rounded-md bg-white border border-borderLight shadow-sm flex items-start gap-2.5 md:gap-3.5">
                <div className="w-9 h-9 rounded bg-ice border border-borderLight flex items-center justify-center text-brand-dark shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </div>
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
          </div>

          {/* Right: Inquiry Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
