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
      "I build websites that load fast and work on every screen: in WordPress when the owner wants to update it themselves, or in Next.js when it needs to be custom.",
    services: ["WordPress", "Next.js & React", "Company Profiles", "Landing Pages", "Speed Optimisation"],
    cta: "Need a website?",
  },
  {
    slug: "content-creation",
    title: "Content Creation",
    intro:
      "Video, photo and social content built around one clear idea, from concept and shooting to the final edit, including content and coverage for communities and events.",
    services: ["Video Production", "Photography", "Editing", "Social Media Content", "Event Content"],
    cta: "Need content for your brand?",
  },
] as const satisfies readonly DisciplineInfo[];

/** "seo-specialist" | "web-developer" | "content-creation" */
export type DisciplineSlug = (typeof disciplines)[number]["slug"];
export type Discipline = (typeof disciplines)[number];

export function getDiscipline(slug: string): Discipline | undefined {
  return disciplines.find((d) => d.slug === slug);
}
