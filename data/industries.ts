export type IndustryIconName =
  | "Store"
  | "ShoppingCart"
  | "Clapperboard"
  | "Shirt"
  | "Fuel"
  | "Wrench"
  | "Zap"
  | "Cog"
  | "Briefcase";

export interface IndustryItem {
  id: string;
  name: string;
  iconName: IndustryIconName;
  description: string;
}

export const industries: IndustryItem[] = [
  {
    id: "wholesale-retail",
    name: "Wholesale & Retail",
    iconName: "Store",
    description:
      "End-to-end bookkeeping, high-volume billing records, GST compliance, and periodic reporting for wholesale and retail enterprises.",
  },
  {
    id: "e-commerce",
    name: "E-Commerce",
    iconName: "ShoppingCart",
    description:
      "Accounting, GST return support, and multi-vendor e-commerce payment reconciliations suited to online sellers.",
  },
  {
    id: "media-film-production",
    name: "Media & Film Production",
    iconName: "Clapperboard",
    description:
      "Project-based media production billing, vendor tracking, payroll, and compliance support across production schedules.",
  },
  {
    id: "garments-apparel",
    name: "Garments & Apparel",
    iconName: "Shirt",
    description:
      "Structured financial record-keeping, GST compliance, and operational accounting tailored to garments and apparel businesses.",
  },
  {
    id: "offshore-oil-gas",
    name: "Offshore Oil & Gas",
    iconName: "Fuel",
    description:
      "Organized accounting, compliance tracking, and periodic financial reporting grounded in sector experience.",
  },
  {
    id: "hardware-trade",
    name: "Hardware Trade",
    iconName: "Wrench",
    description:
      "Wholesale and retail hardware trade accounting, including nuts and bolts distribution, GST filings, and ledger reconciliation.",
  },
  {
    id: "electrical-equipment-manufacturing-repair",
    name: "Electrical Equipment Manufacturing & Repair",
    iconName: "Zap",
    description:
      "Accounting, payroll, and statutory compliance support structured for electrical equipment manufacturing and repair operations.",
  },
  {
    id: "industrial-steam-accessories-valves-distribution",
    name: "Industrial Steam Accessories & Valves Distribution",
    iconName: "Cog",
    description:
      "Reliable bookkeeping, GST compliance, and financial operations management for industrial distribution businesses.",
  },
  {
    id: "service-businesses",
    name: "Service Businesses",
    iconName: "Briefcase",
    description:
      "Full-charge bookkeeping, payroll management, TDS, and tax compliance tailored to growing MSME service providers.",
  },
];
