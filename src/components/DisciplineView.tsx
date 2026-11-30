"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion, revealIn } from "@/lib/gsap";
import { ProjectCard, type CardItem } from "./ProjectCard";
import { Footer } from "./Footer";
import { RollText } from "./Roll";

type Props = {
  title: string;
  intro: string;
  services: readonly string[];
  cta: string;
  items: CardItem[];
  /** the other fields, for "Other fields" links at the bottom */
  others: { slug: string; title: string; count: number }[];
};

const pad = (n: number) => String(n).padStart(2, "0");

export function DisciplineView({ title, intro, services, cta, items, others }: Props) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap
        .timeline({ defaults: { ease: "expo.out" } })
        .from(".field__title .char", { yPercent: 115, duration: 1.3, stagger: 0.03 }, 0.1)
        .from(".field__top > *, .field__intro, .field__services li", {
          opacity: 0, y: 18, duration: 1, ease: "power3.out", stagger: 0.05,
        }, 0.4);

      gsap.from(".archive__card", {
        opacity: 0, y: 60, duration: 1.1, ease: "expo.out", stagger: 0.08, delay: 0.5, clearProps: "all",
      });

      revealIn(root.current!);
    },
    { scope: root }
  );

  return (
    <main className="field" id="main" ref={root}>
      <section className="field__head">
        <div className="field__top">
          <Link href="/work" className="roll">
            <RollText>← All work</RollText>
          </Link>
          <span className="label">
            ({pad(items.length)}) {items.length === 1 ? "Project" : "Projects"}
          </span>
        </div>

        <h1 className="field__title" aria-label={title}>
          {title.split(" ").map((word, w) => (
            <span className="line" aria-hidden="true" key={w}>
              {word.split("").map((c, i) => (
                <span className="char" key={i}>
                  {c}
                </span>
              ))}
            </span>
          ))}
        </h1>

        <div className="field__about">
          <p className="field__intro">{intro}</p>
          <ul className="field__services">
            {services.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </section>

      {items.length > 0 ? (
        <ul className="archive__grid">
          {items.map((p, i) => (
            <ProjectCard key={p.slug} item={p} index={i + 1} meta={`${p.category} · ${p.year}`} eager={i < 2} />
          ))}
        </ul>
      ) : (
        <p className="field__empty">Projects coming soon.</p>
      )}

      <section className="section field__end">
        <div className="project__cta" data-reveal>
          <span className="label">{cta}</span>
          <Link href="/#contact" className="project__cta-link">
            Let&apos;s talk <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <nav className="field__others" aria-label="Other fields" data-reveal>
          <span className="label">Other fields</span>
          <ul>
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/work/${o.slug}`} className="field__other">
                  <span className="field__other-name">{o.title}</span>
                  <span className="label">({pad(o.count)})</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Footer />
      </section>
    </main>
  );
}
