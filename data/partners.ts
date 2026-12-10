export interface PartnerProfile {
  id: string;
  name: string;
  initials: string;
  designation: string;
  education: string[];
  totalExperience: string;
  coreExperience: string;
  industryExperience: string[];
  mobile: string;
  mobileHref: string;
  summary: string;
}

export const partners: PartnerProfile[] = [
  {
    id: "mitesh-lad",
    name: "Mitesh Lad",
    initials: "ML",
    designation: "Accounting & Finance Professional",
    education: ["B.Com.", "Diploma in Accounting"],
    totalExperience: "17 years of total experience",
    coreExperience: "6 years of core professional accounting practice",
    industryExperience: [
      "Garments & Apparel",
      "Offshore Oil & Gas",
      "E-Commerce",
      "Media & Film Production",
      "Wholesale/Retail Hardware (Nuts & Bolts)",
    ],
    mobile: "+91 75069 75815",
    mobileHref: "tel:+917506975815",
    summary:
      "Brings 17 years of overall professional experience, including 6 years in core professional accounting practice, supporting businesses across garments, offshore oil & gas, e-commerce, media production, and hardware trade.",
  },
  {
    id: "divya-mistry",
    name: "Divya Mistry",
    initials: "DM",
    designation: "Accounting & Finance Professional",
    education: ["B.Com.", "Inter CA (CA Final Candidate)"],
    totalExperience: "7 years of total experience",
    coreExperience: "3 years of core professional accounting practice",
    industryExperience: [
      "Electrical Equipment Manufacturing & Repair",
      "E-Commerce",
      "Industrial Steam Accessories & Valves Distribution",
      "Wholesale/Retail Hardware Trade",
    ],
    mobile: "+91 88791 21125",
    mobileHref: "tel:+918879121125",
    summary:
      "Brings 7 years of overall professional experience, including 3 years in core professional accounting practice, supporting businesses across electrical equipment manufacturing and repair, e-commerce, industrial distribution, and hardware trade.",
  },
];
