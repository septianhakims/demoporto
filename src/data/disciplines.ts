/**
 * Bidang kerja — tampil di homepage (bagian Work) dan punya halaman sendiri:
 *   /work/<slug>             → halaman bidang + daftar projeknya
 *   /work/<slug>/<projek>    → detail projek
 *
 * Urutan di sini = urutan tampil di website.
 */

type DisciplineInfo = {
  slug: string;
  title: string;
  /** 1–2 kalimat: apa yang lu kerjakan di bidang ini */
  intro: string;
  /** layanan / keahlian di bidang ini */
  services: string[];
  /** ajakan kontak di bawah halaman bidang */
  cta: string;
};

export const disciplines = [
  {
    slug: "seo-specialist",
    title: "SEO Specialist",
    intro:
      "I help websites get found on Google: keyword research, on-page optimisation and technical fixes, then measuring what actually changed.",
    services: ["Keyword Research", "On-page SEO", "Technical SEO", "Search Console & Analytics"],
    cta: "Want your website found on Google?",
  },
  {
    slug: "web-developer",
    title: "Web Developer",
    intro:
      "I build WordPress websites that load fast, work on every screen and are easy for the owner to update without calling a developer.",
    services: ["WordPress", "Company Profiles", "Landing Pages", "Speed Optimisation"],
    cta: "Need a website?",
  },
  {
    slug: "content-creation",
    title: "Content Creation",
    intro:
      "Video, photo and social content built around one clear idea, from concept and shooting to the final edit.",
    services: ["Video Production", "Photography", "Editing", "Social Media Content"],
    cta: "Need content for your brand?",
  },
  {
    slug: "event-organization",
    title: "Event Organization",
    intro:
      "Planning and running events on the ground, from the first rundown and crew briefing to documentation people still share afterwards.",
    services: ["Event Planning", "Production", "Crew Coordination", "Event Documentation"],
    cta: "Planning an event?",
  },
] as const satisfies readonly DisciplineInfo[];

/** "seo-specialist" | "web-developer" | "content-creation" | "event-organization" */
export type DisciplineSlug = (typeof disciplines)[number]["slug"];
export type Discipline = (typeof disciplines)[number];

export function getDiscipline(slug: string): Discipline | undefined {
  return disciplines.find((d) => d.slug === slug);
}
