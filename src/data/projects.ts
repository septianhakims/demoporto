import { disciplines, type DisciplineSlug } from "./disciplines";

/**
 * Daftar projek.
 *
 * Nambah projek baru = tambah satu objek di array `projects`.
 * Halaman /work/<discipline>/<slug> dibuat otomatis.
 * `discipline` wajib salah satu dari: "seo-specialist", "web-developer",
 * "content-creation", "event-organization" (lihat disciplines.ts).
 *
 * Gambar disimpan di: public/images/projects/<slug>/
 *   cover.jpg  → gambar utama (dipakai juga untuk preview di homepage)
 *   01.jpg, 02.jpg, ... → galeri
 * Kalau file gambarnya belum ada, website menampilkan kotak placeholder.
 */

export type GalleryItem = {
  src: string;
  caption?: string;
  /** "full" = lebar penuh, "half" = dua gambar berdampingan */
  layout?: "full" | "half";
};

/** Angka hasil, tampil besar. Contoh: { value: "+240%", label: "Organic traffic" } */
export type Stat = {
  value: string;
  label: string;
};

export type Project = {
  slug: string;
  title: string;
  /** bidang kerja — menentukan projek ini masuk ke halaman bidang yang mana */
  discipline: DisciplineSlug;
  /** label jenis projek yang lebih spesifik, contoh: "Internship", "Thesis", "Video" */
  category: string;
  year: number;
  role: string[];
  client?: string;
  /** konteks projek, contoh: "Internship · PT Nama" atau "Undergraduate Thesis · Universitas X" */
  context?: string;
  /** tools yang dipakai di projek ini, contoh: ["WordPress", "Elementor"] */
  tools?: string[];
  /** angka hasil (PageSpeed, ranking, traffic, dll.) */
  stats?: Stat[];
  /** link website yang masih online → tombol "Visit website ↗" */
  link?: string;
  /** link skripsi di repository kampus → tombol "Read the thesis ↗" */
  paper?: string;
  /** satu kalimat ringkas, tampil besar di bagian overview */
  summary: string;
  /** paragraf penjelasan */
  description: string[];
  cover: string;
  gallery: GalleryItem[];
  /** link embed YouTube/Vimeo, contoh: https://www.youtube.com/embed/VIDEO_ID */
  video?: string;
};

const img = (slug: string, file: string) => `/images/projects/${slug}/${file}`;

export const projects: Project[] = [
  {
    slug: "brand-campaign",
    title: "Brand Campaign",
    discipline: "content-creation",
    category: "Campaign",
    year: 2026,
    role: ["Creative Direction", "Video", "Editing"],
    client: "Client Name",
    summary:
      "A short campaign built around one simple idea, shot in two days and cut for every platform.",
    description: [
      "Write the background of the project here: who it was for, what the goal was, and what made it challenging.",
      "Then explain your approach and what you were responsible for, and close with the result: reach, engagement, or feedback from the client.",
    ],
    cover: img("brand-campaign", "cover.jpg"),
    gallery: [
      { src: img("brand-campaign", "01.jpg"), layout: "full" },
      { src: img("brand-campaign", "02.jpg"), layout: "half" },
      { src: img("brand-campaign", "03.jpg"), layout: "half" },
    ],
  },
  {
    // ===== PROJEK MAGANG — isi data asli nanti =====
    slug: "internship-website",
    title: "Company Website",
    discipline: "web-developer",
    category: "Internship",
    year: 2025,
    role: ["Web Development", "SEO"],
    context: "Internship · Company Name",
    tools: ["WordPress", "Elementor", "Yoast SEO"],
    summary:
      "Rebuilt the company website during my internship so it loads faster, works on every screen and can be found on Google.",
    description: [
      "Problem: describe what was wrong with the old website, or why the company needed a new one.",
      "Approach: explain the parts you handled yourself, such as structure, design, building pages in WordPress, speed optimisation and on-page SEO.",
      "Result: what changed after launch, for example faster load times or better search visibility.",
    ],
    stats: [
      { value: "95", label: "PageSpeed score" },
      { value: "12", label: "Pages built" },
      { value: "+40%", label: "Organic traffic" },
    ],
    link: "https://example.com",
    cover: img("internship-website", "cover.jpg"),
    gallery: [
      { src: img("internship-website", "01.jpg"), layout: "full", caption: "Homepage, desktop" },
      { src: img("internship-website", "02.jpg"), layout: "half", caption: "Mobile view" },
      { src: img("internship-website", "03.jpg"), layout: "half", caption: "Service page" },
    ],
  },
  {
    slug: "festival-recap",
    title: "Festival Recap",
    discipline: "event-organization",
    category: "Festival",
    year: 2025,
    role: ["Event Production", "Photography"],
    client: "Client Name",
    summary:
      "Three days on the ground, from crew briefing to the final recap video the morning after.",
    description: [
      "Describe the event, your role in the production, and how the team was organized.",
      "Share what you captured and how the content was used afterwards.",
    ],
    cover: img("festival-recap", "cover.jpg"),
    gallery: [
      { src: img("festival-recap", "01.jpg"), layout: "half" },
      { src: img("festival-recap", "02.jpg"), layout: "half" },
      { src: img("festival-recap", "03.jpg"), layout: "full" },
    ],
  },
  {
    // ===== PROJEK SKRIPSI — isi data asli nanti =====
    slug: "thesis-seo",
    title: "SEO Thesis",
    discipline: "seo-specialist",
    category: "Thesis",
    year: 2025,
    role: ["Research", "Web Development", "SEO"],
    context: "Undergraduate Thesis · University Name",
    tools: ["WordPress", "Google Search Console", "Google Analytics", "PageSpeed Insights"],
    summary:
      "Built and optimised a website as a research case, then measured how on-page SEO changed its visibility on Google.",
    description: [
      "Problem: the question your thesis tried to answer, in one or two plain sentences.",
      "Approach: the method you used, for example keyword research, on-page optimisation and technical fixes, and the tools you measured with.",
      "Result: the numbers from your testing, such as ranking positions, clicks, impressions or performance scores before and after.",
    ],
    stats: [
      { value: "Top 3", label: "Target keyword" },
      { value: "+180%", label: "Impressions" },
      { value: "98", label: "SEO score" },
    ],
    link: "https://example.com",
    paper: "https://repository.example.ac.id",
    cover: img("thesis-seo", "cover.jpg"),
    gallery: [
      { src: img("thesis-seo", "01.jpg"), layout: "full", caption: "Search Console, before and after" },
      { src: img("thesis-seo", "02.jpg"), layout: "half", caption: "Website, desktop" },
      { src: img("thesis-seo", "03.jpg"), layout: "half", caption: "Website, mobile" },
    ],
  },
  {
    slug: "product-launch",
    title: "Product Launch",
    discipline: "content-creation",
    category: "Video",
    year: 2025,
    role: ["Concept", "Shooting", "Editing"],
    client: "Client Name",
    summary: "A launch film that shows the product in use instead of just telling people about it.",
    description: [
      "Explain the brief and the concept behind the film.",
      "Walk through the production and the final deliverables.",
    ],
    cover: img("product-launch", "cover.jpg"),
    gallery: [
      { src: img("product-launch", "01.jpg"), layout: "full" },
      { src: img("product-launch", "02.jpg"), layout: "half" },
      { src: img("product-launch", "03.jpg"), layout: "half" },
    ],
  },
  {
    slug: "social-series",
    title: "Social Series",
    discipline: "content-creation",
    category: "Social Media",
    year: 2024,
    role: ["Content Strategy", "Social Media"],
    summary: "A weekly content series planned, produced and published over six months.",
    description: [
      "Describe the series format, the audience, and the posting rhythm.",
      "Share what worked, what you changed along the way, and the numbers at the end.",
    ],
    cover: img("social-series", "cover.jpg"),
    gallery: [
      { src: img("social-series", "01.jpg"), layout: "half" },
      { src: img("social-series", "02.jpg"), layout: "half" },
    ],
  },                              // ← akhir projek Social Series (sudah ada)
  {                                    // ← mulai projek BARU
    slug: "wedding-film",
    title: "Wedding Film",
    discipline: "content-creation",
    category: "Video",
    year: 2026,
    role: ["Shooting", "Editing"],
    client: "Andi & Sari",
    summary: "A wedding film that feels like the day itself, not a slideshow.",
    description: [
      "Paragraf pertama: latar belakang projek.",
      "Paragraf kedua: apa yang lu kerjakan dan hasilnya.",
    ],
    cover: img("wedding-film", "cover.jpg"),
    gallery: [
      { src: img("wedding-film", "01.jpg"), layout: "full" },
      { src: img("wedding-film", "02.jpg"), layout: "half" },
      { src: img("wedding-film", "03.jpg"), layout: "half" },
    ],
    video: "https://www.youtube.com/embed/ID_VIDEO",
  },                                   // ← akhir projek baru
];                                     // ← penutup daftar (jangan dihapus)

export function getProject(discipline: string, slug: string) {
  return projects.find((p) => p.discipline === discipline && p.slug === slug);
}

/** Alamat halaman projek, contoh: /work/seo-specialist/thesis-seo */
export function projectUrl(p: Pick<Project, "discipline" | "slug">) {
  return `/work/${p.discipline}/${p.slug}`;
}

/** Semua projek di satu bidang, sesuai urutan di atas. */
export function projectsIn(discipline: DisciplineSlug) {
  return projects.filter((p) => p.discipline === discipline);
}

/**
 * Posisi projek di bidangnya + projek berikutnya.
 * Projek berikutnya diambil dari bidang yang sama; kalau bidangnya cuma
 * punya 1 projek, lanjut ke projek pertama di bidang berikutnya.
 */
export function getAdjacent(p: Project) {
  const siblings = projectsIn(p.discipline);
  const index = siblings.findIndex((s) => s.slug === p.slug);
  if (siblings.length > 1) {
    return { index, total: siblings.length, next: siblings[(index + 1) % siblings.length] };
  }
  const order = disciplines.map((d) => d.slug);
  const start = order.indexOf(p.discipline);
  for (let step = 1; step <= order.length; step++) {
    const nextDiscipline = order[(start + step) % order.length];
    const first = projectsIn(nextDiscipline)[0];
    if (first && first.slug !== p.slug) return { index, total: siblings.length, next: first };
  }
  return { index, total: siblings.length, next: p };
}
