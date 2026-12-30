// Single source of truth for business facts. Change a phone number, address or
// opening hours here and every page, schema block and llms.txt follows.
export const site = {
  url: 'https://pestcontrolherbal.com',
  name: 'Herbal Pest Control Mumbai',
  shortName: 'Herbal Pest Control',
  phone: '+919920059059',
  phoneDisplay: '+91 99200 59059',
  phone2: '+916390327358',
  phone2Display: '+91 63903 27358',
  whatsapp: '919920059059',
  email: 'jitendra.gupta700@gmail.com',
  // Matches the Google Business Profile pin embedded on the previous contact page.
  address: {
    street: '3rd Floor, Aman HSC, 301, D. Mahimtura Marg, near Moti Talkies, 3rd Kumbharwada, Khetwadi, Girgaon',
    locality: 'Mumbai',
    region: 'Maharashtra',
    postalCode: '400004',
  },
  geo: { lat: 18.9578609, lng: 72.8202819 },
  mapUrl: 'https://www.google.com/maps?cid=4396662718020408814',
  mapEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3773.4016541253704!2d72.8202819!3d18.9578609!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7cfa31818eecb%3A0x3d04157290cf55ee!2sHerbal%20Pest%20Control%20Mumbai!5e0!3m2!1sen!2sin!4v1782192603913!5m2!1sen!2sin',
  secondOffice:
    'Shop No. 102, Sangam Lok Milan, Chandivali Farm Road, Powai, Mumbai',
  sameAs: [
    'https://www.facebook.com/share/1EUHu91gdQ/',
    'https://www.instagram.com/pestcontrolherbal',
    'https://www.twitter.com/pestcontrolherbal',
  ],
  gaId: 'G-PSY120N7NK',
  // Shown on pages and used as sitemap lastmod. Update it when content really changes.
  updated: '2026-12-30',
  updatedDisplay: '30 December 2026',
};

export const waLink = (text = 'Hi, I need pest control in Mumbai.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
