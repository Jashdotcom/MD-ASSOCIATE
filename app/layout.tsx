import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { firmData } from "@/data/firm";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#10212B",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Mehta & Shah Chartered Accountants | Tax, Audit & Advisory",
  description:
    "Mehta & Shah Chartered Accountants provides professional taxation, audit, accounting, GST and business advisory services to businesses, entrepreneurs, and individuals in Mumbai and across India.",
  keywords: [
    "Chartered Accountants Mumbai",
    "Mehta and Shah CA",
    "Taxation Consultant Mumbai",
    "GST Advisory India",
    "Statutory Audit Services",
    "Accounting & Bookkeeping",
    "Business Advisory Andheri",
  ],
  authors: [{ name: "Mehta & Shah Chartered Accountants" }],
  creator: "Mehta & Shah Chartered Accountants",
  publisher: "Mehta & Shah Chartered Accountants",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://mehtashahca.com",
    title: "Mehta & Shah Chartered Accountants | Tax, Audit & Advisory",
    description:
      "Clarity in Numbers. Confidence in Decisions. Professional taxation, audit, accounting, GST and business advisory services.",
    siteName: firmData.name,
  },
  twitter: {
    card: "summary_large_image",
    title: "Mehta & Shah Chartered Accountants | Tax, Audit & Advisory",
    description:
      "Clarity in Numbers. Confidence in Decisions. Professional taxation, audit, and advisory services.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AccountingService",
    name: firmData.name,
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
    description: firmData.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${firmData.contact.address.line1}, ${firmData.contact.address.line2}`,
      addressLocality: firmData.contact.address.city,
      addressRegion: firmData.contact.address.state,
      postalCode: firmData.contact.address.pincode,
      addressCountry: "IN",
    },
    telephone: firmData.contact.phone,
    email: firmData.contact.email,
    url: "https://mehtashahca.com",
    priceRange: "$$",
    openingHours: "Mo-Sa 09:30-18:30",
  };

  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable} scroll-smooth`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-ivory font-sans text-charcoal antialiased selection:bg-gold selection:text-white flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
