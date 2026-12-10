"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

interface MobileSectionAccordionProps {
  /** Exact heading node shown statically on desktop (`>= 768px`) */
  desktopHeading: React.ReactNode;
  /** Exact label text rendered inside the mobile accordion trigger (`< 768px`) */
  mobileLabel: string;
  labelClassName: string;
  chevronClassName?: string;
  triggerClassName?: string;
  contentClassName?: string;
  children: React.ReactNode;
}

export default function MobileSectionAccordion({
  desktopHeading,
  mobileLabel,
  labelClassName,
  chevronClassName = "w-4 h-4 shrink-0",
  triggerClassName = "",
  contentClassName = "",
  children,
}: MobileSectionAccordionProps) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      {/* Mobile-only interactive toggle reusing existing heading copy */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className={`md:hidden w-full flex items-center justify-between gap-2 text-left min-h-[36px] ${triggerClassName}`}
      >
        <span className={labelClassName}>{mobileLabel}</span>
        <ChevronDown
          className={`${chevronClassName} transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {/* Desktop static heading preserved identically at >= 768px */}
      <div className="hidden md:block">{desktopHeading}</div>

      <div
        className={`${
          open ? "block mt-2.5" : "hidden"
        } md:block md:mt-0 ${contentClassName}`}
      >
        {children}
      </div>
    </div>
  );
}
