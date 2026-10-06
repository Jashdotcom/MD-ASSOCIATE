export interface FirmContact {
  address: {
    line1: string;
    line2: string;
    city: string;
    state: string;
    pincode: string;
    full: string;
  };
  phone: string;
  phoneRaw: string;
  email: string;
  whatsapp: string;
  whatsappUrl: string;
  workingHours: string;
}

export interface FirmSocials {
  instagram: {
    handle: string;
    url: string;
  };
  linkedin: {
    handle: string;
    url: string;
  };
}

export interface FirmData {
  name: string;
  shortName: string;
  tagline: string;
  subtagline: string;
  description: string;
  extendedDescription: string;
  contact: FirmContact;
  socials: FirmSocials;
  navLinks: { name: string; href: string }[];
}

export const firmData: FirmData = {
  name: "Mehta & Shah Chartered Accountants",
  shortName: "Mehta & Shah",
  tagline: "Clarity in Numbers. Confidence in Decisions.",
  subtagline: "A modern Chartered Accountancy firm delivering rigorous financial clarity and strategic counsel to empower sustainable growth.",
  description:
    "A modern Chartered Accountancy firm providing taxation, audit, accounting and business advisory services to businesses, entrepreneurs and individuals.",
  extendedDescription:
    "Founded on the tenets of integrity, precision, and forward-thinking advisory, Mehta & Shah bridges complex regulatory mandates with pragmatic commercial solutions. We partner with business leaders and high-net-worth individuals across India to navigate taxation, compliance, and strategic financial governance.",
  contact: {
    address: {
      line1: "501, Business Square",
      line2: "Andheri East",
      city: "Mumbai",
      state: "Maharashtra",
      pincode: "400069",
      full: "501, Business Square, Andheri East, Mumbai, Maharashtra 400069",
    },
    phone: "+91 98765 43210",
    phoneRaw: "+919876543210",
    email: "info@mehtashahca.com",
    whatsapp: "+91 98765 43210",
    whatsappUrl: "https://wa.me/919876543210?text=Hello%20Mehta%20%26%20Shah%20team%2C%20I%20would%20like%20to%20inquire%20about%20your%20services.",
    workingHours: "Monday – Saturday: 9:30 AM – 6:30 PM",
  },
  socials: {
    instagram: {
      handle: "@mehtashahca",
      url: "https://instagram.com/mehtashahca",
    },
    linkedin: {
      handle: "/company/mehta-shah-ca",
      url: "https://linkedin.com/company/mehta-shah-ca",
    },
  },
  navLinks: [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Partners", href: "/partners" },
    { name: "Insights", href: "/insights" },
    { name: "Contact", href: "/contact" },
  ],
};
