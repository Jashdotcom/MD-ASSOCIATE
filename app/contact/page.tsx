"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Phone, Mail, MapPin, MessageSquare, Clock, Send, CheckCircle2 } from "lucide-react";
import { firmData } from "@/data/firm";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "Taxation Advisory",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Front-end only demonstration as requested
    setSubmitted(true);
  };

  return (
    <div className="py-20 sm:py-28 bg-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-mutedText hover:text-navy transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4 text-gold" />
            <span>Back to Home</span>
          </Link>

          <span className="text-xs font-semibold uppercase tracking-[0.24em] text-gold block mb-2">
            ENGAGE WITH US
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-navy mb-4">
            Book a Consultation
          </h1>
          <p className="text-base sm:text-lg text-charcoal/80 max-w-2xl font-light">
            Connect directly with our founding partners to discuss your taxation, audit, or business advisory needs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Contact Info (5 cols) */}
          <div className="lg:col-span-5 space-y-8 bg-beige/40 p-8 sm:p-10 rounded border border-borderLight">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-navy mb-4">
                Office Information
              </h2>
              <p className="text-sm text-charcoal/70 leading-relaxed font-light">
                Our practice is situated in Andheri East, Mumbai, easily accessible for scheduled in-person consultations.
              </p>
            </div>

            <div className="space-y-5 text-sm text-charcoal/80">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-navy font-semibold text-xs uppercase tracking-wider mb-1">
                    Mumbai Office
                  </strong>
                  <span>{firmData.contact.address.full}</span>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-navy font-semibold text-xs uppercase tracking-wider mb-1">
                    Direct Line
                  </strong>
                  <a href={`tel:${firmData.contact.phoneRaw}`} className="hover:text-gold transition-colors">
                    {firmData.contact.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-navy font-semibold text-xs uppercase tracking-wider mb-1">
                    Email Correspondence
                  </strong>
                  <a href={`mailto:${firmData.contact.email}`} className="hover:text-gold transition-colors">
                    {firmData.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-navy font-semibold text-xs uppercase tracking-wider mb-1">
                    Working Hours
                  </strong>
                  <span>{firmData.contact.workingHours}</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-borderLight">
              <a
                href={firmData.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded bg-[#25D366]/10 text-[#128C7E] hover:bg-[#25D366]/20 font-medium text-xs uppercase tracking-wider transition-colors border border-[#25D366]/30"
              >
                <MessageSquare className="w-4 h-4 text-[#25D366]" />
                <span>Message via WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right: Consultation Form (7 cols) */}
          <div className="lg:col-span-7 bg-ivory p-8 sm:p-10 rounded border border-borderLight shadow-sm">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-beige border border-gold flex items-center justify-center text-gold mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-2xl font-semibold text-navy">
                  Inquiry Received
                </h3>
                <p className="text-sm text-charcoal/70 max-w-md mx-auto leading-relaxed">
                  Thank you for reaching out to Mehta & Shah. One of our partners will review your requirements and respond within 24 business hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 text-xs font-semibold uppercase tracking-wider text-gold hover:underline"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-navy mb-1">
                    Request an Initial Discussion
                  </h3>
                  <p className="text-xs text-mutedText">
                    Please provide an overview of your requirements.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-2">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Vikram Singhania"
                      className="w-full px-4 py-3 rounded bg-white border border-borderLight text-charcoal text-sm focus:outline-none focus:ring-1 focus:ring-gold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. vikram@company.com"
                      className="w-full px-4 py-3 rounded bg-white border border-borderLight text-charcoal text-sm focus:outline-none focus:ring-1 focus:ring-gold"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 XXXXX"
                      className="w-full px-4 py-3 rounded bg-white border border-borderLight text-charcoal text-sm focus:outline-none focus:ring-1 focus:ring-gold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-2">
                      Area of Inquiry *
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-3 rounded bg-white border border-borderLight text-charcoal text-sm focus:outline-none focus:ring-1 focus:ring-gold"
                    >
                      <option>Direct & Indirect Taxation</option>
                      <option>Audit & Assurance</option>
                      <option>GST Advisory & Compliance</option>
                      <option>Accounting & Bookkeeping</option>
                      <option>Business Advisory & Entity Setup</option>
                      <option>Corporate & Regulatory Compliance</option>
                      <option>Financial Advisory & Valuation</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-2">
                    Message / Business Context *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Briefly describe your entity type, industry, or specific compliance inquiry..."
                    className="w-full px-4 py-3 rounded bg-white border border-borderLight text-charcoal text-sm focus:outline-none focus:ring-1 focus:ring-gold"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded bg-navy text-ivory text-sm font-semibold tracking-wide hover:bg-charcoal transition-colors shadow-sm"
                >
                  <span>Submit Consultation Request</span>
                  <Send className="w-4 h-4 text-gold" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
