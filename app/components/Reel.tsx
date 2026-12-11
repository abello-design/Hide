"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

/*
 * SECTION 4 — The film in frames
 * Seventeen stills in scene order, at the film's 3:2, on one strip you swipe through.
 * The page never locks: scrolling down passes it by. Touch swipe, trackpad swipe, mouse drag
 * (with a throw) and the arrow buttons all move the strip, and it settles on a frame.
 * The frame in front drifts slowly closer. Frames here appear nowhere else on the site.
 */

const FRAMES: { src: string; scene: number }[] = [
  ["01", 1], ["02", 1], ["03", 1], ["04", 4], ["05", 4], ["06", 5], ["07", 8], ["08", 8], ["09", 10],
  ["10", 10], ["11", 12], ["12", 12], ["13", 12], ["14", 12], ["15", 14], ["16", 14], ["17", 17],
].map(([n, sc]) => ({ src: `/reel/${n}-sc${sc}.jpg`, scene: sc as number }));

// DRAFT COPY — section label and hint, not from the client.
const DRAFT_LABEL = "The Film in Frames";
const DRAFT_HINT = "Swipe through the film";

const FRAME_W = "min(84vw, calc(clamp(200px, 52vh, 600px) * 1.5))";
const pad2 = (n: number) => String(n).padStart(2, "0");

export default function Reel() {
  const stripRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [idx, setIdx] = useState(0);
  const [dragging, setDragging] = useState(false);

  const step = () => {
    const el = stripRef.current;
    const a = el?.children[0] as HTMLElement | undefined, b = el?.children[1] as HTMLElement | undefined;
    return a && b ? b.offsetLeft - a.offsetLeft : 1;
  };

  // Which frame is in front.
  useEffect(() => {
    const el = stripRef.current;
    if (!el) return;
    const onScroll = () => setIdx(Math.max(0, Math.min(FRAMES.length - 1, Math.round(el.scrollLeft / step()))));
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  function go(delta: number) {
    const el = stripRef.current;
    if (!el) return;
    const target = Math.max(0, Math.min(FRAMES.length - 1, idx + delta));
    el.scrollTo({ left: target * step(), behavior: reduced ? "auto" : "smooth" });
  }

  // Mouse drag (touch and trackpads scroll natively). Snapping is off while dragging, back on at release.
  useEffect(() => {
    const el = stripRef.current;
    if (!el) return;
    let down = false, moved = false, lastX = 0, lastT = 0, vel = 0, raf = 0;
    const settle = () => {
      setDragging(false);
      const s = step();
      el.scrollTo({ left: Math.round(el.scrollLeft / s) * s, behavior: reduced ? "auto" : "smooth" });
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      down = true; moved = false; lastX = e.clientX; lastT = performance.now(); vel = 0;
      cancelAnimationFrame(raf);
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - lastX;
      if (!moved && Math.abs(dx) < 3) return;
      if (!moved) { moved = true; setDragging(true); el.setPointerCapture(e.pointerId); }
      const now = performance.now();
      el.scrollLeft -= dx;
      vel = -dx / Math.max(1, now - lastT);
      lastX = e.clientX; lastT = now;
    };
    const onUp = () => {
      if (!down) return;
      down = false;
      if (!moved) return;
      if (reduced) return settle();
      // A short throw, then settle on the nearest frame.
      let v = vel * 16;
      const coast = () => {
        if (Math.abs(v) < 1) return settle();
        el.scrollLeft += v;
        v *= 0.9;
        raf = requestAnimationFrame(coast);
      };
      raf = requestAnimationFrame(coast);
    };
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
    };
  }, [reduced]);

  function onKey(e: React.KeyboardEvent) {
    if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
  }

  return (
    <section id="frames" className="leather-ground relative w-full bg-cabin text-cream py-24 md:py-36 overflow-hidden">
      <div data-reveal="" className="px-6 md:px-12 flex items-end justify-between gap-6 mb-8 md:mb-12">
        <div className="flex items-center gap-5">
          <span className="font-body text-[11px] tracking-[0.3em] text-cream/60">03</span>
          <span className="h-px w-12 bg-cream/25" aria-hidden="true" />
          <h2 className="font-body text-[11px] tracking-[0.3em] uppercase text-cream/70">{DRAFT_LABEL}</h2>
        </div>
        <p className="shrink-0 whitespace-nowrap font-display font-light leading-none tabular-nums" aria-live="polite" aria-atomic="true">
          <span className="sr-only">Frame </span>
          <span style={{ fontSize: "clamp(2.6rem, 6vw, 6rem)" }}>{pad2(idx + 1)}</span>
          <span className="text-cream/40" style={{ fontSize: "clamp(1.2rem, 2vw, 2rem)" }}> / {FRAMES.length}</span>
        </p>
      </div>

      <div
        ref={stripRef}
        data-reveal="clip"
        tabIndex={0}
        onKeyDown={onKey}
        role="region"
        aria-roledescription="carousel"
        aria-label="Frames from the film. Swipe, drag or use the arrow keys."
        className={`reel-strip flex gap-3 md:gap-5 overflow-x-auto overscroll-x-contain select-none cursor-grab active:cursor-grabbing px-6 md:px-12 scroll-px-6 md:scroll-px-12 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-cream/60 ${dragging ? "" : "snap-x snap-mandatory"}`}
      >
        {FRAMES.map((f, i) => {
          const on = i === idx;
          return (
            <figure key={f.src} className="shrink-0 snap-start" aria-label={`Frame ${i + 1} of ${FRAMES.length}, scene ${f.scene}`}>
              <div
                className={`relative overflow-hidden transition-[filter] duration-500 ${on ? "" : "[filter:saturate(0.7)_brightness(0.6)]"}`}
                style={{ width: FRAME_W, aspectRatio: "3 / 2" }}
              >
                <Image
                  src={f.src}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 84vw, 60vw"
                  loading={i < 4 ? "eager" : "lazy"}
                  className={`object-cover pointer-events-none transition-transform ease-out motion-reduce:scale-100 ${on ? "scale-[1.05] duration-[6000ms]" : "scale-100 duration-700"}`}
                  draggable={false}
                />
              </div>
              <figcaption className="mt-3 flex justify-between font-body text-[10px] tracking-[0.28em] uppercase text-cream/50">
                <span>Scene {f.scene}</span>
                <span className="tabular-nums">{pad2(i + 1)}</span>
              </figcaption>
            </figure>
          );
        })}
        {/* Room at the end so the last frame can come to the front too. */}
        <div aria-hidden="true" className="shrink-0" style={{ width: `max(0px, calc(100% - ${FRAME_W} - 1.25rem))` }} />
      </div>

      <div className="px-6 md:px-12 mt-8 flex items-center justify-between">
        <p className="font-body text-[11px] tracking-[0.28em] uppercase text-cream/50">{DRAFT_HINT}</p>
        <div className="flex gap-3">
          {[
            { d: -1, label: "Previous frame", glyph: "←" },
            { d: 1, label: "Next frame", glyph: "→" },
          ].map((b) => (
            <button
              key={b.d}
              type="button"
              onClick={() => go(b.d)}
              aria-label={b.label}
              disabled={(b.d < 0 && idx === 0) || (b.d > 0 && idx === FRAMES.length - 1)}
              className="w-11 h-11 rounded-full border border-cream/30 text-cream/85 hover:bg-cream hover:text-cabin disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-cream/85 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
            >
              {b.glyph}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
