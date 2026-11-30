"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { lenisStore } from "./SmoothScroll";
import { Media } from "./Media";

export type PostItem = {
  /** link to the post (Instagram etc.) */
  url?: string;
  /** own video file in /public — played on the site instead of opening a link */
  file?: string | null;
  types: string[];
  image: string | null;
  path: string;
  caption?: string;
  video?: boolean;
};

const ALL = "All";

/**
 * Grid of posts inside one project, filterable by content type.
 * A card either opens its link (e.g. Instagram) or plays its own video file in a lightbox.
 */
export function PostGrid({ posts, moreUrl }: { posts: PostItem[]; moreUrl?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(ALL);
  const [playing, setPlaying] = useState<PostItem | null>(null);

  // filter buttons, in the order the types first appear in the data
  const types = useMemo(() => {
    const seen: string[] = [];
    posts.forEach((p) => p.types.forEach((t) => !seen.includes(t) && seen.push(t)));
    return seen;
  }, [posts]);

  const visible = active === ALL ? posts : posts.filter((p) => p.types.includes(active));

  // cards animate in again every time the filter changes
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        ".post",
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.9, ease: "expo.out", stagger: 0.05, clearProps: "all" }
      );
    },
    { scope: root, dependencies: [active] }
  );

  const card = (p: PostItem, hover: string) => (
    <>
      <div className="post__media">
        <Media src={p.image} path={p.path} alt={p.caption ?? p.types.join(", ")} sizes="(max-width: 680px) 50vw, 33vw" />
        {(p.video || p.file) && (
          <span className="post__badge" aria-label="Video">
            ▶
          </span>
        )}
        <span className="post__hover" aria-hidden="true">
          {hover}
        </span>
      </div>
      <div className="post__info">
        <span className="label">{p.types.join(" · ")}</span>
        {p.caption && <span className="post__caption">{p.caption}</span>}
      </div>
    </>
  );

  return (
    <div className="posts" ref={root}>
      {types.length > 1 && (
        <div className="archive__filters posts__filters" role="tablist" aria-label="Filter by content type">
          {[ALL, ...types].map((t) => {
            const count = t === ALL ? posts.length : posts.filter((p) => p.types.includes(t)).length;
            return (
              <button
                key={t}
                type="button"
                role="tab"
                aria-selected={active === t}
                className={`archive__filter${active === t ? " is-active" : ""}`}
                onClick={() => setActive(t)}
              >
                {t} <span className="posts__count">{count}</span>
              </button>
            );
          })}
        </div>
      )}

      <ul className="posts__grid">
        {visible.map((p, i) => (
          <li className="post" key={p.url ?? p.file ?? p.path ?? i}>
            {p.file ? (
              <button type="button" className="post__link post__play" onClick={() => setPlaying(p)}>
                {card(p, "Play video")}
              </button>
            ) : p.url ? (
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="post__link">
                {card(p, "View on Instagram ↗")}
              </a>
            ) : (
              <div className="post__link">{card(p, "")}</div>
            )}
          </li>
        ))}
      </ul>

      {moreUrl && (
        <a href={moreUrl} target="_blank" rel="noopener noreferrer" className="btn btn--ghost posts__more">
          See more on Instagram <span aria-hidden="true">↗</span>
        </a>
      )}

      {playing?.file && (
        <Lightbox onClose={() => setPlaying(null)} label={playing.caption ?? "Video"}>
          <video
            className="lightbox__video"
            src={playing.file}
            poster={playing.image ?? undefined}
            controls
            autoPlay
            playsInline
          />
        </Lightbox>
      )}
    </div>
  );
}

/** Full-screen dark overlay. Closes on Esc, on the × button, or on a click outside the video. */
function Lightbox({ children, onClose, label }: { children: ReactNode; onClose: () => void; label: string }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const lenis = lenisStore.current;
    lenis?.stop();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    box.current?.querySelector<HTMLElement>(".lightbox__close")?.focus();
    if (!prefersReducedMotion()) {
      gsap.fromTo(box.current, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power2.out" });
      gsap.fromTo(
        box.current!.querySelector(".lightbox__inner"),
        { y: 24, scale: 0.98 },
        { y: 0, scale: 1, duration: 0.6, ease: "expo.out" }
      );
    }
    return () => {
      window.removeEventListener("keydown", onKey);
      lenis?.start();
    };
  }, [onClose]);

  return (
    <div
      className="lightbox"
      ref={box}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <button type="button" className="lightbox__close" onClick={onClose} aria-label="Close">
        ×
      </button>
      <div className="lightbox__inner">{children}</div>
    </div>
  );
}
