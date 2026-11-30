"use client";

import { useEffect, useState } from "react";
import { scrollToTarget } from "./SmoothScroll";
import { RollText } from "./Roll";
import { site } from "@/data/site";

export function Footer() {
  const [time, setTime] = useState("--:--");

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Jakarta",
      hour: "2-digit",
      minute: "2-digit",
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer className="footer">
      <span>&copy; 2026 {site.name}</span>
      <span>Jakarta {time} WIB</span>
      <a
        href="#top"
        className="roll"
        onClick={(e) => {
          e.preventDefault();
          scrollToTarget(0);
        }}
      >
        <RollText>Back to top ↑</RollText>
      </a>
    </footer>
  );
}
