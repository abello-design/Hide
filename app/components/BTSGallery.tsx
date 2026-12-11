// Server Component: reads /public/bts at build time and hands the photos to the table.
// To add images, drop .jpg/.jpeg/.png/.webp files into /public/bts (add their size to app/lib/bts.ts
// to keep their exact shape; otherwise they show as 4:3).

import fs from "fs";
import path from "path";
import BTSTable from "./BTSTable";
import { BTS_SIZES, type BtsImage } from "@/app/lib/bts";

const SUPPORTED_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp", ".avif"];

function getBTSImages(): BtsImage[] {
  const btsDir = path.join(process.cwd(), "public", "bts");
  if (!fs.existsSync(btsDir)) return [];
  return fs
    .readdirSync(btsDir)
    .filter((file) => SUPPORTED_EXTENSIONS.includes(path.extname(file).toLowerCase()))
    .sort()
    .map((file) => {
      const [w, h] = BTS_SIZES[file] ?? [1200, 900];
      return { src: `/bts/${file}`, w, h };
    });
}

export default function BTSGallery() {
  return <BTSTable images={getBTSImages()} />;
}
