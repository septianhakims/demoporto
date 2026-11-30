import { site } from "@/data/site";

/** Breadcrumb structured data, e.g. Home › Work › SEO Specialist › SEO Thesis */
export function breadcrumbSchema(items: { name: string; path: string }[]) {
  const base = site.url.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${base}${item.path}`,
    })),
  };
}
