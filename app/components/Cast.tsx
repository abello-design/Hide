"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { CAST } from "@/app/lib/cast-data";

/*
 * SECTION 3 — The Cast
 * A large list of names. Hover or focus a name and it comes forward while the others recede.
 * Rows link to the actor pages. Phones and tablets show the character's frame at the end of the row.
 * (Dec 11: the cursor-following photos on desktop were removed at Adam's request.)
 */

type Row = { key: string; actor: string; character: string; frame: string; href?: string };

const ROWS: Row[] = [
  ...CAST.map((c) => ({ key: c.slug, actor: c.actor, character: c.character, frame: c.frame, href: `/cast/${c.slug}` })),
  // From the end credits; no headshot or bio yet, so no page.
  { key: "jonah-kim", actor: "Jonah Kim", character: "Waiter", frame: "/cast-frames/waiter.jpg" },
];

export default function Cast() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="cast" className="leather-ground relative w-full bg-plum text-cream py-24 md:py-36 overflow-hidden">
      <div data-reveal="" className="px-6 md:px-12 flex items-center gap-5 mb-14 md:mb-20">
        <span className="font-body text-[11px] tracking-[0.3em] text-cream/60">02</span>
        <span className="h-px w-12 bg-cream/25" aria-hidden="true" />
        <h2 className="font-body text-[11px] tracking-[0.3em] uppercase text-cream/70">The Cast</h2>
      </div>

      <div className="px-6 md:px-12">
        <ul className="border-t border-cream/12" onPointerLeave={() => setActive(null)}>
          {ROWS.map((r, i) => {
            const on = active === i;
            const dim = active !== null && !on;
            const inner = (
              <div className="flex items-center gap-4 md:gap-10 py-4 md:py-6">
                <span className={`hidden lg:block w-44 shrink-0 font-body text-[11px] tracking-[0.28em] uppercase transition-colors duration-300 ${on ? "text-rose" : "text-cream/45"}`}>
                  {r.character}
                </span>
                <span className="flex-1 min-w-0">
                  <span className="lg:hidden block font-body text-[10px] tracking-[0.28em] uppercase text-cream/50 mb-1">{r.character}</span>
                  <span
                    className={`block font-display font-light leading-[0.95] transition-[color,transform] duration-500 ${dim ? "text-cream/30" : "text-cream"} ${on ? "lg:translate-x-3" : ""}`}
                    style={{ fontSize: "clamp(2.1rem, 6vw, 6.6rem)" }}
                  >
                    {r.actor}
                  </span>
                </span>
                {/* Phones and tablets: the frame sits at the end of the row */}
                <span className="lg:hidden relative w-24 md:w-40 shrink-0 overflow-hidden" style={{ aspectRatio: "3 / 2" }}>
                  <Image src={r.frame} alt="" fill sizes="(max-width: 768px) 96px, 160px" className="object-cover" />
                </span>
                {r.href && (
                  <span aria-hidden="true" className={`hidden lg:block font-body text-[11px] tracking-[0.28em] uppercase transition-opacity duration-300 ${on ? "opacity-100 text-cream/70" : "opacity-0"}`}>
                    View &rarr;
                  </span>
                )}
              </div>
            );
            return (
              <li
                key={r.key}
                data-reveal=""
                style={{ ["--rd" as string]: `${0.08 * i}s` }}
                className="border-b border-cream/12"
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
              >
                {r.href ? (
                  <Link href={r.href} className="block focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-cream/70" aria-label={`${r.actor} as ${r.character}`}>
                    {inner}
                  </Link>
                ) : (
                  <div aria-label={`${r.actor} as ${r.character}`}>{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
