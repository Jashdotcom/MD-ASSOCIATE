export interface Industry {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  focusAreas: string[];
}

export const industries: Industry[] = [
  {
    id: "startups",
    name: "Startups",
    subtitle: "Agile Financial Foundations",
    description:
      "Assisting early-stage ventures with entity incorporation, founder equity structuring, cap-table compliance, and cash burn monitoring.",
    focusAreas: ["Incorporation & DPIIT", "Tax Holiday Advisory", "Investor-Ready Books"],
  },
  {
    id: "smes",
    name: "SMEs",
    subtitle: "Operational Scale & Governance",
    description:
      "Strengthening established small & medium enterprises with robust internal controls, timely GST/TDS filings, and proactive tax planning.",
    focusAreas: ["Working Capital CMA", "Internal Controls", "Direct & Indirect Tax"],
  },
  {
    id: "professionals",
    name: "Professionals",
    subtitle: "Doctors, Lawyers, Consultants & Creators",
    description:
      "Optimizing presumptive taxation (Section 44ADA), advance tax calculations, GST applicability, and compliant asset growth.",
    focusAreas: ["Presumptive Taxation", "Expense Optimization", "Personal Tax Filing"],
  },
  {
    id: "entrepreneurs",
    name: "Entrepreneurs",
    subtitle: "Visionary Business Builders",
    description:
      "Serving as an objective financial sounding board for business model validation, capital allocation, and regulatory risk mitigation.",
    focusAreas: ["Entity Structuring", "Commercial Advisory", "Statutory Safeguards"],
  },
  {
    id: "individuals",
    name: "High-Net-Worth Individuals",
    subtitle: "Wealth Preservation & Tax Clarity",
    description:
      "Personalized tax computation, capital gains management across equity and real estate, and long-term estate compliance.",
    focusAreas: ["Capital Gains Planning", "NRI / Foreign Asset Reporting", "Personal Filings"],
  },
  {
    id: "growing-businesses",
    name: "Growing Businesses",
    subtitle: "Cross-Stage Scaling & Transition",
    description:
      "Supporting businesses transitioning to higher turnover brackets with comprehensive audit readiness, ERP reconciliations, and strategic counsel.",
    focusAreas: ["Statutory Audit Readiness", "MIS Automation", "Corporate Governance"],
  },
];
