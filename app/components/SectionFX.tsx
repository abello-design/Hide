"use client";

import { useEffect } from "react";

/*
 * SECTION TRANSITIONS — every boundary on the home page moves differently.
 * Sections stack: when one runs out, it holds in place and the next comes in over it.
 * How the next one arrives (and how the held one reacts) changes at each boundary:
 *   Hero → Premise     the leather tears open straight onto the Premise (in Hero itself)
 *   Premise → Cast     Cast slides over; Premise sinks back and darkens
 *   Cast → Festivals   an angled wipe sweeps across; Cast drifts aside
 *   Festivals → Statement  the Statement rises with a torn edge
 *   Statement → BTS    BTS lands like a print set down, tilted then settling flat
 *   BTS → Credits      fade to black
 *   Credits → Team     the Team opens from the middle like a curtain parting
 *   Team → Footer      the Team lifts away and the footer is revealed underneath
 * Everything is scroll-linked and off under reduced motion (plain scrolling then).
 * Also pins each section's leather tile to the page (--lp-y) and records each section's
 * natural top (data-top) for the nav links.
 */

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (t: number) => t * t * (3 - 2 * t);
const ease = (e: number, span: number) => smooth(clamp(e / span));

// Torn edge for the Statement: fixed jagged profile across the width (percent of width, depth 0..1).
const TEAR = Array.from({ length: 29 }, (_, i) => {
  const x = (i / 28) * 100;
  const d = 0.5 + 0.5 * Math.sin(i * 2.3) * Math.cos(i * 0.7 + 1.3);
  return [x, d] as const;
});

type Ctx = { el: HTMLElement; e: number; vh: number; y: number; top: number };
type FX = { stick: boolean; enter?: (c: Ctx) => void; covered?: (c: Ctx) => void };

const dim = (el: HTMLElement, v: number) => el.style.setProperty("--dim", v.toFixed(3));

const EFFECTS: Record<string, FX> = {
  hero: { stick: false },
  premise: {
    stick: true,
    // Until it reaches its place, hold it at the top of the screen: it fades in through the opener
    // where it sits instead of rising into view.
    // It sits under the opener from the very top of the page, so the tear opens straight onto it.
    enter: ({ el, y, top }) => {
      el.style.setProperty("--ty", `${(-Math.max(0, top - y)).toFixed(1)}px`);
      // The tear opens onto the bare flesh; the logline and poster fade in over it as the hide finishes opening.
      el.style.setProperty("--pf", smooth(clamp((y / Math.max(1, top) - 0.55) / 0.35)).toFixed(3));
    },
    covered: ({ el, e }) => {
      const k = ease(e, 1);
      el.style.setProperty("--sc", (1 - 0.06 * k).toFixed(4));
      el.style.transformOrigin = "50% 100%";
      dim(el, 0.6 * k);
    },
  },
  cast: {
    stick: true,
    enter: ({ el, e }) => {
      el.style.boxShadow = e > 0 && e < 1 ? "0 -30px 70px -10px rgba(0,0,0,0.7)" : "";
    },
    covered: ({ el, e }) => {
      const k = ease(e, 1);
      el.style.transform = k > 0.001 ? `translateX(${(-6 * k).toFixed(2)}vw)` : "";
      dim(el, 0.45 * k);
    },
  },
  festivals: {
    stick: true,
    enter: ({ el, e }) => {
      const k = ease(e, 0.85);
      if (k >= 0.999) { el.style.clipPath = ""; return; }
      const X = -30 + 160 * k; // leading edge, % of width at the top
      el.style.clipPath = `polygon(0 0, ${X.toFixed(2)}% 0, ${(X - 30).toFixed(2)}% 100%, 0 100%)`;
    },
    covered: ({ el, e }) => {
      const k = ease(e, 1);
      el.style.transform = k > 0.001 ? `scale(${1 - 0.035 * k})` : "";
      el.style.transformOrigin = "50% 100%";
      dim(el, 0.5 * k);
    },
  },
  statement: {
    stick: true,
    enter: ({ el, e, vh }) => {
      const k = 1 - ease(e, 0.85);
      if (k <= 0.001) { el.style.clipPath = ""; return; }
      const base = k * vh * 0.42; // how far the torn edge still has to climb, in px
      const amp = vh * 0.05 * (0.4 + 0.6 * k);
      const pts = TEAR.map(([x, d]) => `${x.toFixed(2)}% ${(base + d * amp).toFixed(1)}px`).join(", ");
      el.style.clipPath = `polygon(${pts}, 100% 100%, 0 100%)`;
    },
    covered: ({ el, e }) => dim(el, 0.6 * ease(e, 1)),
  },
  bts: {
    stick: true,
    enter: ({ el, e }) => {
      const k = 1 - ease(e, 0.9);
      if (k <= 0.001) { el.style.transform = ""; el.style.borderRadius = ""; el.style.boxShadow = ""; return; }
      el.style.transformOrigin = "50% 0%";
      el.style.transform = `translateY(${(4 * k).toFixed(2)}vh) scale(${(1 - 0.12 * k).toFixed(4)}) rotate(${(-2.2 * k).toFixed(3)}deg)`;
      el.style.borderRadius = `${(22 * k).toFixed(1)}px`;
      el.style.boxShadow = "0 30px 80px rgba(0,0,0,0.65)";
    },
    covered: ({ el, e }) => dim(el, ease(e, 0.7)), // all the way to black
  },
  team: {
    stick: true,
    enter: ({ el, e }) => {
      const k = 1 - ease(e, 0.85);
      el.style.clipPath = k > 0.001 ? `inset(0 ${(50 * k).toFixed(2)}% 0 ${(50 * k).toFixed(2)}%)` : "";
    },
    covered: ({ el, e }) => dim(el, ease(e, 0.7)), // to black, so the credits fade in clean
  },
  credits: {
    stick: false, // last section: lifts away to reveal the footer
    enter: ({ el, e }) => {
      const k = ease(clamp((e - 0.45) / 0.55), 1); // starts once the Team is nearly dark
      el.style.opacity = k < 0.999 ? k.toFixed(3) : "";
    },
  },
  contact: { stick: false },
};

export default function SectionFX() {
  useEffect(() => {
    const main = document.querySelector("main");
    if (!main) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const els = Array.from(main.querySelectorAll<HTMLElement>(":scope > section, :scope > footer"));
    const footer = els.find((el) => el.tagName === "FOOTER");
    const flow = els.filter((el) => el !== footer);
    let tops: number[] = [];
    let vh = window.innerHeight;
    let raf = 0;

    const layout = () => {
      vh = window.innerHeight;
      // Footer is revealed from underneath: fixed at the bottom, with room left for it at the end.
      if (footer && !reduced) {
        Object.assign(footer.style, { position: "fixed", left: "0", right: "0", bottom: "0", zIndex: "0" });
        footer.classList.add("fx-sec");
        main.style.paddingBottom = `${footer.offsetHeight}px`;
      }
      let acc = flow[0] ? flow[0].offsetTop : 0;
      tops = flow.map((el, i) => {
        const top = i === 0 ? acc : acc + (parseFloat(getComputedStyle(el).marginTop) || 0);
        acc = top + el.offsetHeight;
        el.dataset.top = String(Math.round(top));
        el.style.setProperty("--lp-y", `${-Math.round(top)}px`);
        if (!reduced) {
          el.classList.add("fx-sec");
          // the opener stays above the Premise, which sits under its last screen and fades in through it
          el.style.zIndex = el.id === "hero" ? String(flow.length + 2) : String(i + 1);
          const fx = EFFECTS[el.id];
          if (el.id === "premise") el.style.transform = "translateY(var(--ty, 0px)) scale(var(--sc, 1))";
          if (fx?.stick) {
            el.style.position = "sticky";
            el.style.top = `${Math.min(0, vh - el.offsetHeight)}px`;
          }
        }
        return top;
      });
      if (footer) footer.dataset.top = String(Math.round(acc));
      update();
    };

    const update = () => {
      if (reduced) return;
      const y = window.scrollY;
      flow.forEach((el, i) => {
        const fx = EFFECTS[el.id];
        if (!fx) return;
        const e = clamp((y + vh - tops[i]) / vh); // this section coming in: 0 → 1
        fx.enter?.({ el, e, vh, y, top: tops[i] });
        const next = flow[i + 1];
        if (next && fx.covered) {
          const en = clamp((y + vh - tops[i + 1]) / vh); // the next section coming in over this one
          fx.covered({ el, e: en, vh, y, top: tops[i] });
        }
      });
      if (footer) {
        // revealed as the credits lift away: dark at first, clear once fully shown
        const total = tops.length ? tops[tops.length - 1] + flow[flow.length - 1].offsetHeight : 0;
        const r = clamp((y + vh - total) / Math.max(1, footer.offsetHeight));
        dim(footer, 0.65 * (1 - r));
      }
    };

    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); };
    let lraf = 0;
    const onLayout = () => { cancelAnimationFrame(lraf); lraf = requestAnimationFrame(layout); };

    layout();
    document.fonts?.ready.then(onLayout);
    window.addEventListener("load", onLayout);
    window.addEventListener("resize", onLayout);
    window.addEventListener("scroll", onScroll, { passive: true });
    const ro = new ResizeObserver(onLayout);
    flow.forEach((el) => ro.observe(el));
    if (footer) ro.observe(footer);
    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(lraf);
      window.removeEventListener("load", onLayout);
      window.removeEventListener("resize", onLayout);
      window.removeEventListener("scroll", onScroll);
      ro.disconnect();
    };
  }, []);
  return null;
}

/** Page position of a section, ignoring the stacking (for nav links). */
export function sectionTop(el: HTMLElement) {
  const t = el.dataset.top;
  return t !== undefined ? Number(t) : el.getBoundingClientRect().top + window.scrollY;
}
