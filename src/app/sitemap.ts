import type { MetadataRoute } from "next";
import { projects, projectUrl } from "@/data/projects";
import { disciplines } from "@/data/disciplines";
import { site } from "@/data/site";

// → /sitemap.xml : daftar semua halaman untuk Google
export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  const now = new Date();

  return [
    { url: `${base}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/work`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    ...disciplines.map((d) => ({
      url: `${base}/work/${d.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...projects.map((p) => ({
      url: `${base}${projectUrl(p)}`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
