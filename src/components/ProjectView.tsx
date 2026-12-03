"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion, revealIn } from "@/lib/gsap";
import { Media } from "./Media";
import { SectionHead } from "./SectionHead";
import { Footer } from "./Footer";
import { RollText } from "./Roll";
import { InstagramEmbed } from "./InstagramEmbed";
import { PostGrid, type PostItem } from "./PostGrid";

export type ProjectViewProps = {
  title: string;
  discipline: { slug: string; title: string };
  category: string;
  year: number;
  role: string[];
  client?: string;
  context?: string;
  tools?: string[];
  stats?: { value: string; label: string }[];
  link?: string;
  paper?: string;
  desktopFirst?: boolean;
  instagram?: string;
  reels?: string[];
  posts?: PostItem[];
  summary: string;
  description: string[];
  video?: string;
  cover: { src: string | null; path: string };
  gallery: {
    src: string | null;
    path: string;
    caption?: string;
    layout: "full" | "half";
    style: "photo" | "screenshot";
    /** natural size, only for screenshots */
    size: { width: number; height: number } | null;
  }[];
  next: { href: string; title: string };
  index: number;
  total: number;
};

const pad = (n: number) => String(n).padStart(2, "0");

export function ProjectView(p: ProjectViewProps) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);

      // entrance
      gsap
        .timeline({ defaults: { ease: "expo.out" } })
        .from(q(".project__title .char"), { yPercent: 115, duration: 1.3, stagger: 0.035 }, 0.1)
        .from(q(".project__top > *, .project__meta > div"), {
          y: 16, opacity: 0, duration: 1, ease: "power3.out", stagger: 0.06,
        }, 0.35)
        .from(q(".project__cover"), { clipPath: "inset(18% 8% 0% 8%)", duration: 1.6 }, 0.3)
        .from(q(".project__cover-inner"), { scale: 1.25, duration: 1.8 }, 0.3);

      // cover parallax
      gsap.to(q(".project__cover-inner"), {
        yPercent: 12,
        ease: "none",
        scrollTrigger: { trigger: q(".project__cover")[0], start: "top top", end: "bottom top", scrub: true },
      });

      // gallery: each image wipes in from the bottom
      q(".gallery__item").forEach((el) => {
        const inner = el.querySelector(".gallery__inner");
        gsap
          .timeline({ scrollTrigger: { trigger: el, start: "top 88%" } })
          .from(el, { clipPath: "inset(100% 0% 0% 0%)", duration: 1.4, ease: "expo.out" })
          .from(inner, { scale: 1.2, duration: 1.6, ease: "expo.out" }, 0);
      });

      // next project title
      gsap.from(q(".project__next-title .char"), {
        yPercent: 115,
        duration: 1.2,
        ease: "expo.out",
        stagger: 0.03,
        scrollTrigger: { trigger: q(".project__next")[0], start: "top 80%" },
      });

      // stats: numbers count up when they come into view
      q(".stat__num").forEach((el) => {
        const target = Number(el.dataset.to);
        const counter = { v: 0 };
        gsap.to(counter, {
          v: target,
          duration: 1.6,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%" },
          onUpdate: () => {
            el.textContent = String(Math.round(counter.v));
          },
        });
      });

      revealIn(root.current!);
    },
    { scope: root }
  );

  return (
    <main className="project" id="main" ref={root}>
      <section className="project__head">
        <div className="project__top">
          <Link href={`/work/${p.discipline.slug}`} className="roll">
            <RollText>{`← ${p.discipline.title}`}</RollText>
          </Link>
          <span className="label">
            ({pad(p.index + 1)}/{pad(p.total)})
          </span>
        </div>

        {p.desktopFirst && (
          // only shown on small screens
          <p className="desktop-note desktop-note--mobile">
            <MonitorIcon /> This site is built for desktop. Open it on a larger screen for the full experience.
          </p>
        )}

        <h1 className="project__title" aria-label={p.title}>
          <SplitWords text={p.title} />
        </h1>

        <dl className="project__meta">
          <div>
            <dt className="label">Field</dt>
            <dd>
              <Link href={`/work/${p.discipline.slug}`} className="project__field">
                {p.discipline.title}
              </Link>
            </dd>
          </div>
          <div>
            <dt className="label">Type</dt>
            <dd>{p.category}</dd>
          </div>
          <div>
            <dt className="label">Role</dt>
            <dd>{p.role.join(", ")}</dd>
          </div>
          {p.client && (
            <div>
              <dt className="label">Client</dt>
              <dd>{p.client}</dd>
            </div>
          )}
          {p.context && (
            <div>
              <dt className="label">Context</dt>
              <dd>{p.context}</dd>
            </div>
          )}
          {p.desktopFirst && (
            <div>
              <dt className="label">Best viewed on</dt>
              <dd>Desktop</dd>
            </div>
          )}
          <div>
            <dt className="label">Year</dt>
            <dd>{p.year}</dd>
          </div>
        </dl>
      </section>

      <figure className="project__cover">
        <div className="project__cover-inner">
          <Media src={p.cover.src} path={p.cover.path} alt={p.title} sizes="100vw" eager />
        </div>
      </figure>

      <section className="section project__overview">
        <SectionHead index="01" label="Overview" />
        <div className="overview__grid">
          <p className="overview__summary" data-reveal>
            {p.summary}
          </p>
          <div className="overview__body">
            {p.description.map((d, i) => (
              <p key={i} data-reveal>
                {d}
              </p>
            ))}

            {p.tools && p.tools.length > 0 && (
              <div className="overview__tools" data-reveal>
                <span className="label">Tools</span>
                <ul>
                  {p.tools.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            )}

            {(p.link || p.paper || p.instagram) && (
              <div className="overview__links" data-reveal>
                {p.link && (
                  <a href={p.link} target="_blank" rel="noopener noreferrer" className="btn">
                    Visit website <span aria-hidden="true">↗</span>
                  </a>
                )}
                {p.instagram && (
                  <a href={p.instagram} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
                    View on Instagram <span aria-hidden="true">↗</span>
                  </a>
                )}
                {p.paper && (
                  <a href={p.paper} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
                    Read the thesis <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            )}

            {p.desktopFirst && p.link && (
              <p className="desktop-note" data-reveal>
                <MonitorIcon /> Best experienced on a desktop browser: the scroll animations are designed for a
                large screen.
              </p>
            )}
          </div>
        </div>
      </section>

      {p.stats && p.stats.length > 0 && (
        <section className="project__stats">
          {p.stats.map((st) => (
            <div className="stat" key={st.label} data-reveal>
              <StatValue value={st.value} />
              <span className="label">{st.label}</span>
            </div>
          ))}
        </section>
      )}

      {p.video && (
        <section className="project__video" data-reveal>
          <iframe
            src={p.video}
            title={`${p.title} video`}
            loading="lazy"
            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </section>
      )}

      {p.posts && p.posts.length > 0 && (
        <section className="section project__posts">
          <SectionHead index="02" label="Content" />
          <PostGrid posts={p.posts} moreUrl={p.instagram} />
        </section>
      )}

      {p.reels && p.reels.length > 0 && (
        <section className="project__reels" data-reveal>
          <span className="label">On Instagram</span>
          <div className="reels__grid">
            {p.reels.map((url) => (
              <InstagramEmbed url={url} key={url} />
            ))}
          </div>
        </section>
      )}

      {p.gallery.length > 0 && (
        <section className="project__gallery">
          {p.gallery.map((g, i) =>
            g.style === "screenshot" && g.src && g.size ? (
              // screenshot: shown whole at (at most) its real size on a dark panel
              <figure className={`gallery__item gallery__item--${g.layout} gallery__item--shot`} key={i}>
                <div className="gallery__inner">
                  <Image
                    src={g.src}
                    alt={g.caption ?? `${p.title} ${i + 1}`}
                    width={g.size.width}
                    height={g.size.height}
                    sizes={g.layout === "full" ? "(max-width: 680px) 100vw, 900px" : "(max-width: 680px) 100vw, 600px"}
                    style={{ maxWidth: Math.round(g.size.width * 1.25) }}
                  />
                </div>
                {g.caption && <figcaption className="label">{g.caption}</figcaption>}
              </figure>
            ) : (
            <figure className={`gallery__item gallery__item--${g.layout}`} key={i}>
              <div className="gallery__inner">
                <Media
                  src={g.src}
                  path={g.path}
                  alt={g.caption ?? `${p.title} ${i + 1}`}
                  sizes={g.layout === "full" ? "100vw" : "(max-width: 680px) 100vw, 50vw"}
                />
              </div>
              {g.caption && <figcaption className="label">{g.caption}</figcaption>}
            </figure>
            )
          )}
        </section>
      )}

      <section className="section project__end">
        <div className="project__cta" data-reveal>
          <span className="label">Have a similar project?</span>
          <Link href="/#contact" className="project__cta-link">
            Let&apos;s talk <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <Link href={p.next.href} className="project__next">
          <span className="project__next-label">
            <span className="label">Next project</span>
            <span className="project__next-arrow">&rarr;</span>
          </span>
          <span className="project__next-title" aria-label={p.next.title}>
            <SplitWords text={p.next.title} />
          </span>
        </Link>
        <Footer />
      </section>
    </main>
  );
}

function MonitorIcon() {
  return (
    <svg className="desktop-note__icon" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <rect x="3" y="4" width="18" height="12" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M9 20h6M12 16v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/**
 * "+240%" → "+" [240 counts up] "%". Values without a plain whole number
 * (e.g. "Top 3", "1.8K") still work; only the number part animates.
 */
function StatValue({ value }: { value: string }) {
  const m = value.match(/^(\D*)(\d+)(\D*)$/);
  if (!m) return <span className="stat__value">{value}</span>;
  const [, prefix, num, suffix] = m;
  return (
    <span className="stat__value">
      {prefix}
      <span className="stat__num" data-to={num}>
        {num}
      </span>
      {suffix}
    </span>
  );
}

/** Each word is a clipped line; each letter animates on its own. */
function SplitWords({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((word, w) => (
        <span className="line" aria-hidden="true" key={w}>
          {word.split("").map((c, i) => (
            <span className="char" key={i}>
              {c}
            </span>
          ))}
        </span>
      ))}
    </>
  );
}
