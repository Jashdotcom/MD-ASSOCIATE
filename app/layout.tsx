import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { companyData } from "@/data/company";

const cormorant = localFont({
  src: "../public/fonts/cormorant-garamond-latin-wght.woff2",
  variable: "--font-cormorant",
  weight: "400 700",
  style: "normal",
  display: "swap",
});

const manrope = localFont({
  src: "../public/fonts/manrope-latin-wght.woff2",
  variable: "--font-manrope",
  weight: "300 700",
  style: "normal",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#342C58",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(companyData.siteUrl),
  title: {
    default: `${companyData.name} | Accounting, Compliance & Financial Operations for MSMEs`,
    template: `%s | ${companyData.name}`,
  },
  description: companyData.introduction,
  keywords: [
    "MD & ASSOCIATE",
    "MSME accounting services",
    "payroll management",
    "statutory compliance and tax filing",
    "GST return filing GSTR-1 GSTR-3B GSTR-9",
    "Tally Prime accounting",
    "e-commerce payment reconciliation",
    "financial operations management",
  ],
  authors: [{ name: companyData.name }],
  creator: companyData.name,
  publisher: companyData.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: companyData.siteUrl,
    title: `${companyData.name} | ${companyData.tagline}`,
    description: companyData.supportingTagline,
    siteName: companyData.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${companyData.name} | ${companyData.tagline}`,
    description: companyData.supportingTagline,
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
    "@type": "ProfessionalService",
    name: companyData.name,
    description: companyData.introduction,
    url: companyData.siteUrl,
    address: companyData.officeAddress.full,
    telephone: companyData.partnerContacts.map((p) => p.phone),
  };

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${cormorant.variable} ${manrope.variable} scroll-smooth`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-white font-sans text-charcoal antialiased selection:bg-brand selection:text-white flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
