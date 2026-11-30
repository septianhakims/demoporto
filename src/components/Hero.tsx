"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { intro } from "@/lib/intro";
import { lenisStore, scrollToTarget } from "./SmoothScroll";
import { site } from "@/data/site";
import type { Pose } from "@/lib/poses";

const TITLE = "PORTFOLIO";
const AUTO_DELAY = 3; // seconds between poses on touch devices
const pad = (n: number) => String(n).padStart(2, "0");

export function Hero({ poses }: { poses: Pose[] }) {
  const root = useRef<HTMLElement>(null);
  const defaultIndex = Math.max(0, poses.findIndex((p) => p.isDefault));
  // Only the very first visit shows the preloader; client-side returns skip it.
  const [withLoader] = useState(() => !intro.played);
  const [loaderDone, setLoaderDone] = useState(false);

  useGSAP(
    (_ctx, contextSafe) => {
      const q = gsap.utils.selector(root);
      const reduce = prefersReducedMotion();

      if (reduce) {
        intro.played = true;
        setLoaderDone(true);
        return;
      }

      // scroll parallax
      gsap
        .timeline({
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        })
        .to(q(".hero__title"), { yPercent: 45, scale: 0.94, ease: "none" }, 0)
        .to(q(".hero__photo"), { yPercent: 14, ease: "none" }, 0)
        .to(q(".hero__left, .hero__tags"), { y: -60, opacity: 0, ease: "none" }, 0);

      // ---------------------------------------------------------------
      // Pose switching
      //   desktop: the screen is split into vertical zones (one per pose),
      //            and the pose follows the mouse
      //   touch:   poses cycle automatically while the hero is on screen
      // Only opacity/transform change, so switching never causes lag.
      // ---------------------------------------------------------------
      const poseEls = q(".hero__pose");
      const labelEls = q(".hero__label");
      const countEl = q(".hero__count-num")[0];
      let current = defaultIndex;
      let ready = false;

      const show = contextSafe!((i: number) => {
        if (!ready || i === current || !poseEls[i]) return;
        const prev = current;
        current = i;
        gsap.to(poseEls[prev], { opacity: 0, duration: 0.35, ease: "power2.out", overwrite: true });
        gsap.fromTo(poseEls[i], { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.55, ease: "expo.out", overwrite: true });
        gsap.to(labelEls[prev], { opacity: 0, y: -8, duration: 0.25, ease: "power2.in", overwrite: true });
        gsap.fromTo(labelEls[i], { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.5, ease: "expo.out", delay: 0.08, overwrite: true });
        if (countEl) countEl.textContent = pad(i + 1);
      });

      const cleanups: (() => void)[] = [];

      // called once the intro is done, so poses never switch mid-intro
      function startPoses() {
        ready = true;
        const n = poseEls.length;
        if (n < 2) return;

        if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
          const onMove = (e: PointerEvent) => {
            if (window.scrollY > window.innerHeight) return; // hero not visible
            show(Math.min(n - 1, Math.floor(e.clientX / (window.innerWidth / n))));
          };
          const onLeave = () => show(defaultIndex);
          window.addEventListener("pointermove", onMove, { passive: true });
          document.documentElement.addEventListener("pointerleave", onLeave);
          cleanups.push(() => {
            window.removeEventListener("pointermove", onMove);
            document.documentElement.removeEventListener("pointerleave", onLeave);
          });
        } else {
          const cycle = gsap.delayedCall(AUTO_DELAY, () => {
            show((current + 1) % n);
            cycle.restart(true);
          });
          // pause while the hero is scrolled out of view (saves battery)
          ScrollTrigger.create({
            trigger: root.current,
            start: "top top",
            end: "bottom top",
            onToggle: (self) => (self.isActive ? cycle.resume() : cycle.pause()),
          });
        }
      }

      // coming back from another page: short reveal, no loader
      if (!withLoader) {
        gsap.from(q(".char"), { yPercent: 115, duration: 1.1, ease: "expo.out", stagger: 0.04 });
        gsap.from(q(".hero__stack"), { yPercent: 12, opacity: 0, duration: 1.2, ease: "expo.out", delay: 0.1 });
        startPoses();
        return;
      }

      const headerItems = gsap.utils.toArray<HTMLElement>(".header > *");
      const fadeIns = [...headerItems, ...q(".hero__left, .hero__tags")];

      gsap.set(q(".char"), { yPercent: 115 });
      gsap.set(q(".hero__stack"), { yPercent: 22, opacity: 0 });
      gsap.set(fadeIns, { y: 18, opacity: 0 });

      const play = contextSafe!(() => {
        const lenis = lenisStore.current;
        lenis?.stop();

        const num = q(".loader__num")[0];
        const count = { v: 0 };

        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .to(count, {
            v: 100,
            duration: 0.9,
            ease: "power2.inOut",
            onUpdate: () => {
              if (num) num.textContent = String(Math.round(count.v));
            },
          })
          .to(q(".loader__bar span"), { scaleX: 1, duration: 0.9, ease: "power2.inOut" }, 0)
          .to(q(".loader__top, .loader__count, .loader__bar"), {
            opacity: 0, y: -30, duration: 0.4, ease: "power2.in", stagger: 0.03,
          }, "+=0.05")
          .add(() => lenis?.scrollTo(0, { immediate: true, force: true }))
          .to(q(".loader"), { yPercent: -100, duration: 0.9, ease: "expo.inOut" }, "-=0.2")
          .to(q(".char"), { yPercent: 0, duration: 1.3, stagger: 0.045 }, "-=0.45")
          .to(q(".hero__stack"), { yPercent: 0, opacity: 1, duration: 1.5 }, "<0.2")
          .to(fadeIns, { y: 0, opacity: 1, duration: 1, ease: "power3.out", stagger: 0.07 }, "<0.35")
          .add(() => {
            intro.played = true;
            setLoaderDone(true);
            lenis?.start();
            if (window.location.hash) scrollToTarget(window.location.hash);
            startPoses();
          }, "<0.2");
      });

      // wait for fonts + photo (max 1.5s) so nothing pops in mid-animation
      let cancelled = false;
      const img = q(".hero__pose")[defaultIndex] as HTMLImageElement | undefined;
      const imgReady = new Promise<void>((resolve) => {
        if (!img || img.complete) return resolve();
        img.addEventListener("load", () => resolve(), { once: true });
        img.addEventListener("error", () => resolve(), { once: true });
      });
      Promise.race([
        Promise.all([document.fonts.ready, imgReady]),
        new Promise((r) => setTimeout(r, 1500)),
      ]).then(() => !cancelled && play());

      return () => {
        cancelled = true;
        cleanups.forEach((fn) => fn());
      };
    },
    { scope: root }
  );

  return (
    <section className="hero" id="top" ref={root}>
      {withLoader && !loaderDone && (
        <div className="loader" aria-hidden="true">
          <div className="loader__top">
            <span>{site.name}</span>
            <span>Portfolio &copy;2026</span>
          </div>
          <div className="loader__count">
            <span className="loader__num">0</span>
          </div>
          <div className="loader__bar">
            <span />
          </div>
        </div>
      )}

      <h1 className="hero__title" aria-label="Portfolio">
        <span className="line" aria-hidden="true">
          {TITLE.split("").map((c, i) => (
            <span className="char" key={i}>
              {c}
            </span>
          ))}
        </span>
      </h1>

      <figure className="hero__photo">
        {/* all poses are stacked on top of each other; only one is visible */}
        <div className="hero__stack">
          {poses.map((p, i) => (
            <Image
              key={p.src}
              src={p.src}
              alt={i === defaultIndex ? site.name : ""}
              aria-hidden={i === defaultIndex ? undefined : true}
              width={p.width}
              height={p.height}
              loading="eager"
              fetchPriority={i === defaultIndex ? "high" : "low"}
              sizes="(max-width: 680px) 60vw, 30vw"
              className={`hero__pose${i === defaultIndex ? " is-active" : ""}`}
            />
          ))}
        </div>
      </figure>

      <div className="hero__left">
        {site.available && (
          <p className="hero__status">
            <span className="hero__dot" aria-hidden="true" />
            Available for work
          </p>
        )}
        <p className="hero__intro">{site.intro}</p>
      </div>
      <div className="hero__tags">
        {poses.length > 1 && (
          <span className="hero__count label" aria-hidden="true">
            (<span className="hero__count-num">{pad(defaultIndex + 1)}</span>/{pad(poses.length)})
          </span>
        )}
        <div className="hero__labels">
          {poses.map((p, i) => (
            <p className={`hero__label${i === defaultIndex ? " is-active" : ""}`} key={p.src}>
              {p.label[0]}
              <br />
              {p.label[1]}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
