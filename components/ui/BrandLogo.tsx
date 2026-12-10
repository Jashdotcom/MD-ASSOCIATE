import React from "react";
import Link from "next/link";
import Image from "next/image";
import { companyData } from "@/data/company";

interface BrandLogoProps {
  variant?: "light" | "dark";
  showSubtitle?: boolean;
  size?: "sm" | "md";
}

export default function BrandLogo({
  variant = "light",
  showSubtitle = true,
  size = "md",
}: BrandLogoProps) {
  const isDarkSurface = variant === "dark";

  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2 md:gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded"
      aria-label={`${companyData.name} Home`}
    >
      <div
        className={`shrink-0 rounded bg-white p-0.5 md:p-1 flex items-center justify-center transition-transform duration-300 group-hover:scale-105 ${
          isDarkSurface
            ? "border border-white/25 shadow-sm"
            : "border border-borderLight"
        }`}
      >
        <Image
          src="/logos/md-logo.png"
          alt={`${companyData.name} logo`}
          width={75}
          height={56}
          priority={variant === "light"}
          className={`w-auto object-contain ${
            size === "sm" ? "h-7 sm:h-8" : "h-7 md:h-9"
          }`}
        />
      </div>

      <div className="flex flex-col min-w-0">
        <span
          className={`font-serif font-bold tracking-tight leading-none transition-colors ${
            size === "sm" ? "text-base sm:text-lg" : "text-base md:text-xl"
          } ${
            isDarkSurface
              ? "text-white group-hover:text-brand-light"
              : "text-navy group-hover:text-brand-dark"
          }`}
        >
          {companyData.name}
        </span>
        {showSubtitle && (
          <span
            className={`text-[9px] font-medium uppercase tracking-[0.1em] whitespace-nowrap md:text-[10px] md:tracking-[0.18em] mt-1 ${
              isDarkSurface ? "text-white/75" : "text-brand-dark"
            }`}
          >
            Accounting &amp; Financial Operations
          </span>
        )}
      </div>
    </Link>
  );
}
