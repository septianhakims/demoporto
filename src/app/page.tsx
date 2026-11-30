import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { WorkList } from "@/components/WorkList";
import { Contact } from "@/components/Contact";
import { projects, projectsIn } from "@/data/projects";
import { disciplines } from "@/data/disciplines";
import { site } from "@/data/site";
import { publicImage, publicFile } from "@/lib/images";
import { getPoses } from "@/lib/poses";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  // homepage Work section = one row per field; each links to /work/<field>
  const items = disciplines.map((d) => {
    const list = projectsIn(d.slug);
    const cover = list.map((p) => publicImage(p.cover)).find(Boolean) ?? null;
    return { slug: d.slug, title: d.title, count: list.length, cover };
  });

  // null when public/cv-....pdf doesn't exist yet → buttons stay hidden
  const cv = publicFile(site.cv);

  return (
    <main id="main">
      <Hero poses={getPoses()} />
      <About cv={cv} />
      <WorkList items={items} total={projects.length} />
      <Contact cv={cv} />
    </main>
  );
}
