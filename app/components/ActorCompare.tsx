"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";

/*
 * ACTOR PAGE OPENER — the actor and who they become.
 * Headshot and character frame share one window, split by a handle. Each pair is pre-cropped
 * (public/cast-compare) so the faces sit at the same size and eye line, and the wipe reads as
 * the actor turning into the character. Drag it, or focus it and use the arrow keys.
 * On arrival it sweeps across by itself.
 */

export default function ActorCompare({ actor, character, photo, frame }: { actor: string; character: string; photo: string; frame: string }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const pos = useMotionValue(100); // % of width showing the headshot
  const clip = useTransform(pos, (v) => `inset(0 ${100 - v}% 0 0)`);
  const left = useTransform(pos, (v) => `${v}%`);
  const [val, setVal] = useState(100);
  const dragging = useRef(false);
  const [focused, setFocused] = useState(false);

  useEffect(() => pos.on("change", (v) => setVal(Math.round(v))), [pos]);
  useEffect(() => {
    if (reduced) { pos.set(50); return; }
    const c = animate(pos, 46, { duration: 2.2, delay: 0.5, ease: [0.77, 0, 0.175, 1] });
    return () => c.stop();
  }, [pos, reduced]);

  function setFrom(clientX: number) {
    const r = boxRef.current?.getBoundingClientRect();
    if (!r) return;
    pos.set(Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100)));
  }

  return (
    <div>
      <div
        ref={boxRef}
        className={`relative w-full overflow-hidden select-none touch-pan-y cursor-ew-resize bg-shadow ${focused ? "outline outline-2 outline-offset-4 outline-cream" : ""}`}
        style={{ aspectRatio: "4 / 5" }}
        onPointerDown={(e) => { dragging.current = true; e.currentTarget.setPointerCapture(e.pointerId); setFrom(e.clientX); }}
        onPointerMove={(e) => { if (dragging.current) setFrom(e.clientX); }}
        onPointerUp={() => { dragging.current = false; }}
        onPointerCancel={() => { dragging.current = false; }}
      >
        {/* The character (underneath) */}
        <Image src={frame} alt={`${actor} as ${character} in HIDE`} fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
        {/* The actor (on top, clipped) */}
        <motion.div className="absolute inset-0" style={{ clipPath: clip }}>
          <Image src={photo} alt={actor} fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
        </motion.div>

        {/* Handle */}
        <motion.div className="absolute top-0 bottom-0 w-px bg-cream/80" style={{ left }} aria-hidden="true">
          <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-cream/80 bg-plum/40 backdrop-blur-sm flex items-center justify-center text-cream text-xs">
            &harr;
          </span>
        </motion.div>

        <span className="absolute left-4 bottom-3 font-body text-[10px] tracking-[0.28em] uppercase text-cream/90 [text-shadow:0_1px_8px_rgba(0,0,0,0.6)]">{actor}</span>
        <span className="absolute right-4 bottom-3 font-body text-[10px] tracking-[0.28em] uppercase text-cream/90 [text-shadow:0_1px_8px_rgba(0,0,0,0.6)]">as {character}</span>
      </div>

      {/* Keyboard and screen readers */}
      <input
        type="range"
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        min={0}
        max={100}
        value={val}
        onChange={(e) => pos.set(Number(e.target.value))}
        aria-label={`Compare ${actor} with ${character}`}
        className="sr-only"
      />
    </div>
  );
}
