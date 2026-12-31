import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

process.env.DATA_DIR = mkdtempSync(join(tmpdir(), 'leads-'));
delete process.env.SMTP_HOST;
const { default: app } = await import('../server.js');
const { indexable, pages } = await import('../src/pages.js');
const { areas, areaBySlug } = await import('../src/data/areas.js');
const { site } = await import('../src/site.js');

let base, server;
before(() => new Promise((r) => { server = app.listen(0, () => { base = `http://localhost:${server.address().port}`; r(); }); }));
after(() => { server.close(); rmSync(process.env.DATA_DIR, { recursive: true, force: true }); });
const get = (p) => fetch(base + p, { redirect: 'manual' });
const all = (re, s) => [...s.matchAll(re)].map((m) => m[1]);
const text = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"');

test('every page has sound on-page SEO', () => {
  const titles = new Map(), descs = new Map(), problems = [];
  for (const path of indexable()) {
    const h = pages.get(path).html;
    const title = text(h.match(/<title>(.*?)<\/title>/)[1]);
    const desc = text(h.match(/name="description" content="(.*?)"/)[1]);
    if (title.length > 62 || title.length < 20) problems.push(`${path} title ${title.length}: ${title}`);
    if (desc.length > 162 || desc.length < 90) problems.push(`${path} description ${desc.length}`);
    if (titles.has(title)) problems.push(`${path} repeats the title of ${titles.get(title)}`);
    if (descs.has(desc)) problems.push(`${path} repeats the description of ${descs.get(desc)}`);
    titles.set(title, path); descs.set(desc, path);
    if (all(/<(h1)[ >]/g, h).length !== 1) problems.push(`${path} needs exactly one h1`);
    if (!h.includes(`<link rel="canonical" href="${site.url}${path}">`)) problems.push(`${path} canonical`);
    if (/undefined|\[object|NaN/.test(h)) problems.push(`${path} has a template leak`);
    const ld = JSON.parse(h.match(/ld\+json">(.*?)<\/script>/s)[1]);
    if (!ld['@graph'].some((n) => n['@id'] === `${site.url}/#business`)) problems.push(`${path} schema`);
    for (const img of h.match(/<img[^>]*>/g) ?? []) if (!/alt="/.test(img) || !/width="/.test(img)) problems.push(`${path} image without alt or width`);
    let last = 1;
    for (const n of all(/<h([1-6])[ >]/g, h).map(Number)) { if (n > last + 1) problems.push(`${path} heading jumps h${last} to h${n}`); last = n; }
  }
  assert.deepEqual(problems, []);
});

test('every internal link and image resolves without a redirect', async () => {
  const targets = new Set();
  for (const { html } of pages.values()) {
    for (const u of [...all(/(?:href|src)="(\/[^"#]*)"/g, html), ...all(/srcset="([^"]+)"/g, html).flatMap((s) => s.split(',').map((x) => x.trim().split(' ')[0]))]) targets.add(u);
  }
  const bad = [];
  await Promise.all([...targets].map(async (t) => { const r = await get(t); await r.arrayBuffer(); if (r.status !== 200) bad.push(`${r.status} ${t}`); }));
  assert.deepEqual(bad, []);
});

test('no page is an orphan', () => {
  const linked = new Set([...pages.values()].flatMap((p) => all(/href="(\/[^"#]*)"/g, p.html.replace(/<link[^>]*>/g, ''))));
  assert.deepEqual(indexable().filter((p) => !linked.has(p)), []);
});

test('every URL from the old website works or redirects once', async () => {
  const old = readFileSync('test/fixtures/legacy-urls.txt', 'utf8').trim().split(/\r?\n/);
  assert.equal(old.length, 239);
  const bad = [];
  await Promise.all(old.map(async (p) => {
    const r = await get(p); await r.arrayBuffer();
    if (r.status === 200) return;
    const to = r.headers.get('location');
    if (r.status !== 301 || !pages.has(to) || pages.get(to).noindex) bad.push(`${r.status} ${p} ${to}`);
  }));
  assert.deepEqual(bad, []);
});

test('area pages are really different from each other', () => {
  const grams = (a) => { const w = [a.intro, a.local, a.tip, ...a.faq].join(' ').toLowerCase().split(/\W+/); return new Set(w.slice(4).map((_, i) => w.slice(i, i + 5).join(' '))); };
  const sets = areas.map((a) => [a.slug, grams(a)]);
  for (let i = 0; i < sets.length; i++) for (let j = i + 1; j < sets.length; j++) {
    const [x, A] = sets[i], [y, B] = sets[j];
    const same = [...A].filter((g) => B.has(g)).length / Math.min(A.size, B.size);
    assert.ok(same < 0.1, `${x} and ${y} share ${Math.round(same * 100)}% of their text`);
  }
  for (const a of areas) for (const n of a.near) assert.ok(areaBySlug[n], `${a.slug} lists unknown neighbour ${n}`);
});

test('crawl files', async () => {
  const map = await get('/sitemap.xml');
  assert.match(map.headers.get('content-type'), /application\/xml/);
  assert.match(map.headers.get('content-security-policy'), /style-src 'unsafe-inline'/); // or browsers show it as a jumble
  const xml = await map.text();
  assert.equal(all(/<loc>(.*?)<\/loc>/g, xml).length, indexable().length);
  assert.ok(!xml.includes('thank-you'));
  assert.match(await (await get('/robots.txt')).text(), /Sitemap: https:\/\/pestcontrolherbal\.com\/sitemap\.xml/);
  assert.match(await (await get('/llms.txt')).text(), /99200 59059/);
  const missing = await get('/nope.html');
  assert.equal(missing.status, 404);
  for (const [from, to] of [['/about.html', '/about'], ['/ABOUT.html', '/about'], ['/about/', '/about'], ['/hi', '/hi/'], ['/index.html?utm=1', '/?utm=1'], ['/services.html/', '/services'], ['/contact.html?utm=1', '/contact?utm=1']]) {
    const r = await get(from);
    assert.equal(r.status, 301, from); assert.equal(r.headers.get('location'), to);
  }
  // a malformed address must never redirect to another host
  assert.equal((await get('//evil.example/%2e%2e')).headers.get('location'), '/');
});

test('booking form saves good leads and rejects bad ones', async () => {
  const post = (o) => fetch(base + '/book', { method: 'POST', body: new URLSearchParams(o), redirect: 'manual' });
  const file = join(process.env.DATA_DIR, 'leads.jsonl');
  const bad = await post({ name: '<script>x', phone: '12345' });
  const html = await bad.text();
  assert.equal(bad.status, 422);
  assert.match(html, /10-digit/);
  assert.ok(!html.includes('<script>x'), 'input must be escaped');
  assert.equal((await post({ name: 'Bot', phone: '9876543210', website: 'spam' })).status, 303);
  assert.ok(!existsSync(file), 'nothing saved yet');
  const ok = await post({ name: 'Test Person', phone: '+91 98765 43210', pest: 'Termite control', area: 'Dadar', message: 'line1\nline2' });
  assert.equal(ok.headers.get('location'), '/thank-you');
  const lead = JSON.parse(readFileSync(file, 'utf8'));
  assert.equal(lead.phone, '+919876543210');
  assert.equal(lead.area, 'Dadar');
  let last;
  for (let i = 0; i < 5; i++) last = await post({ name: 'Test Person', phone: '9876543210' });
  assert.equal(last.status, 429);
});

test('on Vercel: starts without public/, and never thanks a visitor for a lost enquiry', async () => {
  // Vercel leaves public/ out of the function, so no server code may read it at start-up.
  for (const f of ['src/layout.js', 'src/pages.js', 'src/leads.js']) assert.ok(!/readFile\w*\([^)]*public/.test(readFileSync(f, 'utf8')), f);
  const { saveLead } = await import('../src/leads.js');
  process.env.VERCEL = '1';
  try { await assert.rejects(saveLead({ name: 'Test Person' }, '+919876543210'), /SMTP_HOST/); } finally { delete process.env.VERCEL; }
});

test('every page shows 12 FAQs and its schema matches them', () => {
  const plain = (s) => text(s.replace(/<[^>]+>/g, ''));
  const problems = [], questions = new Map(), answers = new Map();
  for (const path of indexable()) {
    const h = pages.get(path).html;
    const shown = [...h.matchAll(/<details><summary><h3>(.*?)<\/h3><\/summary><p>(.*?)<\/p><\/details>/gs)].map((m) => [plain(m[1]), plain(m[2])]);
    const nodes = JSON.parse(h.match(/ld\+json">(.*?)<\/script>/s)[1])['@graph'].filter((n) => n['@type'] === 'FAQPage');
    if (shown.length !== 12) problems.push(`${path} shows ${shown.length}`);
    if (nodes.length !== 1) { problems.push(`${path} has ${nodes.length} FAQPage blocks`); continue; }
    const marked = nodes[0].mainEntity.map((q) => [plain(q.name), plain(q.acceptedAnswer.text)]);
    if (JSON.stringify(marked) !== JSON.stringify(shown)) problems.push(`${path} schema differs from the page`);
    if (new Set(shown.map(([q]) => q)).size !== shown.length) problems.push(`${path} repeats a question`);
    for (const [q, a] of shown) {
      if (!/[?？]$/.test(q) || a.length < 15) problems.push(`${path} weak FAQ: ${q}`);
      questions.set(q, [...(questions.get(q) ?? []), path]); answers.set(a, [...(answers.get(a) ?? []), path]);
    }
  }
  // Pest questions may be shared by a service page and a few areas, never by many pages.
  for (const [a, p] of answers) if (p.length > 6) problems.push(`${p.length} pages share: ${a.slice(0, 60)}`);
  const areaPaths = areas.map((a) => `/pest-control-${a.slug}`);
  for (let i = 0; i < areaPaths.length; i++) for (let j = i + 1; j < areaPaths.length; j++) {
    const both = [...answers.values()].filter((p) => p.includes(areaPaths[i]) && p.includes(areaPaths[j])).length;
    if (both > 1) problems.push(`${areaPaths[i]} and ${areaPaths[j]} share ${both} answers`);
  }
  assert.deepEqual(problems, []);
});

test('the only email address on the site is the one in site.js', async () => {
  const found = new Set([...pages.values()].map((p) => p.html).concat(await (await get('/llms.txt')).text()).flatMap((h) => h.match(/[\w.+-]+@[\w-]+\.[a-z][\w.]*[a-z]/gi) ?? []));
  assert.deepEqual([...found], [site.email]);
});

test('page dates are real and agree on the page, in the schema and in the sitemap', async () => {
  const { dates } = await import('../src/data/dates.js');
  const { fingerprint } = await import('../src/dates.js');
  const xml = await (await get('/sitemap.xml')).text();
  const map = new Map([...xml.matchAll(/<loc>(.*?)<\/loc>\s*<lastmod>(.*?)<\/lastmod>/g)].map((m) => [m[1], m[2]]));
  const tomorrow = new Date(Date.now() + 864e5).toISOString().slice(0, 10), problems = [];
  for (const path of indexable()) {
    const h = pages.get(path).html;
    const shown = all(/<p class="updated">.*?datetime="(.*?)"/g, h);
    const page = JSON.parse(h.match(/ld\+json">(.*?)<\/script>/s)[1])['@graph'].find((n) => n['@id']?.endsWith('#page'));
    if (dates[path]?.print !== fingerprint(h)) problems.push(`${path} content changed: run "npm run dates"`);
    if (shown.length !== 1 || shown[0] !== page.dateModified || shown[0] !== map.get(site.url + path)) problems.push(`${path} dates disagree`);
    if (shown[0] > tomorrow) problems.push(`${path} is dated in the future`);
  }
  assert.deepEqual(problems, []);
});

test('addresses have no .html, and every old .html address redirects once', async () => {
  const problems = [];
  for (const [path, { html }] of pages) if (path.includes('.html') || /\.html\b/.test(html)) problems.push(`${path} still uses .html`);
  for (const f of ['/sitemap.xml', '/llms.txt', '/app.js']) if ((await (await get(f)).text()).includes('.html')) problems.push(`${f} still uses .html`);
  await Promise.all([...pages.keys()].filter((p) => !p.endsWith('/')).map(async (p) => {
    const r = await get(`${p}.html`); await r.arrayBuffer();
    if (r.status !== 301 || r.headers.get('location') !== p) problems.push(`${p}.html ${r.status} ${r.headers.get('location')}`);
  }));
  assert.deepEqual(problems, []);
});
