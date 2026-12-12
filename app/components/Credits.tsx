"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { CAST_CREDITS, CREW, KICKSTARTER, SPECIAL_THANKS, STARRING, TOP_BILLING, type Credit } from "@/app/lib/credits";

/*
 * SECTION 7 — End credits
 * The film's own end credits, rolling upward on a cinema screen at a slow, steady speed, like the
 * end of the film: a lit projection surface in a dark room, with rows of seats in front of it. Grab and drag to scrub; scroll and keyboard work natively; a button pauses the roll.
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


/* Two rows of theatre seat backs, in silhouette, in front of the screen. */
function Seats() {
  const back = Array.from({ length: 23 }, (_, i) => i);
  const front = Array.from({ length: 17 }, (_, i) => i);
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 150"
      preserveAspectRatio="xMidYMax slice"
      className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-0 w-[124%] h-[clamp(64px,9vw,124px)]"
      style={{ maskImage: "linear-gradient(to bottom, #000 70%, transparent 100%)", WebkitMaskImage: "linear-gradient(to bottom, #000 70%, transparent 100%)" }}
    >
      <defs>
        {/* lit from the screen above: a faint rim on top, black below */}
        <linearGradient id="seat-back" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a201d" />
          <stop offset="0.12" stopColor="#100b0a" />
          <stop offset="1" stopColor="#050303" />
        </linearGradient>
        <linearGradient id="seat-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#241b18" />
          <stop offset="0.1" stopColor="#0a0706" />
          <stop offset="1" stopColor="#030202" />
        </linearGradient>
      </defs>
      {back.map((i) => (
        <rect key={`b${i}`} x={i * 54 - 20} y={44} width={46} height={110} rx={15} fill="url(#seat-back)" />
      ))}
      {front.map((i) => (
        <rect key={`f${i}`} x={i * 74 - 30} y={78} width={64} height={90} rx={20} fill="url(#seat-front)" />
      ))}
    </svg>
  );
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
    <section id="credits" className="leather-ground relative w-full min-h-[100svh] flex flex-col justify-center bg-[#0b0909] text-cream py-24 md:py-32 overflow-hidden">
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

      {/* The theatre: light spilling off the screen, the screen itself, the seats in front */}
      <div className="relative mx-auto w-[min(880px,84vw)] pb-[clamp(36px,5.5vw,76px)] [--scr:54svh] md:[--scr:min(56vh,calc(min(880px,84vw)*0.5625))]">
        <div aria-hidden="true" className="pointer-events-none absolute -inset-x-[10%] -top-[14%] bottom-[2%] bg-[radial-gradient(ellipse_at_50%_42%,rgba(232,214,200,0.14),rgba(232,214,200,0.05)_45%,transparent_70%)]" />
        <div
          className="screen relative overflow-hidden bg-[#0a0909]"
          style={{
            height: "var(--scr)",
            boxShadow: "0 0 0 1px rgba(242,234,227,0.07), 0 0 0 10px #040303, 0 20px 160px -10px rgba(232,214,200,0.17)",
          }}
        >
          {/* projector hotspot, under the text */}
          <div aria-hidden="true" className="screen-light pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(240,226,214,0.09),rgba(240,226,214,0.025)_55%,transparent_80%)]" />
      <div
        ref={boxRef}
        tabIndex={0}
        role="region"
        aria-label="End credits"
        className="absolute inset-0 overflow-y-auto overscroll-contain px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden cursor-grab active:cursor-grabbing focus-visible:outline focus-visible:outline-1 focus-visible:outline-cream/40"
        style={{ maskImage: "linear-gradient(to bottom, transparent 0%, #000 12%, #000 80%, transparent 96%)", WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, #000 12%, #000 80%, transparent 96%)" }}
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
        <div className="mx-auto max-w-3xl select-none [text-shadow:0_0_14px_rgba(255,244,232,0.14)]" style={{ paddingTop: "calc(var(--scr) * 0.82)", paddingBottom: "var(--scr)" }}>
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
          {/* edge falloff and a little grain, over the text */}
          <div aria-hidden="true" className="screen-grain pointer-events-none absolute inset-0 shadow-[inset_0_0_120px_rgba(0,0,0,0.65)]" />
        </div>
        <Seats />
      </div>
    </section>
  );
}
