// Generates favicon, logo and the social sharing image. Run: node scripts/build-brand.js
import sharp from 'sharp';
import { writeFile, readFile } from 'node:fs/promises';
import { building } from '../src/building.js';
const mark = '<rect width="40" height="40" rx="9" fill="#0a3b2f"/><path d="M20 33V18" stroke="#ffc629" stroke-width="3" stroke-linecap="round"/><path d="M19 21C9 21 8 13 8 8c7 0 11 4 11 13z" fill="#ffc629"/><path d="M21 25c0-8 4-11 11-11 0 7-3 11-11 11z" fill="#9fd8a4"/>';
const logo = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40">${mark}</svg>`;
await writeFile('public/favicon.svg', logo);
await sharp(Buffer.from(logo), { density: 1200 }).resize(512).png().toFile('public/img/logo.png');
const png = await sharp(Buffer.from(logo), { density: 400 }).resize(32).png().toBuffer();
const h = Buffer.alloc(22); // ICO header holding one 32px PNG
h.writeUInt16LE(1, 2); h.writeUInt16LE(1, 4); h[6] = 32; h[7] = 32; h.writeUInt16LE(1, 10); h.writeUInt16LE(32, 12); h.writeUInt32LE(png.length, 14); h.writeUInt32LE(22, 18);
await writeFile('public/favicon.ico', Buffer.concat([h, png]));
const art = building().match(/<svg[^>]*>([\s\S]*?)<\/svg>/)[1].replace(/<rect class="shade"[^>]*>/g, '');
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="#ffc629"/><svg x="690" y="60" width="495" height="570" viewBox="0 0 600 690">${art}</svg><svg x="70" y="70" width="84" height="84" viewBox="0 0 40 40">${mark}</svg><g fill="#0a3b2f" font-family="Segoe UI, Arial, sans-serif"><text x="70" y="270" font-size="82" font-weight="700">Pest control</text><text x="70" y="362" font-size="82" font-weight="700">in Mumbai</text><text x="70" y="440" font-size="34">Free inspection. 1 BHK from ₹2,000.</text><text x="70" y="540" font-size="44" font-weight="700">+91 99200 59059</text></g></svg>`;
await sharp(Buffer.from(og)).jpeg({ quality: 84 }).toFile('public/img/og.jpg');
