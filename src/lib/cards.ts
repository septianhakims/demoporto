import "server-only";
import { projectUrl, type Project } from "@/data/projects";
import { getDiscipline } from "@/data/disciplines";
import { publicImage } from "./images";
import type { CardItem } from "@/components/ProjectCard";

/** Turns a project into the small, serialisable shape the cards need. */
export function toCard(p: Project): CardItem {
  return {
    slug: p.slug,
    href: projectUrl(p),
    title: p.title,
    discipline: p.discipline,
    disciplineTitle: getDiscipline(p.discipline)?.title ?? p.discipline,
    category: p.category,
    year: p.year,
    cover: publicImage(p.cover),
    coverPath: p.cover,
  };
}
