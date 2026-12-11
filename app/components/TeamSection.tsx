import Image from "next/image";
import { TEAM } from "@/app/lib/team";

/*
 * SECTION 7 — The Team (after the Credits)
 * The three filmmakers behind HIDE: portrait, name, roles, bio. A portrait or bio that hasn't been
 * supplied yet simply isn't shown (see app/lib/team.ts).
 */
export default function TeamSection({ photos }: { photos: Record<string, string> }) {
  return (
    <section id="team" className="leather-ground relative w-full min-h-[100svh] flex flex-col justify-center bg-shadow text-cream py-24 md:py-32 overflow-hidden">
      <div data-reveal="" className="px-6 md:px-12 flex items-center gap-5 mb-14 md:mb-20">
        <span className="font-body text-[11px] tracking-[0.3em] text-cream/60">07</span>
        <span className="h-px w-12 bg-cream/25" aria-hidden="true" />
        <h2 className="font-body text-[11px] tracking-[0.3em] uppercase text-cream/70">The Team</h2>
      </div>

      <ul className="px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-14 md:gap-8 lg:gap-14">
        {TEAM.map((m, i) => (
          <li key={m.slug} data-reveal="" style={{ ["--rd" as string]: `${0.1 * i}s` }} className="flex flex-col">
            {photos[m.slug] && (
              <div className="relative w-full overflow-hidden mb-6 md:mb-8" style={{ aspectRatio: "4 / 5" }}>
                <Image src={photos[m.slug]} alt={m.name} fill sizes="(max-width: 768px) 100vw, 30vw" className="object-cover" />
              </div>
            )}
            <p className="font-body text-[11px] tracking-[0.28em] uppercase text-rose">{m.roles}</p>
            <h3 className="mt-3 font-display font-light leading-none" style={{ fontSize: "clamp(2rem, 3.2vw, 3.2rem)" }}>{m.name}</h3>
            {m.bio && <p className="mt-6 font-body text-[14px] leading-relaxed text-cream/70 max-w-md">{m.bio}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}
