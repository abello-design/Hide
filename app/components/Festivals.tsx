/*
 * SECTION 3 — Festivals
 * The festival run, one row per festival. (The Dances with Films countdown was cut at the client's request.)
 * Facts from the production notes: Dances with Films (accepted; Jan 6–11, 2027, New York) and
 * Renaissance Black Film Festival (accepted; Oct 22, 2026, Albany).
 */

// DRAFT COPY — status words, not from the client. Needs approval.
const FESTIVALS = [
  { name: "Dances with Films", city: "New York", when: "January 6–11, 2027", status: "Official Selection" },
  { name: "Renaissance Black Film Festival", city: "Albany", when: "October 22, 2026", status: "Screened" },
];

export default function Festivals() {
  return (
    <section id="festivals" className="leather-ground relative w-full min-h-[100svh] flex flex-col justify-center bg-shadow text-cream py-24 md:py-36 overflow-hidden">
      <div data-reveal="" className="px-6 md:px-12 flex items-center gap-5 mb-14 md:mb-20">
        <span className="font-body text-[11px] tracking-[0.3em] text-cream/60">03</span>
        <span className="h-px w-12 bg-cream/25" aria-hidden="true" />
        <h2 className="font-body text-[11px] tracking-[0.3em] uppercase text-cream/70">Festivals</h2>
      </div>

      <div className="px-6 md:px-12">
        <ul className="border-t border-cream/15">
          {FESTIVALS.map((f, fi) => (
            <li key={f.name} data-reveal="" style={{ ["--rd" as string]: `${0.1 * fi}s` }} className="group relative border-b border-cream/15 overflow-hidden">
              {/* fill wipes in from the left on hover */}
              <span aria-hidden="true" className="absolute inset-0 bg-oxblood origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none" />
              <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-1 lg:gap-6 py-7 md:py-10 lg:items-baseline">
                <span className="lg:col-span-6 font-display font-light leading-tight" style={{ fontSize: "clamp(2rem, 4.4vw, 4.4rem)" }}>{f.name}</span>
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
