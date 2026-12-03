import { disciplines, type DisciplineSlug } from "./disciplines";

/**
 * Daftar projek.
 *
 * Nambah projek baru = tambah satu objek di array `projects`.
 * Halaman /work/<discipline>/<slug> dibuat otomatis.
 * `discipline` wajib salah satu dari: "seo-specialist", "web-developer",
 * "content-creation" (lihat disciplines.ts).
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
  /**
   * "screenshot" = tampilkan gambar utuh di atas panel gelap, tanpa dipotong
   * (cocok untuk screenshot Search Console, Analytics, Yoast, dll.)
   */
  style?: "photo" | "screenshot";
};

/** Angka hasil, tampil besar. Contoh: { value: "+240%", label: "Organic traffic" } */
export type Stat = {
  value: string;
  label: string;
};

/** Satu postingan media sosial di dalam projek (lihat `posts`). */
export type Post = {
  /** link postingan Instagram atau video YouTube (YouTube diputar langsung di website) */
  url?: string;
  /**
   * File video sendiri di public/, contoh: "/videos/personal-work/edit-1.mp4".
   * Kalau diisi, kartu memutar video ini langsung di website (bukan buka Instagram).
   */
  file?: string;
  /** jenis konten = tombol filter, contoh: ["Match"], ["Funny"], ["Sponsor", "Graphic Design"] */
  types: string[];
  /** gambar / thumbnail yang disimpan sendiri di public/images/projects/<slug>/ */
  image: string;
  caption?: string;
  /** true = reels / video → ada tanda ▶ */
  video?: boolean;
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
  /**
   * true = website ini paling bagus dibuka di desktop (animasi scroll, layar lebar).
   * Muncul keterangan "Best viewed on desktop" di info projek, dekat tombol
   * Visit website, dan sebagai pengingat kecil saat dibuka di HP.
   */
  desktopFirst?: boolean;
  /** link website yang masih online → tombol "Visit website ↗" */
  link?: string;
  /** link skripsi di repository kampus → tombol "Read the thesis ↗" */
  paper?: string;
  /**
   * Link postingan atau akun Instagram → tombol "View on Instagram ↗".
   * Contoh: "https://www.instagram.com/namaakun/" atau link satu postingan.
   */
  instagram?: string;
  /**
   * Reels / postingan Instagram yang diputar langsung di halaman projek.
   * Copy link dari Instagram (⋯ → Copy link), contoh:
   *   reels: ["https://www.instagram.com/reel/ABC123xyz/"],
   * Bisa dari akun lu atau akun klien, asal postingannya publik.
   */
  reels?: string[];
  /**
   * Kumpulan postingan dengan filter per jenis konten (Match, Funny, Sponsor, …).
   * Tombol filter dibuat otomatis dari isi `types`.
   */
  posts?: Post[];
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
    slug: "anak-padel-series",
    title: "Anak Padel Series",
    discipline: "content-creation",
    category: "Social Media",
    year: 2026,
    role: ["Content Creation", "Graphic Design", "Social Media"],
    client: "Anak Padel Series × Dugout Club",
    context: "Jul – Sep 2026",
    tools: ["CapCut", "Canva"],
    summary:
      "Content creator for Anak Padel Series, producing short-form video and graphic design for the community's Instagram.",
    description: [
      "Anak Padel Series is a padel community in BSD City, Tangerang. From July to September 2026 I handled its Instagram content, covering match days, sponsor announcements and community moments.",
      "My work covered the full content cycle: planning ideas, shooting on location, editing short-form videos in CapCut, and designing feed posts and announcements in Canva. The goal was to keep the account active and consistent throughout the season, balancing informative posts with lighter, entertaining content that keeps the community engaged.",
    ],
    instagram: "https://www.instagram.com/anakpadelseries/",
    posts: [
      {
        url: "https://www.instagram.com/p/DbGLy0smrqn/",
        types: ["Graphic Design"],
        image: img("anak-padel-series", "syamanah-jersey.jpg"),
        caption: "Official jersey announcement design",
      },
      {
        url: "https://www.instagram.com/reel/Db3LTIqyAjg/",
        types: ["Video"],
        image: img("anak-padel-series", "pov-bola-lob.jpg"),
        caption: "POV: dapet bola lob",
        video: true,
      },
      {
        url: "https://www.instagram.com/reel/DcIsGVxi8CS/",
        types: ["Video"],
        image: img("anak-padel-series", "lomba-agustusan.jpg"),
        caption: "Lomba Agustusan, HUT RI ke-81",
        video: true,
      },
    ],
    cover: img("anak-padel-series", "cover.jpg"),
    gallery: [],
  },
  {
    // ===== KALIO RAYA — lengkapi: periode, tools, link IG akun, postingan lain =====
    slug: "kalio-raya",
    title: "Kalio Raya",
    discipline: "content-creation",
    category: "Social Media",
    year: 2026,
    role: ["Content Creation", "KOL Collaboration"],
    client: "Kalio Raya",
    summary:
      "Social media content for Kalio Raya, a food brand, including collaborations with KOLs to introduce its menu to new audiences.",
    description: [
      "Kalio Raya is a food brand that relies on social media to bring in new customers. Alongside the brand's own content, I worked with KOLs (key opinion leaders) on collaboration videos, so the menu reached audiences who already trust those creators.",
    ],
    instagram: "https://www.instagram.com/ayamkalioraya_/",
    posts: [
      {
        url: "https://www.instagram.com/reel/DOVVtcLkj9p/",
        types: ["KOL Collaboration"],
        image: img("kalio-raya", "kol-pecel.jpg"),
        caption: "Cobain makan pecel yang berbeda dari pecel biasanya",
        video: true,
      },
      {
        url: "https://www.instagram.com/reel/DOacSFYChAy/",
        types: ["Video"],
        image: img("kalio-raya", "bumbu-kalio.jpg"),
        caption: "“Bumbu kalionya mana?”",
        video: true,
      },
    ],
    cover: img("kalio-raya", "cover.jpg"),
    gallery: [],
  },
  {
    // ===== PROJEK PRIBADI — tambahkan karya di `posts` =====
    slug: "personal-work",
    title: "Personal Work",
    discipline: "content-creation",
    category: "Personal Project",
    year: 2026,
    role: ["Video Editing", "Graphic Design"],
    tools: ["CapCut", "Canva"],
    summary:
      "Self-initiated video edits and graphic design, made outside client work to explore new styles and sharpen my craft.",
    description: [
      "Not every piece starts with a brief. These are personal projects where I try new editing techniques, pacing and visual styles without the constraints of a client.",
      "Working this way keeps my skills moving forward, and many of the ideas tested here end up in the content I make for brands.",
    ],
    posts: [
      {
        file: "/videos/personal-work/edit-1.mp4",
        types: ["Video Editing"],
        image: img("personal-work", "edit-1.jpg"),
        caption: "Kinetic typography edit #1",
      },
      {
        file: "/videos/personal-work/edit-2.mp4",
        types: ["Video Editing"],
        image: img("personal-work", "edit-2.jpg"),
        caption: "Kinetic typography edit #2",
      },
      {
        file: "/videos/personal-work/edit-3.mp4",
        types: ["Video Editing"],
        image: img("personal-work", "edit-3.jpg"),
        caption: "Kinetic typography edit #3",
      },
      {
        file: "/videos/personal-work/edit-4.mp4",
        types: ["Video Editing"],
        image: img("personal-work", "edit-4.jpg"),
        caption: "Podcast clip with animated captions",
      },
      {
        url: "https://youtu.be/kvie8f-5ssY",
        types: ["Video Editing"],
        image: img("personal-work", "ergonomi.jpg"),
        caption: "Ergonomics at the computer: an explainer video",
        video: true,
      },
    ],
    cover: img("personal-work", "cover.jpg"),
    gallery: [],
  },
  {
    slug: "portfolio-website",
    title: "Portfolio Website",
    discipline: "web-developer",
    category: "Personal Project",
    year: 2026,
    role: ["Design", "Front-end Development", "Technical SEO"],
    tools: ["Next.js", "TypeScript", "React", "GSAP", "Lenis", "Git"],
    summary:
      "The website you're on: a fast, minimalist portfolio where every field and project gets its own page, built from a single data file.",
    description: [
      "I wanted a portfolio that feels editorial and calm, but still shows that I can build for the web. The design is mostly typography and space: one big headline, a black-and-white photo, and small details instead of heavy effects.",
      "It's built with Next.js and TypeScript. All projects live in one typed data file, and the homepage, the field pages and each project page are generated from it, so adding a project means adding one entry. The hero swaps between three photos of me as the mouse moves across the screen, and cycles through them automatically on phones. Motion runs on GSAP with Lenis smooth scrolling, animating only transform and opacity so it stays smooth, and it switches off for visitors who prefer reduced motion.",
      "Because I also work in SEO, the site is built to be found: every page is pre-rendered, with its own title, description and canonical URL, plus an automatic sitemap, a generated social preview image, and structured data for my profile and page breadcrumbs.",
    ],
    cover: img("portfolio-website", "cover.jpg"),
    gallery: [
      { src: img("portfolio-website", "01-hero.png"), layout: "full", style: "screenshot", caption: "Homepage hero" },
      { src: img("portfolio-website", "02-hero-laptop.png"), layout: "full", style: "screenshot", caption: "Moving the mouse to the right switches the photo and label" },
      { src: img("portfolio-website", "03-work.png"), layout: "full", style: "screenshot", caption: "Work, grouped by field" },
      { src: img("portfolio-website", "05-mobile.png"), layout: "full", style: "screenshot", caption: "Mobile" },
    ],
  },
  {
    slug: "avor-archive",
    title: "AVØR Archive",
    discipline: "web-developer",
    category: "Concept Website",
    context: "Personal project · Fictional brand",
    year: 2026,
    role: ["Web Design", "Front-end Development", "Motion"],
    tools: ["HTML", "CSS", "JavaScript", "GSAP", "Lenis", "Vercel"],
    summary:
      "A concept website for AVØR, a fictional fashion brand: an editorial visual archive for a black-and-white winter collection, built to be scrolled slowly and looked at closely.",
    description: [
      "AVØR is a brand I made up for this personal project, so I could design a full website without a client brief. It presents a winter collection the way a gallery would: few words, large type and every piece given room. The site opens on one subject shown from three angles, moves into an exhibition section where a jacket sits in front of oversized headlines, and ends in an archive of sixteen plates.",
      "I built it with plain HTML, CSS and JavaScript, using GSAP (ScrollTrigger, SplitText, Draggable and Inertia) for scroll-driven animation and a draggable curved gallery, and Lenis for smooth scrolling. It's deployed on Vercel and adapts to mobile with its own layout.",
      "All model photos and product images on the site are AI-generated; the brand, the clothing and the people shown are not real.",
    ],
    link: "https://avor-winter.vercel.app/",
    desktopFirst: true,
    cover: img("avor-archive", "cover.jpg"),
    gallery: [
      { src: img("avor-archive", "01-hero.png"), layout: "full", style: "screenshot", caption: "Hero: one subject, three angles" },
      { src: img("avor-archive", "02-exhibition.png"), layout: "full", style: "screenshot", caption: "Exhibition section" },
      { src: img("avor-archive", "03-archive.png"), layout: "full", style: "screenshot", caption: "Curved archive gallery and footer" },
      { src: img("avor-archive", "04-mobile.png"), layout: "full", style: "screenshot", caption: "Mobile" },
    ],
  },
  {
    slug: "villa-hakim",
    title: "Villa Hakim",
    discipline: "web-developer",
    category: "Concept Website",
    context: "Personal project · Fictional villa",
    year: 2026,
    role: ["Web Design", "Front-end Development", "Motion"],
    tools: ["HTML", "CSS", "JavaScript", "Canvas", "Lenis", "Vercel"],
    summary:
      "A concept booking website for a private villa above the clouds of Puncak, told as one slow scroll from morning fog to dusk.",
    description: [
      "Villa Hakim is a place I made up for this personal project. The site walks visitors through a single day at the villa in six chapters, from morning fog and arrival to the rooms, the infinity pool and sunset, and ends with a reservation form.",
      "I built it with plain HTML, CSS and JavaScript. Each chapter is an image sequence drawn on a canvas and driven by scroll, with Lenis for smooth scrolling, a preloader that prepares the frames first, and a separate layout for mobile. It's deployed on Vercel.",
      "All photos of the villa, the rooms and the landscape are AI-generated; the villa and its location are not real.",
    ],
    link: "https://villahakim.vercel.app/",
    desktopFirst: true,
    cover: img("villa-hakim", "cover.jpg"),
    gallery: [
      { src: img("villa-hakim", "01-hero.png"), layout: "full", style: "screenshot", caption: "Hero: morning fog" },
      { src: img("villa-hakim", "02-arrival.png"), layout: "full", style: "screenshot", caption: "Arrival, drawn frame by frame as you scroll" },
      { src: img("villa-hakim", "03-room.png"), layout: "full", style: "screenshot", caption: "Rooms" },
      { src: img("villa-hakim", "04-pool.png"), layout: "full", style: "screenshot", caption: "Infinity pool" },
      { src: img("villa-hakim", "05-reservation.png"), layout: "full", style: "screenshot", caption: "Reservation form" },
      { src: img("villa-hakim", "06-mobile.png"), layout: "full", style: "screenshot", caption: "Mobile" },
    ],
  },
  {
    slug: "kogl",
    title: "KOGL",
    discipline: "web-developer",
    category: "Concept Website",
    context: "Personal project · Fictional brand",
    year: 2026,
    role: ["Web Design", "Front-end Development", "Motion"],
    tools: ["HTML", "CSS", "JavaScript", "Canvas", "Vercel"],
    summary:
      "A concept website for KOGL, a fictional perfume house whose bottles are carved from raw stone, told as a dark, slow scroll from a single bottle to the full collection.",
    description: [
      "KOGL is a fragrance brand I invented for this personal project. The site introduces it like a product film: a single bottle born in the dark, the cap lifting off as you scroll, then three stones and three scents, a short essay on the brand and the fragrance notes for each one.",
      "I built it as a single page with plain HTML, CSS and JavaScript. The scroll-driven chapters are image sequences drawn on a canvas, with sections revealed as they come into view, and it's deployed on Vercel.",
      "All bottles, stones and product photos on the site are AI-generated; the brand and its products are not real.",
    ],
    link: "https://parfumekogl.vercel.app/",
    desktopFirst: true,
    cover: img("kogl", "cover.jpg"),
    gallery: [
      { src: img("kogl", "01-hero.png"), layout: "full", style: "screenshot", caption: "Hero: Fragrance Beyond Form" },
      { src: img("kogl", "02-born-in-the-dark.png"), layout: "full", style: "screenshot", caption: "Chapter 01: the bottle revealed as you scroll" },
      { src: img("kogl", "03-carved-by-time.png"), layout: "full", style: "screenshot", caption: "The cap lifts frame by frame" },
      { src: img("kogl", "04-collection.png"), layout: "full", style: "screenshot", caption: "Three stones, three stories" },
      { src: img("kogl", "05-essence.png"), layout: "full", style: "screenshot", caption: "The essence" },
      { src: img("kogl", "06-notes.png"), layout: "full", style: "screenshot", caption: "Fragrance notes" },
      { src: img("kogl", "07-mobile.png"), layout: "full", style: "screenshot", caption: "Mobile" },
    ],
  },
  {
    slug: "gafumi-store",
    title: "Gafumi Store",
    discipline: "seo-specialist",
    category: "E-commerce SEO",
    year: 2026,
    role: ["Keyword Research", "On-page SEO", "Search Console"],
    client: "Gafumi Store",
    tools: ["WordPress", "WooCommerce", "Yoast SEO", "Google Search Console"],
    summary:
      "Optimised a kids' clothing product page so it shows up on Google for the exact words parents type when they search.",
    description: [
      "Gafumi Store sells children's clothing through its own website. On Google, its product pages compete with marketplaces and social media shops such as Tokopedia and Instagram.",
      "For the Kaos Anak Explorer product page I set \"kaos anak explorer\" as the focus keyphrase in Yoast SEO, then wrote the SEO title, a short URL slug and a meta description around it, describing the product the way a parent would search for it.",
      "Google Search Console confirmed the page was indexed, and it appeared in Google results for \"kaos anak explorer\" with its own title, description and price, alongside Tokopedia and Instagram. The store has since closed; the screenshots below were taken while it was live.",
    ],
    stats: [
      { value: "Indexed", label: "Google Search Console" },
      { value: "Page 1", label: "Google, “kaos anak explorer”" },
    ],
    cover: img("gafumi-store", "cover.jpg"),
    gallery: [
      { src: img("gafumi-store", "01-yoast-keyphrase.png"), layout: "half", style: "screenshot", caption: "Focus keyphrase in Yoast SEO" },
      { src: img("gafumi-store", "02-yoast-meta.png"), layout: "half", style: "screenshot", caption: "SEO title, slug and meta description" },
      { src: img("gafumi-store", "03-search-console.png"), layout: "full", style: "screenshot", caption: "Google Search Console: URL is on Google" },
      { src: img("gafumi-store", "04-google-result.png"), layout: "full", style: "screenshot", caption: "Google search result for “kaos anak explorer”" },
    ],
  },
  {
    slug: "sukadesain-studio",
    title: "Suka Desain Studio",
    discipline: "seo-specialist",
    category: "Local SEO",
    year: 2025,
    role: ["Local SEO", "On-page SEO", "Analytics"],
    client: "Suka Desain Studio",
    tools: ["WordPress", "Google Search Console", "Google Analytics 4"],
    summary:
      "Local SEO for an interior design studio in West Jakarta that took its website to the first organic result for “konsultan interior di joglo”.",
    description: [
      "Suka Desain Studio is an interior design consultancy in Joglo, West Jakarta. People looking for an interior consultant search with their area in the query, and the results are dominated by the Google Maps business listings of competing studios.",
      "I optimised the website around local search intent: a dedicated page for interior consultation in Joglo, with the title, meta description and content written around how people actually search for it, then tracked the results in Google Analytics.",
      "The website ranked first in organic results for “konsultan interior di joglo”, right below the Maps listings. Over one month (30 Jun – 28 Jul 2025) it brought in 363 active users, and the consultation page was the most viewed page with 676 views. The website is no longer online; the screenshots below were taken while it was live.",
    ],
    stats: [
      { value: "#1", label: "Organic, “konsultan interior di joglo”" },
      { value: "363", label: "Active users in one month" },
      { value: "676", label: "Views on the consultation page" },
    ],
    cover: img("sukadesain-studio", "cover.jpg"),
    gallery: [
      { src: img("sukadesain-studio", "01-google-result.png"), layout: "full", style: "screenshot", caption: "Google search for “konsultan interior di joglo”: first organic result" },
      { src: img("sukadesain-studio", "02-analytics.png"), layout: "full", style: "screenshot", caption: "Google Analytics 4, 30 Jun – 28 Jul 2025" },
    ],
  },
];                                     // ← penutup daftar (jangan dihapus)

export function getProject(discipline: string, slug: string) {
  return projects.find((p) => p.discipline === discipline && p.slug === slug);
}

/** Alamat halaman projek, contoh: /work/seo-specialist/gafumi-store */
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
