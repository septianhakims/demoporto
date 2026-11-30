import type { MetadataRoute } from "next";
import { site } from "@/data/site";

// → /robots.txt : izinkan Google membaca semua halaman + kasih tahu lokasi sitemap
export default function robots(): MetadataRoute.Robots {
  const base = site.url.replace(/\/$/, "");
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${base}/sitemap.xml`,
  };
}
