import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { site, waLink } from './site.js';
import { updatedLine } from './dates.js';
import { jsonLd, business, website, webpage, breadcrumbs } from './schema.js';

// The date goes where <!--updated--> is, else under the page's opening paragraph, else at the end.
const withDate = (body, path, lang, hasTrail) => {
  const line = updatedLine(path, lang);
  if (body.includes('<!--updated-->')) return body.replace('<!--updated-->', line);
  const lead = hasTrail ? body.search(/<p class="lead">/) : -1;
  if (lead < 0) return `${body}<div class="wrap">${line}</div>`;
  const end = body.indexOf('</p>', lead) + 4;
  return body.slice(0, end) + line + body.slice(end);
};

export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// Read from src/, never public/: Vercel serves public/ from its CDN and leaves it out of the function.
export const clientJs = readFileSync(new URL('./client.js', import.meta.url), 'utf8');
const js = `/app.js?v=${createHash('sha1').update(clientJs).digest('hex').slice(0, 8)}`;
// CSS is inlined to save a round trip on slow phones. The hash lets the CSP allow only this block.
const css = readFileSync(new URL('./style.css', import.meta.url), 'utf8').replace(/\s*\n\s*/g, '');
export const cssHash = `'sha256-${createHash('sha256').update(css).digest('base64')}'`;

const paths = {
  phone: '<path d="M6 3h3l2 5-2.5 1.5a12 12 0 0 0 6 6L16 13l5 2v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3z"/>',
  chat: '<path d="M4 20l1.3-4A8.5 8.5 0 1 1 8.500 19z"/><path d="M9 9.500c0 3 2.500 5.500 5.500 5.500l1-1.500-2-1-1 .8a4 4 0 0 1-1.800-1.800l.8-1-1-2z"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  calendar: '<path d="M4 6h16v14H4zM4 10h16M8 3v5M16 3v5"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
};
export const icon = (n) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${paths[n]}</svg>`;

export const callBtn = (cls = 'btn', label = `Call ${site.phoneDisplay}`) => `<a class="${cls}" href="tel:${site.phone}">${icon('phone')}${label}</a>`;
export const waBtn = (cls = 'btn btn-line', label = 'WhatsApp a photo', text) => `<a class="${cls}" href="${esc(waLink(text))}" rel="noopener" target="_blank">${icon('chat')}${label}</a>`;

export const picture = (name, alt, { eager = false, sizes = '(min-width: 800px) 33vw, 100vw' } = {}) => `<picture>
<source type="image/avif" srcset="/img/${name}-400.avif 400w, /img/${name}-750.avif 750w" sizes="${sizes}">
<img src="/img/${name}-750.webp" srcset="/img/${name}-400.webp 400w, /img/${name}-750.webp 750w" sizes="${sizes}" width="750" height="500" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></picture>`;

const logo = `<svg class="logo" viewBox="0 0 40 40" aria-hidden="true" focusable="false"><rect width="40" height="40" rx="9" fill="#0a3b2f"/><path d="M20 33V18" stroke="#ffc629" stroke-width="3" stroke-linecap="round"/><path d="M19 21C9 21 8 13 8 8c7 0 11 4 11 13z" fill="#ffc629"/><path d="M21 25c0-8 4-11 11-11 0 7-3 11-11 11z" fill="#9fd8a4"/></svg>`;

const nav = [['/services.html', 'Services'], ['/pest-control-rates-mumbai.html', 'Rates'], ['/locations.html', 'Areas'], ['/guides.html', 'Guides'], ['/about.html', 'About'], ['/contact.html', 'Contact']];

/** Renders a complete document. `trail` is [[name, path], ...] and starts after Home. */
export function layout({ path, title, desc, body, trail = [], schema = [], pageType, noindex = false, lang = 'en-IN', alternates = false, preloadImg }) {
  const url = site.url + path;
  const crumbs = [['Home', '/'], ...trail];
  const graph = noindex ? [] : [business(), website(), webpage({ path, title, desc, type: pageType, lang }), ...(trail.length ? [breadcrumbs(path, crumbs)] : []), ...schema];
  const links = nav.map(([p, n]) => `<a href="${p}"${p === path ? ' aria-current="page"' : ''}>${n}</a>`).join('');
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">`}
${alternates ? `<link rel="alternate" hreflang="en-IN" href="${site.url}/">
<link rel="alternate" hreflang="hi-IN" href="${site.url}/hi/">
<link rel="alternate" hreflang="mr-IN" href="${site.url}/mr/">
<link rel="alternate" hreflang="x-default" href="${site.url}/">` : ''}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${site.name}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${site.url}/img/og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="${lang.replace('-', '_')}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0a3b2f">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="apple-touch-icon" href="/img/logo.png">
<link rel="preload" href="/fonts/anek.woff2" as="font" type="font/woff2" crossorigin>
<style>${css}</style>
<script src="${js}" defer></script>
${graph.length ? jsonLd(graph) : ''}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="wrap top-row">
<a class="brand" href="/">${logo}<span>Herbal Pest Control <small>Mumbai</small></span></a>
<nav class="nav" aria-label="Main">${links}</nav>
${callBtn('btn btn-small top-call', site.phoneDisplay)}
<details class="menu"><summary aria-label="Menu">${icon('menu')}</summary><nav aria-label="Mobile">${links}<a href="/hi/" hreflang="hi" lang="hi">हिन्दी</a><a href="/mr/" hreflang="mr" lang="mr">मराठी</a></nav></details>
</div></header>
<main id="main">
${trail.length ? `<nav class="crumbs wrap" aria-label="Breadcrumb"><ol>${crumbs.map(([n, p], i) => `<li>${i === crumbs.length - 1 ? `<span aria-current="page">${esc(n)}</span>` : `<a href="${p}">${esc(n)}</a>`}</li>`).join('')}</ol></nav>` : ''}
${noindex ? body : withDate(body, path, lang, trail.length)}
</main>
<footer class="foot"><div class="wrap foot-grid">
<div><p class="foot-name">${site.name}</p>
<address>${site.address.street}, ${site.address.locality}, ${site.address.region} ${site.address.postalCode}</address>
<p><a href="tel:${site.phone}">${site.phoneDisplay}</a><br><a href="tel:${site.phone2}">${site.phone2Display}</a><br><a href="mailto:${site.email}">${site.email}</a></p>
<p>Phones open 24 hours, every day</p></div>
<nav aria-label="Popular services"><h2>Services</h2><a href="/cockroach-control.html">Cockroach control</a><a href="/termites-control.html">Termite control</a><a href="/bed-bug-control.html">Bed bug treatment</a><a href="/rodent-control.html">Rat control</a><a href="/bird-netting.html">Bird netting</a><a href="/commercial-pest-control.html">Commercial AMC</a><a href="/services.html">All services</a></nav>
<nav aria-label="Popular areas"><h2>Areas</h2><a href="/pest-control-andheri.html">Andheri</a><a href="/pest-control-bandra.html">Bandra</a><a href="/pest-control-borivali.html">Borivali</a><a href="/pest-control-powai.html">Powai</a><a href="/pest-control-thane.html">Thane</a><a href="/pest-control-navi-mumbai.html">Navi Mumbai</a><a href="/locations.html">All areas</a></nav>
<nav aria-label="Company"><h2>Company</h2><a href="/about.html">About us</a><a href="/appointment.html">Book a visit</a><a href="/guides.html">Guides</a><a href="/hi/" hreflang="hi" lang="hi">हिन्दी</a><a href="/mr/" hreflang="mr" lang="mr">मराठी</a><a href="/privacy-policy.html">Privacy policy</a><a href="/terms-conditions.html">Terms</a></nav>
</div><p class="wrap foot-end">© ${new Date().getFullYear()} ${site.name}</p></footer>
<nav class="dock" aria-label="Quick contact">${callBtn('', 'Call')}${waBtn('', 'WhatsApp')}<a href="/appointment.html">${icon('calendar')}Book</a></nav>
</body>
</html>`;
}
