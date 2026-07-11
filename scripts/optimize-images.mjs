import sharp from "sharp";
import { pdf } from "pdf-to-img";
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
    // Crops out a second presenter + a third person's hair visible at the
    // right edge of the original frame (decided 2026-07-11). Coordinates
    // are in the original 6000x4000 image, post EXIF-rotation.
    crop: { left: 1290, top: 0, width: 3210, height: 4000 },
  },
  {
    src: "images/WhatsApp Image 2024-07-02 at 16.41.53_8b0f63ea.jpg",
    out: "public/photos/portrait",
    widths: [640],
  },
];

async function convert(src, outBase, widths, crop) {
  for (const width of widths) {
    const dest = `${outBase}-${width}.webp`;
    let pipeline = sharp(src).rotate(); // respect EXIF orientation
    if (crop) pipeline = pipeline.extract(crop);
    const info = await pipeline
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: QUALITY })
      .toFile(dest);
    console.log(`wrote ${dest} (${info.width}x${info.height})`);
  }
}

await mkdir("public/photos", { recursive: true });
for (const job of photoJobs) {
  if (!existsSync(job.src)) {
    console.warn(`SKIP missing ${job.src}`);
    continue;
  }
  await convert(job.src, job.out, job.widths, job.crop);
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

// Curated certificates → public/certificates (spec §13.3: shown as
// framed images in About). Only the 3 curated certs — Google Python and
// British Council stay out by decision 2026-07-07.
const certJobs = [
  { src: "Certificates/Yale Financial Markets.pdf", out: "public/certificates/yale-financial-markets", isPdf: true },
  { src: "Certificates/Microsoft Data Analysis.png", out: "public/certificates/microsoft-data-analysis" },
  { src: "Certificates/SSC & Blue Prism.png", out: "public/certificates/blueprism-rpa" },
];
await mkdir("public/certificates", { recursive: true });
for (const job of certJobs) {
  if (!existsSync(job.src)) {
    console.warn(`SKIP missing ${job.src}`);
    continue;
  }
  let input = job.src;
  if (job.isPdf) {
    // Rasterize page 1 at 3x for a crisp downscale.
    const doc = await pdf(job.src, { scale: 3 });
    for await (const page of doc) {
      input = page;
      break;
    }
  }
  const dest = `${job.out}-1200.webp`;
  const info = await sharp(input)
    .resize({ width: 1200, withoutEnlargement: true })
    .webp({ quality: QUALITY })
    .toFile(dest);
  console.log(`wrote ${dest} (${info.width}x${info.height})`);
}
