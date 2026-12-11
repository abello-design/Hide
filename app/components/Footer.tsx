"use client";

import { motion, useReducedMotion } from "framer-motion";

/*
 * FOOTER — the title, cropped by the bottom of the screen like a title card.
 * Each letter rises as you pass over it.
 */

const SOCIAL = [{ label: "Instagram", href: "https://instagram.com/hidethefilm" }];

export default function Footer() {
  const reduced = useReducedMotion();
  return (
    <footer id="contact" className="leather-ground relative w-full bg-plum text-cream overflow-hidden">
      <div className="relative z-10 px-6 md:px-12 pt-20 md:pt-28 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
        <div>
          <p className="font-body text-[11px] tracking-[0.3em] uppercase text-cream/55">A film by Alexander Bello</p>
          <ul className="mt-5 flex gap-8">
            {SOCIAL.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-display text-2xl md:text-3xl font-light text-cream hover:text-rose transition-colors underline decoration-cream/25 underline-offset-8 hover:decoration-rose focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-cream"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
          <a href="#hero" className="font-body text-[11px] tracking-[0.28em] uppercase text-cream/70 hover:text-cream transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-cream">
            Back to top &uarr;
          </a>
        </div>
      </div>

      {/* Anchor Digital credit (agency standard): copyright left, credit right; stacked and centered on phones. */}
      <div className="relative z-10 px-6 md:px-12 mt-14 md:mt-16 pt-6 border-t border-cream/10 flex flex-col items-center text-center gap-3 sm:flex-row sm:justify-between sm:text-left">
        <p className="footer-copyright font-body text-[12px] tracking-[0.08em] text-cream/70">&copy; 2026 Alexander Bello. All rights reserved.</p>
        <a
          className="footer-credit inline-flex items-center gap-2 font-body text-[11px] tracking-[0.08em] text-cream opacity-[0.65] hover:opacity-100 transition-opacity duration-200 focus-visible:opacity-100 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-cream"
          href="https://anchordigitalco.com"
          target="_blank"
          rel="noopener"
        >
          <AnchorMark />
          <span>Built by Anchor Digital</span>
        </a>
      </div>

      <p aria-hidden="true" className="relative mt-8 md:mt-6 flex justify-between px-[2vw] font-display font-normal leading-[0.78] select-none" style={{ fontSize: "31vw", marginBottom: "-6.2vw" }}>
        {"HIDE".split("").map((l, i) => (
          <motion.span
            key={i}
            className="inline-block text-cream/[0.92]"
            whileHover={reduced ? undefined : { y: "-9%", transition: { type: "spring", stiffness: 300, damping: 14 } }}
          >
            {l}
          </motion.span>
        ))}
      </p>
      <span className="sr-only">HIDE</span>
    </footer>
  );
}

// Anchor Digital mark, inlined unchanged from brand_assets/anchor-digital-mark.svg.
// Footer use: aria-hidden (the text beside it names Anchor Digital); height ~ cap height, width = height x 1.971.
function AnchorMark() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="364 171 615 312" fill="currentColor" aria-hidden="true" focusable="false" style={{ height: 15, width: 29.6 }}>
      <g id="mark-left"><path d="M415.114 175.471C422.662 174.519 435.65 175.176 443.54 175.195C475.422 175.269 507.295 175.281 539.177 175.255L576.692 175.207C595.257 175.148 611.257 173.139 625.62 187.312C636.751 197.725 640.393 211.89 640.298 226.753C640.115 255.322 639.878 284.165 640.286 312.751C640.212 328.236 641.49 344.62 629.769 356.621C617.313 369.374 598.488 367.622 586.181 355.74C575.831 345.747 576.748 329.414 576.941 316.067C561.518 315.177 527.824 315.45 512.193 316.042C512.104 318.43 512.112 320.82 512.215 323.207C513.791 359.643 530.246 391.978 556.936 416.512C581.567 437.314 605.175 447.588 637.603 449.823C620.605 480.092 594.286 475.553 564.537 475.309L512.313 475.248L449.549 475.316C431.366 475.334 408.652 477.773 392.765 467.696C368.303 452.178 372.763 421.988 372.811 397.019L372.836 329.511L372.807 259.148C372.698 222.138 366.501 182.43 415.114 175.471Z"/></g>
      <g id="mark-right"><path d="M771.304 174.933C791.016 174.375 817.183 174.776 836.55 178.375C878.892 186.232 916.393 210.559 940.835 246.023C971.452 290.987 972.37 334.32 971.198 386.405C970.576 414.066 976.678 448.865 949.908 466.764C943.894 470.865 937.011 473.515 929.8 474.506C920.441 475.719 908.867 475.371 899.243 475.366L854.343 475.321L786.481 475.349C768.499 475.352 750.56 476.424 733.027 472.901C719.864 467.59 713.594 462.068 706.435 449.84C750.429 448.596 792.56 421.072 813.957 383.161C826.412 361.095 830.715 341.105 831.494 316.054C828.479 315.815 825.511 315.766 822.488 315.789C804.754 315.927 786.806 315.402 769.103 316.2C768.982 338.233 767.147 362.719 737.779 365.527C730.259 366.246 721.157 361.852 715.785 356.754C707.03 348.444 705.003 336.711 705.11 325.144C704.996 306.992 704.905 289.389 705.056 271.146C705.227 250.567 703.447 226.794 707.094 206.575C708.111 200.936 713.393 193.174 717.404 189.122C733.293 173.071 751.019 175.213 771.304 174.933Z"/></g>
    </svg>
  );
}
