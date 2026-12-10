import React from "react";
import { Phone, GraduationCap, Briefcase, Check } from "lucide-react";
import type { PartnerProfile } from "@/data/partners";
import MobileSectionAccordion from "@/components/ui/MobileSectionAccordion";

interface PartnerCardProps {
  partner: PartnerProfile;
  variant?: "dark" | "light";
  detailed?: boolean;
}

export default function PartnerCard({
  partner,
  variant = "dark",
  detailed = false,
}: PartnerCardProps) {
  const isDark = variant === "dark";

  return (
    <article
      id={partner.id}
      className={`rounded-md border transition-all duration-300 overflow-hidden flex flex-col justify-between shadow-sm ${
        isDark
          ? "bg-navy-800 border-white/15 hover:border-brand-light/60 text-white"
          : "bg-white border-borderLight hover:border-brand text-charcoal"
      }`}
    >
      <div>
        {/* Tasteful Neutral Header / Portrait Placeholder */}
        <div
          className={`p-3 md:p-8 border-b flex items-center gap-3 md:gap-5 ${
            isDark
              ? "bg-navy-900/80 border-white/15"
              : "bg-ice border-borderLight"
          }`}
        >
          <div
            aria-hidden="true"
            className="w-11 h-11 md:w-20 md:h-20 rounded-md bg-navy border border-brand-light/50 flex flex-col items-center justify-center shrink-0 shadow-inner"
          >
            <span className="font-serif text-lg md:text-2xl font-bold text-brand-light tracking-wider">
              {partner.initials}
            </span>
            <span className="w-4 md:w-6 h-[1px] bg-brand-light/50 mt-0.5 md:mt-1" />
          </div>

          <div className="min-w-0">
            <span
              className={`text-[10px] md:text-[11px] font-semibold uppercase tracking-[0.14em] md:tracking-[0.2em] block ${
                isDark ? "text-brand-light" : "text-brand-dark"
              }`}
            >
              {partner.designation}
            </span>
            <h3
              className={`font-serif text-lg md:text-3xl font-semibold mt-0.5 md:mt-1 ${
                isDark ? "text-white" : "text-navy"
              }`}
            >
              {partner.name}
            </h3>
            <a
              href={partner.mobileHref}
              className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium mt-0.5 md:mt-2 transition-colors tabular-nums ${
                isDark
                  ? "text-white/90 hover:text-brand-light"
                  : "text-navy hover:text-brand-dark"
              }`}
            >
              <Phone
                className={`w-3.5 h-3.5 shrink-0 ${
                  isDark ? "text-brand-light" : "text-brand-dark"
                }`}
              />
              <span>{partner.mobile}</span>
            </a>
          </div>
        </div>

        {/* Body */}
        <div className="p-3 md:p-8 space-y-2.5 md:space-y-5">
          {detailed && (
            <p
              className={`text-xs sm:text-sm leading-relaxed sm:leading-relaxed ${
                isDark ? "text-white/85" : "text-charcoal/85"
              }`}
            >
              {partner.summary}
            </p>
          )}

          {/* Education & Experience */}
          <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-2 md:gap-4">
            <div
              className={`p-2.5 md:p-4 rounded border ${
                isDark
                  ? "bg-white/5 border-white/15"
                  : "bg-ice border-borderLight"
              }`}
            >
              <div
                className={`flex items-center gap-1.5 md:gap-2 text-[11px] md:text-xs font-semibold uppercase tracking-wider mb-1 md:mb-2 ${
                  isDark ? "text-brand-light" : "text-brand-dark"
                }`}
              >
                <GraduationCap className="w-3.5 h-3.5 md:w-4 md:h-4 shrink-0" />
                <span>Education</span>
              </div>
              <ul className="space-y-0.5 md:space-y-1 text-xs sm:text-sm">
                {partner.education.map((edu) => (
                  <li
                    key={edu}
                    className={isDark ? "text-white/95" : "text-navy font-medium"}
                  >
                    {edu}
                  </li>
                ))}
              </ul>
            </div>

            <div
              className={`p-2.5 md:p-4 rounded border ${
                isDark
                  ? "bg-white/5 border-white/15"
                  : "bg-ice border-borderLight"
              }`}
            >
              <div
                className={`flex items-center gap-1.5 md:gap-2 text-[11px] md:text-xs font-semibold uppercase tracking-wider mb-1 md:mb-2 ${
                  isDark ? "text-brand-light" : "text-brand-dark"
                }`}
              >
                <Briefcase className="w-3.5 h-3.5 md:w-4 md:h-4 shrink-0" />
                <span>Experience</span>
              </div>
              <ul className="space-y-0.5 md:space-y-1 text-xs sm:text-sm">
                <li
                  className={isDark ? "text-white/95" : "text-navy font-medium"}
                >
                  {partner.totalExperience}
                </li>
                <li
                  className={`text-xs ${
                    isDark ? "text-white/75" : "text-mutedText"
                  }`}
                >
                  {partner.coreExperience}
                </li>
              </ul>
            </div>
          </div>

          {/* Industry Experience (collapsible on mobile <= 767px, expanded on desktop >= 768px) */}
          <MobileSectionAccordion
            mobileLabel="Industry Experience"
            labelClassName={`text-[11px] font-semibold uppercase tracking-[0.18em] ${
              isDark ? "text-brand-light" : "text-brand-dark"
            }`}
            chevronClassName={`w-4 h-4 shrink-0 ${
              isDark ? "text-brand-light" : "text-brand-dark"
            }`}
            desktopHeading={
              <span
                className={`text-[11px] font-semibold uppercase tracking-[0.18em] block mb-3 ${
                  isDark ? "text-brand-light" : "text-brand-dark"
                }`}
              >
                Industry Experience
              </span>
            }
          >
            <ul className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-1.5 md:gap-2">
              {partner.industryExperience.map((industry) => (
                <li
                  key={industry}
                  className={`flex items-start gap-2 text-xs sm:text-sm ${
                    isDark ? "text-white/85" : "text-charcoal"
                  }`}
                >
                  <Check
                    className={`w-3.5 h-3.5 shrink-0 mt-0.5 md:mt-1 ${
                      isDark ? "text-brand-light" : "text-brand-dark"
                    }`}
                  />
                  <span>{industry}</span>
                </li>
              ))}
            </ul>
          </MobileSectionAccordion>
        </div>
      </div>

      {/* Footer Action */}
      <div
        className={`px-3 md:px-8 py-2.5 md:py-4 border-t flex items-center justify-between gap-4 ${
          isDark
            ? "border-white/15 bg-navy-950/50"
            : "border-borderLight bg-ice-light"
        }`}
      >
        <span className={`text-xs ${isDark ? "text-white/70" : "text-mutedText"}`}>
          Direct Consultation
        </span>
        <a
          href={partner.mobileHref}
          className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider hover:underline tabular-nums ${
            isDark ? "text-brand-light" : "text-brand-dark"
          }`}
        >
          <Phone className="w-3.5 h-3.5" />
          <span>Call {partner.mobile}</span>
        </a>
      </div>
    </article>
  );
}
