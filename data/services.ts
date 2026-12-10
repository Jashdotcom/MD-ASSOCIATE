export type ServiceIconName =
  | "BookOpenCheck"
  | "Users"
  | "FileCheck2"
  | "GitCompareArrows"
  | "UserCheck";

export interface ServiceItem {
  id: string;
  slug: string;
  number: string;
  name: string;
  shortDescription: string;
  intro: string;
  detailedExplanation: string;
  iconName: ServiceIconName;
  includedServices: string[];
  whoItHelps: string;
}

export const services: ServiceItem[] = [
  {
    id: "accounting-financial-reporting",
    slug: "accounting-financial-reporting",
    number: "01",
    name: "Accounting & Financial Reporting",
    shortDescription:
      "Maintain accurate financial records and gain better visibility into your business performance.",
    intro:
      "Structured day-to-day bookkeeping and clear financial reporting designed for growing MSMEs.",
    detailedExplanation:
      "Reliable accounting records are the foundation of sound business decisions. We maintain organized ledgers, reconcile bank and vendor accounts, and prepare periodic financial statements and custom management reports using Tally Prime and Tally ERP so business owners have a clear view of cash flows, receivables, payables, and profitability.",
    iconName: "BookOpenCheck",
    includedServices: [
      "Full-charge bookkeeping",
      "Periodic financial statements",
      "Custom management reporting",
    ],
    whoItHelps:
      "MSMEs across wholesale, retail, e-commerce, media production, manufacturing, and service sectors seeking organized, dependable books of accounts.",
  },
  {
    id: "payroll-management",
    slug: "payroll-management",
    number: "02",
    name: "Payroll Management",
    shortDescription:
      "Streamline employee payroll operations with structured salary processing and dependable disbursement management.",
    intro:
      "Consistent, well-structured payroll processing that keeps your employee compensation accurate and on schedule.",
    detailedExplanation:
      "Managing monthly payroll across teams requires careful calculation of salary components, deductions, and timely disbursements. We help businesses establish structured salary frameworks, process recurring payroll cycles accurately, and coordinate end-to-end salary disbursement workflows alongside statutory payroll deductions.",
    iconName: "Users",
    includedServices: [
      "Employee payroll processing",
      "Salary structures",
      "End-to-end disbursement management",
    ],
    whoItHelps:
      "Growing enterprises and service businesses looking for organized monthly payroll execution without administrative bottlenecks.",
  },
  {
    id: "statutory-compliance-tax-filing",
    slug: "statutory-compliance-tax-filing",
    number: "03",
    name: "Statutory Compliance & Tax Filing",
    shortDescription:
      "Manage your statutory obligations through organized compliance and tax filing support.",
    intro:
      "Coordinated preparation and filing support across GST, TDS, Income Tax, PF, ESIC, and Professional Tax.",
    detailedExplanation:
      "Staying compliant across multiple tax and labour regulations requires timely data reconciliation and accurate portal submissions. We support MSMEs with periodic GST filings, annual reconciliations, TDS compliance, Income Tax filings, and employee statutory contributions through official government tax and compliance portals.",
    iconName: "FileCheck2",
    includedServices: [
      "GST: GSTR-1, GSTR-3B, GSTR-9 and GSTR-9C",
      "TDS",
      "Income Tax",
      "Provident Fund (PF)",
      "Employee State Insurance (ESIC)",
      "Professional Tax (PT)",
    ],
    whoItHelps:
      "Businesses needing organized, recurring statutory filing and reconciliation support under one roof.",
  },
  {
    id: "specialized-financial-operations",
    slug: "specialized-financial-operations",
    number: "04",
    name: "Specialized Financial Operations",
    shortDescription:
      "Industry-specific accounting and reconciliation support for complex business operations.",
    intro:
      "Focused accounting workflows tailored to high-transaction retail, marketplace e-commerce, and project-based production.",
    detailedExplanation:
      "Standard bookkeeping often falls short when businesses deal with high-volume daily POS sales, multi-marketplace payment settlements, or milestone-driven production budgets. We provide hands-on financial operations support built around high-volume retail accounting, multi-vendor e-commerce payment reconciliations, and project-based media production billing.",
    iconName: "GitCompareArrows",
    includedServices: [
      "High-volume retail accounting",
      "Multi-vendor e-commerce payment reconciliations",
      "Project-based media production billing",
    ],
    whoItHelps:
      "Retailers, e-commerce sellers, and media & film production houses managing complex revenue and settlement cycles.",
  },
  {
    id: "individual-taxation",
    slug: "individual-taxation",
    number: "05",
    name: "Individual Taxation",
    shortDescription:
      "Practical income tax filing and tax planning assistance for salaried individuals.",
    intro:
      "Clear, reliable Income Tax Return preparation and practical tax planning support for salaried professionals.",
    detailedExplanation:
      "Navigating salary structures, Form 16 details, deductions, and annual return filings can be time-consuming. We assist salaried individuals with organized Income Tax Return (ITR) preparation and practical tax planning aligned with their income profile.",
    iconName: "UserCheck",
    includedServices: [
      "Income Tax Return (ITR) filing",
      "Tax planning for salaried individuals",
    ],
    whoItHelps:
      "Salaried individuals seeking accurate ITR filing and straightforward tax planning support.",
  },
];

export const contactServiceOptions = [
  ...services.map((service) => service.name),
  "Other",
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return services.find((service) => service.slug === slug);
}
