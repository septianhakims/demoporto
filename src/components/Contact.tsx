"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion, revealIn } from "@/lib/gsap";
import { SectionHead } from "./SectionHead";
import { Footer } from "./Footer";
import { CopyEmail } from "./CopyEmail";
import { RollText } from "./Roll";
import { site, whatsappLink } from "@/data/site";

export function Contact({ cv }: { cv: string | null }) {
  const root = useRef<HTMLElement>(null);
  const wa = whatsappLink();

  // one quiet row of secondary links under the email
  const links = [
    ...(wa ? [{ label: "WhatsApp", href: wa }] : []),
    ...site.socials.map((s) => ({ label: s.label, href: s.href })),
  ];

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      revealIn(root.current!);
      gsap.from(".contact__email-text", {
        yPercent: 110,
        duration: 1.3,
        ease: "expo.out",
        scrollTrigger: { trigger: ".contact__email", start: "top 88%" },
      });
    },
    { scope: root }
  );

  return (
    <section className="section contact" id="contact" ref={root}>
      <SectionHead index="03" label="Contact" />

      <p className="contact__lead" data-reveal>
        Have a project in mind? Let&apos;s work together.
      </p>

      {/* the one thing to do here: email me */}
      <div className="contact__main">
        <a href={`mailto:${site.email}`} className="contact__email">
          <span className="contact__email-clip">
            <span className="contact__email-text">{site.email}</span>
          </span>
          <span className="contact__email-arrow" aria-hidden="true">
            ↗
          </span>
        </a>
        <div data-reveal>
          <CopyEmail email={site.email} />
        </div>
      </div>

      <div className="contact__more" data-reveal>
        <ul className="contact__links">
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} target="_blank" rel="noopener noreferrer" className="roll">
                <RollText>{l.label}</RollText>
              </a>
            </li>
          ))}
        </ul>
        {cv && (
          <a href={cv} download className="btn btn--ghost btn--sm">
            Download CV <span aria-hidden="true">↓</span>
          </a>
        )}
      </div>

      <Footer />
    </section>
  );
}
