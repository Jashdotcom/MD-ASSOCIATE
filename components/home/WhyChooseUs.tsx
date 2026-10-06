import React from "react";
import { UserCheck, Clock, Compass, MessageSquareQuote, HeartHandshake } from "lucide-react";

export default function WhyChooseUs() {
  const points = [
    {
      title: "Personalized Attention",
      description:
        "Direct engagement with partner-level Chartered Accountants, ensuring your specific business requirements receive nuanced, dedicated focus.",
      icon: UserCheck,
      number: "01",
    },
    {
      title: "Timely Compliance",
      description:
        "Proactive statutory tracking preventing last-minute filing bottlenecks, penal liabilities, and regulatory notices.",
      icon: Clock,
      number: "02",
    },
    {
      title: "Practical Advisory",
      description:
        "Commercial solutions that bridge complex Indian tax codes with real-world business growth and cash flow optimization.",
      icon: Compass,
      number: "03",
    },
    {
      title: "Transparent Communication",
      description:
        "Clear, jargon-free counsel with absolute clarity on scope, statutory deliverables, and regulatory timelines.",
      icon: MessageSquareQuote,
      number: "04",
    },
    {
      title: "Long-Term Relationships",
      description:
        "Serving as enduring financial custodians through every growth milestone, from initial registration to scaling enterprises.",
      icon: HeartHandshake,
      number: "05",
    },
  ];

  return (
    <section className="py-20 sm:py-28 bg-ivory border-b border-borderLight">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="max-w-3xl mb-16 space-y-3">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold block">
            OUR CORE VALUES
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold text-navy tracking-tight text-balance">
            Why Choose Us
          </h2>
          <p className="text-base sm:text-lg text-charcoal/80 font-light max-w-2xl">
            A distinctive approach to accounting and financial governance anchored in technical rigor and dedicated partnership.
          </p>
        </div>

        {/* 5-item Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {points.map((point, index) => {
            const Icon = point.icon;
            const isLastOnLg = index === 4;

            return (
              <div
                key={point.title}
                className={`p-8 rounded bg-beige/30 border border-borderLight hover:border-gold/50 hover:bg-beige/50 transition-all duration-300 flex flex-col justify-between ${
                  isLastOnLg ? "md:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-10 h-10 rounded bg-ivory border border-borderLight flex items-center justify-center text-navy shadow-sm">
                      <Icon className="w-5 h-5 text-gold" />
                    </div>
                    <span className="font-mono text-xs text-mutedText/50 font-medium">
                      {point.number}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-semibold text-navy mb-3">
                    {point.title}
                  </h3>

                  <p className="text-sm text-charcoal/70 leading-relaxed font-light">
                    {point.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
