export interface PartnerPhoneContact {
  name: string;
  role: string;
  phone: string;
  phoneHref: string;
}

export interface CompanyData {
  name: string;
  shortName: string;
  initials: string;
  tagline: string;
  positioning: string;
  heroHeadline: string;
  heroDescription: string;
  supportingTagline: string;
  introduction: string;
  approachPoints: string[];
  whyChooseUs: {
    title: string;
    description: string;
    iconName:
      | "Building2"
      | "Layers"
      | "ShieldCheck"
      | "GitCompareArrows"
      | "Laptop"
      | "SlidersHorizontal";
  }[];
  partnerContacts: PartnerPhoneContact[];
  officeAddress: {
    lines: string[];
    full: string;
  };
  /**
   * Optional details intentionally left unset until confirmed by MD & ASSOCIATE.
   * Populate these fields here to surface them across Contact & Footer components.
   */
  optionalContact: {
    email?: string;
    workingHours?: string;
    whatsappUrl?: string;
  };
  siteUrl: string;
}

export const companyData: CompanyData = {
  name: "MD & ASSOCIATE",
  shortName: "MD & ASSOCIATE",
  initials: "MD",
  tagline: "Your Business Finances. Our Responsibility.",
  positioning:
    "An accounting, compliance, and financial operations management firm serving Micro, Small, and Medium Enterprises (MSMEs).",
  heroHeadline: "Focus on Growing Your Business. We'll Handle the Numbers.",
  heroDescription:
    "At MD & ASSOCIATE, we simplify accounting, compliance, payroll, and financial operations so MSMEs can focus on what matters most — growing their business.",
  supportingTagline:
    "End-to-end accounting, payroll, taxation, and financial operations support for growing businesses.",
  introduction:
    "At MD & ASSOCIATE, we take the stress out of business finances so you can focus on scaling your business. We specialize in providing end-to-end accounting, compliance, and financial operations management to Micro, Small, and Medium Enterprises (MSMEs) across wholesale, retail, e-commerce, media production, and service sectors.",
  approachPoints: [
    "End-to-end accounting support",
    "Regulatory compliance",
    "Financial operations management",
    "MSME-focused services",
    "Industry-specific accounting solutions",
  ],
  whyChooseUs: [
    {
      title: "MSME-Focused Accounting Support",
      description:
        "Structured bookkeeping, reporting, and financial workflows built around the practical realities of Micro, Small, and Medium Enterprises.",
      iconName: "Building2",
    },
    {
      title: "Experience Across Multiple Industries",
      description:
        "Hands-on accounting familiarity spanning retail, wholesale, e-commerce, manufacturing, industrial trade, media production, and service sectors.",
      iconName: "Layers",
    },
    {
      title: "Integrated Accounting & Compliance Services",
      description:
        "Coordinated day-to-day ledger management paired with GST, TDS, Income Tax, PF, ESIC, and Professional Tax filing support.",
      iconName: "ShieldCheck",
    },
    {
      title: "Specialized Financial Operations",
      description:
        "Dedicated reconciliation and billing workflows for high-volume retail, multi-vendor e-commerce settlements, and project-based media production.",
      iconName: "GitCompareArrows",
    },
    {
      title: "Familiarity with Tally Prime & Tally ERP",
      description:
        "Accurate, organized records maintained using Tally Prime, Tally ERP, and official government tax portals.",
      iconName: "Laptop",
    },
    {
      title: "Tailored Support Based on Business Requirements",
      description:
        "Flexible accounting and compliance engagement shaped around your transaction volume, payroll structure, and reporting needs.",
      iconName: "SlidersHorizontal",
    },
  ],
  partnerContacts: [
    {
      name: "Mitesh Lad",
      role: "Accounting & Finance Professional",
      phone: "+91 75069 75815",
      phoneHref: "tel:+917506975815",
    },
    {
      name: "Divya Mistry",
      role: "Accounting & Finance Professional",
      phone: "+91 88791 21125",
      phoneHref: "tel:+918879121125",
    },
  ],
  officeAddress: {
    lines: [
      "C/510 Satyam CHS LTD,",
      "Next to Naturals Ice Cream,",
      "Thakur Complex, Kandivali East,",
      "Mumbai - 400101",
    ],
    full: "C/510 Satyam CHS LTD, Next to Naturals Ice Cream, Thakur Complex, Kandivali East, Mumbai - 400101",
  },
  optionalContact: {
    // Add official email, business hours, or verified WhatsApp URL when available.
  },
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://mdassociate.example.com",
};
