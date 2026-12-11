"use client";

import { useEffect } from "react";

/*
 * Inertial smooth scrolling for mouse wheels and trackpads on desktop. The page still scrolls natively
 * (sticky sections, anchors, keyboard and the scrollbar all behave normally); wheel input is eased toward
 * its target so every scroll-linked transition glides instead of stepping. Off on touch screens (their own
 * momentum is already smooth) and under reduced motion. Areas marked data-native-scroll keep native wheel.
 */

declare global {
  interface Window {
    __hideScroll?: { to: (y: number) => void };
  }
}

export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    // Our own easing does the smoothing; the stylesheet's smooth scroll-behavior would fight every step.
    const html = document.documentElement;
    const prevBehavior = html.style.scrollBehavior;
    html.style.scrollBehavior = "auto";

    let target = window.scrollY;
    let current = window.scrollY;
    let running = false;
    let last = 0;
    let raf = 0;
    const max = () => document.documentElement.scrollHeight - window.innerHeight;
    const clampY = (y: number) => Math.max(0, Math.min(max(), y));

    const loop = (now: number) => {
      const dt = Math.min(64, now - (last || now - 16.7));
      last = now;
      const k = 1 - Math.pow(1 - 0.085, dt / 16.7); // same feel at 60Hz and 120Hz
      current += (target - current) * k;
      if (Math.abs(target - current) < 0.4) {
        current = target;
        running = false;
        window.scrollTo(0, current);
        return;
      }
      window.scrollTo(0, current);
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (running) return;
      running = true;
      last = 0;
      raf = requestAnimationFrame(loop);
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.defaultPrevented) return; // pinch-zoom, or a component already handled it
      const t = e.target as Element | null;
      if (t?.closest?.("[data-native-scroll]")) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; // sideways swipes stay native (the Frames strip)
      if (document.body.style.overflow === "hidden") return; // a menu or overlay has locked the page
      e.preventDefault();
      const unit = e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? window.innerHeight : 1;
      if (!running) current = target = window.scrollY;
      target = clampY(target + e.deltaY * unit);
      start();
    };
    // Keyboard, scrollbar, anchors: follow the real position whenever we are not animating.
    const onScroll = () => { if (!running) current = target = window.scrollY; };

    window.__hideScroll = {
      to: (y: number) => {
        if (!running) current = window.scrollY;
        target = clampY(y);
        start();
      },
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
      delete window.__hideScroll;
      html.style.scrollBehavior = prevBehavior;
    };
  }, []);
  return null;
}

/** Scroll the page to y, gliding when smooth scrolling is on. */
export function glideTo(y: number) {
  if (window.__hideScroll) window.__hideScroll.to(y);
  else window.scrollTo({ top: y, behavior: "smooth" });
}
