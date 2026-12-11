import Navbar from "@/app/components/Navbar";
import SectionFX from "@/app/components/SectionFX";
import SmoothScroll from "@/app/components/SmoothScroll";
import Reveals from "@/app/components/Reveals";
import SideNav from "@/app/components/SideNav";
import Hero from "@/app/components/Hero";
import Premise from "@/app/components/Premise";
import Cast from "@/app/components/Cast";
import Festivals from "@/app/components/Festivals";
import Statement from "@/app/components/Statement";
import BTSGallery from "@/app/components/BTSGallery";
import Credits from "@/app/components/Credits";
import Footer from "@/app/components/Footer";
import TeamSection from "@/app/components/TeamSection";
import fs from "fs";
import path from "path";

// The poster appears in the Premise as soon as an image is dropped into public/poster/ (first file by name).
// Team portraits: public/team/<slug>.(jpg|png|webp), shown as soon as they are added.
function findTeamPhotos(): Record<string, string> {
  try {
    const dir = path.join(process.cwd(), "public", "team");
    const out: Record<string, string> = {};
    for (const f of fs.readdirSync(dir).sort()) {
      const m = f.match(/^(.+)\.(jpe?g|png|webp|avif)$/i);
      if (m && !out[m[1]]) out[m[1]] = `/team/${encodeURIComponent(f)}`;
    }
    return out;
  } catch {
    return {};
  }
}

function findPoster(): string | null {
  try {
    const dir = path.join(process.cwd(), "public", "poster");
    const file = fs.readdirSync(dir).filter((n) => /\.(jpe?g|png|webp|avif)$/i.test(n)).sort()[0];
    return file ? `/poster/${encodeURIComponent(file)}` : null;
  } catch {
    return null;
  }
}

export default function Home() {
  return (
    <main className="w-full bg-plum text-cream overflow-x-clip">
      <Navbar />
      <SideNav />
      <Hero />
      <Premise poster={findPoster()} />
      <Cast />
      <Festivals />
      <Statement />
      <BTSGallery />
      <Credits />
      <TeamSection photos={findTeamPhotos()} />
      <Footer />
      <SectionFX />
      <SmoothScroll />
      <Reveals />
    </main>
  );
}
