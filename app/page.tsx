import React from "react";
import Hero from "@/components/home/Hero";
import TrustStrip from "@/components/home/TrustStrip";
import AboutPreview from "@/components/home/AboutPreview";
import ServicesPreview from "@/components/home/ServicesPreview";
import PartnersPreview from "@/components/home/PartnersPreview";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Process from "@/components/home/Process";
import Industries from "@/components/home/Industries";
import CTASection from "@/components/home/CTASection";

export default function HomePage() {
  return (
    <>
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Trust Strip */}
      <TrustStrip />

      {/* 3. About Preview */}
      <AboutPreview />

      {/* 4. Services Grid Preview */}
      <ServicesPreview />

      {/* 5. Founding Partners Preview */}
      <PartnersPreview />

      {/* 6. Why Choose Us */}
      <WhyChooseUs />

      {/* 7. Four-Step Process */}
      <Process />

      {/* 8. Industries & Clientele */}
      <Industries />

      {/* 9. Final CTA */}
      <CTASection />
    </>
  );
}
