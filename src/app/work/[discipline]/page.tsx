// ============================================================================
// HALAMAN BIDANG: /work/seo-specialist, /work/web-developer, ...
// [discipline] dalam nama folder = bagian alamat yang isinya berubah-ubah.
// ============================================================================

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { disciplines, getDiscipline } from "@/data/disciplines";
import { projectsIn } from "@/data/projects";
import { toCard } from "@/lib/cards";
import { breadcrumbSchema } from "@/lib/schema";
import { DisciplineView } from "@/components/DisciplineView";

type Params = { params: Promise<{ discipline: string }> };

// hanya bidang yang terdaftar; alamat lain → 404
export const dynamicParams = false;

// bikin semua halaman bidang saat build
export function generateStaticParams() {
  return disciplines.map((d) => ({ discipline: d.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const d = getDiscipline((await params).discipline);
  if (!d) return {};
  return {
    title: d.title,
    description: d.intro,
    alternates: { canonical: `/work/${d.slug}` },
    openGraph: { title: d.title, description: d.intro, url: `/work/${d.slug}` },
  };
}

export default async function DisciplinePage({ params }: Params) {
  const d = getDiscipline((await params).discipline);
  if (!d) notFound();

  const items = projectsIn(d.slug).map(toCard);
  const others = disciplines
    .filter((o) => o.slug !== d.slug)
    .map((o) => ({ slug: o.slug, title: o.title, count: projectsIn(o.slug).length }));

  const crumbs = breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Work", path: "/work" },
    { name: d.title, path: `/work/${d.slug}` },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      <DisciplineView
        title={d.title}
        intro={d.intro}
        services={d.services}
        cta={d.cta}
        items={items}
        others={others}
      />
    </>
  );
}
