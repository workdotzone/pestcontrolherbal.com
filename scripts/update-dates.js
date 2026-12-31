// Run after editing content: npm run dates
// Gives today's date to pages whose content changed and leaves the others alone.
import { writeFileSync } from 'node:fs';
import { pages, indexable } from '../src/pages.js';
import { dates } from '../src/data/dates.js';
import { fingerprint } from '../src/dates.js';

const today = process.argv[2] ?? new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());
const changed = [];
const next = Object.fromEntries(indexable().map((path) => {
  const print = fingerprint(pages.get(path).html);
  if (dates[path]?.print === print) return [path, dates[path]];
  changed.push(path);
  return [path, { date: today, print }];
}));
writeFileSync(new URL('../src/data/dates.js', import.meta.url),
  `// Written by "npm run dates". Do not edit by hand.\nexport const dates = {\n${Object.entries(next).map(([p, d]) => `  '${p}': { date: '${d.date}', print: '${d.print}' },`).join('\n')}\n};\n`);
console.log(changed.length ? `${changed.length} page(s) dated ${today}:\n${changed.join('\n')}` : 'No page content changed. Dates left as they are.');
