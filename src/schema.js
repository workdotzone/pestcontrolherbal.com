import { site } from './site.js';
import { dateOf } from './dates.js';
import { areas } from './data/areas.js';

const u = (p) => site.url + p;
const BIZ = u('/#business');
const strip = (html) => html.replace(/<[^>]+>/g, '');

export const business = () => ({
  '@type': 'HomeAndConstructionBusiness',
  '@id': BIZ,
  name: site.name,
  url: u('/'),
  telephone: [site.phone, site.phone2],
  email: site.email,
  image: u('/img/og.jpg'),
  logo: u('/img/logo.png'),
  priceRange: '₹₹',
  currenciesAccepted: 'INR',
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.street,
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: 'IN',
  },
  geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
  hasMap: site.mapUrl,
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '00:00',
    closes: '23:59',
  },
  contactPoint: {
    '@type': 'ContactPoint', telephone: site.phone, contactType: 'customer service',
    availableLanguage: ['en', 'hi', 'mr'], areaServed: 'IN',
  },
  areaServed: [{ '@type': 'City', name: 'Mumbai' }, ...areas.map((a) => ({ '@type': 'Place', name: a.name }))],
  sameAs: site.sameAs,
});

export const website = () => ({
  '@type': 'WebSite', '@id': u('/#website'), url: u('/'), name: site.name, inLanguage: 'en-IN', publisher: { '@id': BIZ },
});

export const webpage = ({ path, title, desc, type = 'WebPage', lang = 'en-IN' }) => ({
  '@type': type, '@id': u(path) + '#page', url: u(path), name: title, description: desc, inLanguage: lang,
  isPartOf: { '@id': u('/#website') }, about: { '@id': BIZ }, dateModified: dateOf(path),
});

export const breadcrumbs = (path, trail) => ({
  '@type': 'BreadcrumbList', '@id': u(path) + '#breadcrumb',
  itemListElement: trail.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: u(p) })),
});

export const faqPage = (path, faqs) => ({
  '@type': 'FAQPage', '@id': u(path) + '#faq',
  mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: strip(a) } })),
});

// "₹3,000 – ₹4,000 per treatment" becomes a price range. Rows without two prices are left out.
const offers = (prices = []) => prices.flatMap(([job, text]) => {
  const [min, max] = [...text.matchAll(/₹([\d,]+)/g)].map((m) => Number(m[1].replace(/,/g, '')));
  return max ? [{ '@type': 'Offer', name: job, priceSpecification: { '@type': 'PriceSpecification', priceCurrency: 'INR', minPrice: min, maxPrice: max } }] : [];
});

export const service = ({ path, name, desc, area, prices }) => ({
  '@type': 'Service', '@id': u(path) + '#service', name, serviceType: name, description: desc, url: u(path),
  provider: { '@id': BIZ }, areaServed: { '@type': area ? 'Place' : 'City', name: area ?? 'Mumbai' },
  ...(prices && { offers: offers(prices) }),
});

export const article = ({ path, title, desc }) => ({
  '@type': 'Article', '@id': u(path) + '#article', headline: title, description: desc, inLanguage: 'en-IN',
  dateModified: dateOf(path), author: { '@id': BIZ }, publisher: { '@id': BIZ },
  mainEntityOfPage: { '@id': u(path) + '#page' }, image: u('/img/og.jpg'),
});

// "<" is escaped so text can never close the script tag.
export const jsonLd = (nodes) =>
  `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }).replace(/</g, '\\u003c')}</script>`;
