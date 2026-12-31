// Extra questions for every other page, one per line: Question? | Answer
import { parse } from './faqs-services.js';
import { site } from '../site.js';

export const pageFaqs = Object.fromEntries(Object.entries({
  '/': `
Which is the best pest control service in Mumbai? | The one that inspects first, names the product, gives a written price and tells you what happens if the pest returns. Compare Google reviews and those four points before you choose.
Do you treat homes and businesses? | Yes. We work in flats, bungalows, shops, offices, restaurants, warehouses and housing societies.
How long does a pest control visit take? | Most flats take one to two hours. Termite, bed bug and netting work can take longer, and we tell you before starting.
How do I know which pest I have? | Send one close photo and one from a metre away on WhatsApp. Droppings, wings and damage help too if you cannot catch the insect.
Is the inspection really free? | Yes, the inspection and quote are free. Work starts only after you agree to the price.
What if the pest comes back after treatment? | Cover depends on the pest. Cockroaches are re-treated free within 30 days and termite work has a 5-year warranty. Your quote states the terms.`,
  '/services.html': `
Which pest control service do I need? | Choose by what you see: mud tubes mean termites, bites in a line suggest bed bugs, and droppings point to rats or cockroaches. If you are unsure, send a photo.
Can you treat more than one pest in one visit? | Often, yes. Cockroaches, ants and spiders are covered together in a general home treatment. Termites and bed bugs need their own method.
Which services come with a warranty? | Termite treatment has a 5-year warranty and cockroach treatment has 30 days of free re-treatment. For other pests, the cover is written on your quote.
Which treatments use no chemicals at all? | Bird netting, rat guards, sealing and trapping are purely physical. Drain fly work relies mainly on brushing and enzyme cleaner.
Which service should I book before the monsoon? | A termite check, drain covers and rat proofing in May. Mosquito control should start in the same month.
Do you offer yearly contracts? | Yes, for homes, offices, food businesses and societies. The number of visits and pests covered are fixed in writing.
What is the difference between pest control and pest proofing? | Control removes pests that are already inside. Proofing closes the gaps they use, with mesh, covers, guards or nets.
Do you also do cleaning? | Yes. We clean kitchens, bathrooms, sofas, tanks, offices and common areas. Book cleaning before treatment, not after.
Can you identify a pest from a photo? | In most cases. A sharp photo in good light, with a coin beside the insect for scale, works best.
Which pest should be treated most urgently? | Termites, bed bugs and rats, because each gets harder and costlier to clear with every week. A beehive near people is also urgent.
Do you treat gardens and compounds? | Yes, for mosquitoes, ticks, ants and rats. Dry weather for a few hours is needed for outdoor work.
Do you handle dogs, monkeys or other animals? | No. For wildlife call the Forest Department on 1926, and for stray animals contact the municipal corporation.`,
  '/pest-control-rates-mumbai.html': `
What is the lowest price for pest control in Mumbai? | General treatment for a 1 BHK starts at ₹2,000. Small single jobs, such as treating one furniture item, can cost less.
How much does pest control for a 3 BHK cost? | General treatment costs ₹5,000 to ₹10,000, depending on carpet area and how far the pests have spread.
Will the final bill be higher than the quote? | Not without your agreement. If we find something that changes the job, we stop and ask you first.
Is there a charge for the inspection? | No. The inspection and the quote are free, and there is no obligation to book.
How much does pest control for an office cost? | A 1,000 sq ft office usually costs ₹3,000 to ₹5,000 per treatment. A yearly contract is quoted after a survey.
Why is bed bug treatment more expensive than cockroach treatment? | It needs steam, more hours in each room and three follow-up visits timed to when the eggs hatch.
Do prices change in the monsoon? | The ranges here apply all year. Jobs can grow in the monsoon because pests spread faster, so an early booking often costs less.
Do societies get a lower price per flat? | Usually, because travel and set-up are shared. Send the number of flats and the pest, and we will quote for the building.`,
  '/locations.html': `
Which areas of Mumbai do you cover? | All of Mumbai from Colaba to Dahisar and Mulund, along with Thane, Navi Mumbai, Mira Road, Vasai and Virar.
Is there an extra charge for far suburbs? | It depends on the job and distance. The price we quote before the visit is complete, so there is no surprise at the door.
How do I find pest control near me? | Open your area on this page, or send your location on WhatsApp. We will confirm the next slot for your building.
Can I get a same-day visit in my area? | Usually, if you call before noon. Distance, traffic and heavy rain can move it to the next morning.
Where is your main office? | In Khetwadi, Girgaon, South Mumbai. We also have an address on Chandivali Farm Road in Powai.
Which pests are most common near the coast and creeks? | Mosquitoes, midges and sewer cockroaches. Damp sea air also makes old timber more open to termites.
Which areas have the most termite problems? | Homes with soil contact or old timber: row houses, bungalows, wadas and older low-rise buildings. High towers have fewer cases.
Do pests differ between old buildings and new towers? | Yes. Old buildings see termites, rats and shared-drain cockroaches. New towers see wood borer in fresh ply, pigeons and drain flies.
Do you serve Pune or Nashik? | Call us first for cities outside the Mumbai region. We will say plainly whether we can take the job.
Can a housing society book for all its flats? | Yes. Send the number of flats and wings, and we will prepare a schedule and a single quote.
My lane has no parking. Is that a problem? | No. The equipment can be carried by hand. A landmark and a phone number are more useful to the team.
My area is not on the list. What should I do? | Send your pin on WhatsApp. Many smaller localities are covered under the nearest large area.`,
  '/guides.html': `
Who writes these guides? | They are written by Herbal Pest Control Mumbai, from the questions customers ask us and the jobs we see.
Can I solve a pest problem myself? | Small ant trails, a few silverfish and drain flies, often yes. Termites, bed bugs and rats usually need professional work.
What are the signs that I should call a professional? | Mud tubes, bites that continue for a week, droppings that return after cleaning, or pests seen in daylight.
Which guide should I read before the rains? | Start with the monsoon checklist. It lists what to do in May, June to September and October.
How do I tell termites from ants with wings? | Termite wings are all the same length and the body has no narrow waist. Winged ants have a clear waist and two sizes of wing.
What is the most useful habit for a pest-free home? | Keep it dry. Fix leaks, wipe the sink at night and empty trays that collect water.
Are home remedies safe? | Not always. Kerosene, carbolic acid and naphthalene can harm people, and some essential oils are toxic to cats.
How do I read a pest control product label? | Look for the active ingredient, the registration number and the safety steps. Ask your technician to show it to you.
Can these guides replace an inspection? | No. They help you decide what to do first. An inspection finds the source, which is often in another place.
What should I photograph for identification? | The insect, its droppings or the damage, once from close up and once from a metre away, in daylight.
How often are the guides updated? | We revise them when advice or prices change. The date of the last update is shown at the top of each guide.
Can I share these guides with my housing society? | Yes. Share the link with your committee or residents' group. The monsoon checklist suits a notice board.`,
  '/about.html': `
How long has Herbal Pest Control Mumbai been working? | For more than 10 years, in the city's homes, shops, offices and housing societies.
Do you use only herbal products? | No. We use herbal treatment where it really works. Rats, wall termites and heavy infestations need traps, barriers or registered products, and we tell you so.
How do you choose which product to use? | By pest, place and who lives there. We begin with the gentlest option that can do the job and name it before we start.
Are your technicians trained? | Yes. Trained technicians in uniform carry out the work. You can ask them to explain each step.
What makes your inspection different? | We look for the cause, such as a leak, gap or open drain, and tell you even when the fix is one you can do yourself.
Why do you not promise 100% results? | Because no one can control a neighbour's drain or a new leak. We promise clear terms and tell you what to expect.
Which languages does your team speak? | English, Hindi and Marathi.
Where can I read customer reviews? | On our Google listing. We cannot edit those reviews, which is why we send you there.
Do you give written terms? | Yes. The price, the work and the re-treatment terms are written on your quote.
Do you work for large companies as well as families? | Yes. We treat single rooms, full societies, restaurants, offices and warehouses.
What do you do about bees and snakes? | We prefer moving bees where it is safe. Live snakes are for the Forest Department on 1926, and we help with prevention.
How do I give feedback or make a complaint? | Call +91 99200 59059 or email ${site.email} with your address and visit date, so we can look into it.`,
  '/contact.html': `
What is the phone number of Herbal Pest Control Mumbai? | Call +91 99200 59059 or +91 63903 27358. The first number is also on WhatsApp.
Are you open on Sundays and public holidays? | Our phones are open 24 hours, every day. Visit times on a holiday depend on the team available.
Can I send photos on WhatsApp? | Yes. Send them to +91 99200 59059 with your area and home size, and we can often give a price range at once.
What details should I keep ready when I call? | Your area, home size, the pest or signs, when you first saw them, and whether there are children, pets or anyone with asthma.
Can I visit the office without calling? | Please call first. The team is often out on jobs, and most questions can be answered by phone.
How soon will you call back after I fill in the form? | As soon as a team member is free. If it is urgent, calling is faster than the form.
Which email address should I use for a business enquiry? | Write to ${site.email} with the site address, floor area and working hours.
How do I reach the Girgaon office? | It is in 3rd Kumbharwada, Khetwadi, near Moti Talkies. Use the directions link on this page to open it in Google Maps.
Whom do I call about a visit already booked? | Call the same number and give your name, mobile number and area. That is enough to find your booking.
Can I speak to someone in Hindi or Marathi? | Yes. Our team speaks English, Hindi and Marathi.
Is there an emergency number for snakes? | Call the Maharashtra Forest Department helpline on 1926. For a bite, call 108 or go straight to a hospital.
Can I ask a question without booking? | Yes. Send a message or call. There is no charge for advice or a price range.`,
  '/appointment.html': `
How do I book pest control online? | Fill in your name and mobile number on this page and choose the problem. We call back to confirm the price range and time.
Do I pay when I book? | No. You pay after the service is completed, by cash, UPI, card or bank transfer.
Is my slot confirmed as soon as I send the form? | Not yet. It is confirmed on the call, when we agree the date, time and price range.
Can I choose an exact time? | Tell us your preferred time and we will offer the closest slot. Morning visits are the easiest to keep on time.
Can I book for my parents or a tenant? | Yes. Give us the name and number of the person who will be at home, and tell them what has been agreed.
How do I change or cancel a booking? | Call +91 99200 59059 as early as you can. That lets us give the slot to someone else.
Do I have to be at home during the visit? | An adult should be there at the start and end, to show the problem and go through the after-care.
What should I choose if I do not know the pest? | Leave it as "Not sure yet" and describe what you saw. You can also send us a photo on WhatsApp.
Should I clean before the appointment? | Do your normal cleaning the day before. After treatment, leave the edges of the floor alone for about a week.
What happens during the free inspection? | We check where you saw the pest and the usual hiding places, explain the cause and give you a price.
Can the inspection and treatment be on the same day? | Usually, for common jobs. Large termite, netting and society work is planned for another day.
What do you do with my phone number? | We use it only to handle your request. We do not sell your details.`,
  '/privacy-policy.html': `
What information does this website collect? | The details you type in the form: name, mobile number, area, pest problem and message. Google Analytics also collects visit data.
Why do you need my mobile number? | To call you back, agree a time and follow up on the service. We do not need it for you to read the site.
Do you sell or rent customer data? | No. We do not sell your details.
Does this website use cookies? | Yes, Google Analytics sets cookies to count visits. The site works normally if you block them.
How can I block analytics cookies? | Use your browser's privacy settings or private mode, or block third-party scripts. No page depends on them.
Does the contact page share my location with Google? | Only if you press the map button. Until then, the map is not loaded.
How do I ask for my data to be deleted? | Email ${site.email} or call us with the number you used. We may have to keep records needed for warranty or tax.
Can I see what you hold about me? | Yes. Ask by email or phone, and we will share it after checking that the number or email is yours.
How long do you keep an enquiry? | Only as long as it is needed for service, warranty, tax or legal reasons.
Are WhatsApp messages covered by this policy? | We use what you send only to help you. WhatsApp itself handles messages under its own privacy policy.
Do you store card or bank details from this website? | No. The website takes no payments and never asks for card or bank details.
Will I get marketing calls after I send the form? | We use your number to reply to your request and handle the service. Tell us if you do not want any further contact.`,
  '/terms-conditions.html': `
Are the prices on this website final? | No, they are ranges for planning. The price you pay is the one in the quote you accept.
When do I have to pay? | When the service is completed, unless your contract says otherwise.
Can the price change after I accept the quote? | Only if the job turns out to be different, and only after we ask you and you agree.
What does the re-treatment cover include? | The treated area and the pest named on your quote. Another pest or an untreated room is a new job.
What can affect my warranty? | New leaks, structural work or furniture brought in after treatment. Tell us about such changes early.
What are my responsibilities before the visit? | Follow the preparation steps, and tell us about pregnancy, infants, asthma, allergies and pets.
Do you guarantee that pests will never return? | No. New pests can come from outside at any time. The cover on your quote says what we do if they return.
Can I reschedule my visit? | Yes. Please call as early as you can so that another customer can use the slot.
Does the warranty pass to a new owner if I sell the flat? | Ask us to confirm this in writing for your address. Keep the original quote, because it holds the terms.
What happens if I cannot give access to a room? | We treat what we can reach and note what was left out. Cover applies only to the treated areas.
Is the advice in the guides a medical opinion? | No. For bites, allergies or illness, speak to a doctor. For animals, speak to a vet.
Which payment methods are accepted? | Cash, UPI, cards and bank transfer.`,
  '/cleaning-services-mumbai.html': `
How much does deep cleaning cost in Mumbai? | It depends on area, condition and the services you pick. Send photos and the home size for a quote before you book.
What is included in deep cleaning? | Degreasing, descaling, scrubbing of tiles and grout, and cleaning behind and under movable items. The exact list is agreed in the quote.
How long does full-home deep cleaning take? | A 1 or 2 BHK usually takes most of a day. A larger or long-closed home may need two.
How often should a home be deep cleaned? | Twice a year suits most Mumbai homes: once after the monsoon and once before the summer.
How long does a sofa take to dry after shampooing? | Usually four to eight hours with fans on, and longer on humid monsoon days.
Do you clean water tanks? | Yes, for homes and societies. Stored water has to be used or drained first, so plan the date with residents.
Can you clean a flat before we move in? | Yes. An empty flat is quicker to clean, and treating it for pests straight afterwards gives the best result.
Do you clean after renovation? | Yes. Paint spots, cement dust and adhesive need extra time, so we quote after a visit or clear photos.
Can offices be cleaned at night or on weekends? | Yes. We plan around your working hours. We need one contact person and access to water and power.
Does deep cleaning get rid of pests? | It removes food and some hiding places, but not nests or eggs in cracks. It makes treatment work better and last longer.`,
  '/guides/herbal-vs-chemical-pest-control.html': `
How long does herbal treatment last? | Usually days to a few weeks on open surfaces, because plant oils break down quickly. It needs repeating more often.
Which herbal ingredients work on insects? | Neem, pyrethrum, clove, lemongrass and citronella have a real effect. Pyrethrum knocks insects down, while the others mostly repel.
Is neem oil enough for cockroaches? | It may slow light activity. An established infestation needs gel bait and drain treatment.
Are herbal products safe for cats? | Not all. Tea tree, clove and citrus oils can poison cats. Tell us about cats before any treatment.
Are chemical pest control products legal in India? | Yes, if they are registered for that use by the Central Insecticides Board and Registration Committee.
Is boric acid a herbal product? | No, it is a mineral. It works on cockroaches and ants as a bait, but it must be kept away from children and pets.
Can herbal and conventional methods be used together? | Yes. For example, bait can clear a nest while a herbal product deters new trails. Do not spray over gel bait.
Why do some companies call everything herbal? | Because it sells. Ask for the product name and label. A company using a real product will show you.
Does herbal pest control cost more? | It can over a year, because it is repeated more often. For ants or silverfish the difference is small.
Which method is best for a home with a baby? | Gel, traps and sealing, because they keep product out of the air and off open surfaces. Keep the baby away until it is dry.`,
  '/guides/monsoon-pest-control-checklist.html': `
Why do pests increase in the monsoon? | Floods push rats and roaches out of drains, and damp helps insects breed and lay eggs. Your home is the dry place.
How do I stop dengue mosquitoes in the rains? | Empty and scrub every container once a week. Do not forget the fridge tray, AC tray and unused flush tanks.
What are the insects with wings around my light after rain? | They are often termite swarmers or flying ants. Switch the light off, and check nearby walls for mud tubes next day.
How do I keep cockroaches from coming up the drain? | Fit hinged covers, keep the water seal full, and pour hot water with a little soap down the floor trap each week.
What should a housing society do before June? | Clear terraces, gutters and lift pits, mesh the ducts, trim branches and fix a weekly check with one named person.
How do I keep clothes and books safe from damp? | Air cupboards on dry days, leave a gap from outer walls and use silica gel in closed boxes.
Is it safe to walk in floodwater? | Avoid it. If you must, wear boots and cover cuts. See a doctor early if you get fever in the following two weeks.
Do I need mosquito nets as well as treatment? | Yes, for children and anyone who sleeps in the day. A net protects you when treatment and weather do not.
How do I dry a damp wall before pest control? | Find and fix the leak, move furniture away and run a fan. Treatment on wet plaster washes out.
What should I do after the monsoon ends? | Check wood for fresh powder and mud tubes, wash curtains, clean the loft and book one general treatment in October.`,
  '/guides/termite-or-wood-borer.html': `
What does termite damage look like inside wood? | Rough, hollow layers that follow the grain, with soil packed in. Borer tunnels are round and hold dry powder.
What colour is wood borer powder? | Usually cream to light brown, like the wood it came from. It feels like flour or fine sand.
Do termites leave holes in furniture? | Rarely visible ones. They stay inside and leave a thin skin of wood or laminate, which breaks when you press it.
Which is worse, termites or wood borer? | Termites, for most homes. They spread through walls to several rooms, while borers stay in the wood they are in.
Can wood borer spread to doors and beams? | Yes, if the wood is bare and suitable. Polished or painted faces are at much lower risk.
How do I know if old borer holes are still active? | Clean the holes, put dark paper below and wait a few days. Fresh powder means active larvae.
What do termite droppings look like? | The common Mumbai termites use theirs to build mud tubes, so you see mud and not pellets. Dry pellets suggest a different, drywood kind.
Can I throw away the damaged piece and be safe? | For borer, perhaps, if nothing else shows holes. For termites, no, because the colony is in the wall or soil.
Does termite treatment also kill wood borer? | Not fully. A wall barrier does not reach borer larvae, which need oil injected into their holes.
What does it cost to treat one piece of furniture? | About ₹500 to ₹1,500 for termites and ₹800 to ₹1,500 for wood borer, depending on size.`,
  '/guides/check-for-bed-bugs-after-travel.html': `
Will a normal cold wash kill bed bugs in clothes? | Not reliably. Heat is what kills them, so use the hottest wash the fabric allows. A dryer on high heat works as well.
What should I do with clothes that cannot be washed hot? | Seal them in a bag and have them dry-cleaned, telling the cleaner why. Small items can be frozen at -18°C for at least three days.
Does leaving a suitcase in the sun kill bed bugs? | Do not depend on it. January sun in Mumbai rarely makes the inside hot enough, and bugs move to the shaded side. Vacuuming and inspection come first.
Are bed bugs common on Indian trains? | They can be found in any place where many people sleep, including sleeper and AC coaches. Keep bags zipped and check your clothes when you get home.
Can bed bugs travel on the clothes I am wearing? | It is possible, but they prefer bags and bedding that stay still. Change when you reach home and put the travel clothes in the wash.
I found one bed bug. Does that mean there are more? | Not always, but assume so until you have checked. Look at the whole bed, the sofa and the suitcase, and repeat the check each week.
Should I tell the hotel if I find bed bugs? | Yes. Send them a photo, the room number and your dates. It helps them treat the room and protects the next guest.
Do children need any special care if they have been bitten? | Keep nails short and wash the bites with soap and water. See a doctor if the skin becomes hot, swollen or infected.
Should I treat my home as a precaution after every trip? | No. Checks and hot washing are enough if there are no signs. Pay for treatment only when a bug, eggs or droppings have been found.
Can you confirm a bed bug from a photo? | Usually, if it is sharp and close. Place a coin beside the insect and send the photo on WhatsApp with a note of where you found it.`,
  '/guides/prepare-home-for-pest-control.html': `
Do I need to empty kitchen cabinets? | For gel treatment, only the one under the sink. For grain pests, take out every food container.
Should I cover the fish tank? | Yes. Cover it and switch off the air pump during the work, and switch it on again once the room has been aired.
Where should pets stay during treatment? | In another room or outside the home until surfaces are dry. Birds need the most distance, so tell us about them early.
Should I wash bedsheets before or after a bed bug visit? | Before, in hot water, and keep them in a sealed bag. Wash them again before each follow-up.
Do I need to move heavy furniture? | No. Move light items about a foot from the wall and leave the heavy ones. Our team will tell you if more is needed.
Can I be at home if I am pregnant? | Ask your doctor first. If you can, stay elsewhere until the rooms are dry and aired, and tell us when you book.
How long should windows stay open afterwards? | About half an hour is enough in most rooms. Keep mesh closed at dusk so mosquitoes do not come in.
Is it normal to see dead insects after treatment? | Yes, for several days. Sweep them up with a dry broom and do not wash the floor edges.
When should I call back if pests are still there? | Allow two weeks for cockroaches and ants. If you still see many after that, call with photos and the place you saw them.
What should I ask before the technician leaves? | Which product was used, where it was placed, what not to clean, and the date of the next visit.`,
  '/hi/': `
पेस्ट कंट्रोल में कितना समय लगता है? | ज़्यादातर फ्लैट में एक से दो घंटे लगते हैं। दीमक, खटमल या बड़े घर के काम में ज़्यादा समय लग सकता है।
क्या पेस्ट कंट्रोल बच्चों के लिए सुरक्षित है? | दवा दरारों और कोनों में लगाई जाती है। फिर भी सतह सूखने तक बच्चों और पालतू जानवरों को उस कमरे से दूर रखें।
कॉकरोच दोबारा आ जाएँ तो क्या होगा? | अगर 30 दिन के अंदर कॉकरोच लौटते हैं, तो हम दोबारा मुफ़्त इलाज करते हैं।
खटमल का इलाज कितनी बार करना पड़ता है? | पहले इलाज के बाद तीन बार टीम फिर आती है, लगभग 7, 15 और 30 दिन पर। अंडों से निकले खटमल इसी से खत्म होते हैं।
पेस्ट कंट्रोल से पहले क्या तैयारी करें? | सिंक के नीचे की जगह खाली करें, खाना ढक दें और हल्का सामान दीवार से थोड़ा दूर कर दें।
पेस्ट कंट्रोल के बाद पोछा कब लगाएँ? | कमरे के बीच में अगले दिन लगा सकते हैं। दीवार के किनारों पर लगभग एक हफ्ते तक पोछा न लगाएँ।
पैसे कब और कैसे देने होते हैं? | काम पूरा होने के बाद। नकद, UPI, कार्ड या बैंक ट्रांसफर से दे सकते हैं।
आप मुंबई में कहाँ-कहाँ सर्विस देते हैं? | कोलाबा से दहिसर और मुलुंड तक, और ठाणे, नवी मुंबई, मीरा रोड, वसई और विरार में भी।`,
  '/mr/': `
पेस्ट कंट्रोलला किती वेळ लागतो? | बहुतेक फ्लॅटमध्ये एक ते दोन तास लागतात. वाळवी, ढेकूण किंवा मोठ्या घराच्या कामाला जास्त वेळ लागू शकतो.
पेस्ट कंट्रोल मुलांसाठी सुरक्षित आहे का? | औषध फटी आणि कोपऱ्यांमध्ये लावले जाते. तरीही पृष्ठभाग सुकेपर्यंत मुले आणि पाळीव प्राणी त्या खोलीपासून दूर ठेवा.
झुरळे परत आली तर काय होईल? | 30 दिवसांच्या आत झुरळे परत आली, तर आम्ही पुन्हा मोफत उपचार करतो.
ढेकणांच्या उपचारासाठी किती वेळा यावे लागते? | पहिल्या उपचारानंतर टीम तीन वेळा पुन्हा येते, साधारण 7, 15 आणि 30 दिवसांनी. अंड्यांतून निघालेले ढेकूण त्यामुळे नष्ट होतात.
पेस्ट कंट्रोलपूर्वी काय तयारी करावी? | सिंकखालची जागा रिकामी करा, अन्न झाकून ठेवा आणि हलके सामान भिंतीपासून थोडे दूर करा.
पेस्ट कंट्रोलनंतर फरशी कधी पुसावी? | खोलीच्या मध्यभागी दुसऱ्या दिवशी पुसू शकता. भिंतीलगतच्या कडा साधारण एक आठवडा पुसू नका.
पैसे कधी आणि कसे द्यायचे? | काम पूर्ण झाल्यावर. रोख, UPI, कार्ड किंवा बँक ट्रान्सफरने देऊ शकता.
तुम्ही मुंबईत कुठे सेवा देता? | कुलाब्यापासून दहिसर आणि मुलुंडपर्यंत, तसेच ठाणे, नवी मुंबई, मीरा रोड, वसई आणि विरार येथे.`,
}).map(([path, text]) => [path, parse(text)]));
