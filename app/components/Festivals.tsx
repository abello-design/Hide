"use client";

import { useEffect, useState } from "react";

/*
 * SECTION 5 — Festivals
 * A live countdown to the next public screening, ticking by itself, over the festival run.
 * Facts from the production notes: Dances with Films (accepted; Jan 6–11, 2027, New York) and
 * Renaissance Black Film Festival (accepted; Oct 22, 2026, Albany).
 * When the date passes the countdown turns into "Screening now", then "Screened".
 */

const OPENS = Date.UTC(2027, 0, 7, 0, 0, 0); // Jan 6, 2027, 7:00 PM in New York (EST, UTC−5): opening night
const CLOSES = Date.UTC(2027, 0, 12, 5, 0, 0); // end of Jan 11 in New York

// DRAFT COPY — status words and labels, not from the client. Needs approval.
const FESTIVALS = [
  { name: "Dances with Films", city: "New York", when: "January 6–11, 2027", status: "Official Selection" },
  { name: "Renaissance Black Film Festival", city: "Albany", when: "October 22, 2026", status: "Screened" },
];
const DRAFT_LEAD = "Dances with Films opens in";

function parts(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
}
const p2 = (n: number) => String(n).padStart(2, "0");

export default function Festivals() {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const phase = now === null ? "before" : now < OPENS ? "before" : now < CLOSES ? "during" : "after";
  const t = now === null ? null : parts(OPENS - now);
  const units = t ? [["Days", t.d], ["Hours", t.h], ["Minutes", t.m], ["Seconds", t.s]] as const : null;

  return (
    <section id="festivals" className="leather-ground relative w-full bg-shadow text-cream py-24 md:py-36 overflow-hidden">
      <div data-reveal="" className="px-6 md:px-12 flex items-center gap-5 mb-14 md:mb-20">
        <span className="font-body text-[11px] tracking-[0.3em] text-cream/60">04</span>
        <span className="h-px w-12 bg-cream/25" aria-hidden="true" />
        <h2 className="font-body text-[11px] tracking-[0.3em] uppercase text-cream/70">Festivals</h2>
      </div>

      <div className="px-6 md:px-12">
        <p className="font-body text-[11px] md:text-xs tracking-[0.3em] uppercase text-rose mb-6">
          {phase === "before" ? DRAFT_LEAD : phase === "during" ? "Screening now at Dances with Films" : "Screened at Dances with Films"}
        </p>

        {phase === "before" && (
          <div className="grid grid-cols-4 gap-2 md:gap-6 max-w-6xl" role="timer" aria-live="off">
            {(units ?? [["Days", null], ["Hours", null], ["Minutes", null], ["Seconds", null]]).map(([label, v], ci) => (
              <div key={label} data-reveal="" style={{ ["--rd" as string]: `${0.09 * ci}s` }} className="border-t border-cream/20 pt-3 md:pt-5">
                <span className="block font-display font-light leading-none tabular-nums" style={{ fontSize: "clamp(3rem, 11vw, 11rem)" }}>
                  {v === null ? "--" : label === "Days" ? String(v) : p2(v as number)}
                </span>
                <span className="block mt-2 md:mt-4 font-body text-[10px] md:text-[11px] tracking-[0.28em] uppercase text-cream/55">{label}</span>
              </div>
            ))}
          </div>
        )}
        {phase !== "before" && (
          <p className="font-display font-light italic leading-none" style={{ fontSize: "clamp(3rem, 9vw, 9rem)" }}>
            New York
          </p>
        )}

        <ul className="mt-20 md:mt-28 border-t border-cream/15">
          {FESTIVALS.map((f, fi) => (
            <li key={f.name} data-reveal="" style={{ ["--rd" as string]: `${0.1 * fi}s` }} className="group relative border-b border-cream/15 overflow-hidden">
              {/* fill wipes in from the left on hover */}
              <span aria-hidden="true" className="absolute inset-0 bg-oxblood origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none" />
              <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-1 lg:gap-6 py-5 md:py-7 lg:items-baseline">
                <span className="lg:col-span-6 font-display font-light leading-tight" style={{ fontSize: "clamp(1.7rem, 3.4vw, 3.2rem)" }}>{f.name}</span>
                <span className="lg:col-span-2 font-body text-[11px] tracking-[0.28em] uppercase text-cream/60">{f.city}</span>
                <span className="lg:col-span-2 whitespace-nowrap font-body text-[11px] tracking-[0.2em] uppercase text-cream/60">{f.when}</span>
                <span className="lg:col-span-2 lg:text-right font-body text-[11px] tracking-[0.28em] uppercase text-rose group-hover:text-cream transition-colors">{f.status}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
