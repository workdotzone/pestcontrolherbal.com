// Every retired URL from the old website, sent once (301) to its closest living page.
// Keys are lower-case paths without .html (server.js removes it before looking here). test/site.test.js checks all 239 old URLs against this file.
const area = {
  // Bandra localities had separate cloned pages
  'pest-control-service-lands-end-mumbai': 'bandra',
  'pest-control-service-in-pali-hill-mumbai': 'bandra',
  'pest-control-service-mig-colony-mumbai': 'bandra',
  'pest-control-service-bharat-nagar-mumbai': 'bandra',
  'pest-control-services-gandhi-nagar-mumbai': 'bandra',
};
const merge = {
  'andheri-west': ['lokhandwala', 'oshiwara'],
  vikhroli: ['kanjurmarg'],
  bhandup: ['nahur'],
  thane: ['diva', 'mumbra'],
  'mira-road': ['mira-bhayandar', 'bhayander'],
  vasai: ['avasai', 'naigaon'],
  'navi-mumbai': ['cbd-belapur', 'dronagiri', 'ulwe'],
  vashi: ['turbhe', 'sanpada'],
  nerul: ['seawoods', 'darave', 'juinagar', 'shirvane'],
  'kopar-khairane': ['ghansoli', 'mahape'],
  airoli: ['rabale', 'digha'],
  panvel: ['new-panvel', 'kalamboli', 'kamothe', 'taloja'],
};
for (const [to, list] of Object.entries(merge)) for (const s of list) area[`pest-control-${s}`] = to;

export const redirects = {
  '/index': '/',
  '/flea-exterminator': '/flea-control',
};
for (const [from, to] of Object.entries(area)) redirects[`/${from}`] = `/pest-control-${to}`;

// Places outside the Mumbai region. The old pages were copies of the Mumbai page.
// If you do serve one of these cities, write a real page for it and delete its line here.
const outstation = ['ahmednagar', 'alibag', 'ambegaon', 'aundh', 'aurangabad', 'ayodhya', 'baner', 'bavdhan', 'boisar',
  'hadapsar', 'hinjewadi', 'karjat', 'kharadi', 'kolhapur', 'nashik', 'pune', 'sangli', 'satara', 'solapur', 'urse',
  'viman-nagar', 'wakad'];
for (const s of outstation) redirects[`/pest-control-${s}`] = '/locations';

// About 100 cloned cleaning pages collapse into one real page (many already named it as canonical, but it was a 404).
export const cleaningHub = '/cleaning-services-mumbai';
export const isOldCleaningUrl = (path) => /^\/cleaning-service-[a-z-]+$/.test(path);
