"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import Lightbox from "./Lightbox";
import type { BtsImage } from "@/app/lib/bts";

/*
 * SECTION 7 — Behind the Scenes: the table
 * The set photos land on the table as loose prints, tossed in when you arrive. Drag and throw
 * them around; click (or Enter) to open one. Prints never show larger than their resolution.
 * Phones get a swipeable row instead (dragging prints would fight page scroll).
 */

// DRAFT COPY — hint text, not from the client.
const DRAFT_HINT = "Move the prints around · click to open";

function seeded(i: number) {
  let s = (i + 1) * 9301 + 49297;
  return () => ((s = (s * 9301 + 49297) % 233280) / 233280);
}

export default function BTSTable({ images }: { images: BtsImage[] }) {
  const tableRef = useRef<HTMLDivElement>(null);
  const inView = useInView(tableRef, { once: true, amount: 0.2 });
  const reduced = useReducedMotion();
  const [open, setOpen] = useState<number | null>(null);
  const [z, setZ] = useState<number[]>(() => images.map((_, i) => i + 1));
  const top = useRef(images.length + 1);
  const dragged = useRef(false);

  const raise = (i: number) => setZ((prev) => { const n = [...prev]; n[i] = ++top.current; return n; });
  const goPrev = useCallback(() => setOpen((i) => (i === null ? null : (i - 1 + images.length) % images.length)), [images.length]);
  const goNext = useCallback(() => setOpen((i) => (i === null ? null : (i + 1) % images.length)), [images.length]);

  // Deterministic scatter: a jittered grid, so prints spread across the table without piling up.
  const cols = 5, rows = Math.ceil(images.length / cols);
  const layout = images.map((img, i) => {
    const r = seeded(i);
    const col = i % cols, row = Math.floor(i / cols);
    const left = ((col + 0.5) / cols) * 100 + (r() - 0.5) * 9;
    const topPct = ((row + 0.5) / rows) * 100 + (r() - 0.5) * 12;
    const rot = (r() - 0.5) * 14;
    const tossRot = rot + (r() - 0.5) * 50;
    // display width: never above the file's own pixels (÷1.4 for sharpness), within a range
    const ideal = img.w >= img.h ? 22 : 15; // vw
    return { left, top: topPct, rot, tossRot, ideal, maxPx: Math.round(img.w / 1.4) };
  });

  return (
    <section id="bts" className="leather-ground relative w-full bg-[#241b1a] text-cream py-24 md:py-32 overflow-hidden">
      <div data-reveal="" className="px-6 md:px-12 flex items-end justify-between gap-6 mb-10 md:mb-6">
        <div className="flex items-center gap-5">
          <span className="font-body text-[11px] tracking-[0.3em] text-cream/60">05</span>
          <span className="h-px w-12 bg-cream/25" aria-hidden="true" />
          <h2 className="font-body text-[11px] tracking-[0.3em] uppercase text-cream/70">Behind the Scenes</h2>
        </div>
        <p className="hidden lg:block font-body text-[11px] tracking-[0.28em] uppercase text-cream/50">{DRAFT_HINT}</p>
      </div>

      {/* Desktop: the table */}
      <div ref={tableRef} className="relative hidden lg:block mx-12" style={{ height: "clamp(620px, 112vh, 1100px)" }}>
        {images.map((img, i) => {
          const L = layout[i];
          return (
            <div
              key={img.src}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${L.left}%`, top: `${L.top}%`, width: `min(${L.ideal}vw, ${L.maxPx}px)`, zIndex: z[i] }}
            >
              <motion.button
                type="button"
                aria-label={`Open behind-the-scenes photo ${i + 1} of ${images.length}`}
                className="block w-full p-[6px] bg-[#efe3dc] shadow-[0_18px_40px_rgba(0,0,0,0.45)] cursor-grab active:cursor-grabbing focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
                initial={{ y: 420, opacity: 0, rotate: L.tossRot }}
                animate={inView ? { y: 0, opacity: 1, rotate: L.rot } : undefined}
                transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 90, damping: 16, delay: 0.1 + i * 0.07 }}
                drag
                dragConstraints={tableRef}
                dragElastic={0.12}
                dragTransition={{ power: 0.25, timeConstant: 260 }}
                whileDrag={{ scale: 1.05, boxShadow: "0 30px 60px rgba(0,0,0,0.55)" }}
                onPointerDown={() => { dragged.current = false; raise(i); }}
                onDragStart={() => { dragged.current = true; }}
                onClick={() => { if (!dragged.current) setOpen(i); }}
              >
                <span className="relative block" style={{ aspectRatio: `${img.w} / ${img.h}` }}>
                  <Image src={img.src} alt="" fill sizes="(max-width: 1440px) 22vw, 320px" className="object-cover pointer-events-none" draggable={false} />
                </span>
              </motion.button>
            </div>
          );
        })}
      </div>

      {/* Phones: a swipeable row */}
      <div className="lg:hidden flex gap-5 overflow-x-auto snap-x snap-mandatory px-6 md:px-12 pb-6 [scrollbar-width:none]">
        {images.map((img, i) => (
          <button
            key={img.src}
            type="button"
            onClick={() => setOpen(i)}
            aria-label={`Open behind-the-scenes photo ${i + 1} of ${images.length}`}
            className="snap-center shrink-0 p-[5px] bg-[#efe3dc] shadow-[0_12px_30px_rgba(0,0,0,0.45)]"
            style={{ width: img.w >= img.h ? "min(78vw, 520px)" : "min(58vw, 380px)", transform: `rotate(${layout[i].rot * 0.4}deg)` }}
          >
            <span className="relative block" style={{ aspectRatio: `${img.w} / ${img.h}` }}>
              <Image src={img.src} alt="" fill sizes="78vw" className="object-cover" />
            </span>
          </button>
        ))}
      </div>

      <Lightbox images={images.map((i) => i.src)} currentIndex={open} onClose={() => setOpen(null)} onPrev={goPrev} onNext={goNext} />
    </section>
  );
}
