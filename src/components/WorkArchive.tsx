// ============================================================================
// TAMPILAN HALAMAN /work  (semua projek + filter per bidang)
// ----------------------------------------------------------------------------
// "use client" = komponen ini jalan di browser, karena butuh:
//   - useState  → mengingat filter yang sedang dipilih
//   - GSAP      → animasi
// ============================================================================
"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { ProjectCard, type CardItem } from "./ProjectCard";
import { Footer } from "./Footer";

// --- TIPE DATA --------------------------------------------------------------
// TypeScript: "bentuk" data yang wajib dikirim ke komponen ini.
type Props = {
  items: CardItem[];
  /** tombol filter: satu per bidang kerja */
  filters: { slug: string; title: string }[];
};

const ALL = "all";
const pad = (n: number) => String(n).padStart(2, "0"); // 3 → "03"

export function WorkArchive({ items, filters }: Props) {
  const root = useRef<HTMLElement>(null);

  // --- STATE ----------------------------------------------------------------
  // `active` = bidang yang dipilih ("all" atau slug bidang).
  const [active, setActive] = useState<string>(ALL);

  const visible = active === ALL ? items : items.filter((p) => p.discipline === active);

  // --- ANIMASI MASUK HALAMAN (jalan sekali) --------------------------------
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap
        .timeline({ defaults: { ease: "expo.out" } })
        .from(".archive__title .char", { yPercent: 115, duration: 1.3, stagger: 0.04 }, 0.1)
        .from(".archive__count", { opacity: 0, y: 20, duration: 1 }, 0.5)
        .from(".archive__filters > *", { opacity: 0, y: 16, duration: 0.9, stagger: 0.05 }, 0.5);
    },
    { scope: root }
  );

  // --- ANIMASI KARTU (jalan ulang setiap filter berubah) --------------------
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        ".archive__card",
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 1.1, ease: "expo.out", stagger: 0.08, clearProps: "all" }
      );
    },
    { scope: root, dependencies: [active] }
  );

  return (
    <main className="archive" id="main" ref={root}>
      <section className="archive__head">
        <h1 className="archive__title" aria-label="ARCHIVE">
          <span className="line" aria-hidden="true">
            {"ARCHIVE".split("").map((c, i) => (
              <span className="char" key={i}>
                {c}
              </span>
            ))}
          </span>
        </h1>
        <span className="archive__count">({pad(visible.length)})</span>
      </section>

      {/* Tombol filter: satu per bidang, dibuat dari array pakai .map() */}
      <div className="archive__filters" role="tablist" aria-label="Filter by field">
        {[{ slug: ALL, title: "All" }, ...filters].map((f) => (
          <button
            key={f.slug}
            type="button"
            role="tab"
            aria-selected={active === f.slug}
            className={`archive__filter${active === f.slug ? " is-active" : ""}`}
            onClick={() => setActive(f.slug)}
          >
            {f.title}
          </button>
        ))}
      </div>

      <ul className="archive__grid">
        {visible.map((p) => (
          <ProjectCard
            key={p.slug}
            item={p}
            index={items.indexOf(p) + 1}
            meta={`${p.disciplineTitle} · ${p.year}`}
            eager={items.indexOf(p) < 2}
          />
        ))}
      </ul>

      <div className="archive__end">
        <Footer />
      </div>
    </main>
  );
}
