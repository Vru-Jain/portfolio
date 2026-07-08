import sharp from "sharp";
import { mkdir, readdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

const QUALITY = 82;

// Named originals → public/photos
const photoJobs = [
  {
    src: "images/1G2A9557.JPG",
    out: "public/photos/bootcamp",
    widths: [1600, 800],
  },
  {
    src: "images/WhatsApp Image 2024-07-02 at 16.41.53_8b0f63ea.jpg",
    out: "public/photos/portrait",
    widths: [640],
  },
];

async function convert(src, outBase, widths) {
  for (const width of widths) {
    const dest = `${outBase}-${width}.webp`;
    await sharp(src)
      .rotate() // respect EXIF orientation
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: QUALITY })
      .toFile(dest);
    console.log(`wrote ${dest}`);
  }
}

await mkdir("public/photos", { recursive: true });
for (const job of photoJobs) {
  if (!existsSync(job.src)) {
    console.warn(`SKIP missing ${job.src}`);
    continue;
  }
  await convert(job.src, job.out, job.widths);
}

// Everything in images/work/ → public/work at case-study widths
const workDir = "images/work";
if (existsSync(workDir)) {
  await mkdir("public/work", { recursive: true });
  for (const file of await readdir(workDir)) {
    if (!/\.(png|jpe?g)$/i.test(file)) continue;
    const base = path.parse(file).name.toLowerCase().replace(/[^a-z0-9-]+/g, "-");
    await convert(path.join(workDir, file), `public/work/${base}`, [1600, 800]);
  }
}
