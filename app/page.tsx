import React from "react";
import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import AboutPreview from "@/components/home/AboutPreview";
import ServicesPreview from "@/components/home/ServicesPreview";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import PartnersPreview from "@/components/home/PartnersPreview";
import ContactSection from "@/components/home/ContactSection";
import { companyData } from "@/data/company";

export const metadata: Metadata = {
  title: `${companyData.name} | Accounting, Compliance & Financial Operations for MSMEs`,
  description: companyData.introduction,
};

export default function HomePage() {
  return (
    <>
      {/* Section 1 (Top Contact Bar) is rendered in the global header above */}

      {/* Section 2: Hero Section */}
      <Hero />

      {/* Section 3: Introduction / About Us */}
      <AboutPreview />

      {/* Section 4: Our Core Services */}
      <ServicesPreview />

      {/* Section 5: Why Choose MD & ASSOCIATE? */}
      <WhyChooseUs />

      {/* Section 8: Our Partners */}
      <PartnersPreview />

      {/* Section 12: Contact Form */}
      <ContactSection />
    </>
  );
}
