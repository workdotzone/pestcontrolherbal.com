# pestcontrolherbal.com

Node.js (Express) website. Pages are rendered once at start-up and served from memory. There is no build step and no database.

## Run

    npm install
    npm start        # http://localhost:3000
    npm test         # SEO, links, old URLs, booking form

Needs Node 20.12 or newer.

## Edit

| To change | Edit |
|---|---|
| Phone, address, hours, social links | `src/site.js` |
| Service text and prices | `src/data/services.js` |
| Prices on the home and rates pages | the tables in `src/pages.js` |
| Area pages | `src/data/areas.js` |
| Guides | `src/data/guides.js` |
| Hindi and Marathi | `src/data/languages.js` |
| Old URL redirects | `src/data/redirects.js` |
| Colours, type, layout | `src/style.css` |
| Photos | replace a file in `assets-src/`, then `npm run images` |

Restart the server after editing.

## Enquiries

Each booking is saved to `data/leads.jsonl` (one JSON object per line). Back this folder up and keep it private.
Copy `.env.example` to `.env` and fill in the SMTP settings to also get each enquiry by email.

## Page dates

After changing any text, price or FAQ, run `npm run dates`. Pages whose content changed get today's date in the visible "Updated" line, the schema and the sitemap. Other pages keep their date. `npm test` fails if you forget.

Never change dates without changing content. Google trusts these dates only while they match real changes.

## FAQs

Every page shows exactly 12 questions, and the same list feeds its FAQPage schema. Edit them as `Question? | Answer` lines:

- `src/data/faqs-services.js`: service pages
- `src/data/faqs-areas.js`: area pages
- `src/data/faqs-pages.js`: all other pages, Hindi and Marathi

Cost, preparation and coverage answers are built from the prices and areas, so they stay correct when those change. `npm test` fails if a page does not have 12, if the schema differs from the page, or if an answer is copied across many pages.

## Go live on Vercel

Vercel runs `server.js` as a function and serves `public/` from its CDN. It has no permanent disk, so **enquiries are only delivered by email there**.

1. In Project Settings > Environment Variables add `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` and `LEAD_TO`, then redeploy.
2. Submit the form once and check that the email arrives. Without these settings the form asks visitors to call or WhatsApp instead.
3. Then connect the domain and resubmit the sitemap in Google Search Console.

## Go live on your own server

1. Use a host that runs Node, such as a VPS or a Node hosting plan.
2. Set `NODE_ENV=production`, `TRUST_PROXY=1` (behind Cloudflare or Nginx; 2 if both) and a `DATA_DIR` that survives deploys.
3. On a staging copy set `NOINDEX=1`. Remove it on the live site.
4. Run `npm ci --omit=dev`, then `npm start` under a process manager such as pm2 or systemd.
5. After the switch, resubmit `https://pestcontrolherbal.com/sitemap.xml` in Google Search Console.

Run one process only: the form's rate limit is kept in memory.
