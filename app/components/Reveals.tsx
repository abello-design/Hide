"use client";

import { useEffect } from "react";

/*
 * Content arrives instead of just being there: anything marked data-reveal rises and fades in (or, with
 * data-reveal="clip", is uncovered from the bottom) the first time it comes into view, on one shared
 * expo ease. Stagger with style --rd. Nothing is hidden until this runs, and it never runs under reduced
 * motion, so the page is always readable.
 */
export default function Reveals() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    // Things already on screen at load don't hide and re-appear.
    const vh = window.innerHeight;
    els.forEach((el) => { const r = el.getBoundingClientRect(); if (r.top < vh * 0.9 && r.bottom > 0) el.classList.add("in"); });
    root.classList.add("fx-on");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }),
      { rootMargin: "0px 0px -10% 0px" }
    );
    els.forEach((el) => { if (!el.classList.contains("in")) io.observe(el); });
    return () => { io.disconnect(); root.classList.remove("fx-on"); };
  }, []);
  return null;
}
