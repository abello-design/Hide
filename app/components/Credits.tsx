"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { CAST_CREDITS, CREW, KICKSTARTER, SPECIAL_THANKS, STARRING, TOP_BILLING, type Credit } from "@/app/lib/credits";

/*
 * SECTION 8 — End credits
 * The film's own end credits, rolling upward in a window at a slow, steady speed, like the end of
 * the film. Grab and drag to scrub; scroll and keyboard work natively; a button pauses the roll.
 * Reduced motion: no roll, just a scrollable list.
 */

const SPEED = 34; // px per second

function Pair({ c }: { c: Credit }) {
  return (
    <div className="grid grid-cols-2 gap-6 md:gap-10 py-2">
      <span className="text-right font-body text-[10px] md:text-[11px] tracking-[0.26em] uppercase text-cream/55 pt-[0.45em]">{c.role}</span>
      <span className="font-display font-light leading-snug text-cream/95" style={{ fontSize: "clamp(1.05rem, 1.6vw, 1.45rem)" }}>
        {c.names.map((n) => <span key={n} className="block">{n}</span>)}
      </span>
    </div>
  );
}

function Heading({ children }: { children: React.ReactNode }) {
  return <p className="mt-24 mb-6 text-center font-body text-[11px] tracking-[0.34em] uppercase text-rose">{children}</p>;
}

export default function Credits() {
  const boxRef = useRef<HTMLDivElement>(null);
  const inView = useInView(boxRef, { amount: 0.5 });
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const hold = useRef(0); // time of last manual interaction
  const drag = useRef<{ y: number; top: number } | null>(null);

  useEffect(() => {
    if (!inView || paused || reduced) return;
    const box = boxRef.current;
    if (!box) return;
    let raf = 0, prev = performance.now(), acc = box.scrollTop, endAt = 0;
    const tick = (now: number) => {
      const dt = Math.min(64, now - prev) / 1000;
      prev = now;
      if (drag.current || now - hold.current < 2200) {
        acc = box.scrollTop;
      } else {
        const max = box.scrollHeight - box.clientHeight;
        if (acc >= max - 1) {
          if (!endAt) endAt = now;
          if (now - endAt > 3500) { acc = 0; box.scrollTop = 0; endAt = 0; } // back to the top
        } else {
          acc += SPEED * dt;
          box.scrollTop = acc;
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, paused, reduced]);

  const touch = () => { hold.current = performance.now(); };

  return (
    <section id="credits" className="leather-ground relative w-full bg-[#0b0909] text-cream py-24 md:py-32 overflow-hidden">
      <div data-reveal="" className="px-6 md:px-12 flex items-center justify-between gap-6 mb-10">
        <div className="flex items-center gap-5">
          <span className="font-body text-[11px] tracking-[0.3em] text-cream/60">07</span>
          <span className="h-px w-12 bg-cream/25" aria-hidden="true" />
          <h2 className="font-body text-[11px] tracking-[0.3em] uppercase text-cream/70">Credits</h2>
        </div>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="whitespace-nowrap font-body text-[11px] tracking-[0.24em] uppercase border border-cream/30 rounded-full px-4 py-2 text-cream/80 hover:bg-cream hover:text-[#0b0909] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
        >
          {paused ? "Roll credits" : "Pause credits"}
        </button>
      </div>

      <div
        ref={boxRef}
        tabIndex={0}
        role="region"
        aria-label="End credits"
        className="relative mx-auto max-w-4xl h-[78vh] overflow-y-auto overscroll-contain px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden cursor-grab active:cursor-grabbing focus-visible:outline focus-visible:outline-1 focus-visible:outline-cream/40"
        style={{ maskImage: "linear-gradient(to bottom, transparent 0%, #000 14%, #000 86%, transparent 100%)", WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, #000 14%, #000 86%, transparent 100%)" }}
        onWheel={touch}
        data-native-scroll=""
        onKeyDown={touch}
        onTouchStart={touch}
        onPointerDown={(e) => {
          touch();
          if (e.pointerType !== "mouse") return;
          drag.current = { y: e.clientY, top: e.currentTarget.scrollTop };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (!drag.current) return;
          e.currentTarget.scrollTop = drag.current.top - (e.clientY - drag.current.y);
          touch();
        }}
        onPointerUp={() => { drag.current = null; touch(); }}
        onPointerCancel={() => { drag.current = null; }}
      >
        <div className="pt-[34vh] pb-[40vh] select-none">
          {TOP_BILLING.map((c, i) => (
            <div key={c.role + i} className="text-center py-5">
              <p className="font-body text-[10px] md:text-[11px] tracking-[0.3em] uppercase text-cream/55">{c.role}</p>
              {c.names.map((n) => (
                <p key={n} className="font-display font-light tracking-[0.12em] uppercase leading-tight" style={{ fontSize: "clamp(1.3rem, 2.4vw, 2.1rem)" }}>{n}</p>
              ))}
            </div>
          ))}

          <div className="text-center py-10 space-y-2">
            {STARRING.map((n) => (
              <p key={n} className="font-display font-light tracking-[0.12em] uppercase" style={{ fontSize: "clamp(1.3rem, 2.4vw, 2.1rem)" }}>{n}</p>
            ))}
          </div>

          <div className="text-center py-14">
            <p className="font-body text-[11px] tracking-[0.3em] uppercase text-cream/55">A</p>
            <p className="font-display font-light tracking-[0.16em] uppercase" style={{ fontSize: "clamp(1.4rem, 2.6vw, 2.3rem)" }}>Perpetual Motion</p>
            <p className="font-body text-[11px] tracking-[0.3em] uppercase text-cream/55">picture</p>
            <p className="mt-6 font-body text-[11px] tracking-[0.3em] uppercase text-cream/55">in association with</p>
            <p className="font-display font-light tracking-[0.12em] uppercase" style={{ fontSize: "clamp(1.2rem, 2vw, 1.8rem)" }}>Oh!SoManyPictures</p>
            <p className="mt-10 font-body text-[11px] tracking-[0.3em] uppercase text-cream/55">An Alexander Bello film</p>
            <p className="mt-6 font-display tracking-[0.08em]" style={{ fontSize: "clamp(3.2rem, 9vw, 7rem)" }}>HIDE</p>
          </div>

          <Heading>Cast</Heading>
          {CAST_CREDITS.map((c) => <Pair key={c.role} c={c} />)}

          <Heading>Crew</Heading>
          {CREW.map((c, i) => <Pair key={c.role + i} c={c} />)}

          <Heading>Special Thanks To</Heading>
          <div className="text-center space-y-1">
            {SPECIAL_THANKS.map((n) => (
              <p key={n} className="font-display font-light text-cream/90" style={{ fontSize: "clamp(1.05rem, 1.6vw, 1.4rem)" }}>{n}</p>
            ))}
          </div>

          <Heading>Kickstarter Donors</Heading>
          {KICKSTARTER.map((t) => (
            <div key={t.tier} className="text-center mb-10">
              <p className="mb-3 font-body text-[10px] tracking-[0.3em] uppercase text-cream/55">{t.tier}</p>
              <p className="font-display font-light text-cream/90 max-w-2xl mx-auto leading-relaxed" style={{ fontSize: "clamp(1rem, 1.5vw, 1.3rem)" }}>
                {t.names.join("  ·  ")}
              </p>
            </div>
          ))}

          <p className="mt-24 text-center font-body text-[11px] tracking-[0.3em] uppercase text-cream/55">&copy; 2026 Alexander Bello</p>
        </div>
      </div>
    </section>
  );
}
