import type { MetadataRoute } from "next";
import { absUrl } from "@/lib/urls";

export default function robots(): MetadataRoute.Robots {
  // Vercel preview / development deployments must never be indexed; only the production deployment is.
  const nonProd = !!process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production";
  if (nonProd) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/studio", "/thank-you", "/inquiry-list"] },
    sitemap: absUrl("/sitemap.xml"),
    host: absUrl(),
  };
}
