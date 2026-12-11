/*
 * SECTION 4 — Director's Statement
 * Alexander Bello's statement from the lookbook (his words; only one spelling fixed, flagged).
 * His three questions sit where they are in the lookbook, at the end of the third paragraph, at the
 * same size as the rest (the large set-apart version was removed at the client's request).
 */

const PARAGRAPHS = [
  "Hide is the terrifying, emotional, darkly funny story of a mother and son doing what they can to protect and provide for themselves and each other in a society stacked against them.",
  // "idealogically" in the lookbook corrected to "ideologically" — flagged for approval.
  "In the modern day, it often feels like parents and children, especially in Black households, are ideologically at odds with each other about the best way to pursue success, security, and happiness. By centering the film around two incredibly different characters who reside in two very different worlds, Hide explores what freedom and success means to different Black people and different generations.",
  "Hide is intended to emulate the excitement, thrill, and even danger of chasing something, followed by the crushing, horrifying realization of what it means to get what you wanted. The story of an ambitious young man hurting people in the pursuit of success has been told time and time again, but has rarely been explored through the lens of a young Black man, especially in the 21st century. What does it mean to be willing to exploit yourself in pursuit of the American dream? Is that your right? What’s the cost?",
  "The heart of Hide is the story of a young Black man doing what he believes is required to make it in America and his mother attempting to stop him, knowing that he’ll only get hurt in the end.",
];
const BIO =
  "Alexander Bello is an American filmmaker and actor, best known for his work on Broadway, TV, and film. He has been profiled in The New York Times and won a Sundance Award in 2023 alongside the cast of “Theater Camp”. “Hide” is his directorial debut as an independent filmmaker, and he is honored to be joining the new wave of Gen Z voices in horror.";

export default function Statement() {
  return (
    <section id="statement" className="leather-ground relative w-full bg-oxblood text-cream py-24 md:py-36 overflow-hidden">
      <div data-reveal="" className="px-6 md:px-12 flex items-center gap-5 mb-14 md:mb-20">
        <span className="font-body text-[11px] tracking-[0.3em] text-cream/60">04</span>
        <span className="h-px w-12 bg-cream/25" aria-hidden="true" />
        <h2 className="font-body text-[11px] tracking-[0.3em] uppercase text-cream/70">Director&rsquo;s Statement</h2>
      </div>

      <div className="px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="font-display font-light leading-none" style={{ fontSize: "clamp(2.4rem, 4vw, 3.8rem)" }}>Alexander Bello</p>
            <p className="mt-3 font-body text-[11px] tracking-[0.28em] uppercase text-cream/60">Writer &middot; Director &middot; Editor</p>
            <p className="mt-8 font-body text-[14px] leading-relaxed text-cream/70 max-w-sm">{BIO}</p>
          </div>
        </aside>
        <div className="lg:col-span-8 space-y-7">
          {PARAGRAPHS.map((p, pi) => (
            <p key={p.slice(0, 24)} data-reveal="" className="font-display font-light leading-snug text-cream/90" style={{ ["--rd" as string]: `${Math.min(pi, 3) * 0.08}s`, fontSize: "clamp(1.35rem, 2vw, 1.9rem)" }}>
              {p}
            </p>
          ))}
        </div>
      </div>

    </section>
  );
}
