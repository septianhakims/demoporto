"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion, revealIn } from "@/lib/gsap";
import { SectionHead } from "./SectionHead";
import { RollText } from "./Roll";

/** One row on the homepage = one field of work (SEO, Web, Content, Event). */
export type WorkItem = {
  slug: string;
  title: string;
  /** number of projects in this field */
  count: number;
  /** cover of the first project in this field that has an image, or null */
  cover: string | null;
};

export function WorkList({ items, total }: { items: WorkItem[]; total: number }) {
  const root = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      revealIn(root.current!);

      // cursor-follow preview, desktop only
      if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

      const list = listRef.current!;
      const preview = previewRef.current!;
      gsap.set(preview, { xPercent: -50, yPercent: -50, scale: 0.7 });
      const xTo = gsap.quickTo(preview, "x", { duration: 0.7, ease: "power3" });
      const yTo = gsap.quickTo(preview, "y", { duration: 0.7, ease: "power3" });

      let current = -1;
      let z = 1;

      const show = () => gsap.to(preview, { autoAlpha: 1, scale: 1, duration: 0.6, ease: "expo.out" });
      const hide = () => gsap.to(preview, { autoAlpha: 0, scale: 0.7, duration: 0.5, ease: "power3.out" });

      const onMove = (e: PointerEvent) => {
        xTo(e.clientX);
        yTo(e.clientY);
      };
      const onEnterList = (e: PointerEvent) => gsap.set(preview, { x: e.clientX, y: e.clientY });
      const onLeaveList = () => {
        hide();
        current = -1;
      };
      const onOver = (e: PointerEvent) => {
        const row = (e.target as HTMLElement).closest<HTMLElement>(".work__item");
        if (!row) return;
        const i = Number(row.dataset.index);
        if (i === current) return;
        current = i;

        const layer = preview.querySelector<HTMLElement>(`[data-layer="${i}"]`);
        if (!layer) return void hide(); // no image yet for this project
        show();
        layer.style.zIndex = String(++z);
        gsap.fromTo(
          layer,
          { clipPath: "inset(100% 0% 0% 0%)", scale: 1.15 },
          { clipPath: "inset(0% 0% 0% 0%)", scale: 1, duration: 0.8, ease: "expo.out", overwrite: true }
        );
      };

      list.addEventListener("pointermove", onMove);
      list.addEventListener("pointerenter", onEnterList);
      list.addEventListener("pointerleave", onLeaveList);
      list.addEventListener("pointerover", onOver);
      return () => {
        list.removeEventListener("pointermove", onMove);
        list.removeEventListener("pointerenter", onEnterList);
        list.removeEventListener("pointerleave", onLeaveList);
        list.removeEventListener("pointerover", onOver);
      };
    },
    { scope: root }
  );

  return (
    <section className="section work" id="work" ref={root}>
      <SectionHead index="02" label="Work" />

      <ul className="work__list" ref={listRef}>
        {items.map((p, i) => (
          <li className="work__item" data-index={i} data-reveal key={p.slug}>
            <Link href={`/work/${p.slug}`} className="work__link">
              <span className="work__num">{String(i + 1).padStart(2, "0")}</span>
              <span className="work__name">{p.title}</span>
              <span className="work__cat">
                ({String(p.count).padStart(2, "0")}) {p.count === 1 ? "Project" : "Projects"}
              </span>
              <span className="work__year work__arrow" aria-hidden="true">
                &rarr;
              </span>
            </Link>
            {p.cover && (
              <Link href={`/work/${p.slug}`} className="work__thumb" tabIndex={-1} aria-hidden="true">
                <Image src={p.cover} alt="" fill sizes="100vw" />
              </Link>
            )}
          </li>
        ))}
      </ul>

      <Link href="/work" className="work__all roll" data-reveal>
        <RollText>{`View all work (${String(total).padStart(2, "0")}) →`}</RollText>
      </Link>

      <div className="work__preview" ref={previewRef} aria-hidden="true">
        {items.map(
          (p, i) =>
            p.cover && (
              <div className="work__preview-img" data-layer={i} key={p.slug}>
                <Image src={p.cover} alt="" fill sizes="360px" />
              </div>
            )
        )}
      </div>
    </section>
  );
}
