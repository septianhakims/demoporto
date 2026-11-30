"use client";

import { useEffect, useRef } from "react";
import { ScrollTrigger } from "@/lib/gsap";
import { lenisStore } from "./SmoothScroll";

declare global {
  interface Window {
    instgrm?: { Embeds: { process(): void } };
  }
}

/**
 * Turns any Instagram post / reel link into its clean permalink,
 * e.g. "https://instagram.com/reel/ABC123/?igsh=xyz" → "https://www.instagram.com/reel/ABC123/".
 * Returns null for anything that isn't a post, reel or IGTV link.
 */
export function instagramPermalink(url: string): string | null {
  const m = url.match(/^https?:\/\/(?:www\.)?instagram\.com\/(?:[\w.]+\/)?(p|reel|reels|tv)\/([\w-]+)/i);
  if (!m) return null;
  const type = m[1].toLowerCase() === "reels" ? "reel" : m[1].toLowerCase();
  return `https://www.instagram.com/${type}/${m[2]}/`;
}

let loader: Promise<void> | null = null;
function loadInstagramScript(): Promise<void> {
  if (window.instgrm) return Promise.resolve();
  loader ??= new Promise<void>((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "https://www.instagram.com/embed.js";
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => {
      loader = null;
      reject(new Error("Instagram embed script failed to load"));
    };
    document.body.appendChild(s);
  });
  return loader;
}

/**
 * Official Instagram embed, loaded only when it's about to scroll into view.
 * If the script is blocked, a plain "View on Instagram" link stays visible instead.
 */
export function InstagramEmbed({ url }: { url: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const permalink = instagramPermalink(url);

  useEffect(() => {
    const el = ref.current;
    if (!el || !permalink) return;

    // the embed grows once Instagram renders it → re-measure scroll positions
    let timer: ReturnType<typeof setTimeout>;
    const ro = new ResizeObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        lenisStore.current?.resize();
        ScrollTrigger.refresh();
      }, 200);
    });
    ro.observe(el);

    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        loadInstagramScript()
          .then(() => window.instgrm?.Embeds.process())
          .catch(() => {});
      },
      { rootMargin: "600px 0px" }
    );
    io.observe(el);

    return () => {
      io.disconnect();
      ro.disconnect();
      clearTimeout(timer);
    };
  }, [permalink]);

  if (!permalink) return null;

  // Instagram's script swaps this blockquote for an iframe, so React must not own it:
  // it's injected as HTML. The permalink is rebuilt from a strict pattern above, so it's safe.
  const html =
    `<blockquote class="instagram-media" data-instgrm-permalink="${permalink}" data-instgrm-version="14">` +
    `<a href="${permalink}" target="_blank" rel="noopener noreferrer">View on Instagram ↗</a>` +
    `</blockquote>`;

  return <div className="ig" ref={ref} dangerouslySetInnerHTML={{ __html: html }} />;
}
