import { site, waLink } from './site.js';
import { services, serviceBySlug } from './data/services.js';
import { areas, areaBySlug, zones } from './data/areas.js';
import { guides } from './data/guides.js';
import { languages } from './data/languages.js';
import { cleaningHub } from './data/redirects.js';
import { layout, esc, picture, callBtn, waBtn, icon } from './layout.js';
import { faqPage, service as serviceSchema, article } from './schema.js';
import { building } from './building.js';
import { forPage, forService, forArea } from './faqs.js';

const sUrl = (s) => `/${s.slug}.html`;
const aUrl = (a) => `/pest-control-${a.slug}.html`;
const lower = (s) => s[0].toLowerCase() + s.slice(1);
// The first price row is the standard small job, so "from" never quotes a per-sq-ft rate.
const fromPrice = (s) => 'from ' + s.prices[0][1].match(/₹[\d,]+/)[0];

const table = (head, rows, caption) => `<div class="table-wrap"><table>${caption ? `<caption>${caption}</caption>` : ''}<thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(([h, ...r]) => `<tr><th scope="row">${h}</th>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const faqBlock = (faqs, title = 'Common questions') => `<section class="wrap faq"><h2>${title}</h2><div>${faqs.map(([q, a]) => `<details><summary><h3>${esc(q)}</h3></summary><p>${a}</p></details>`).join('')}</div></section>`;
const cta = (title, text, waText) => `<section class="cta"><div class="wrap"><h2>${title}</h2><p>${text}</p><div class="actions">${callBtn('btn btn-sun')}${waBtn('btn btn-ghost', 'WhatsApp a photo', waText)}</div></div></section>`;
const areaLinks = (list) => `<ul class="links">${list.map((a) => `<li><a href="${aUrl(a)}">${a.name}</a></li>`).join('')}</ul>`;

export function bookingForm({ values = {}, errors = {}, pest = '', area = '', compact = false } = {}) {
  const val = (k, d = '') => esc(values[k] ?? d);
  const err = (k) => (errors[k] ? `<span class="err" id="e-${k}">${esc(errors[k])}</span>` : '');
  const aria = (k) => (errors[k] ? ` aria-invalid="true" aria-describedby="e-${k}"` : '');
  const chosen = values.pest ?? pest;
  return `<form class="form${compact ? ' form-row' : ''}" method="post" action="/book">
<label>Your name<input name="name" autocomplete="name" required maxlength="80" value="${val('name')}"${aria('name')}>${err('name')}</label>
<label>Mobile number<input name="phone" type="tel" inputmode="tel" autocomplete="tel" required maxlength="20" value="${val('phone')}"${aria('phone')}>${err('phone')}</label>
<label>What is the problem?<select name="pest"><option value="">Not sure yet</option>${[...services.map((s) => s.name), 'Cleaning service'].map((n) => `<option${n === chosen ? ' selected' : ''}>${esc(n)}</option>`).join('')}</select></label>
<label>Area<input name="area" autocomplete="address-level2" maxlength="80" value="${val('area', area)}"></label>
${compact ? '' : `<label class="wide">Anything we should know? <textarea name="message" rows="3" maxlength="1000">${val('message')}</textarea></label>`}
<label class="hp" aria-hidden="true">Leave this empty<input name="website" tabindex="-1" autocomplete="off"></label>
<button class="btn btn-sun" type="submit">Request a call back</button>
</form>`;
}
const band = (o) => `<section class="band" id="book"><div class="wrap"><h2>${o.title ?? 'Tell us the problem. We will call you back.'}</h2>${bookingForm({ compact: true, ...o })}<p class="fine">Inspection and quote are free. We use your number only to reply to this request.</p></div></section>`;

// Typical seasonal pattern in Mumbai: 0 low, 1 active, 2 peak. Jan to Dec.
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const season = [['mosquito-control', 'Mosquitoes', '000001222210'], ['termites-control', 'Termites', '001122211100'], ['rodent-control', 'Rats', '111112222111'], ['cockroach-control', 'Cockroaches', '011222111210'], ['ant-control', 'Ants', '001222111100'], ['bed-bug-control', 'Bed bugs', '111222111111'], ['silverfish-control', 'Silverfish', '000012222100']];
const calendar = () => `<div class="table-wrap"><table class="cal"><caption class="vh">Typical pest activity by month in Mumbai</caption><thead><tr><th scope="col">Pest</th>${months.map((m) => `<th scope="col">${m}</th>`).join('')}</tr></thead><tbody>${season.map(([slug, n, lv]) => `<tr><th scope="row"><a href="/${slug}.html">${n}</a></th>${[...lv].map((l) => `<td class="l${l}"><span class="vh">${['low', 'active', 'peak'][l]}</span></td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="key"><span class="l2"></span>Peak <span class="l1"></span>Active <span class="l0"></span>Low</p>`;

const homeFaqs = forPage('/', [
  ['How much does pest control cost in Mumbai?', 'General pest control costs ₹2,000 to ₹4,000 for a 1 BHK and ₹3,500 to ₹6,000 for a 2 BHK. Termite treatment starts at ₹3,500, bed bug treatment at ₹4,000 and rat control at ₹2,500. See the <a href="/pest-control-rates-mumbai.html">full rate list</a>.'],
  ['Can I get pest control on the same day?', 'Usually yes, if you call before 12 noon. Same-day visits depend on your area and the type of job, so please call to check today\'s slots.'],
  ['Is herbal pest control safe for children and pets?', 'We choose low-odour gel and plant-based products where they suit the job, and place them in cracks, not on open surfaces. Children and pets should still stay out of a treated room until it is dry. Tell us before the visit about pregnancy, asthma, infants, fish, birds or cats.'],
  ['Do I need to leave the house during pest control?', 'For most jobs, no. You can stay in another room. Some jobs, such as heavy bed bug or termite work, need a room to be closed for a few hours, and we tell you that when we quote.'],
  ['How often should I get pest control in Mumbai?', 'Every three months suits most homes because of the humidity. Restaurants usually need a monthly visit. Termite work is checked once a year.'],
  ['Which areas do you cover?', `We cover Mumbai from Colaba to Dahisar and Mulund, along with Thane, Navi Mumbai, Mira Road, Vasai and Virar. <a href="/locations.html">See all areas</a>.`],
]);

const pages = new Map();
// `faqs` feeds the FAQPage schema. The body shows the same list through faqBlock().
const add = (path, { faqs, ...opts }, meta = {}) => pages.set(path, {
  html: layout({ path, ...opts, schema: [...(opts.schema ?? []), ...(faqs ? [faqPage(path, faqs)] : [])] }), noindex: opts.noindex, faqs, ...meta,
});

/* ---------- Home ---------- */
const featured = ['cockroach-control', 'termites-control', 'bed-bug-control', 'rodent-control', 'mosquito-control', 'bird-netting'].map((s) => serviceBySlug[s]);
add('/', {
  title: 'Pest Control Service in Mumbai | Herbal Pest Control', alternates: true, faqs: homeFaqs,
  desc: 'Pest control service in Mumbai for cockroaches, termites, bed bugs, rats and mosquitoes. 1 BHK from ₹2,000. Free inspection. Call +91 99200 59059.',
  schema: [serviceSchema({ path: '/', name: 'Pest control', desc: 'Home and commercial pest control across Mumbai, Thane and Navi Mumbai.' })],
  body: `<section class="hero"><div class="wrap hero-grid"><div class="hero-copy">
<h1>Pest control service in Mumbai, room by room</h1>
<p class="lead">We inspect your home for free, find where the pests live, and treat that spot first with herbal products wherever they work. General pest control starts at ₹2,000 for a 1 BHK.</p>
<div class="actions">${callBtn('btn')}${waBtn()}</div>
<p class="fine">Phones open 24 hours. Call before noon for a same-day visit in most areas.</p></div>
${building()}</div></section>
${band({})}
<section class="wrap sec"><div class="sec-head"><h2>What have you seen at home?</h2><p>Pick the pest to see signs, treatment steps and the price.</p></div>
<ul class="tiles">${featured.map((s) => `<li><a href="${sUrl(s)}">${picture(s.img, '', { sizes: '(min-width: 800px) 40vw, 100vw' })}<span class="tile-text"><strong>${s.name}</strong><span>${s.short}</span><span class="price">${fromPrice(s)}</span></span></a></li>`).join('')}</ul>
<ul class="links links-wide">${services.filter((s) => !featured.includes(s)).map((s) => `<li><a href="${sUrl(s)}">${s.name}</a></li>`).join('')}<li><a href="${cleaningHub}">Cleaning services</a></li></ul></section>
<section class="pista"><div class="wrap split"><div><h2>Herbal first, and honest about the rest</h2>
<p>Neem, clove, lemongrass and pyrethrum work well on ants, silverfish, spiders and light cockroach activity. They do not clear rats or stop termites inside a wall.</p>
<p>So we start with the gentlest thing that will really work. If a job needs bait, heat or a longer-lasting registered product, we name it before we begin and you decide.</p>
<p><a class="more" href="/guides/herbal-vs-chemical-pest-control.html">Compare herbal and chemical treatment${icon('arrow')}</a></p></div>
${table(['Pest', 'What does the main work'], [['Ants', 'Bait and herbal trail treatment'], ['Cockroaches', 'Gel in cracks, plus drains'], ['Bed bugs', 'Steam, then herbal residual'], ['Termites', 'Drill-and-inject barrier'], ['Rats', 'Traps and sealing'], ['Pigeons', 'Netting, nothing sprayed']])}</div></section>
<section class="wrap sec"><h2>How a visit goes</h2><ol class="steps">
<li><h3>Call or send a photo</h3><p>A clear WhatsApp photo often tells us the pest, and we can give a price range at once.</p></li>
<li><h3>Free inspection</h3><p>We check the places pests hide: hinges, shafts, lofts, drains and behind furniture.</p></li>
<li><h3>Price before work</h3><p>You get the quote, the product and any preparation needed. Nothing starts until you agree.</p></li>
<li><h3>Treatment and follow-up</h3><p>Most flats take one to two hours. Follow-up visits are part of the quote where the pest needs them.</p></li></ol></section>
<section class="wrap sec"><div class="sec-head"><h2>When each pest peaks in Mumbai</h2><p>A typical year. Treating a month before the peak costs less than chasing it.</p></div>${calendar()}</section>
<section class="wrap sec split"><div><h2>Pest control rates</h2><p>These are the usual ranges for a 1 BHK or a single job. The final price depends on size and how far the pest has spread.</p><p><a class="more" href="/pest-control-rates-mumbai.html">See rates for every home size${icon('arrow')}</a></p></div>
${table(['Treatment', 'Usual price'], [['General, 1 BHK', '₹2,000 – ₹4,000'], ['Cockroach, 1 BHK', '₹3,000 – ₹4,000'], ['Termite, 1 BHK', '₹3,500 – ₹5,000'], ['Bed bug, 1 BHK', '₹4,000 – ₹6,000'], ['Rat, basic', '₹2,500 – ₹4,000'], ['Balcony net, small', '₹3,000 – ₹6,000']])}</section>
<section class="wrap sec"><div class="sec-head"><h2>Areas we cover</h2><p>Every area page explains the pests that are common there.</p></div><div class="zones">${zones.map((z) => `<div><h3>${z.name}</h3>${areaLinks(areas.filter((a) => a.zone === z.id))}</div>`).join('')}</div></section>
${faqBlock(homeFaqs, 'Questions people ask us')}
${cta('Seen something this week?', 'Send a photo. We will tell you what it is and what it costs to fix.')}`,
});

/* ---------- Services ---------- */
const groups = [['home', 'For your home'], ['proofing', 'Keep them out'], ['business', 'For businesses']];
add('/services.html', {
  faqs: forPage('/services.html'),
  title: 'Pest Control Services in Mumbai | All Treatments', pageType: 'CollectionPage',
  desc: 'All pest control services in Mumbai with prices: cockroaches, termites, bed bugs, rats, mosquitoes, bird netting, AMC contracts and cleaning.',
  trail: [['Services', '/services.html']],
  body: `<section class="wrap page-head"><h1>Pest control services in Mumbai</h1><p class="lead">Each page explains the signs, how we treat the problem and what it costs. If you are not sure which pest you have, send us a photo.</p></section>
${groups.map(([g, n]) => `<section class="wrap sec"><h2>${n}</h2><ul class="rows">${services.filter((s) => s.group === g).map((s) => `<li><a href="${sUrl(s)}">${picture(s.img, '', { sizes: '120px' })}<span><strong>${s.name}</strong><span>${s.short}</span></span><span class="price">${fromPrice(s)}</span></a></li>`).join('')}</ul></section>`).join('')}
<section class="wrap sec"><h2>Cleaning</h2><p>We also do deep cleaning for homes, offices and societies. <a href="${cleaningHub}">See cleaning services</a>.</p></section>${faqBlock(forPage('/services.html'), 'Choosing a service: common questions')}
${cta('Not sure what it is?', 'Send one close photo and one from a metre away.')}`,
});

for (const s of services) {
  const path = sUrl(s);
  const faqs = forService(s);
  add(path, {
    faqs, title: s.title, desc: s.desc, trail: [['Services', '/services.html'], [s.name, path]],
    schema: [serviceSchema({ path, name: s.name, desc: s.answer, prices: s.prices })],
    body: `<section class="wrap page-head with-img"><div><h1>${s.h1}</h1><p class="lead">${s.answer}</p><div class="actions">${callBtn('btn')}${waBtn('btn btn-line', 'WhatsApp a photo', `Hi, I need help with ${lower(s.name)} in Mumbai.`)}</div></div>${picture(s.img, `Close view: ${lower(s.name)}`, { eager: true, sizes: '(min-width: 800px) 45vw, 100vw' })}</section>
<section class="wrap sec split"><div><h2>Signs to look for</h2><ul class="ticks">${s.signs.map((x) => `<li>${x}</li>`).join('')}</ul></div><div><h2>Why it happens in Mumbai</h2><p>${s.why}</p></div></section>
<section class="pista"><div class="wrap split"><div><h2>What it costs</h2>${table(['Job', 'Usual price'], s.prices)}<p class="fine">Ranges for planning. You get a fixed quote after a free inspection.</p></div><div><h2>What is covered</h2><p>${s.cover}</p><h2>What we use</h2><p>${s.method}</p></div></div></section>
<section class="wrap sec"><h2>How we treat it</h2><ol class="steps">${s.steps.map(([h, p]) => `<li><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol></section>
<section class="wrap sec split"><div><h2>Before we arrive</h2><ul class="ticks">${s.prep.map((x) => `<li>${x}</li>`).join('')}</ul></div><div><h2>Related help</h2><ul class="links">${s.related.map((r) => `<li><a href="/${r}.html">${serviceBySlug[r].name}</a></li>`).join('')}<li><a href="/pest-control-rates-mumbai.html">All rates</a></li><li><a href="/locations.html">Areas we cover</a></li></ul></div></section>
${faqBlock(faqs, `${s.name}: common questions`)}${band({ pest: s.name })}`,
  });
}

/* ---------- Rates ---------- */
const rateFaqs = forPage('/pest-control-rates-mumbai.html', [
  ['What is the price of pest control for a 2 BHK in Mumbai?', 'General pest control for a 2 BHK costs ₹3,500 to ₹6,000. Cockroach treatment with three follow-ups is ₹5,000 to ₹7,000, termite treatment ₹5,000 to ₹8,000 and bed bug treatment ₹7,000 to ₹12,000.'],
  ['Why do some companies charge much less?', 'Compare what is included: the number of visits, the product used and whether re-treatment is in writing. A single quick spray is cheap, but often has to be repeated within weeks.'],
  ['Is an annual contract cheaper?', 'Usually, if you would book three or more visits a year. Annual home packages cost ₹8,000 to ₹20,000 depending on size and pests covered.'],
  ['Do I pay before or after the work?', 'After the service is completed. We accept cash, UPI, cards and bank transfer.'],
]);
add('/pest-control-rates-mumbai.html', {
  title: 'Pest Control Rates in Mumbai | 1, 2 & 3 BHK Price List',
  desc: 'Pest control price list for Mumbai: 1 BHK from ₹2,000, 2 BHK from ₹3,500. Rates for cockroach, termite, bed bug, rat, mosquito and bird netting.',
  trail: [['Rates', '/pest-control-rates-mumbai.html']], faqs: rateFaqs,
  body: `<section class="wrap page-head"><h1>Pest control rates in Mumbai</h1><p class="lead">General pest control in Mumbai costs ₹2,000 to ₹4,000 for a 1 BHK, ₹3,500 to ₹6,000 for a 2 BHK and ₹5,000 to ₹10,000 for a 3 BHK. Termites, bed bugs, rats and bird netting are priced separately.</p><p class="fine">Updated ${site.updatedDisplay}. The inspection is free and you get a fixed quote before work starts.</p></section>
<section class="wrap sec"><h2>By home size</h2>${table(['Treatment', '1 BHK', '2–3 BHK'], [['General pest control', '₹2,000 – ₹4,000', '₹3,500 – ₹10,000'], ['Cockroach', '₹3,000 – ₹4,000', '₹5,000 – ₹7,000'], ['Termite', '₹3,500 – ₹5,000', '₹5,000 – ₹8,000'], ['Bed bug', '₹4,000 – ₹6,000', '₹7,000 – ₹12,000'], ['Ant', '₹1,500 – ₹2,500', '₹2,500 – ₹4,000'], ['Spider', '₹1,500 – ₹2,500', '₹2,500 – ₹4,000'], ['Silverfish', '₹2,500 – ₹4,000', '₹4,000 – ₹7,000']])}</section>
<section class="wrap sec"><h2>By job</h2>${table(['Service', 'Job', 'Usual price'], ['rodent-control', 'mosquito-control', 'bird-netting', 'wood-borer-control', 'rat-guard', 'commercial-pest-control', 'fly-control'].flatMap((k) => serviceBySlug[k].prices.map(([j, p]) => [`<a href="/${k}.html">${serviceBySlug[k].name}</a>`, j, p])))}</section>
<section class="pista"><div class="wrap"><h2>What changes the price</h2><ul class="ticks cols"><li>Carpet area and number of rooms</li><li>How far the pest has spread</li><li>Follow-up visits the pest needs</li><li>Access, such as height work or shafts</li><li>Damage that has to be sealed or repaired</li><li>Working hours, for shops and offices</li></ul></div></section>
${faqBlock(rateFaqs)}${band({ title: 'Get an exact price for your home' })}`,
});

/* ---------- Areas ---------- */
add('/locations.html', {
  faqs: forPage('/locations.html'),
  title: 'Pest Control Near Me | Areas Covered in Mumbai', pageType: 'CollectionPage',
  desc: 'Find pest control near you in Mumbai, Thane, Navi Mumbai, Mira Road, Vasai and Virar. Local pest problems, common treatments and booking by area.',
  trail: [['Areas', '/locations.html']],
  body: `<section class="wrap page-head"><h1>Pest control near you in Mumbai</h1><p class="lead">We work from Colaba to Dahisar and Mulund, and across Thane, Navi Mumbai, Mira Road, Vasai and Virar. Choose your area to see which pests are common there and what helps.</p></section>
${zones.map((z) => `<section class="wrap sec zone"><h2>${z.name}</h2><ul class="arealist">${areas.filter((a) => a.zone === z.id).map((a) => `<li><a href="${aUrl(a)}"><strong>${a.name}</strong></a><span>${a.places.slice(0, 5).join(', ')}</span></li>`).join('')}</ul></section>`).join('')}
<section class="wrap sec"><h2>Outside the Mumbai region?</h2><p>For Pune, Nashik and other cities, call us first. We will tell you plainly whether we can take the job.</p></section>${faqBlock(forPage('/locations.html'), 'Service areas: common questions')}
${cta('Your area is not listed?', 'Send your location on WhatsApp and we will confirm if we can reach you.')}`,
});

// Lists as many local places as fit in a search snippet.
const areaDesc = (a, names) => [3, 2, 1]
  .map((n) => `Pest control in ${a.name.replace(/ \(.*/, '')}: help with ${names.join(', ')} and more. Covers ${a.places.slice(0, n).join(', ')}. Free inspection.`)
  .find((d, i) => d.length <= 158 || i === 2);

for (const a of areas) {
  const path = aUrl(a);
  const top = a.pests.map((p) => serviceBySlug[p]);
  const faqs = forArea(a);
  const names = top.map((s) => lower(s.name).replace(/ (control|installation)$/, ''));
  add(path, {
    faqs, title: a.name.length > 22 ? `Pest Control in ${a.name}` : `Pest Control in ${a.name} | Local Rates & Free Visit`,
    desc: areaDesc(a, names),
    trail: [['Areas', '/locations.html'], [a.name, path]],
    schema: [serviceSchema({ path, name: `Pest control in ${a.name}`, desc: a.intro, area: a.name })],
    body: `<section class="wrap page-head"><h1>Pest control in ${a.name}</h1><p class="lead">${a.intro} General pest control starts at ₹2,000 for a 1 BHK, and the inspection is free.</p><div class="actions">${callBtn('btn')}${waBtn('btn btn-line', 'WhatsApp a photo', `Hi, I need pest control in ${a.name}.`)}</div></section>
<section class="wrap sec split"><div><h2>What we see in ${a.name.replace(/ \(.*/, '')}</h2><p>${a.local}</p></div><div class="tip"><h2>Local tip</h2><p>${a.tip}</p></div></section>
<section class="pista"><div class="wrap"><h2>Common jobs here</h2><ul class="tiles tiles-3">${top.map((s) => `<li><a href="${sUrl(s)}">${picture(s.img, '')}<span class="tile-text"><strong>${s.name}</strong><span>${s.short}</span><span class="price">${fromPrice(s)}</span></span></a></li>`).join('')}</ul><p><a class="more" href="/services.html">All services${icon('arrow')}</a> <a class="more" href="/pest-control-rates-mumbai.html">All rates${icon('arrow')}</a></p></div></section>
<section class="wrap sec split"><div><h2>Places we cover</h2><ul class="chips">${a.places.map((p) => `<li>${p}</li>`).join('')}</ul></div><div><h2>Nearby areas</h2>${areaLinks(a.near.map((n) => areaBySlug[n]))}</div></section>
${faqBlock(faqs, `Pest control in ${a.name.replace(/ \(.*/, '')}: your questions`)}${band({ area: a.name, title: `Book a visit in ${a.name.replace(/ \(.*/, '')}` })}`,
  });
}

/* ---------- Guides ---------- */
add('/guides.html', {
  faqs: forPage('/guides.html'),
  title: 'Pest Control Guides for Mumbai Homes', pageType: 'CollectionPage',
  desc: 'Plain guides for Mumbai homes: herbal vs chemical pest control, a monsoon checklist, termite or wood borer, and how to prepare for a visit.',
  trail: [['Guides', '/guides.html']],
  body: `<section class="wrap page-head"><h1>Pest control guides for Mumbai homes</h1><p class="lead">Short, practical answers you can use whether or not you book with us.</p></section><section class="wrap sec"><ul class="arealist guides">${guides.map((g) => `<li><a href="/guides/${g.slug}.html"><strong>${g.h1}</strong></a><span>${g.desc}</span></li>`).join('')}</ul></section>${faqBlock(forPage('/guides.html'), 'Pest questions, short answers')}${cta('Still have a question?', 'Ask us on WhatsApp. A photo helps.')}`,
});
for (const g of guides) {
  const path = `/guides/${g.slug}.html`;
  const faqs = forPage(path, g.faqs);
  add(path, {
    faqs,
    title: g.title, desc: g.desc, trail: [['Guides', '/guides.html'], [g.title.split(/[:?]/)[0], path]],
    schema: [article({ path, title: g.title, desc: g.desc })],
    body: `<article class="wrap prose"><h1>${g.h1}</h1><p class="fine">By ${site.name}. Updated ${site.updatedDisplay}.</p><p class="lead">${g.answer}</p>${g.body()}</article>${faqBlock(faqs)}${cta('Want us to take a look?', 'The inspection is free and there is no obligation.')}`,
  });
}

/* ---------- Cleaning ---------- */
const cleanFaqs = forPage(cleaningHub, [['Should cleaning or pest control be done first?', 'Clean first, then treat. Mopping after treatment removes product from the edges, where it needs to stay.'], ['How is cleaning priced?', 'By area, condition and the services you choose. Send photos or ask for a visit and we will quote before any work begins.']]);
add(cleaningHub, {
  title: 'Deep Cleaning Services in Mumbai | Homes & Offices',
  desc: 'Deep cleaning in Mumbai for homes, offices and societies: kitchen, bathroom, sofa, carpet, mattress, water tank and move-in cleaning. Free quote.',
  trail: [['Services', '/services.html'], ['Cleaning', cleaningHub]], schema: [serviceSchema({ path: cleaningHub, name: 'Deep cleaning', desc: 'Deep cleaning for homes, offices and societies in Mumbai.' })], faqs: cleanFaqs,
  body: `<section class="wrap page-head with-img"><div><h1>Deep cleaning services in Mumbai</h1><p class="lead">We clean homes, offices, shops and housing societies across Mumbai, Thane and Navi Mumbai. Book it alone, or together with pest control so grease, crumbs and damp stop bringing pests back.</p><div class="actions">${callBtn('btn')}${waBtn('btn btn-line', 'WhatsApp photos', 'Hi, I need a cleaning quote in Mumbai.')}</div></div>${picture('home-deep-cleaning', 'Floor being cleaned in a living room', { eager: true, sizes: '(min-width: 800px) 45vw, 100vw' })}</section>
<section class="wrap sec"><h2>Homes</h2><ul class="tiles tiles-3">${[['kitchen-cleaning', 'Kitchen', 'Degreasing, chimney, tiles and cabinets'], ['bathroom-deep-cleaning', 'Bathroom', 'Scale, grout, fittings and drains'], ['sofa-cleaning', 'Sofa, carpet and mattress', 'Vacuum, shampoo and drying']].map(([i, n, d]) => `<li><div>${picture(i, '')}<span class="tile-text"><strong>${n}</strong><span>${d}</span></span></div></li>`).join('')}</ul><p>We also handle full-home deep cleaning, balconies, windows, curtains, water tanks, and move-in or move-out cleaning.</p></section>
<section class="pista"><div class="wrap split"><div><h2>Offices and shops</h2><p>Workstations, washrooms, pantries, carpets, glass and floor scrubbing. Work can be planned after hours or on a weekly off.</p></div><div><h2>Societies and larger sites</h2><p>Terraces, parking levels, staircases and tanks for societies. Post-construction cleaning, clinics, schools, gyms and warehouses are quoted after a visit.</p></div></div></section>
${faqBlock(cleanFaqs)}${band({ pest: 'Cleaning service', title: 'Get a cleaning quote' })}`,
});

/* ---------- Company ---------- */
add('/about.html', {
  faqs: forPage('/about.html'),
  title: 'About Herbal Pest Control Mumbai | How We Work', pageType: 'AboutPage',
  desc: 'Herbal Pest Control Mumbai has treated homes and businesses for over 10 years from Girgaon. How we inspect, choose products and stand by the work.',
  trail: [['About', '/about.html']],
  body: `<section class="wrap page-head"><h1>About Herbal Pest Control Mumbai</h1><p class="lead">We are a Mumbai pest control company with more than 10 years of work in the city's flats, shops, offices and societies. Our office is in Khetwadi, Girgaon.</p></section>
<section class="wrap sec split"><div><h2>What we believe</h2><p>Most pest problems are a building problem first: a gap, a leak, an open drain. Product alone buys you a few weeks. So our technicians look for the cause, tell you what they found and suggest the repair, even when it is something you can do yourself.</p></div><div><h2>What you can expect</h2><ul class="ticks"><li>A free inspection and a quote before work</li><li>The name of any product, if you ask</li><li>Herbal treatment where it will really work</li><li>Trained technicians in uniform</li><li>Re-treatment terms written on your quote</li><li>Service in English, Hindi and Marathi</li></ul></div></section>
<section class="pista"><div class="wrap split"><div><h2>What we will not say</h2><p>We will not tell you a treatment is “100% safe” or that pests will never return. No honest company can. We will tell you what to expect, how long it should last and what happens if it does not.</p></div><div><h2>See what customers say</h2><p>Our reviews are on our Google listing, where we cannot edit them.</p><p><a class="more" href="${site.mapUrl}" rel="noopener" target="_blank">Read reviews on Google Maps${icon('arrow')}</a></p></div></div></section>${faqBlock(forPage('/about.html'), 'Questions about us')}
${cta('Talk to us', 'Tell us what you have seen and where. We will take it from there.')}`,
});
add('/contact.html', {
  faqs: forPage('/contact.html'),
  title: 'Contact Herbal Pest Control Mumbai | Open 24 Hours', pageType: 'ContactPage',
  desc: 'Call +91 99200 59059 or WhatsApp Herbal Pest Control Mumbai for a free inspection. Office in Khetwadi, Girgaon. Phones open 24 hours, every day.',
  trail: [['Contact', '/contact.html']],
  body: `<section class="wrap page-head"><h1>Contact us</h1><p class="lead">Calling is the fastest way to get a slot. For identification, send a photo on WhatsApp.</p><div class="actions">${callBtn('btn')}${callBtn('btn btn-line', `Call ${site.phone2Display}`).replace(site.phone, site.phone2)}${waBtn('btn btn-line', 'WhatsApp')}</div></section>
<section class="wrap sec split"><div><h2>Office</h2><address>${site.address.street}, ${site.address.locality}, ${site.address.region} ${site.address.postalCode}</address><p><a class="more" href="${site.mapUrl}" rel="noopener" target="_blank">Get directions${icon('arrow')}</a></p><h3>Second address</h3><address>${site.secondOffice}</address><h3>Email</h3><p><a href="mailto:${site.email}">${site.email}</a></p><h3>Hours</h3><p>Phones are open 24 hours, every day.</p></div>
<div class="map" data-map="${esc(site.mapEmbed)}"><button class="btn btn-line" type="button" hidden>Show the map</button></div></section>${faqBlock(forPage('/contact.html'), 'Before you call')}
${band({ title: 'Or leave your number' })}`,
});

export const appointmentPage = (form = {}) => {
  const failed = form.errors && Object.keys(form.errors).length;
  return layout({
    path: '/appointment.html', title: 'Book Pest Control in Mumbai | Free Inspection',
    desc: 'Book a pest control visit in Mumbai. Leave your number and the problem, and we will call back with a price range and the next available slot.',
    trail: [['Book a visit', '/appointment.html']], schema: [faqPage('/appointment.html', forPage('/appointment.html'))],
    body: `<section class="wrap page-head split"><div><h1>Book a pest control visit</h1><p class="lead">Leave your number and we will call to confirm the time. The inspection and quote are free.</p><p>In a hurry? Call before noon for a same-day visit in most areas.</p><div class="actions">${callBtn('btn')}${waBtn()}</div></div><div class="panel">${failed ? '<p class="alert" role="alert">Please check the fields marked below.</p>' : ''}${bookingForm(form)}<p class="fine">We use your details only to handle this request. <a href="/privacy-policy.html">Privacy policy</a></p></div></section>${faqBlock(forPage('/appointment.html'), 'Questions about booking')}`,
  });
};
pages.set('/appointment.html', { html: appointmentPage(), faqs: forPage('/appointment.html') });

add('/privacy-policy.html', {
  faqs: forPage('/privacy-policy.html'),
  title: 'Privacy Policy | Herbal Pest Control Mumbai', desc: 'How Herbal Pest Control Mumbai collects, uses, stores and deletes the details you share through this website, by phone or on WhatsApp.',
  trail: [['Privacy policy', '/privacy-policy.html']],
  body: `<article class="wrap prose"><h1>Privacy policy</h1><p class="fine">Updated ${site.updatedDisplay}</p>
<h2>What we collect</h2><p>When you request a call back we store your name, mobile number, area, the pest problem and any message you add. If you contact us by phone, email or WhatsApp, we receive what you share there.</p>
<h2>How we use it</h2><p>We use it to call you back, quote, carry out the service and handle follow-ups or warranty visits. We do not sell your details.</p>
<h2>Website analytics</h2><p>We use Google Analytics to see which pages are visited. It sets cookies and processes technical data such as device type and approximate location. You can block it in your browser settings and the site will still work. The contact page loads Google Maps only if you press the map button.</p>
<h2>How long we keep it</h2><p>We keep enquiry and service records only as long as we need them for service, warranty, tax or legal reasons.</p>
<h2>Your choices</h2><p>You can ask to see, correct or delete your details. Write to <a href="mailto:${site.email}">${site.email}</a> or call <a href="tel:${site.phone}">${site.phoneDisplay}</a>.</p></article>${faqBlock(forPage('/privacy-policy.html'), 'Privacy questions')}`,
});
add('/terms-conditions.html', {
  faqs: forPage('/terms-conditions.html'),
  title: 'Terms and Conditions | Herbal Pest Control Mumbai', desc: 'Terms for pest control and cleaning services by Herbal Pest Control Mumbai: quotes, preparation, re-treatment cover, payment and rescheduling.',
  trail: [['Terms', '/terms-conditions.html']],
  body: `<article class="wrap prose"><h1>Terms and conditions</h1><p class="fine">Updated ${site.updatedDisplay}</p>
<h2>Quotes</h2><p>Prices on this website are ranges for planning. The price you pay is the one in the quote you accept after inspection. If the job turns out to be different, we will ask before changing it.</p>
<h2>Preparation and safety</h2><p>Please follow the preparation steps and stay out of treated rooms for the time your technician gives you. Tell us beforehand about pregnancy, infants, asthma, allergies and pets.</p>
<h2>Re-treatment and warranty</h2><p>Cover differs by pest and is written on your quote. It applies to the treated area and the pest named there. New leaks, structural work or furniture brought in after treatment may affect it.</p>
<h2>Payment</h2><p>Payment is due when the service is completed, unless a contract says otherwise. We accept cash, UPI, cards and bank transfer.</p>
<h2>Rescheduling</h2><p>Please call as early as you can if you need to change a visit.</p>
<h2>Website information</h2><p>Our guides are general information. They do not replace an inspection, or medical and veterinary advice.</p></article>${faqBlock(forPage('/terms-conditions.html'), 'Questions about our terms')}`,
});

/* ---------- Hindi and Marathi ---------- */
for (const l of languages) {
  const faqs = forPage(l.path, l.faqs);
  add(l.path, {
    faqs, title: l.title, desc: l.desc, lang: `${l.code}-IN`, alternates: true,
    body: `<section class="hero"><div class="wrap hero-copy page-head"><h1>${l.h1}</h1><p class="lead">${l.answer}</p><div class="actions">${callBtn('btn', l.call)}${waBtn('btn btn-line', l.whatsapp, l.waText)}</div></div></section>
<section class="wrap sec split"><div><h2>${l.ratesTitle}</h2>${table([l.pestCol, l.priceCol], l.rates.map(([k, n, p]) => [`<a href="/${k}.html" hreflang="en">${n}</a>`, p]))}</div><div><h2>${l.stepsTitle}</h2><ol class="plain">${l.steps.map((s) => `<li>${s}</li>`).join('')}</ol></div></section>${faqBlock(faqs, l.faqTitle)}`,
  });
}

/* ---------- Utility ---------- */
add('/thank-you.html', {
  title: 'Request received', desc: 'We have your request.', noindex: true,
  body: `<section class="wrap page-head"><h1>Thank you. We have your request.</h1><p class="lead">We will call you to confirm the details and a time. If it is urgent, call us now, or send a photo on WhatsApp so we can identify the pest before we speak.</p><div class="actions">${callBtn('btn')}${waBtn()}</div></section>`,
});
export const notFound = layout({
  path: '/404', title: 'Page not found', desc: 'Page not found.', noindex: true,
  body: `<section class="wrap page-head"><h1>We could not find that page</h1><p class="lead">It may have moved. These links should help, or call us and we will sort it out.</p><ul class="links"><li><a href="/services.html">All services</a></li><li><a href="/locations.html">Areas we cover</a></li><li><a href="/pest-control-rates-mumbai.html">Rates</a></li><li><a href="/contact.html">Contact</a></li></ul></section>`,
});
export const errorPage = layout({
  path: '/500', title: 'Something went wrong', desc: 'Something went wrong.', noindex: true,
  body: `<section class="wrap page-head"><h1>That did not go through</h1><p class="lead">Your request was not saved. Please call or WhatsApp us and we will book it directly.</p><div class="actions">${callBtn('btn')}${waBtn()}</div></section>`,
});

export { pages };
export const indexable = () => [...pages].filter(([, p]) => !p.noindex).map(([path]) => path);

export const sitemap = () => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexable().map((p) => `  <url>\n    <loc>${site.url}${p}</loc>\n    <lastmod>${site.updated}</lastmod>\n  </url>`).join('\n')}
</urlset>`;
export const robots = `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`;

// Plain-text summary for AI assistants, built from the same data as the pages.
export const llms = () => `# ${site.name}

> Pest control company in Mumbai, India, with over 10 years of experience. Serves Mumbai, Thane, Navi Mumbai, Mira Road, Vasai and Virar. Phones open 24 hours. Inspection and quote are free.

- Phone: ${site.phoneDisplay}, ${site.phone2Display}
- WhatsApp: https://wa.me/${site.whatsapp}
- Email: ${site.email}
- Office: ${site.address.street}, ${site.address.locality} ${site.address.postalCode}
- Languages: English, Hindi, Marathi
- Updated: ${site.updated}

## Services and usual prices

${services.map((s) => `- [${s.name}](${site.url}${sUrl(s)}): ${s.prices.map(([j, p]) => `${j} ${p}`).join('; ')}. ${s.cover}`).join('\n')}
- [Deep cleaning](${site.url}${cleaningHub}): quoted after photos or a visit

## Rates and guides

- [Pest control rates in Mumbai](${site.url}/pest-control-rates-mumbai.html)
${guides.map((g) => `- [${g.title}](${site.url}/guides/${g.slug}.html): ${g.answer}`).join('\n')}

## Areas

${zones.map((z) => `- ${z.name}: ${areas.filter((a) => a.zone === z.id).map((a) => `[${a.name}](${site.url}${aUrl(a)})`).join(', ')}`).join('\n')}

## Other languages

- [Hindi](${site.url}/hi/)
- [Marathi](${site.url}/mr/)
`;
