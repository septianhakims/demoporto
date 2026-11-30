"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion, revealIn } from "@/lib/gsap";
import { SectionHead } from "./SectionHead";
import { site } from "@/data/site";

export function About({ cv }: { cv: string | null }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      revealIn(root.current!);

      // words light up while scrolling
      gsap.fromTo(
        ".about__statement .w",
        { opacity: 0.16 },
        {
          opacity: 1,
          stagger: 0.1,
          ease: "none",
          scrollTrigger: {
            trigger: ".about__statement",
            start: "top 78%",
            end: "bottom 50%",
            scrub: 0.6,
          },
        }
      );
    },
    { scope: root }
  );

  const words = site.about.split(/\s+/);

  return (
    <section className="section about" id="about" ref={root}>
      <SectionHead index="01" label="About" />

      <p className="about__statement">
        {words.map((w, i) => (
          <span key={i}>
            <span className="w">{w}</span>
            {i < words.length - 1 ? " " : ""}
          </span>
        ))}
      </p>

      <div className="about__grid">
        <div className="about__col" data-reveal>
          <h3 className="label">What I do</h3>
          <ul>
            {site.services.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
        <div className="about__col" data-reveal>
          <h3 className="label">Tools</h3>
          <ul>
            {site.tools.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
        <div className="about__col" data-reveal>
          <h3 className="label">Based in</h3>
          <ul>
            <li>{site.location}</li>
            <li className="muted">{site.availability}</li>
          </ul>
          {cv && (
            <a href={cv} download className="btn btn--ghost btn--sm about__cv">
              Download CV <span aria-hidden="true">↓</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
