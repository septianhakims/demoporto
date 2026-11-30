// ============================================================================
// HALAMAN /work
// ----------------------------------------------------------------------------
// Lokasi file = alamat halaman:
//   src/app/page.tsx                          → /
//   src/app/work/page.tsx                     → /work          ← file ini
//   src/app/work/[discipline]/page.tsx        → /work/seo-specialist, ...
//   src/app/work/[discipline]/[slug]/page.tsx → /work/seo-specialist/thesis-seo, ...
//
// File ini adalah "Server Component": jalan di server (atau saat build),
// jadi boleh baca file di komputer (cek gambar ada / tidak).
// Bagian yang interaktif (klik filter, animasi) ada di <WorkArchive />.
// ============================================================================

import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { disciplines } from "@/data/disciplines";
import { toCard } from "@/lib/cards";
import { WorkArchive } from "@/components/WorkArchive";

export const metadata: Metadata = {
  title: "Work",
  description: "All projects across SEO, web development, content creation and event organization.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  // 1. Ubah data projek ke bentuk kartu
  const items = projects.map(toCard);

  // 2. Tombol filter = daftar bidang kerja
  const filters = disciplines.map((d) => ({ slug: d.slug, title: d.title }));

  // 3. Kirim ke komponen tampilan
  return <WorkArchive items={items} filters={filters} />;
}
