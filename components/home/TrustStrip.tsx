import React from "react";
import { Scale, ShieldCheck, FileSpreadsheet, Briefcase, BookOpenCheck } from "lucide-react";

export default function TrustStrip() {
  const items = [
    { label: "Direct & Indirect Taxation", icon: Scale },
    { label: "Audit & Assurance", icon: ShieldCheck },
    { label: "GST Advisory & Filing", icon: FileSpreadsheet },
    { label: "Business Advisory", icon: Briefcase },
    { label: "Accounting & Compliance", icon: BookOpenCheck },
  ];

  return (
    <section className="bg-beige/60 border-b border-borderLight py-6 sm:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center lg:justify-between gap-y-4 gap-x-8 lg:gap-x-4">
          {items.map((item, index) => {
            const Icon = item.icon;
            return (
              <React.Fragment key={item.label}>
                <div className="flex items-center gap-2.5 text-navy group">
                  <div className="w-7 h-7 rounded-full bg-ivory border border-borderLight flex items-center justify-center text-gold group-hover:border-gold transition-colors">
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <span className="font-serif text-sm sm:text-base font-medium tracking-tight text-charcoal">
                    {item.label}
                  </span>
                </div>
                {index < items.length - 1 && (
                  <span className="hidden lg:block w-px h-5 bg-borderLight" aria-hidden="true" />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
}
