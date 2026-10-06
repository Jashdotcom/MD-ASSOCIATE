export interface Partner {
  id: string;
  name: string;
  prefix: string;
  title: string;
  qualification: string;
  experience: string;
  specializations: string[];
  bio: string;
  detailedBio?: string[];
  image: string;
  imageAlt: string;
  linkedin?: string;
  email?: string;
}

export const partners: Partner[] = [
  {
    id: "arjun-mehta",
    name: "Arjun Mehta",
    prefix: "CA",
    title: "Founding Partner",
    qualification: "Chartered Accountant",
    experience: "9+ Years",
    specializations: [
      "Direct & Indirect Taxation",
      "GST Advisory",
      "Business Advisory",
      "Corporate Compliance",
    ],
    bio: "CA Arjun Mehta is a Chartered Accountant with extensive experience in taxation, GST advisory, and business consulting. He works closely with businesses and entrepreneurs to simplify complex financial and regulatory matters and help them make informed decisions.",
    detailedBio: [
      "CA Arjun Mehta brings over 9 years of comprehensive experience across corporate taxation, indirect tax frameworks, and strategic advisory. He has successfully represented enterprises before statutory authorities and structured tax-efficient business operations.",
      "His approach combines rigorous technical scrutiny with commercial practicality, ensuring clients remain fully compliant while optimizing capital efficiency and regulatory exposure.",
    ],
    image: "https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Portrait of CA Arjun Mehta, Founding Partner at Mehta & Shah",
    linkedin: "https://linkedin.com/company/mehta-shah-ca",
    email: "arjun.mehta@mehtashahca.com",
  },
  {
    id: "riya-shah",
    name: "Riya Shah",
    prefix: "CA",
    title: "Founding Partner",
    qualification: "Chartered Accountant",
    experience: "7+ Years",
    specializations: [
      "Audit & Assurance",
      "Accounting & Financial Reporting",
      "Compliance",
      "Advisory",
    ],
    bio: "CA Riya Shah is a Chartered Accountant specializing in audit, assurance, accounting, and regulatory compliance. She focuses on delivering accurate, practical, and transparent financial solutions tailored to the needs of growing businesses.",
    detailedBio: [
      "CA Riya Shah possesses over 7 years of specialized expertise in statutory audits, internal control frameworks, and financial reporting standards (Ind AS / AS).",
      "Her analytical precision and structured audit methodology help fast-growing organizations instill robust financial discipline and maintain uncompromising transparency with stakeholders.",
    ],
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Portrait of CA Riya Shah, Founding Partner at Mehta & Shah",
    linkedin: "https://linkedin.com/company/mehta-shah-ca",
    email: "riya.shah@mehtashahca.com",
  },
];
