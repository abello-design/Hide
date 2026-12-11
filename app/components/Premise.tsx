"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import Lightbox from "./Lightbox";

/*
 * SECTION 2 — "The Clash"
 * The logline as the conflict itself. Mother and son are pressed together on one line.
 * Pull either side away and the thing between them shows in the gap. Let go and they collide.
 * Left alone, they strain apart on their own. The full logline is also set plainly below.
 * Copy is the client's own logline, unchanged.
 * The negative top margin tucks it under the opener's last screen. While the opener fades away, SectionFX
 * holds the Premise still at the top of the screen, so it fades in where it sits rather than rising.
 */

const LOGLINE =
  "A reclusive hunter clashes with her ambitious son over whether or not to capitalize on a tragic, coveted family heirloom.";
const GROUND = "#3b1517"; // the hero floods into this
// DRAFT COPY — button labels, not from the client. Needs approval.
const DRAFT_OPEN = "Pull them apart";
const DRAFT_CLOSE = "Let them go";
const CREAM = "#fef2ed";

export default function Premise({ poster = null }: { poster?: string | null }) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { amount: 0.45 });
  const reduced = useReducedMotion();

  const [row, setRow] = useState(true); // side by side (lg+) or stacked (phones, tablets)
  const [open, setOpen] = useState(false);
  const maxRef = useRef(160);
  const dragging = useRef<null | { side: -1 | 1; start: number; moved: boolean; pointer: string }>(null);
  const lastTouch = useRef(0);

  // d = how far each half has been pulled from the seam (px). Negative briefly on impact.
  const d = useMotionValue(0);
  const shown = useTransform(d, (v) => Math.max(v, -10));
  const leftX = useTransform(shown, (v) => (row ? -v : 0));
  const leftY = useTransform(shown, (v) => (row ? 0 : -v));
  const rightX = useTransform(shown, (v) => (row ? v : 0));
  const rightY = useTransform(shown, (v) => (row ? 0 : v));
  const gapOpacity = useTransform(d, (v) => {
    const m = maxRef.current;
    return Math.min(1, Math.max(0, (v - m * 0.18) / (m * 0.5)));
  });
  const gapScale = useTransform(gapOpacity, [0, 1], [0.94, 1]);

  useEffect(() => {
    const measure = () => {
      const isRow = window.matchMedia("(min-width: 1024px)").matches;
      setRow(isRow);
      const w = stageRef.current?.clientWidth ?? window.innerWidth;
      // Room left of the hunter's line at rest (d is 0 when measured on load/resize).
      const margin = leftRef.current ? leftRef.current.getBoundingClientRect().left + d.get() : w * 0.1;
      maxRef.current = isRow ? Math.max(Math.min(56, margin - 16), Math.min(margin - 24, w * 0.12, 220)) : 60;
    };
    measure();
    // Webfonts change the line width, so measure again once they are in.
    document.fonts?.ready.then(measure);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [d]);

  function snapBack() {
    if (reduced) { d.set(0); return; }
    animate(d, 0, { type: "spring", stiffness: 520, damping: 13, mass: 0.9 });
  }
  function pullTo(v: number, quick = false) {
    if (reduced || quick) { d.set(v); return; }
    animate(d, v, { type: "spring", stiffness: 160, damping: 22 });
  }

  // They strain apart by themselves now and then.
  useEffect(() => {
    if (!inView || reduced || open) return;
    const id = window.setInterval(() => {
      if (dragging.current || performance.now() - lastTouch.current < 4000) return;
      const m = maxRef.current;
      animate(d, m * (0.32 + Math.random() * 0.12), { duration: 0.7, ease: [0.23, 1, 0.32, 1] }).then(() => {
        if (!dragging.current && !open) snapBack();
      });
    }, 5200);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduced, open]);

  function onDown(side: -1 | 1) {
    return (e: React.PointerEvent) => {
      // On phones (stacked) a vertical drag is a scroll, so a tap toggles instead.
      const axisVal = row ? e.clientX : e.clientY;
      dragging.current = { side, start: axisVal, moved: false, pointer: e.pointerType };
      lastTouch.current = performance.now();
      if (row || e.pointerType !== "touch") (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    };
  }
  function onMove(e: React.PointerEvent) {
    const g = dragging.current;
    if (!g) return;
    if (!row && g.pointer === "touch") return;
    const axisVal = row ? e.clientX : e.clientY;
    const outward = (axisVal - g.start) * g.side;
    if (Math.abs(outward) > 4) g.moved = true;
    const m = maxRef.current;
    const v = outward <= 0 ? outward * 0.15 : m * 1.08 * (1 - Math.exp(-outward / (m * 0.9)));
    d.set(v);
    lastTouch.current = performance.now();
  }
  function onUp() {
    const g = dragging.current;
    dragging.current = null;
    lastTouch.current = performance.now();
    if (!g) return;
    if (!g.moved) {
      // a tap: toggle the gap
      const next = !open;
      setOpen(next);
      if (next) pullTo(maxRef.current); else snapBack();
      return;
    }
    setOpen(false);
    snapBack();
  }

  function toggle() {
    const next = !open;
    setOpen(next);
    lastTouch.current = performance.now();
    if (next) pullTo(maxRef.current); else snapBack();
  }

  const half = "relative cursor-grab active:cursor-grabbing touch-pan-y select-none";

  return (
    <section
      id="premise"
      ref={sectionRef}
      className="leather-ground relative w-full overflow-hidden py-24 md:py-36 -mt-[100svh] motion-reduce:mt-0"
      style={{ backgroundColor: GROUND, color: CREAM }}
    >
      <div data-reveal="" className="px-6 md:px-12 flex items-center gap-5 mb-16 md:mb-24">
        <span className="font-body text-[11px] tracking-[0.3em] text-[#fef2ed]/60">01</span>
        <span className="h-px w-12 bg-[#fef2ed]/25" aria-hidden="true" />
        <h2 className="font-body text-[11px] tracking-[0.3em] uppercase text-[#fef2ed]/70">The Premise</h2>
      </div>

      {/* The clash. Decorative restatement of the logline; the plain sentence below carries the meaning. */}
      <div ref={stageRef} className={`relative ${row ? "py-[clamp(160px,17vw,270px)]" : "py-16"}`} aria-hidden="true" style={{ ["--fs" as string]: row ? "clamp(2.8rem, 6vw, 7.6rem)" : "clamp(2.4rem, 11.5vw, 5rem)" }}>
        <div className={`relative ${row ? "grid grid-cols-2 items-center" : "flex flex-col px-6 md:px-12"}`}>
          {/* Mother */}
          <motion.div
            ref={leftRef}
            style={{ x: leftX, y: leftY }}
            className={`${half} ${row ? "justify-self-end flex flex-col items-end text-right pr-2 lg:pr-3" : "flex flex-col items-start"}`}
            onPointerDown={onDown(-1)}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
          >
            <figure className={row ? "absolute left-0 bottom-full mb-7" : "mb-4"}>
              <div className="relative overflow-hidden" style={{ width: row ? "clamp(132px, 14vw, 232px)" : "clamp(132px, 30vw, 240px)", aspectRatio: "3 / 2" }}>
                <Image src="/premise/aja-rifle.jpg" alt="" fill sizes="(max-width: 768px) 132px, 14vw" className="object-cover" draggable={false} />
              </div>
              <figcaption className="mt-2 font-body text-[10px] tracking-[0.28em] uppercase text-[#fef2ed]/55 text-left">Aja</figcaption>
            </figure>
            <p className="font-display font-light leading-[0.92] whitespace-nowrap" style={{ fontSize: "var(--fs)" }}>
              A reclusive hunter
            </p>
          </motion.div>

          {/* Son */}
          <motion.div
            style={{ x: rightX, y: rightY }}
            className={`${half} ${row ? "justify-self-start flex flex-col items-start text-left pl-2 lg:pl-3" : "flex flex-col items-end text-right mt-3"}`}
            onPointerDown={onDown(1)}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
          >
            <p className="font-display font-light italic leading-[0.92] whitespace-nowrap" style={{ fontSize: "var(--fs)" }}>
              her ambitious son
            </p>
            <figure className={row ? "absolute right-2 lg:right-3 top-full mt-7 flex flex-col items-end" : "mt-4 flex flex-col items-end"}>
              <div className="relative overflow-hidden" style={{ width: row ? "clamp(132px, 14vw, 232px)" : "clamp(132px, 30vw, 240px)", aspectRatio: "3 / 2" }}>
                <Image src="/premise/sol.jpg" alt="" fill sizes="(max-width: 768px) 132px, 14vw" className="object-cover" draggable={false} />
              </div>
              <figcaption className={`mt-2 font-body text-[10px] tracking-[0.28em] uppercase text-[#fef2ed]/55 text-right`}>Sol</figcaption>
            </figure>
          </motion.div>

          {/* What sits between them (outer div centers; inner one animates, so transforms don't fight) */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <motion.div style={{ opacity: gapOpacity, scale: gapScale }} className="text-center">
              <p className="font-display italic leading-tight text-[#fef2ed]/90 whitespace-nowrap" style={{ fontSize: row ? "clamp(1.05rem, 1.6vw, 1.7rem)" : "clamp(1.05rem, 2.6vw, 1.4rem)" }}>
                a tragic, coveted
                <br />
                family heirloom
              </p>
            </motion.div>
          </div>

          {/* The seam */}
          {row && (
            <span style={{ bottom: "calc(50% + var(--fs) * 0.5 + 0.6rem)" }} className="pointer-events-none absolute left-1/2 -translate-x-1/2 font-body text-[10px] tracking-[0.3em] uppercase text-[#fef2ed]/45 whitespace-nowrap">
              clashes with
            </span>
          )}
        </div>
      </div>

      {/* The sentence, plainly (beside the poster, when there is one) */}
      <div className={`px-6 md:px-12 mt-20 md:mt-28 flex flex-col gap-8 ${poster ? "lg:flex-row lg:items-end lg:gap-16" : "lg:flex-row lg:items-end lg:justify-between"}`}>
        {poster && <Poster src={poster} />}
        <div className={poster ? "flex flex-col gap-8 lg:flex-1 lg:pb-2" : "contents"}>
        <p className="font-body text-[15px] md:text-base leading-relaxed text-[#fef2ed]/75 max-w-xl">{LOGLINE}</p>
        <div className="flex items-center gap-6">
          <span className="whitespace-nowrap font-body text-[11px] tracking-[0.3em] uppercase text-[#fef2ed]/55">Horror &middot; Drama</span>
          <button
            type="button"
            onClick={toggle}
            aria-pressed={open}
            className="whitespace-nowrap font-body text-[11px] tracking-[0.24em] uppercase border border-[#fef2ed]/35 rounded-full px-4 py-2 text-[#fef2ed]/85 hover:bg-[#fef2ed] hover:text-[#2b2120] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#fef2ed] transition-colors"
          >
            {open ? DRAFT_CLOSE : DRAFT_OPEN}
          </button>
        </div>
        </div>
      </div>
    </section>
  );
}

/*
 * The poster, held like a print. It tilts toward the cursor with a sheen that follows it,
 * and opens full size on click. Still under reduced motion.
 */
function Poster({ src }: { src: string }) {
  const reduced = useReducedMotion();
  const [view, setView] = useState<number | null>(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const cfg = { stiffness: 140, damping: 18, mass: 0.6 };
  const rotY = useSpring(useTransform(px, [0, 1], [-9, 9]), cfg);
  const rotX = useSpring(useTransform(py, [0, 1], [7, -7]), cfg);
  const sx = useTransform(px, (v) => `${v * 100}%`);
  const sy = useTransform(py, (v) => `${v * 100}%`);
  const sheen = useMotionTemplate`radial-gradient(circle at ${sx} ${sy}, rgba(254,242,237,0.16), rgba(254,242,237,0) 55%)`;

  function onMove(e: React.PointerEvent<HTMLButtonElement>) {
    if (reduced || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  }
  function onLeave() {
    px.set(0.5);
    py.set(0.5);
  }

  return (
    <>
    <figure className="shrink-0 self-start lg:self-end" style={{ perspective: 900 }}>
      <motion.button
        type="button"
        onClick={() => setView(0)}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        aria-label="View the HIDE poster full size"
        style={{ rotateX: rotX, rotateY: rotY, width: "clamp(200px, 21vw, 340px)", aspectRatio: "2 / 3" }}
        className="group relative block overflow-hidden cursor-zoom-in shadow-[0_30px_60px_-25px_rgba(0,0,0,0.7)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#fef2ed]"
      >
        <Image src={src} alt="HIDE film poster" fill sizes="(max-width: 1024px) 60vw, 21vw" className="object-cover" draggable={false} />
        <motion.span aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: sheen }} />
      </motion.button>
      <figcaption className="mt-3 flex justify-between font-body text-[10px] tracking-[0.28em] uppercase text-[#fef2ed]/55">
        <span>The Poster</span>
        <span aria-hidden="true">View &#8599;</span>
      </figcaption>
    </figure>
    {/* Outside the figure: its perspective would trap the fixed overlay inside the poster's box. */}
    <Lightbox images={[src]} currentIndex={view} onClose={() => setView(null)} onPrev={() => {}} onNext={() => {}} aspect="2 / 3" alt="HIDE film poster" />
    </>
  );
}
