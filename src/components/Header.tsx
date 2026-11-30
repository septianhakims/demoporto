"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type MouseEvent } from "react";
import type Lenis from "lenis";
import { useLenis, scrollToTarget } from "./SmoothScroll";
import { RollText } from "./Roll";
import { site } from "@/data/site";

const links = [
  { hash: "#about", label: "About" },
  { hash: "#work", label: "Work" },
];

export function Header() {
  const pathname = usePathname();
  const lenis = useLenis();
  const [hidden, setHidden] = useState(false);

  // hide while scrolling down, show again when scrolling up
  useEffect(() => {
    if (!lenis) return;
    return lenis.on("scroll", ({ scroll, direction }: Lenis) => {
      setHidden(scroll > window.innerHeight * 0.5 && direction === 1);
    });
  }, [lenis]);

  useEffect(() => setHidden(false), [pathname]);

  // on the homepage, scroll smoothly instead of navigating
  const onNav = (e: MouseEvent, hash: string) => {
    if (pathname !== "/") return;
    e.preventDefault();
    scrollToTarget(hash === "#top" ? 0 : hash);
  };

  return (
    <header className={`header${hidden ? " is-hidden" : ""}`}>
      <Link href="/" className="header__logo" onClick={(e) => onNav(e, "#top")}>
        {site.role}
      </Link>

      <nav className="header__nav" aria-label="Main">
        {links.map((l) => (
          <Link key={l.hash} href={`/${l.hash}`} className="roll" onClick={(e) => onNav(e, l.hash)}>
            <RollText>{l.label}</RollText>
          </Link>
        ))}
        {/* contact is the main action, so it gets a button instead of a plain link */}
        <Link href="/#contact" className="header__cta" onClick={(e) => onNav(e, "#contact")}>
          Let&apos;s talk
        </Link>
      </nav>

      <div className="header__meta">
        <span>{site.date}</span>
        <strong>{site.name}</strong>
      </div>
    </header>
  );
}
