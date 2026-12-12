import Image from "next/image";
import { TEAM, type TeamMember } from "@/app/lib/team";

/*
 * SECTION 6 — The Team (after the BTS table, before the Credits)
 * Alexander on the left: portrait above, bio below. Alexa and Saskia stacked on the right, each with
 * their bio. A portrait or bio that hasn't been supplied yet simply isn't shown (see app/lib/team.ts).
 */

function Roles({ m }: { m: TeamMember }) {
  return <p className="font-body text-[11px] tracking-[0.28em] uppercase text-rose">{m.roles}</p>;
}

export default function TeamSection({ photos }: { photos: Record<string, string> }) {
  const [lead, ...rest] = TEAM;
  return (
    <section id="team" className="leather-ground relative w-full min-h-[100svh] flex flex-col justify-center bg-shadow text-cream py-24 md:py-32 overflow-hidden">
      <div data-reveal="" className="px-6 md:px-12 flex items-center gap-5 mb-14 md:mb-20">
        <span className="font-body text-[11px] tracking-[0.3em] text-cream/60">06</span>
        <span className="h-px w-12 bg-cream/25" aria-hidden="true" />
        <h2 className="font-body text-[11px] tracking-[0.3em] uppercase text-cream/70">The Team</h2>
      </div>

      <div className="px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12">
        {/* Alexander: portrait above, bio below */}
        <article data-reveal="" className="lg:col-span-6">
          {photos[lead.slug] && (
            <div className="relative w-full max-w-md overflow-hidden mb-8" style={{ aspectRatio: "4 / 5" }}>
              <Image src={photos[lead.slug]} alt={lead.name} fill sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover" />
            </div>
          )}
          <Roles m={lead} />
          <h3 className="mt-3 font-display font-light leading-none" style={{ fontSize: "clamp(2.4rem, 4.4vw, 4.4rem)" }}>{lead.name}</h3>
          {lead.bio && <div className="mt-7 space-y-4 font-body text-[15px] leading-relaxed text-cream/75 max-w-xl">{lead.bio.split("\n\n").map((para, j) => <p key={j}>{para}</p>)}</div>}
        </article>

        {/* Alexa and Saskia, stacked on the right */}
        <div className="lg:col-span-5 lg:col-start-8 flex flex-col gap-14 lg:gap-16 lg:pt-2">
          {rest.map((m, i) => (
            <article key={m.slug} data-reveal="" style={{ ["--rd" as string]: `${0.1 * (i + 1)}s` }} className={`flex gap-6 ${i > 0 ? "border-t border-cream/15 pt-14 lg:pt-16" : ""}`}>
              {photos[m.slug] && (
                <div className="relative shrink-0 w-28 md:w-36 overflow-hidden self-start" style={{ aspectRatio: "4 / 5" }}>
                  <Image src={photos[m.slug]} alt={m.name} fill sizes="144px" className="object-cover" />
                </div>
              )}
              <div>
                <Roles m={m} />
                <h3 className="mt-3 font-display font-light leading-none" style={{ fontSize: "clamp(2rem, 3vw, 3rem)" }}>{m.name}</h3>
                {m.bio && <div className="mt-5 space-y-4 font-body text-[14px] leading-relaxed text-cream/70 max-w-md">{m.bio.split("\n\n").map((para, j) => <p key={j}>{para}</p>)}</div>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
