import type { MetadataRoute } from "next";
import { companyData } from "@/data/company";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = companyData.siteUrl.replace(/\/$/, "");

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
