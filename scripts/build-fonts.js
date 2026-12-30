// Copies the Anek typeface and cuts the extended file down to the rupee sign.
import subsetFont from 'subset-font';
import { readFile, writeFile } from 'node:fs/promises';
const dir = 'node_modules/@fontsource-variable/anek-latin/files/anek-latin-';
await writeFile('public/fonts/anek.woff2', await readFile(`${dir}latin-wght-normal.woff2`));
await writeFile('public/fonts/rupee.woff2', await subsetFont(await readFile(`${dir}latin-ext-wght-normal.woff2`), '₹', { targetFormat: 'woff2' }));
