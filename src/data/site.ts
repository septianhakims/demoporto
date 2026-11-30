/**
 * Data umum website — ganti isi di sini, semua halaman ikut berubah.
 */
export const site = {
  name: "Septian Hakim",
  role: "Creative",
  date: "November / 2026",
  intro:
    "Creative professional building content, websites, and search visibility for brands.",
  tags: ["Content", "Web", "SEO", "Event"],

  /**
   * Foto-foto di hero. Urutan = zona mouse dari KIRI ke KANAN.
   * Di HP fotonya berganti otomatis dengan urutan yang sama.
   *
   * - File: PNG background transparan, hitam-putih, taruh di public/images/poses/
   * - Pose yang file-nya belum ada otomatis dilewati.
   * - `isDefault`: foto yang tampil saat halaman dibuka / mouse belum bergerak.
   * - `label`: 2 baris teks di pojok kanan bawah saat pose itu tampil.
   */
  poses: [
    { image: "/images/poses/camera.png", label: ["Content", "Creator"] },
    { image: "/images/poses/default.png", label: ["Content • Web", "SEO • Event"], isDefault: true },
    { image: "/images/poses/laptop.png", label: ["Web Developer", "& SEO Specialist"] },
    { image: "/images/poses/event.png", label: ["Event", "Organization"] },
  ],

  about:
    "I'm Septian Hakim. I help brands get seen and found online: I make the content, build the website it lives on, and make sure people can find it on Google. I care about the story first, then every small detail that makes it work.",
  services: [
    "Content Production",
    "Video & Photography",
    "Web Development (WordPress)",
    "SEO",
    "Event Production",
  ],
  tools: [
    "Premiere Pro",
    "After Effects",
    "Photoshop",
    "WordPress",
    "Google Search Console",
    "Google Analytics",
  ],
  location: "Indonesia",
  availability: "Open for freelance and full-time roles",

  /**
   * Alamat website setelah online, untuk SEO (sitemap, preview link).
   * Di Vercel: Settings → Environment Variables → NEXT_PUBLIC_SITE_URL = https://domainlu.com
   */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  /** tampilkan tanda "Available for work" di hero */
  available: true,

  email: "your@email.com",

  /**
   * Nomor WhatsApp format internasional TANPA + dan spasi, contoh: "6281234567890".
   * Kosongkan ("") untuk menyembunyikan tombol WhatsApp.
   */
  whatsapp: "",
  whatsappMessage: "Hi Septian, I saw your portfolio and would like to talk about a project.",

  /** taruh file CV di public/ dengan nama ini → tombol "Download CV" muncul otomatis */
  cv: "/cv-septian-hakim.pdf",

  socials: [
    { label: "Instagram", href: "#" },
    { label: "TikTok", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "YouTube", href: "#" },
  ],
} as const;

export const whatsappLink = () =>
  site.whatsapp
    ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.whatsappMessage)}`
    : null;
