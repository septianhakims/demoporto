"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion, revealIn } from "@/lib/gsap";
import { SectionHead } from "./SectionHead";
import { Footer } from "./Footer";
import { RollText } from "./Roll";
import { CopyEmail } from "./CopyEmail";
import { site, whatsappLink } from "@/data/site";

export function Contact({ cv }: { cv: string | null }) {
  const root = useRef<HTMLElement>(null);
  const wa = whatsappLink();

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      revealIn(root.current!);
      gsap.from(".contact__big .line > span", {
        yPercent: 110,
        duration: 1.4,
        ease: "expo.out",
        stagger: 0.1,
        scrollTrigger: { trigger: ".contact__big", start: "top 85%" },
      });
    },
    { scope: root }
  );

  return (
    <section className="section contact" id="contact" ref={root}>
      <SectionHead index="03" label="Contact" />

      <p className="contact__lead" data-reveal>
        Have a project in mind?
      </p>

      <a href={wa ?? `mailto:${site.email}`} className="contact__big" {...(wa ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        <span className="line">
          <span>Let&apos;s work</span>
        </span>
        <span className="line">
          <span>
            together <i className="contact__arrow">&#8599;</i>
          </span>
        </span>
      </a>

      <div className="contact__row">
        <div className="contact__reach" data-reveal>
          <a href={`mailto:${site.email}`} className="contact__mail">
            {site.email}
          </a>
          <div className="contact__actions">
            <CopyEmail email={site.email} />
            {wa && (
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn--sm">
                WhatsApp <span aria-hidden="true">↗</span>
              </a>
            )}
            {cv && (
              <a href={cv} download className="btn btn--ghost btn--sm">
                Download CV <span aria-hidden="true">↓</span>
              </a>
            )}
          </div>
        </div>

        <ul className="contact__social" data-reveal>
          {site.socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="roll">
                <RollText>{s.label}</RollText>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <Footer />
    </section>
  );
}
