// Turns assets-src/*.webp into responsive AVIF + WebP files in public/img. Run: npm run images
import sharp from 'sharp';
import { readdir, mkdir } from 'node:fs/promises';
await mkdir('public/img', { recursive: true });
const jobs = [];
for (const f of await readdir('assets-src')) {
  const name = f.replace(/\.\w+$/, '');
  for (const w of [400, 750]) {
    const img = sharp(`assets-src/${f}`).resize({ width: w, height: Math.round((w * 2) / 3), fit: 'cover' });
    jobs.push(img.clone().avif({ quality: 52, effort: 3 }).toFile(`public/img/${name}-${w}.avif`));
    jobs.push(img.clone().webp({ quality: 74 }).toFile(`public/img/${name}-${w}.webp`));
  }
}
await Promise.all(jobs); // sharp queues these across its own small thread pool
