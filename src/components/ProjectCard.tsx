import Link from "next/link";
import { Media } from "./Media";

/** Data for one project card — built on the server (see lib/cards.ts). */
export type CardItem = {
  slug: string;
  href: string;
  title: string;
  discipline: string;
  disciplineTitle: string;
  category: string;
  year: number;
  cover: string | null;
  coverPath: string;
};

const pad = (n: number) => String(n).padStart(2, "0");

/** Card used on /work and on each discipline page. */
export function ProjectCard({
  item,
  index,
  meta,
  eager = false,
}: {
  item: CardItem;
  index: number;
  meta: string;
  /** load right away (cards visible without scrolling) */
  eager?: boolean;
}) {
  return (
    <li className="archive__card">
      <Link href={item.href} className="archive__link">
        <div className="archive__media">
          <Media
            src={item.cover}
            path={item.coverPath}
            alt={item.title}
            sizes="(max-width: 680px) 100vw, 50vw"
            eager={eager}
          />
        </div>
        <div className="archive__info">
          <span className="label">{pad(index)}</span>
          <h2 className="archive__name">{item.title}</h2>
          <span className="label">{meta}</span>
        </div>
      </Link>
    </li>
  );
}
