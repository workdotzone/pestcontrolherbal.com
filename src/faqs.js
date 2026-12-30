// Builds the 12 questions shown on every page. The same list feeds the FAQPage schema,
// so what search engines read is always what visitors see.
import { serviceFaqs } from './data/faqs-services.js';
import { areaFaqs } from './data/faqs-areas.js';
import { pageFaqs } from './data/faqs-pages.js';
import { services, serviceBySlug } from './data/services.js';
import { areas, areaBySlug } from './data/areas.js';

export const FAQS_PER_PAGE = 12;
const lower = (s) => s[0].toLowerCase() + s.slice(1);
const list = (xs) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs.at(-1)}`);
const short = (name) => name.replace(/ \(.*/, '');

// The page's opening sentence, when it states the price: says what the ranges below apply to.
const costLine = (s) => { const first = s.answer.split(/\.\s/)[0]; return first.includes('₹') ? `${first}. ` : ''; };

export const forPage = (path, own = []) => [...own, ...(pageFaqs[path] ?? [])];

export const forService = (s) => [
  ...s.faqs,
  [`How much does ${lower(s.name)} cost in Mumbai?`, `${costLine(s)}${s.prices.map(([job, price]) => `${job}: ${price}`).join('; ')}. These are planning ranges. You get a fixed quote after a free inspection.`],
  [`How should I prepare for ${lower(s.name)}?`, `${s.prep.join('. ')}.`],
  ...(serviceFaqs[s.slug] ?? []),
];

// Each area borrows one question from each of its three common pests. The least-used
// question is taken every time, so neighbouring areas do not repeat each other.
const pool = Object.fromEntries(services.map((s) => [s.slug, [...s.faqs, ...(serviceFaqs[s.slug] ?? [])].map((faq) => ({ faq, used: 0 }))]));
const borrow = (slug) => {
  const next = pool[slug].reduce((a, b) => (b.used < a.used ? b : a));
  next.used += 1;
  return next.faq;
};

const builtAreas = Object.fromEntries(areas.map((a) => {
  const name = short(a.name);
  const top = a.pests.map((p) => serviceBySlug[p]);
  const covers = /\b(cover|serve)\b/i.test(a.faq[0]);
  return [a.slug, [
    a.faq,
    [`How much does pest control cost in ${name}?`, `General pest control starts at ₹2,000 for a 1 BHK. For the jobs we see most in ${name}: ${top.map((s) => `${lower(s.name)} (${s.prices[0][0].replace(/^[A-Z](?=[a-z])/, (c) => c.toLowerCase())}) ${s.prices[0][1]}`).join('; ')}. The inspection is free.`],
    ...areaFaqs[a.slug],
    covers
      ? [`Which areas near ${name} do you also serve?`, `We also work in ${list(a.near.map((n) => short(areaBySlug[n].name)))}. Neighbours across the boundary can book for the same day.`]
      : [`Which parts of ${name} do you cover?`, `${list(a.places)}, and the lanes between them. We also work nearby in ${list(a.near.map((n) => short(areaBySlug[n].name)))}.`],
    ...a.pests.map(borrow),
  ]];
}));
export const forArea = (a) => builtAreas[a.slug];
