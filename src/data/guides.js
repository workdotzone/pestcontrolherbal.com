import { serviceBySlug } from './services.js';
const L = (slug, text) => `<a href="/${slug}.html">${text ?? serviceBySlug[slug].name.toLowerCase()}</a>`;

// Body strings are trusted HTML written by us.
export const guides = [
  {
    slug: 'herbal-vs-chemical-pest-control', title: 'Herbal vs Chemical Pest Control: An Honest Comparison',
    h1: 'Herbal or chemical pest control: which one do you need?',
    desc: 'Where herbal pest control works, where it does not, and what to ask any company before treatment. A plain comparison for Mumbai homes.',
    answer: 'Herbal pest control works well for ants, silverfish, spiders, mild cockroach activity and as a repellent. Termites in walls, heavy cockroach infestations and rats usually need something more: a registered residual product, bait or a physical barrier. A good company tells you which one it is using, and why.',
    body: () => `
<h2>What does “herbal” mean in pest control?</h2>
<p>It refers to active ingredients that come from plants, such as neem, pyrethrum from chrysanthemum flowers, and oils like clove, lemongrass and citronella. They break down faster than most synthetic products. That is good for the air in your home, and it also means the effect is shorter.</p>
<h2>Does natural always mean safe?</h2>
<p>No. Pyrethrum is toxic to fish. Several essential oils are poisonous to cats. Strong smells can trigger asthma. Any treatment, herbal or not, needs the right dose, ventilation and a wait until surfaces dry.</p>
<h2>What works for each pest?</h2>
<div class="table-wrap"><table><thead><tr><th scope="col">Pest</th><th scope="col">Herbal treatment alone</th><th scope="col">What usually finishes the job</th></tr></thead><tbody>
<tr><th scope="row">Ants</th><td>Good for trails</td><td>Bait that reaches the nest</td></tr>
<tr><th scope="row">Cockroaches</th><td>Fair for light activity</td><td>Gel bait and drain treatment</td></tr>
<tr><th scope="row">Bed bugs</th><td>Weak alone</td><td>Steam plus follow-ups</td></tr>
<tr><th scope="row">Termites in furniture</th><td>Good on bare wood</td><td>Injected oil</td></tr>
<tr><th scope="row">Termites in walls</th><td>Weak</td><td>Drill-and-inject barrier</td></tr>
<tr><th scope="row">Rats</th><td>Does not work</td><td>Traps, sealing, locked bait stations</td></tr>
<tr><th scope="row">Mosquitoes</th><td>Short relief</td><td>Removing standing water</td></tr>
<tr><th scope="row">Silverfish</th><td>Good</td><td>Drying the damp area</td></tr>
</tbody></table></div>
<h2>Five questions to ask before you book</h2>
<ul><li>What is the name of the product, and is it registered with the Central Insecticides Board?</li><li>Where exactly will it be applied?</li><li>How long should children and pets stay out?</li><li>What happens if the pest returns, and is that in writing?</li><li>How many follow-up visits are included?</li></ul>
<p>If a company promises that something is “100% safe” but cannot name it, keep looking. Start with our pages on ${L('cockroach-control')} or ${L('termites-control')} to see how we approach each job.</p>`,
    faqs: [['Is herbal pest control effective?', 'Yes, for ants, silverfish, spiders and light cockroach activity. For termites in walls, bed bugs and rats it needs support from heat, bait, barriers or sealing.'], ['Is herbal pest control safe during pregnancy?', 'Ask your doctor, and tell the company before booking. As a precaution, stay out of treated rooms until they are dry and aired, whichever product is used.']],
  },
  {
    slug: 'monsoon-pest-control-checklist', title: 'Monsoon Pest Control Checklist for Mumbai Homes',
    h1: 'Monsoon pest control checklist for Mumbai homes',
    desc: 'What to do in May, June to September and October to keep mosquitoes, termites, rats and cockroaches out of your Mumbai home during the monsoon.',
    answer: 'Do the important work in May: cover drains, seal pipe gaps, clear the terrace and book a termite check. From June to September, empty standing water every week and keep food in sealed jars. In October, when the second wave of cockroaches and mosquitoes arrives, book one general treatment.',
    body: () => `
<h2>In May, before the first rain</h2>
<ul><li>Fit hinged covers on every floor trap.</li><li>Close gaps around sink, AC and gas pipes with cement or mesh.</li><li>Ask the society to clear gutters, terraces, tarpaulins and lift pits.</li><li>Trim branches that touch the building.</li><li>Check door frames and wardrobes on outer walls for mud tubes.</li></ul>
<h2>June to September, once a week</h2>
<ul><li>Empty plant trays, AC trays, buckets and the tray behind the fridge. A mosquito can go from egg to adult in about a week.</li><li>Pour a mug of water into drains you do not use.</li><li>Sun or air mattresses, silk and woollens on dry days.</li><li>Take garbage out every evening.</li><li>Look for shed wings on window sills. They can mean a termite swarm nearby.</li></ul>
<h2>In October, when it turns hot again</h2>
<p>Cockroaches and mosquitoes often peak a second time. This is a good month for ${L('residential-pest-control', 'one general home treatment')}, and for a repeat check on any termite spot you noticed in June.</p>
<h2>If your home has flooded</h2>
<ul><li>Wear footwear and avoid wading with cuts on your feet. Floodwater can carry leptospirosis from rat urine.</li><li>Throw away food packets that touched the water.</li><li>Clean and dry first, then treat. Product on a wet floor washes away.</li><li>See a doctor early if you get fever after wading.</li></ul>
<p>Rats in the building after a flood? Read about ${L('rodent-control')} and ${L('rat-guard')}.</p>`,
    faqs: [['Can pest control be done while it is raining?', 'Yes, indoor work goes ahead as normal. Outdoor fogging and soil treatment wait for a dry spell of a few hours.'], ['Which month is best for pest control in Mumbai?', 'May is the most useful single month, because it prepares the home before the rains. If you can do two visits, add October.']],
  },
  {
    slug: 'termite-or-wood-borer', title: 'Termite or Wood Borer? How to Tell the Difference',
    h1: 'Termite or wood borer? How to tell in two minutes',
    desc: 'Mud tubes mean termites. Clean pinholes with fine powder mean wood borer. A simple comparison with photos to send and what to do next.',
    answer: 'Look for mud. Termites build soil tubes and leave wood hollow and dirty inside. Wood borers make clean, round pinholes one to three millimetres wide, with fine pale powder underneath. Termites come from the ground or wall. Borers usually arrive inside the furniture itself.',
    body: () => `
<h2>Side by side</h2>
<div class="table-wrap"><table><thead><tr><th scope="col">What you see</th><th scope="col">Termites</th><th scope="col">Wood borer</th></tr></thead><tbody>
<tr><th scope="row">On the wall</th><td>Mud tubes, pencil-thin</td><td>Nothing</td></tr>
<tr><th scope="row">On the wood</th><td>Blistered or hollow surface</td><td>Round pinholes</td></tr>
<tr><th scope="row">On the floor</th><td>Soil crumbs, shed wings</td><td>Fine, pale powder</td></tr>
<tr><th scope="row">Spread</th><td>Through walls, room to room</td><td>Slowly, piece to piece</td></tr>
<tr><th scope="row">Speed</th><td>Fast</td><td>Months to years</td></tr>
<tr><th scope="row">Treatment</th><td>Walls and wood together</td><td>Injection into each hole</td></tr>
</tbody></table></div>
<h2>A quick test</h2>
<p>Tap the wood with a screwdriver handle. A hollow sound along a door frame suggests termites. For borers, sweep the powder away and put dark paper underneath. If fresh powder appears within a few days, larvae are still active.</p>
<h2>What not to do</h2>
<ul><li>Do not break the mud tubes. They show where the colony enters.</li><li>Do not inject kerosene. It is a fire risk and seldom reaches the larvae.</li><li>Do not polish over the holes. You will only hide the problem.</li></ul>
<h2>What next?</h2>
<p>Take one close photo and one from a metre away, and send both on WhatsApp. Then see the prices for ${L('termites-control')} or ${L('wood-borer-control')}.</p>`,
    faqs: [['Can I have termites and wood borer together?', 'Yes. Old teak in a damp room can have both. Each needs its own treatment, though both can be done in one visit.'], ['How fast do termites damage furniture?', 'A mature colony can hollow out a door frame within months. That is why it is worth checking a mud tube the same week you see it.']],
  },
  {
    slug: 'prepare-home-for-pest-control', title: 'How to Prepare Your Home for Pest Control',
    h1: 'How to prepare your home for pest control',
    desc: 'What to move, cover and wash before a pest control visit, and when you can clean, cook and sleep in the room again afterwards.',
    answer: 'For most visits you need about 20 minutes. Clear the cabinet under the sink, move light furniture a foot from the wall, cover food and fish tanks, and plan for children and pets to be in another room. Afterwards, wait until surfaces are dry and do not mop the edges for a week.',
    body: () => `
<h2>The day before</h2>
<ul><li>Stop using household sprays. They repel insects from gel bait.</li><li>Wipe grease from the hob and counter, so bait has no competition.</li><li>Tell us about pregnancy, infants, asthma, birds, fish or cats at home.</li></ul>
<h2>What changes for each pest?</h2>
<div class="table-wrap"><table><thead><tr><th scope="col">Treatment</th><th scope="col">Extra preparation</th></tr></thead><tbody>
<tr><th scope="row">${L('cockroach-control')}</th><td>Clear under the sink. Other cabinets can stay full.</td></tr>
<tr><th scope="row">${L('bed-bug-control')}</th><td>Wash bedding hot. Empty the bed box. Do not move the mattress.</td></tr>
<tr><th scope="row">${L('termites-control')}</th><td>Move furniture from affected walls. Leave mud tubes alone.</td></tr>
<tr><th scope="row">${L('mosquito-control')}</th><td>Cover food and fish tanks. Give terrace access.</td></tr>
<tr><th scope="row">${L('bird-netting')}</th><td>Clear the balcony. Check society rules.</td></tr>
</tbody></table></div>
<h2>After the visit</h2>
<ul><li>Keep children and pets out until surfaces are dry.</li><li>Open windows for half an hour.</li><li>Wipe counters before cooking, but not the gel dots.</li><li>Mop the centre of the room only, for about a week.</li><li>Expect to see more insects for two or three days. That is normal.</li></ul>`,
    faqs: [['Can I cook on the same day?', 'Yes, after surfaces are dry and you have wiped the counters. Gel dots inside hinges can stay.'], ['When can I mop after pest control?', 'Mop the middle of the floor the next day. Leave the edges and skirting alone for about a week, so the treatment keeps working.']],
  },
  {
    slug: 'check-for-bed-bugs-after-travel', title: 'How to Check for Bed Bugs After Travel',
    h1: 'Back from a trip? How to check for bed bugs before they settle in',
    desc: 'Home from a holiday, wedding or train journey? A simple luggage routine, a three-week check and what to do if you find a bed bug in your Mumbai home.',
    answer: 'Unpack on a bare floor, never on the bed. Put every washable item straight into a hot wash, vacuum the suitcase seams and empty the vacuum outside. Then check your mattress seams once a week for three weeks. If you find even one live bug or a cluster of dark spots, do not move the bedding to another room.',
    body: () => `
<h2>Why check in January?</h2>
<p>December and January bring school holidays, weddings and visits home. Families come back with bags that have spent nights in hotels, guest rooms and sleeper coaches. Bed bugs do not fly or jump far. They travel by hiding in luggage, bedding and clothes, and a clean, expensive hotel can have them as easily as a cheap one.</p>
<h2>The first hour at home</h2>
<ol><li><strong>Stop at the door.</strong> Leave suitcases in the balcony, the bathroom or on bare tiles. Keep them off beds, sofas and carpets.</li><li><strong>Bag the clothes.</strong> Put worn and unworn clothes into closed bags and carry them straight to the washing machine.</li><li><strong>Wash hot.</strong> Use the hottest setting the fabric allows. A tumble dryer on high heat also kills bed bugs, if you have one.</li><li><strong>Check the suitcase.</strong> Shine a phone torch along seams, zips, pockets, wheels and the handle gap.</li><li><strong>Vacuum it.</strong> Go over the seams, then empty the vacuum into a bag, tie it and take it out of the flat.</li><li><strong>Store it away from the bedroom.</strong> A loft or a sealed bag is better than under the bed.</li></ol>
<h2>What are you looking for?</h2>
<div class="table-wrap"><table><thead><tr><th scope="col">Sign</th><th scope="col">What it looks like</th><th scope="col">Where to look</th></tr></thead><tbody>
<tr><th scope="row">Adult bug</th><td>Flat, brown, about the size of an apple seed</td><td>Mattress piping, cot joints</td></tr>
<tr><th scope="row">Eggs</th><td>White, about the size of a pinhead</td><td>Screw holes, wood cracks</td></tr>
<tr><th scope="row">Droppings</th><td>Dark dots that smear when wet</td><td>Sheets, headboard, wall edge</td></tr>
<tr><th scope="row">Shed skins</th><td>Pale, empty shells</td><td>Under the mattress, sofa folds</td></tr>
<tr><th scope="row">Bites</th><td>Itchy marks, often in a line</td><td>Arms, neck and legs after sleep</td></tr>
</tbody></table></div>
<p>Bites alone are not proof, because mosquitoes bite in January too. Look for at least one of the other signs.</p>
<h2>The three-week check</h2>
<p>One look on the first night is not enough. A few bugs or eggs can go unseen, and eggs take about one to two weeks to hatch.</p>
<ul><li><strong>Day 7:</strong> lift the mattress and check the piping and the four cot corners.</li><li><strong>Day 14:</strong> repeat, and add the sofa and the headboard.</li><li><strong>Day 21:</strong> check once more. If there are no signs, you can relax.</li></ul>
<h2>What if you had guests to stay?</h2>
<p>Do the same check on the guest bed after they leave. Wash the bedding hot, and look at the mattress on the floor or the folding cot too. There is no need to blame anyone, since most people do not know they are carrying bed bugs.</p>
<h2>If you find one</h2>
<ul><li>Catch it with clear tape, and take a sharp photo.</li><li>Keep sleeping in the same room. Moving to the sofa can take the bugs with you.</li><li>Do not carry the mattress or bedding through the house.</li><li>Do not use kerosene, petrol or foggers. They are dangerous, and they rarely reach the cracks where bugs hide.</li><li>Act in the same week. A few bugs in one cot are far easier to clear than a whole flat.</li></ul>
<p>Our page on ${L('bed-bug-control', 'bed bug treatment')} explains the steam method, the three follow-up visits and the prices, which start at ₹4,000 for a 1 BHK.</p>
<h2>Before your next trip</h2>
<ul><li>Pull back the sheet and check the mattress corners before you put your bags down.</li><li>Keep luggage on a hard rack or in the bathroom, and check the rack first.</li><li>Pack a large plastic bag for worn clothes.</li><li>On an overnight train, keep bags zipped and off the berth where you sleep.</li></ul>
<p class="fine">Heat, cold and inspection advice checked against the <a href="https://www.epa.gov/bedbugs" rel="noopener" target="_blank">US Environmental Protection Agency’s bed bug pages</a>.</p>`,
    faqs: [['How soon after a trip will I notice bed bugs?', 'It can take several weeks. A few bugs hide well, and some people do not react to bites at all. That is why three weekly checks are better than one.'], ['Can bed bugs live inside an empty suitcase?', 'Yes. They can survive for months without feeding. Vacuum the seams and keep the case sealed or away from bedrooms between trips.']],
  },
];
