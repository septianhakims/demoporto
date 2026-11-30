"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

/** Imperative handle, readable from anywhere (e.g. inside async animation code). */
export const lenisStore: { current: Lenis | null } = { current: null };

const LenisContext = createContext<Lenis | null>(null);
export const useLenis = () => useContext(LenisContext);

/** Smoothly scroll to "#id" / 0, with or without Lenis. */
export function scrollToTarget(target: string | number, duration = 1.6) {
  const lenis = lenisStore.current;
  if (lenis) {
    lenis.scrollTo(target, { duration });
    return;
  }
  if (typeof target === "number") window.scrollTo({ top: target, behavior: "smooth" });
  else document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    if (prefersReducedMotion()) return;

    const instance = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    instance.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    lenisStore.current = instance;
    setLenis(instance);

    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      lenisStore.current = null;
      setLenis(null);
    };
  }, []);

  // New page → start at the top (unless we're jumping to a section like /#work)
  useEffect(() => {
    if (!window.location.hash) lenis?.scrollTo(0, { immediate: true, force: true });
    // the new page's scroll animations were just created — measure them once
    // the layout has settled so anything already on screen fires right away
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [pathname, lenis]);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
