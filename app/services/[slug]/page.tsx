import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { services, getServiceBySlug } from "@/data/services";
import { companyData } from "@/data/company";
import ServiceIcon from "@/components/services/ServiceIcon";

export async function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Service Not Found",
    };
  }

  return {
    title: service.name,
    description: `${service.shortDescription} Offered by ${companyData.name}.`,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const otherServices = services.filter((item) => item.slug !== service.slug);

  return (
    <div className="bg-ice">
      {/* Header */}
      <section className="py-8 md:py-20 bg-white border-b border-borderLight">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 md:space-y-6">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 py-1 md:py-0 text-xs font-semibold uppercase tracking-wider text-mutedText hover:text-navy transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-brand-dark" />
            <span>Back to All Services</span>
          </Link>

          <div className="flex items-start gap-3 md:gap-4">
            <div className="w-10 h-10 md:w-14 md:h-14 rounded bg-navy text-brand-light flex items-center justify-center shrink-0 mt-1">
              <ServiceIcon name={service.iconName} className="w-5 h-5 md:w-6 md:h-6" />
            </div>
            <div className="space-y-2 md:space-y-3 max-w-3xl">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-brand-dark block">
                Service {service.number}
              </span>
              <h1 className="font-serif text-2xl sm:text-3xl md:text-5xl font-semibold text-navy leading-tight">
                {service.name}
              </h1>
              <p className="text-sm sm:text-base md:text-lg text-charcoal/85 leading-relaxed">
                {service.shortDescription}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-8 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-10 items-start">
          {/* Left 7 cols */}
          <div className="lg:col-span-7 space-y-5 md:space-y-8">
            <div className="bg-white rounded-md p-4 md:p-9 border border-borderLight space-y-3 md:space-y-4">
              <h2 className="font-serif text-xl md:text-3xl font-semibold text-navy">
                Overview
              </h2>
              <p className="text-sm md:text-base font-medium text-navy">
                {service.intro}
              </p>
              <p className="text-xs sm:text-sm md:text-base text-charcoal/85 leading-relaxed">
                {service.detailedExplanation}
              </p>
            </div>

            <div className="bg-white rounded-md p-4 md:p-9 border border-borderLight space-y-3 md:space-y-4">
              <h2 className="font-serif text-xl md:text-3xl font-semibold text-navy">
                What Is Included
              </h2>
              <ul className="space-y-2 md:space-y-3">
                {service.includedServices.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 md:gap-3 p-2.5 md:p-3.5 rounded bg-ice border border-borderLight text-xs sm:text-sm md:text-base text-navy font-medium"
                  >
                    <CheckCircle2 className="w-4 h-4 text-brand-dark shrink-0 mt-0.5 md:mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-md p-4 md:p-6 border border-borderLight border-l-4 border-l-brand space-y-1.5 md:space-y-2">
              <h3 className="font-serif text-lg md:text-xl font-semibold text-navy">
                Who This Service Supports
              </h3>
              <p className="text-xs sm:text-sm text-charcoal/85 leading-relaxed sm:leading-relaxed">
                {service.whoItHelps}
              </p>
            </div>
          </div>

          {/* Right 5 cols: CTA & Other Services */}
          <aside className="lg:col-span-5 space-y-5 md:space-y-6">
            <div className="bg-navy text-white rounded-md p-5 md:p-7 border border-navy-600 border-t-4 border-t-brand space-y-4 md:space-y-5">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-light block">
                Speak With Our Team
              </span>
              <h3 className="font-serif text-2xl font-semibold text-white">
                Discuss {service.name}
              </h3>
              <p className="text-sm text-white/80 leading-relaxed">
                Connect with our partners directly or submit an inquiry to discuss how we can support your requirements.
              </p>

              <div className="space-y-2.5">
                {companyData.partnerContacts.map((contact) => (
                  <a
                    key={contact.name}
                    href={contact.phoneHref}
                    className="flex items-center justify-between p-3 rounded bg-white/5 border border-white/15 hover:border-brand-light transition-colors text-xs sm:text-sm"
                  >
                    <span className="font-medium text-white">
                      {contact.name}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-brand-light tabular-nums">
                      <Phone className="w-3.5 h-3.5" />
                      {contact.phone}
                    </span>
                  </a>
                ))}
              </div>

              <Link
                href="/contact"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-brand text-white text-sm font-semibold hover:bg-brand-hover transition-colors"
              >
                <span>Request a Discussion</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="bg-white rounded-md p-6 border border-borderLight space-y-4">
              <h3 className="font-serif text-xl font-semibold text-navy">
                Other Services
              </h3>
              <ul className="space-y-2">
                {otherServices.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={`/services/${item.slug}`}
                      className="flex items-center justify-between p-3 rounded hover:bg-ice border border-transparent hover:border-borderLight transition-colors text-sm font-medium text-navy"
                    >
                      <span>{item.name}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-brand-dark shrink-0" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
