"use client";

import { useEffect, useState } from "react";
import { sectionTop } from "./SectionFX";
import { glideTo } from "./SmoothScroll";
import { motion, AnimatePresence } from "framer-motion";

const SECTIONS = [
  { id: "hero",       label: "Home" },
  { id: "premise",    label: "Premise" },
  { id: "cast",       label: "Cast" },
  { id: "festivals",  label: "Festivals" },
  { id: "statement",  label: "Statement" },
  { id: "bts",        label: "Behind the Scenes" },
  { id: "credits",    label: "Credits" },
  { id: "team",       label: "Team" },
];

const easeOut = [0.23, 1, 0.32, 1] as const;

export default function SideNav() {
  const [active, setActive] = useState("hero");
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 2800);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    // Sections stack over one another, so the active one is the last whose top has passed mid-screen.
    let raf = 0;
    const pick = () => {
      const mid = window.scrollY + window.innerHeight * 0.5;
      let current = SECTIONS[0].id;
      for (const { id } of SECTIONS) {
        const el = document.getElementById(id);
        if (el && sectionTop(el) <= mid) current = id;
      }
      setActive(current);
    };
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(pick); };
    pick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);

  const scrollTo = (id: string) => {
    if (id === "hero") { glideTo(0); return; }
    const el = document.getElementById(id);
    if (el) glideTo(sectionTop(el));
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -12 }}
          transition={{ duration: 0.7, ease: easeOut }}
          className="fixed left-5 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-center gap-0"
          aria-label="Page sections"
          onMouseLeave={() => setHovered(null)}
        >
          <div className="w-px h-7 bg-ember-gold/12" />

          {SECTIONS.map(({ id, label }, i) => {
            const isActive = active === id;
            const isHovered = hovered === id;
            // Labels only on hover: an always-on label sat on top of the page's left-hand text.
            const showLabel = isHovered;

            return (
              <div key={id} className="flex flex-col items-center">
                <button
                  onClick={() => scrollTo(id)}
                  onMouseEnter={() => setHovered(id)}
                  className="relative flex items-center py-2.5 px-2"
                  aria-label={`Go to ${label}`}
                  aria-current={isActive ? "true" : undefined}
                >
                  {/* Dot */}
                  <div className="relative w-3 h-3 flex items-center justify-center flex-shrink-0">
                    {isActive && (
                      <motion.div
                        layoutId="sidenav-pip"
                        className="absolute w-1.5 h-1.5 rounded-full bg-ember-gold"
                        transition={{ type: "spring", stiffness: 450, damping: 38 }}
                      />
                    )}
                    <div
                      className="w-[5px] h-[5px] rounded-full transition-colors duration-200"
                      style={{
                        backgroundColor: isActive
                          ? "transparent"
                          : isHovered
                          ? "rgba(179,152,146,0.6)"
                          : "rgba(254,242,237,0.22)",
                      }}
                    />
                  </div>

                  {/* Label — appears to the right of the dot */}
                  <AnimatePresence>
                    {showLabel && (
                      <motion.span
                        key={label}
                        initial={{ opacity: 0, x: -4 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -4 }}
                        transition={{ duration: 0.18, ease: easeOut }}
                        className="absolute left-7 px-2 py-1 rounded-sm font-body text-[9px] tracking-[0.28em] uppercase whitespace-nowrap pointer-events-none"
                        style={{
                          color: isActive ? "rgba(254,242,237,0.9)" : "rgba(254,242,237,0.7)",
                          backgroundColor: "rgba(16,13,13,0.88)",
                        }}
                      >
                        {label}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>

                {i < SECTIONS.length - 1 && (
                  <div className="w-px h-3 bg-ember-gold/8" />
                )}
              </div>
            );
          })}

          <div className="w-px h-7 bg-ember-gold/12" />
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
