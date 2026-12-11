"use client";

import { useEffect } from "react";

/*
 * Keeps the site-wide leather continuous. Each .leather-ground element shifts its tile up by its own
 * distance from the top of the page, so every section shows the same leather the one above it would
 * have continued with. No visible seam where sections meet.
 */
export default function LeatherAlign() {
  useEffect(() => {
    let raf = 0;
    const align = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        document.querySelectorAll<HTMLElement>(".leather-ground").forEach((el) => {
          const top = el.getBoundingClientRect().top + window.scrollY;
          el.style.setProperty("--lp-y", `${-Math.round(top)}px`);
        });
      });
    };
    align();
    document.fonts?.ready.then(align);
    window.addEventListener("load", align);
    window.addEventListener("resize", align);
    const ro = new ResizeObserver(align);
    ro.observe(document.body);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("load", align);
      window.removeEventListener("resize", align);
      ro.disconnect();
    };
  }, []);
  return null;
}
