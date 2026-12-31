// The date each page's content last changed. Used for the visible "Updated" line, the schema
// and the sitemap, so all three always agree. Recorded by `npm run dates`, never typed by hand:
// Google ignores dates that do not match real changes.
import { createHash } from 'node:crypto';
import { dates } from './data/dates.js';

const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());
export const dateOf = (path) => dates[path]?.date ?? today();
export const latest = () => Object.values(dates).map((d) => d.date).sort().at(-1);

const label = { 'en-IN': (d) => `Updated ${d}`, 'hi-IN': (d) => `अपडेट: ${d}`, 'mr-IN': (d) => `अपडेट: ${d}` };
export const updatedLine = (path, lang = 'en-IN') => {
  const iso = dateOf(path);
  const shown = new Intl.DateTimeFormat(`${lang}-u-nu-latn`, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(iso));
  return `<p class="updated">${label[lang](`<time datetime="${iso}">${shown}</time>`)}</p>`;
};

/** Fingerprint of what a visitor reads: the main content without menus, footer or the date itself. */
export const fingerprint = (html) => createHash('sha1')
  .update(html.match(/<main[^>]*>([\s\S]*)<\/main>/)[1].replace(/<p class="updated">.*?<\/p>/g, '').replace(/\s+/g, ' '))
  .digest('hex').slice(0, 12);
