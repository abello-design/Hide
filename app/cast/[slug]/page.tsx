import Link from "next/link";
import LeatherAlign from "@/app/components/LeatherAlign";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Navbar from "@/app/components/Navbar";
import ActorCompare from "@/app/components/ActorCompare";
import { CAST } from "@/app/lib/cast-data";

export function generateStaticParams() {
  return CAST.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const member = CAST.find((m) => m.slug === params.slug);
  if (!member) return {};
  return { title: `${member.actor} as ${member.character} — HIDE` };
}

export default function ActorPage({ params }: { params: { slug: string } }) {
  const i = CAST.findIndex((m) => m.slug === params.slug);
  if (i < 0) notFound();
  const member = CAST[i];
  const next = CAST[(i + 1) % CAST.length];

  return (
    <main className="leather-ground min-h-screen bg-plum text-cream overflow-x-hidden">
      <Navbar />
      <LeatherAlign />

      <div className="px-6 md:px-12 pt-28 md:pt-36 pb-20">
        <Link
          href="/#cast"
          className="inline-flex items-center gap-3 font-body text-[11px] tracking-[0.28em] uppercase text-cream/60 hover:text-cream transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-cream"
        >
          &larr; The Cast
        </Link>

        <div className="mt-10 md:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-6 xl:col-span-5">
            <ActorCompare actor={member.actor} character={member.character} photo={`/cast-compare/${member.slug}-actor.jpg`} frame={`/cast-compare/${member.slug}-frame.jpg`} />
          </div>

          <div className="lg:col-span-6 xl:col-span-7 lg:pt-4">
            <p className="font-body text-[11px] tracking-[0.3em] uppercase text-rose">{member.character}</p>
            <h1 className="mt-4 font-display font-light leading-[0.92]" style={{ fontSize: "clamp(3.2rem, 7.5vw, 8rem)" }}>
              {member.actor}
            </h1>
            {member.bio && (
              <div className="mt-10 max-w-xl space-y-5 font-body text-[15px] leading-[1.85] text-cream/75">
                {member.bio.split("\n\n").map((para, j) => <p key={j}>{para}</p>)}
              </div>
            )}
          </div>
        </div>
      </div>

      <Link
        href={`/cast/${next.slug}`}
        className="group block border-t border-cream/12 px-6 md:px-12 py-12 md:py-16 hover:bg-oxblood transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:-outline-offset-4 focus-visible:outline-cream"
      >
        <span className="block font-body text-[11px] tracking-[0.3em] uppercase text-cream/55">Next &middot; {next.character}</span>
        <span className="mt-3 flex items-baseline justify-between gap-6 font-display font-light leading-none" style={{ fontSize: "clamp(2.4rem, 6vw, 6rem)" }}>
          {next.actor}
          <span aria-hidden="true" className="transition-transform duration-500 group-hover:translate-x-3">&rarr;</span>
        </span>
      </Link>
    </main>
  );
}
