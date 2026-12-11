import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./styles/**/*.css",
  ],
  theme: {
    extend: {
      colors: {
        // Film palette (sampled from the 31 stills and the title card, Dec 2026).
        // Old names kept so existing classes keep working; values now point at the film.
        black: "#100d0d",            // plum black
        "deep-charcoal": "#20191a",  // shadow
        "warm-dark": "#2b2120",      // cabin brown
        "blood-amber": "#4a2f22",    // saddle brown (was oxblood)
        "ember-gold": "#b39892",     // accent: lifted flesh/mauve, readable on dark (replaces gold)
        "pale-cream": "#fef2ed",     // title cream
        "fog-white": "#fef2ed",
        "red-dusk": "#3a2519",       // deep leather brown (was oxblood ground)
        "muted-bronze": "#564744",   // mauve brown
        plum: "#100d0d",
        shadow: "#20191a",
        cabin: "#2b2120",
        mauve: "#564744",
        daylight: "#887772",
        oxblood: "#4a2f22", // name kept; now the hero leather's saddle brown (client didn't want red)
        blood: "#3a2519", // now deep leather brown
        flesh: "#53292c",
        rose: "#b39892",
        cream: "#fef2ed",
      },
      fontFamily: {
        display: ["var(--font-cormorant)", "serif"],
        body: ["var(--font-dm-sans)", "sans-serif"],
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        drift: "drift 8s ease-in-out infinite",
      },
      keyframes: {
        drift: {
          "0%, 100%": { transform: "translateY(0px) scale(1)" },
          "50%": { transform: "translateY(-12px) scale(1.01)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
