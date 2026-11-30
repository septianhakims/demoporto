"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export { gsap, ScrollTrigger, useGSAP };

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Shared scroll reveals for [data-reveal] blocks and section rules inside `scope`. */
export function revealIn(scope: Element) {
  const blocks = gsap.utils.toArray<HTMLElement>("[data-reveal]", scope);
  if (blocks.length) {
    const show = (els: Element[], delay = 0) =>
      gsap.to(els, {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "expo.out",
        stagger: 0.08,
        delay,
        // hand control back to CSS so hover states keep working
        clearProps: "opacity,transform",
      });

    // Blocks already on screen animate right away — ScrollTrigger only fires
    // on scroll, so waiting for it could leave them hidden until the user scrolls.
    const fold = window.innerHeight * 0.9;
    const onScreen = blocks.filter((el) => el.getBoundingClientRect().top < fold);
    const below = blocks.filter((el) => !onScreen.includes(el));

    gsap.set(blocks, { opacity: 0, y: 40 });
    if (onScreen.length) show(onScreen, 0.3);
    if (below.length) {
      ScrollTrigger.batch(below, {
        start: "top 90%",
        once: true,
        onEnter: (batch) => show(batch),
      });
    }
  }

  gsap.utils.toArray<HTMLElement>(".rule", scope).forEach((el) => {
    gsap.from(el, {
      scaleX: 0,
      duration: 1.4,
      ease: "expo.out",
      scrollTrigger: { trigger: el, start: "top 92%" },
    });
  });

  gsap.utils.toArray<HTMLElement>(".section-head .label", scope).forEach((el) => {
    gsap.from(el, {
      y: 14,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 92%" },
    });
  });
}
