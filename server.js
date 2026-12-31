import express from 'express';
import compression from 'compression';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { site } from './src/site.js';
import { pages, notFound, errorPage, appointmentPage, sitemap, robots, llms } from './src/pages.js';
import { redirects, isOldCleaningUrl, cleaningHub } from './src/data/redirects.js';
import { cssHash, clientJs } from './src/layout.js';
import { validate, saveLead } from './src/leads.js';

if (existsSync('.env')) process.loadEnvFile('.env');

export const app = express();
export default app; // used by Vercel
app.disable('x-powered-by');
// Number of proxies in front of Node (Cloudflare alone = 1). Needed for a correct visitor IP.
app.set('trust proxy', Number(process.env.TRUST_PROXY || (process.env.VERCEL ? 1 : 0)));
app.use(compression());

const csp = [
  "default-src 'self'", "script-src 'self' https://www.googletagmanager.com", `style-src 'self' ${cssHash}`,
  "img-src 'self' data: https://*.google-analytics.com https://*.googletagmanager.com",
  "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com",
  'frame-src https://www.google.com', "frame-ancestors 'self'", "form-action 'self'", "base-uri 'self'", "object-src 'none'",
].join('; ');

app.use((req, res, next) => {
  res.set({
    'Content-Security-Policy': csp, 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  });
  if (process.env.NODE_ENV === 'production') res.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  if (process.env.NOINDEX === '1') res.set('X-Robots-Tag', 'noindex'); // for staging copies
  if (/^www\./i.test(req.hostname)) return res.redirect(301, site.url + req.originalUrl);
  next();
});

const html = (res, body, status = 200) => res.status(status).type('html').send(body);

app.get('/robots.txt', (req, res) => res.type('text').send(robots));
// Browsers style raw XML with inline CSS. The site-wide policy blocks that and shows a jumble of text.
app.get('/sitemap.xml', (req, res) => res.type('application/xml')
  .set('Content-Security-Policy', "default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'self'").send(sitemap()));
app.get('/llms.txt', (req, res) => res.type('text/plain').send(llms()));

app.get('/app.js', (req, res) => res.type('text/javascript').set('Cache-Control', 'public, max-age=31536000, immutable').send(clientJs));

app.use(express.static(fileURLToPath(new URL('public', import.meta.url)), {
  index: false, redirect: false,
  setHeaders: (res, path) => res.set('Cache-Control', /\.(css|js|woff2)$/.test(path) ? 'public, max-age=31536000, immutable' : 'public, max-age=2592000'),
}));

/** Where an address that is not a page should go, or undefined. Always one hop. */
export function resolveOld(path) {
  const p = path.toLowerCase();
  if (isOldCleaningUrl(p)) return cleaningHub;
  if (redirects[p]) return redirects[p];
  const base = p.replace(/\/+$/, '').replace(/\.html$/, '');
  for (const c of [`${base}.html`, `${base}/`]) {
    if (c !== path && pages.has(c)) return c;
    if (redirects[c]) return redirects[c];
  }
}

app.get(/.*/, (req, res, next) => {
  const page = pages.get(req.path);
  if (page) {
    res.set('Cache-Control', page.noindex ? 'no-store' : 'public, max-age=300, stale-while-revalidate=86400');
    // Vercel's CDN keeps pages until the next deployment, so visitors rarely wait for a cold start.
    if (!page.noindex) res.set('Vercel-CDN-Cache-Control', 'max-age=86400');
    return html(res, page.html);
  }
  const to = resolveOld(req.path);
  if (!to) return next();
  const q = req.originalUrl.indexOf('?');
  res.redirect(301, to + (q < 0 ? '' : req.originalUrl.slice(q)));
});

// Five requests per visitor per ten minutes, kept in memory (single process).
const hits = new Map();
setInterval(() => hits.clear(), 600_000).unref();

app.post('/book', express.urlencoded({ extended: false, limit: '10kb' }), async (req, res) => {
  if (req.body?.website) return res.redirect(303, '/thank-you.html'); // honeypot: pretend it worked
  const check = validate(req.body);
  if (!check.ok) return html(res, appointmentPage({ values: check.values, errors: check.errors }), 422);
  const n = (hits.get(req.ip) ?? 0) + 1;
  hits.set(req.ip, n);
  if (n > 5) return html(res, errorPage, 429);
  await saveLead(check.values, check.phone);
  res.redirect(303, '/thank-you.html');
});

app.use((req, res) => html(res, notFound, 404));
app.use((err, req, res, next) => {
  const status = err.status >= 400 && err.status < 500 ? err.status : 500;
  if (status === 500) console.error(err);
  html(res, errorPage, status);
});

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT || 3000);
  app.listen(port, () => console.log(`${site.name}: http://localhost:${port} (${pages.size} pages)`));
}
