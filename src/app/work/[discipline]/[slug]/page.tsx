// ============================================================================
// HALAMAN PROJEK: /work/<bidang>/<projek>, contoh /work/seo-specialist/gafumi-store
// ============================================================================

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects, getProject, getAdjacent, projectUrl } from "@/data/projects";
import { getDiscipline } from "@/data/disciplines";
import { publicImage, publicFile, imageSize } from "@/lib/images";
import { breadcrumbSchema } from "@/lib/schema";
import { ProjectView } from "@/components/ProjectView";

type Params = { params: Promise<{ discipline: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ discipline: p.discipline, slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { discipline, slug } = await params;
  const project = getProject(discipline, slug);
  if (!project) return {};
  const cover = publicImage(project.cover);
  const url = projectUrl(project);
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: project.title,
      description: project.summary,
      // cover projek kalau ada, kalau belum pakai gambar preview utama
      images: [cover ?? "/opengraph-image"],
    },
  };
}

export default async function ProjectPage({ params }: Params) {
  const { discipline, slug } = await params;
  const project = getProject(discipline, slug);
  const field = getDiscipline(discipline);
  if (!project || !field) notFound();

  const { index, total, next } = getAdjacent(project);

  const crumbs = breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Work", path: "/work" },
    { name: field.title, path: `/work/${field.slug}` },
    { name: project.title, path: projectUrl(project) },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      <ProjectView
        title={project.title}
        discipline={{ slug: field.slug, title: field.title }}
        category={project.category}
        year={project.year}
        role={project.role}
        client={project.client}
        context={project.context}
        tools={project.tools}
        stats={project.stats}
        link={project.link}
        paper={project.paper}
        desktopFirst={project.desktopFirst}
        instagram={project.instagram}
        reels={project.reels}
        posts={project.posts?.map((post) => ({
          url: post.url,
          file: post.file ? publicFile(post.file) : null,
          types: post.types,
          image: publicImage(post.image),
          path: post.image,
          caption: post.caption,
          video: post.video,
        }))}
        summary={project.summary}
        description={project.description}
        video={project.video}
        cover={{ src: publicImage(project.cover), path: project.cover }}
        gallery={project.gallery.map((g) => ({
          src: publicImage(g.src),
          path: g.src,
          caption: g.caption,
          layout: g.layout ?? "full",
          style: g.style ?? "photo",
          size: g.style === "screenshot" ? imageSize(g.src) : null,
        }))}
        next={{ href: projectUrl(next), title: next.title }}
        index={index}
        total={total}
      />
    </>
  );
}
