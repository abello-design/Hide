"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import Lightbox from "./Lightbox";

/*
 * SECTION 2 — The Premise
 * The logline, in full and in the client's own words, set as the section's headline, with the poster
 * beside it, over the raw flesh the opener tears open onto. (The split "clash" headline and its button
 * were removed at the client's request.)
 * The negative top margin tucks it under the opener's last screen. While the opener fades away, SectionFX
 * holds the Premise still at the top of the screen, so it fades in where it sits rather than rising.
 */

const LOGLINE =
  "A reclusive hunter clashes with her ambitious son over whether or not to capitalize on a tragic, coveted family heirloom.";
const GROUND = "#1c0c0c"; // shows only until the flesh image loads
const FLESH = "/hero/flesh.jpg"; // the raw flesh from the film's title card, also seen through the opener's tear
const CREAM = "#fef2ed";

export default function Premise({ poster = null }: { poster?: string | null }) {
  return (
    <section
      id="premise"
      className="relative w-full min-h-[100svh] flex flex-col justify-center overflow-hidden py-24 md:py-32 -mt-[100svh] motion-reduce:mt-0"
      style={{ backgroundColor: GROUND, color: CREAM }}
    >
      {/* The flesh the hide tears open onto. It deepens as the words arrive, so they stay readable. */}
      <div aria-hidden="true" className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${FLESH})` }} />
      <div aria-hidden="true" className="absolute inset-0 bg-[#140707]" style={{ opacity: "calc(0.15 + 0.5 * var(--pf, 1))" }} />

      {/* Everything fades in over the flesh once the tear is open (SectionFX sets --pf; 1 without it). */}
      <div className="relative" style={{ opacity: "var(--pf, 1)" }}>
        <div className="px-6 md:px-12 flex items-center gap-5 mb-12 md:mb-16">
          <span className="font-body text-[11px] tracking-[0.3em] text-[#fef2ed]/60">01</span>
          <span className="h-px w-12 bg-[#fef2ed]/25" aria-hidden="true" />
          <h2 className="font-body text-[11px] tracking-[0.3em] uppercase text-[#fef2ed]/70">The Premise</h2>
        </div>

        <div className={`px-6 md:px-12 ${poster ? "grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center" : ""}`}>
          <div className={poster ? "lg:col-span-7 lg:col-start-1" : "max-w-5xl"}>
            <p
              className="font-display font-light leading-[1.12] text-[#fef2ed]"
              style={{ fontSize: "clamp(2rem, 4.2vw, 4.4rem)", textShadow: "0 2px 24px rgba(20,6,6,0.55)" }}
            >
              {LOGLINE}
            </p>
            <p className="mt-10 md:mt-12 font-body text-[11px] tracking-[0.3em] uppercase text-[#fef2ed]/70">
              Horror &middot; Drama
            </p>
          </div>
          {poster && (
            <div className="lg:col-span-4 lg:col-start-9 justify-self-start lg:justify-self-end">
              <Poster src={poster} />
            </div>
          )}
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
    <figure className="shrink-0" style={{ perspective: 900 }}>
      <motion.button
        type="button"
        onClick={() => setView(0)}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        aria-label="View the HIDE poster full size"
        style={{ rotateX: rotX, rotateY: rotY, width: "clamp(220px, 24vw, 380px)", aspectRatio: "2 / 3" }}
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
