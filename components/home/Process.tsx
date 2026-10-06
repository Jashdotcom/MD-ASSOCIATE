import React from "react";
import { Search, BarChart3, Lightbulb, CheckCircle } from "lucide-react";

export default function Process() {
  const steps = [
    {
      number: "01",
      title: "Understand",
      subtitle: "Diagnostic Discovery",
      description:
        "We begin by understanding your entity structure, industry dynamics, current financial health, and regulatory deadlines.",
      icon: Search,
    },
    {
      number: "02",
      title: "Analyse",
      subtitle: "Technical Scrutiny",
      description:
        "Our partners conduct thorough statutory reconciliations, tax vulnerability assessments, and accounting ledger audits.",
      icon: BarChart3,
    },
    {
      number: "03",
      title: "Advise",
      subtitle: "Strategic Blueprint",
      description:
        "We present tailored, actionable recommendations with transparent risk appraisals and optimal tax planning paths.",
      icon: Lightbulb,
    },
    {
      number: "04",
      title: "Execute",
      subtitle: "Seamless Compliance",
      description:
        "Timely filings, rigorous documentation, ongoing monitoring, and continuous partner-level advisory support.",
      icon: CheckCircle,
    },
  ];

  return (
    <section className="py-20 sm:py-28 bg-beige/50 border-b border-borderLight overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20 space-y-3">
          <span className="text-xs font-semibold uppercase tracking-[0.24em] text-gold block">
            STRUCTURED METHODOLOGY
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold text-navy tracking-tight">
            How We Work
          </h2>
          <p className="text-base text-charcoal/80 font-light">
            A methodical four-stage engagement framework ensuring technical accuracy and clear communication from day one.
          </p>
        </div>

        {/* Timeline Desktop & Mobile */}
        <div className="relative">
          {/* Horizontal line connector for desktop */}
          <div className="hidden lg:block absolute top-1/2 left-12 right-12 h-px bg-borderLight -translate-y-12 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 relative z-10">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="bg-ivory rounded p-6 sm:p-7 border border-borderLight hover:border-gold/60 transition-all duration-300 shadow-sm flex flex-col justify-between group"
                >
                  <div>
                    {/* Top: Step Number & Icon */}
                    <div className="flex items-center justify-between mb-6">
                      <span className="font-serif text-2xl sm:text-3xl font-bold text-gold/80 tracking-tight group-hover:text-gold transition-colors">
                        {step.number}
                      </span>
                      <div className="w-10 h-10 rounded bg-beige/60 border border-borderLight flex items-center justify-center text-navy group-hover:bg-navy group-hover:text-gold group-hover:border-navy transition-all duration-300">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>

                    {/* Step Title */}
                    <h3 className="font-serif text-2xl font-semibold text-navy mb-1">
                      {step.title}
                    </h3>
                    <p className="text-xs font-medium uppercase tracking-wider text-gold mb-3">
                      {step.subtitle}
                    </p>

                    {/* Description */}
                    <p className="text-sm text-charcoal/75 leading-relaxed font-light">
                      {step.description}
                    </p>
                  </div>

                  {/* Indicator dot */}
                  <div className="pt-6 mt-6 border-t border-borderLight/60 flex items-center justify-between text-xs text-mutedText">
                    <span className="font-mono text-[11px]">Phase {index + 1} of 4</span>
                    <span className="w-2 h-2 rounded-full bg-gold/40 group-hover:bg-gold transition-colors" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
