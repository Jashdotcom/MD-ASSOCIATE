export interface Service {
  id: string;
  slug: string;
  number: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  iconName: "ShieldCheck" | "Scale" | "FileSpreadsheet" | "BookOpenCheck" | "Briefcase" | "Building2" | "TrendingUp";
  keyAreas: string[];
}

export const services: Service[] = [
  {
    id: "audit-assurance",
    slug: "audit-assurance",
    number: "01",
    name: "Audit & Assurance",
    shortDescription:
      "Rigorous statutory, internal, and tax audits designed to ensure compliance, transparency, and stakeholder trust.",
    fullDescription:
      "Our audit practice is anchored in objective evaluation and deep regulatory understanding. We help enterprises establish financial credibility, assess internal control vulnerabilities, and deliver reliable disclosures aligned with Indian Accounting Standards (Ind AS / AS) and statutory provisions.",
    iconName: "ShieldCheck",
    keyAreas: [
      "Statutory Audit under Companies Act",
      "Tax Audit under Income Tax Act (44AB)",
      "Internal Audits & Risk Control Reviews",
      "Stock & Concurrent Audits",
    ],
  },
  {
    id: "direct-indirect-taxation",
    slug: "direct-indirect-taxation",
    number: "02",
    name: "Direct & Indirect Taxation",
    shortDescription:
      "Strategic tax planning, return filings, TDS compliance, and representation before revenue authorities.",
    fullDescription:
      "We provide end-to-end corporate and individual direct tax advisory. From formulating tax-efficient structures to navigating complex assessments and dispute resolutions, our team ensures absolute statutory compliance while minimizing fiscal risk.",
    iconName: "Scale",
    keyAreas: [
      "Corporate & Individual Income Tax Planning",
      "TDS / TCS Compliance & Certification",
      "Tax Assessments, Appeals & Scrutiny",
      "Advance Tax Computation & Filing",
    ],
  },
  {
    id: "gst-advisory-compliance",
    slug: "gst-advisory-compliance",
    number: "03",
    name: "GST Advisory & Compliance",
    shortDescription:
      "Comprehensive Goods and Services Tax compliance, input tax credit optimization, and audit assistance.",
    fullDescription:
      "Navigating GST demands continuous reconciliation and deep technical clarity. We assist businesses with periodic return filings (GSTR-1, 3B, 9/9C), ITC reconciliation, GST department audits, and transactional advisory on complex interstate supply chains.",
    iconName: "FileSpreadsheet",
    keyAreas: [
      "GST Registration, Amendments & Return Filing",
      "Input Tax Credit (ITC) Reconciliation & Audit",
      "GST Annual Returns & Reconciliation (GSTR-9 & 9C)",
      "Advisory on Classification, Valuation & Place of Supply",
    ],
  },
  {
    id: "accounting-bookkeeping",
    slug: "accounting-bookkeeping",
    number: "04",
    name: "Accounting & Bookkeeping",
    shortDescription:
      "End-to-end cloud bookkeeping, management accounting, and structured financial statement preparation.",
    fullDescription:
      "Accurate books are the cornerstone of sound managerial decisions. We provide scalable accounting solutions, monthly MIS reporting, ledger scrubbing, and financial statement compilation tailored to early-stage and growing commercial enterprises.",
    iconName: "BookOpenCheck",
    keyAreas: [
      "Full-cycle Cloud Accounting & Ledger Maintenance",
      "Monthly & Quarterly MIS Reporting",
      "Payroll Accounting & Statutory Deductions",
      "Year-End Financial Statement Preparation",
    ],
  },
  {
    id: "business-advisory",
    slug: "business-advisory",
    number: "05",
    name: "Business Advisory",
    shortDescription:
      "Actionable commercial counsel for entity structuring, cash flow management, and strategic growth.",
    fullDescription:
      "We act as trusted financial sounding boards for entrepreneurs and executive teams. Our advisory services encompass business plan stress-testing, working capital optimization, cost rationalization, and organizational financial restructuring.",
    iconName: "Briefcase",
    keyAreas: [
      "Choice of Entity & Structuring (LLP, Pvt Ltd, Partnership)",
      "Working Capital & Cash Flow Strategy",
      "Budgeting, Forecasting & Variance Analysis",
      "Transaction Support & Commercial Due Diligence",
    ],
  },
  {
    id: "corporate-regulatory-compliance",
    slug: "corporate-regulatory-compliance",
    number: "06",
    name: "Corporate & Regulatory Compliance",
    shortDescription:
      "ROC filings, secretarial compliance, company incorporation, and statutory register maintenance.",
    fullDescription:
      "Staying compliant with the Ministry of Corporate Affairs (MCA) and related regulatory bodies requires diligent oversight. We manage annual MCA filings, Director KYC, board governance records, and corporate documentation seamlessly.",
    iconName: "Building2",
    keyAreas: [
      "Company & LLP Incorporation / Registrations",
      "Annual ROC Filings (AOC-4, MGT-7, Form 11/8)",
      "DIR-3 KYC, Board Resolutions & Secretarial Support",
      "Statutory Register Maintenance & Filings",
    ],
  },
  {
    id: "financial-advisory",
    slug: "financial-advisory",
    number: "07",
    name: "Financial Advisory",
    shortDescription:
      "Valuation support, project finance reports, and tailored financial risk assessments.",
    fullDescription:
      "Whether preparing for debt financing, capital raising, or internal performance bench-marking, we prepare structured project reports, CMA data, financial models, and strategic feasibility appraisals.",
    iconName: "TrendingUp",
    keyAreas: [
      "Project Reports & CMA Data for Bank Financing",
      "Business & Share Valuation Methodologies",
      "Financial Health Diagnostics & KPI Dashboards",
      "Personal Wealth & Estate Planning Consultation",
    ],
  },
];
