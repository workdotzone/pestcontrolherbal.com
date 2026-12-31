// Extra questions for each service page, one per line: Question? | Answer
// src/faqs.js adds the cost and preparation questions from services.js, to make 12 per page.
export const parse = (text) => text.trim().split('\n').map((line) => line.split(' | '));

export const serviceFaqs = Object.fromEntries(Object.entries({
  'cockroach-control': `
How long does cockroach treatment take to work? | Expect far fewer cockroaches within two days and full control in one to two weeks. Egg cases protect the young inside, so the last ones die only after they hatch and feed.
Is there a warranty on cockroach treatment? | If cockroaches return within 30 days, we re-treat free. Follow-up visits are also part of the price: two for a 1 BHK and three for a 2 or 3 BHK.
Is gel better than spray for cockroaches? | For the small kitchen cockroach, yes. Gel is eaten in the hiding place and passed on to others. A spray kills the few you can see and can scatter the rest into new gaps.
Does cockroach gel smell? | Hardly at all. It goes in small dots inside hinges and cracks, so there is no fog and no strong odour in the kitchen.
Can cockroaches make my family ill? | They can carry bacteria such as Salmonella from drains to food surfaces, and their droppings and shed skins can trigger asthma. Children with asthma are affected most.
Where do cockroaches hide in a Mumbai kitchen? | Look in cabinet hinges, the fridge motor, the mixer base, the gap behind the gas hob and the sink cabinet. They like tight, warm places near water.
What attracts cockroaches to a clean home? | Water matters as much as food. A dripping tap, a wet sink at night, cardboard cartons and open floor traps are enough, even in a kitchen that is wiped every day.`,
  'termites-control': `
How long does termite treatment take? | A 1 BHK usually takes a few hours, depending on how many walls and frames are affected. Drilling, injecting and sealing are done in the same visit.
What does the 5-year termite warranty cover? | It includes an inspection every year and free re-treatment if termites return to the treated area in that time. The terms are written on your quote.
Can termites reach a flat on a high floor? | Yes. They climb through expansion joints, plumbing shafts and damp walls. A high floor lowers the chance but does not rule it out.
What do winged insects after the first rain mean? | They may be termite swarmers looking for a new nest. If you find a pile of equal-sized wings on the sill, collect a few and send us a photo.
Is pre-construction termite treatment worth it? | Yes. Treating soil before the slab is laid costs ₹15 to ₹25 per sq ft and protects from below. Doing the same after the floor is finished means drilling.
Can I treat termites myself with a shop spray? | A spray kills only the workers it touches. The colony, often in soil or inside a wall, carries on and may come out somewhere you do not see.
Do termites eat plywood and laminate furniture? | They eat the wood inside and often leave the laminate skin whole. Tap wardrobe backs and lofts: a papery, hollow sound is a warning.`,
  'bed-bug-control': `
How many visits does bed bug treatment need? | Usually four: the main treatment and follow-ups at about 7, 15 and 30 days. Eggs hatch in one to two weeks, so the later visits matter as much as the first.
Is there a warranty on bed bug treatment? | Three follow-up visits are included in the price. Ask for the cover beyond the last visit to be written on your quote.
How do I know if bites are from bed bugs or mosquitoes? | Bed bug bites often appear in a line on skin that was uncovered during sleep. Bites alone prove nothing, so look for rust-coloured spots on the mattress piping.
Do bed bugs spread disease? | They are not known to pass disease to people through bites. The harm is itching, broken sleep, stress and skin infection from scratching.
Can sunlight kill bed bugs in a mattress? | Not reliably. The surface gets hot, but bugs move to the cool side or deep into the seams. Strong sun does help for sheets and thin covers.
Can I bring bed bugs home from a train or hotel? | Yes, luggage is their usual route. Keep bags off the bed, check mattress seams on arrival, and wash travel clothes in hot water when you return. See our <a href="/guides/check-for-bed-bugs-after-travel.html">check after travel</a>.
Should the whole flat be treated for bed bugs? | At least every sleeping and sitting place should be inspected. Bugs spread to sofas and the next bedroom early, and one missed spot can restart the problem.`,
  'rodent-control': `
How long does it take to get rid of rats? | A moderate infestation takes two to four weeks with two or three follow-up visits. It ends only when the entry gaps are closed.
Do you offer a warranty on rat control? | Two or three monitoring visits are part of a standard job. Rats can enter through any new gap, so longer cover depends on sealing and is written on your quote.
Are glue boards a good way to catch rats? | They are cruel, and large rats often pull free. Snap traps and closed box traps on active runs work better and are easier to check.
What diseases do rats spread in Mumbai? | Leptospirosis is the main worry in the monsoon. It spreads when rat urine in water touches broken skin. See a doctor early if you get fever after wading.
Can rats damage wiring and cars? | Yes. Their teeth keep growing, so they gnaw cables, pipes and car wiring. Parked cars that are not used for weeks are a common target.
How do I know if I have a rat or a mouse? | Rat droppings are about the size of a raisin and mouse droppings are closer to a rice grain. Rats gnaw large rough holes, while mice need a gap of only about 6 mm.
Do ultrasonic rat repellers work? | There is little evidence that they do for long. Rats get used to the sound. Money spent on mesh and sealing gives a better result.`,
  'mosquito-control': `
Is fogging safe for people at home? | Stay out of the area until the fog has cleared, and cover food and fish tanks. People with asthma, infants and birds need extra care, so tell us before we start.
What does a mosquito control contract include? | The visit schedule, the areas covered and the work done on each visit are written into the package. Monthly packages cost ₹4,000 to ₹6,000.
How do I stop dengue mosquitoes from breeding at home? | Empty plant trays, fridge trays, buckets and AC trays once a week and scrub the sides. Eggs stick to the wall of the container, so tipping the water out is not enough.
What time of day do mosquitoes bite? | The dengue mosquito bites by day, mostly in the morning and late afternoon. The malaria mosquito bites at night, so you may need protection at both times.
Do citronella and lemongrass keep mosquitoes away? | They help for a short time, usually an hour or two. They suit an evening on the balcony but do not replace mesh, nets and removing water.
Can you treat an overhead water tank? | The best step is a tight lid and mesh on the overflow pipe. If larvae are present we use only a larvicide that suits that water, or advise cleaning the tank.
Is one treatment enough for mosquitoes? | It gives short relief. Mosquitoes breed again within about a week, so homes near standing water do better with a package and a weekly check.`,
  'ant-control': `
How long does ant treatment take to work? | Bait usually needs 5 to 14 days, because workers have to carry it to the queen. You may see more ants around the bait at first. Leave them alone.
Is there free re-treatment for ants? | The re-treatment window for your home is written on the quote. If the trail returns within it, call us and we will come back.
How do I get rid of ants naturally? | Wipe the trail with soapy water or vinegar, seal sugar and ghee, and close the gap they use. This works for a stray trail but rarely removes a nest behind tiles.
Do carpenter ants damage furniture? | They do not eat wood. They tunnel into damp wood to nest, which weakens frames over time. Finding them usually means there is a leak to fix.
Why do ants appear before the rain? | Rising water in the soil floods their nests, so colonies move to drier places. Your wall or skirting is often the nearest one.
Is ant bait safe around children and pets? | Bait is placed in small amounts inside cracks or along the trail, out of reach. Tell us about toddlers and pets so we can choose the spots with you.
Should I kill the ants I see before you come? | Please do not. A live trail leads us to the entry point and the nest. Take a photo or a short video if the trail comes and goes.`,
  'bird-netting': `
How long does a pigeon net last? | It depends on the material, sun and tension. A UV-treated net fixed tight on all sides lasts for years, while a loose one sags and tears much sooner.
Is there a warranty on bird nets? | Yes, on the material. The period depends on the net you choose and is written on your quote.
How long does balcony netting take? | A normal balcony takes a few hours, including cleaning. Large areas, ducts and outside work take longer because of access.
Do I need society permission for a balcony net? | Many societies have rules on net colour and fixing. Ask your managing committee first. We can work to the pattern they approve.
Are pigeon droppings harmful? | Dried droppings and feather dust can cause breathing trouble, and long exposure can lead to a serious lung condition. Dampen them before cleaning, and wear a mask.
Does netting hurt birds? | A net fixed tight does not. Birds get caught in loose or torn nets, so good tension and quick repair protect them as well as your balcony.
Can a net be fixed without drilling? | Sometimes, if there is a strong railing or frame on every side. Hooks fixed in the wall usually give a tighter and longer-lasting result.`,
  'wood-borer-control': `
How many wood borer treatments are needed? | Often two. The first reaches active tunnels, and a recheck some weeks later catches larvae that were deep in the wood.
Is there a warranty on wood borer treatment? | The recheck date and the re-treatment window are written on your quote. Mark the old holes so any new one is easy to prove.
Why does new furniture have wood borer? | Eggs or larvae were already in the ply or rubberwood when it was made. The powder shows up months later, often in the first humid season.
Is wood borer powder harmful? | It is fine wood dust and droppings. It is not poisonous, but it can irritate the nose and eyes. Sweep it up before you ask us to check for fresh powder.
Can wood borer damage a whole kitchen cabinet? | Yes, if it is left for years. The ply core turns to powder while the laminate still looks new. Weak hinges and sagging shelves are late signs.
Does polish or paint stop wood borer? | It stops new eggs being laid on that surface, but larvae already inside go on feeding. Treat first, wait for the recheck, and then polish.
Can treated furniture be used the same day? | Usually after the oil has soaked in and the surface is dry. Keep clothes and food out of treated cupboards until your technician says they can go back.`,
  'spiders-control': `
How long does spider treatment last? | Webs stay away for weeks to months, depending on how many insects reach the room. Homes with bright outdoor lights usually need attention sooner.
Is there re-treatment cover for spiders? | The re-treatment window is written on your quote. It covers new webs in the rooms we treated.
What is the big flat spider on my wall? | Most likely a huntsman. It looks alarming but avoids people and eats cockroaches. Cover it with a box, slide a card underneath and put it outside.
Do spiders mean my house is dirty? | No. They mean there is food for them, such as mosquitoes, flies or small roaches. Fewer insects will always mean fewer spiders.
Which natural remedies keep spiders away? | Peppermint or lemongrass oil on a cloth may put them off for a day or two. Removing webs and egg sacs every week works far better.
How do I clear spiders from a society parking level? | Brush the ceiling and pipes, remove egg sacs, and change white lights to warm yellow. We can add this work to a society contract.
Why do spiders come back to the same corner? | That corner gives them shelter and passing insects. Look for a light, a vent or a gap close by, because that is what needs fixing.
Are there dangerous spiders in Mumbai? | Very few can harm a person. Tarantulas are sometimes seen near forested hills. Do not handle one, and get medical help if a bite swells badly.`,
  'fly-control': `
How long does fly control take to work? | Adult flies drop within a day or two of baiting and trapping. Lasting control follows in one to two weeks, once the breeding spot has been cleaned.
What does a fly contract for a restaurant include? | Scheduled visits, treatment of breeding points, and checks on traps and glue boards. The visit dates are given to you in writing.
How often should UV trap glue boards be changed? | About once a month, or sooner if they fill up. The tube also weakens over time and usually needs replacing once a year.
What diseases do flies spread? | They carry germs that cause diarrhoea, food poisoning and typhoid from waste to food. Covering food and bins breaks that link.
Which plants or oils repel flies? | Basil, clove and lemongrass deter flies for a short time in a small space. They will not solve a problem that starts in a bin or drain.
Why do flies increase in mango season and the monsoon? | Peels and wet waste rot faster in warm, humid weather, and flies can complete a generation in about a week.
Do you treat garbage rooms in housing societies? | Yes. We treat the room, chute base and bins, and advise on washing and closing them. This works best before the evening collection.
Are electric fly killers safe near food? | Grid types can scatter insect parts, so keep them away from food. Glue-board units are the better choice for kitchens and counters.`,
  'commercial-pest-control': `
What is included in a commercial pest control AMC? | Scheduled visits, treatment by zone, checks on traps and bait stations, and a service record. Emergency call-outs between visits are defined in the contract.
Will pest control disturb our working day? | It should not. Gel and trap work can go on beside staff, and anything that needs an empty area is planned after hours or on a weekly off.
Can you help us prepare for an FSSAI inspection? | We provide pest treatment and visit records, and point out gaps such as open drains or missing mesh. Your hygiene practices and licence remain your responsibility.
Which businesses do you work with? | Offices, restaurants, cafés, shops, hotels, lodges, clinics, warehouses, factories and housing societies. Each gets a plan based on a site survey.
How is a warehouse pest control quote prepared? | We look at floor area, dock doors, type of stock, night working and current pest activity. Prices start at ₹10,000.
Can one contract cover several branches? | Yes. Share the addresses and working hours, and we will quote each site and set one schedule and one contact person.
What should we do when a customer reports a pest? | Note the place and time, take a photo, clean the spot and call us. The exact location helps us find the source and not just the insect.`,
  'residential-pest-control': `
What is included in general home pest control? | Cockroaches, ants, spiders and other crawling insects in all rooms. Termites, bed bugs, rats and mosquitoes need different work and are quoted separately.
How long does home pest control take? | One to two hours for most flats. A 3 BHK or a home with heavy cockroach activity can take longer.
Is an annual home package better than single visits? | If you would book three or more visits a year, usually yes. Annual packages cost ₹8,000 to ₹20,000 depending on home size and the pests covered.
How long does one home treatment last? | About three months in most flats. Open drains, leaks or a building with untreated shafts can shorten that.
Can I clean the house after pest control? | Yes, but mop only the middle of each room for about a week. The edges hold the treatment, and washing them ends its effect early.
Is home pest control safe for a newborn? | Keep a newborn out of treated rooms until they are dry and well aired, and speak to your doctor first. Tell us, so we can use gel and plan room by room.
Can a tenant book pest control without the owner? | For routine visits, yes. For drilling, termite work or netting, ask the owner first because walls and frames are involved.`,
  'rat-guard': `
What is a rat guard? | It is a metal cone or disc fixed around a pipe or cable. A rat climbing up meets a smooth edge it cannot grip or get past.
Is there a warranty on rat guards? | One- and two-year extended warranties are available. Annual maintenance costs ₹3,000 and covers a check for rust and loose fittings.
How long does rat guard installation take? | An apartment often takes part of a day. Whole-building work depends on the number of pipes and on scaffold or rope access.
Which metal is best for rat guards near the sea? | Stainless steel or aluminium. Plain iron rusts quickly in salt air and leaves a rough edge that rats can climb.
Will rat guards block my drain pipes? | No. They fit around the outside of the pipe and do not touch the flow or the joints.
Can rats enter through the toilet? | It is rare, but rats can swim through drains. A sound trap, a closed lid and a non-return flap on the building line reduce the risk.
Which gaps should be sealed along with the guards? | Pipe entries, AC holes, exhaust vents, cable ducts and the space under shutters. Any gap wider than a thumb is worth closing.
Do rat guards also stop cats, snakes and lizards? | They put off most climbing animals on that pipe. Lizards can still walk on walls, so window tracks need their own seal.`,
  'lizard-control': `
How long does lizard control last? | The repellent fades in a few weeks. The result holds much longer if gaps are sealed and lights near windows stop drawing insects.
Is there a plan for repeat lizard visits? | Yes. Three- and six-month plans can be added to the first visit. They suit ground-floor homes and homes beside trees.
What attracts lizards into the house? | Insects around lights, warmth and water. A tube light beside an open window is the most common feeding place.
How do I remove a lizard without killing it? | Dim the room, open one window and guide it out with a long broom. You can also trap it under a box and slide a card beneath.
Do peacock feathers or coffee powder repel lizards? | There is no good evidence for either. Closing gaps and cutting down insects are what make a difference.
What if a lizard falls into food? | Throw the food away and wash the vessel with hot water and soap. If someone has eaten it and feels unwell, see a doctor.
Why does a lizard drop its tail? | It is a defence. The tail wriggles to distract a predator while the lizard escapes, and a new one grows back.
Do you kill lizards? | Our aim is to remove them by hand and keep them out. They eat mosquitoes and roaches, so we do not treat them as an enemy.`,
  'silverfish-control': `
How long does silverfish treatment take to work? | Numbers fall within one to two weeks. Eggs can take several weeks to hatch, so an occasional one after that is normal.
Is there a longer plan for silverfish? | Yes. A six-month extended plan with two extra treatments is available, and annual maintenance costs ₹4,000.
Why are there silverfish in my bathroom? | They need moisture and feed on soap scum, dust and paper. A leak behind the tiles or poor airflow keeps them there.
How do I keep silverfish away from books? | Leave space behind shelves, dust every month and keep humidity down. Clove or cedar in the shelf helps clean books stay clean.
Do silverfish mean there is a leak? | Often. Many in one spot point to a damp wall or a slow pipe leak. Fix that first, or treatment will not hold.
Will silverfish damage clothes? | Yes, mainly starched cotton, linen, silk and rayon. Store clothes washed, dry and without starch.
Are silverfish and firebrats the same? | They are close relatives. Firebrats are mottled brown and like heat, so you find them near ovens and boilers. The treatment is similar.
Do silverfish come in through drains? | They usually come in with cartons, books and packets, or through wall cracks. They gather near drains because the air is humid there.`,
  'snake-control': `
How long will a rescuer take to arrive? | It depends on your location and who is on duty. Call 1926 straight away, keep watching from a safe distance and tell the rescuer if the snake moves.
What are the most dangerous snakes near Mumbai? | The spectacled cobra, common krait, Russell's viper and saw-scaled viper. Do not try to identify a snake by getting closer.
How can a society reduce snake visits? | Control rats, cover drains, close gaps under gates, cut grass short and remove rubble. Brief the guards on whom to call.
Does carbolic acid or phenyl keep snakes away? | There is no reliable proof, and carbolic acid burns skin and lungs. Clearing hiding places and rats is safer and works better.
What should I do if the snake is inside a room? | Take everyone out, close the door and push a wet towel into the gap below it. Then call 1926 and do not go back in to check.
Are rat snakes dangerous? | They have no venom, but they are fast and can bite if cornered. They are often mistaken for cobras, so leave the decision to a rescuer.
Do you catch snakes yourselves? | Rescue and release must follow Forest Department rules, so call 1926 first. We help with rodent control, sealing and advice for staff.
Which month do snakes enter homes most? | Sightings rise from June to September, when burrows flood. Winter mornings can also bring snakes out to warm themselves.`,
  'wasp-bee-control': `
How long does hive removal take? | Most nests take one to two hours at dusk. High ledges and large combs take longer because of the access needed.
Can you remove a hive from a high-rise? | Yes, if it can be reached safely. Work that needs rope access is quoted after inspection and needs society permission.
Can bees be relocated instead of killed? | Often, if the colony can be reached and handled safely. Tell us it is a bee colony when you call, so we can plan for that first.
How do I tell a bee from a wasp? | Bees are hairy and rounder. Wasps are smooth with a narrow waist. A clear photo with zoom is enough for us to tell.
Is a mud nest on my window dangerous? | Mud wasps live alone and rarely sting. The nest can usually be scraped off when it is empty. Paper-like nests with many wasps are different.
What is the treatment for a bee sting? | Scrape the sting out quickly, wash the area and use a cold pack. Go to hospital at once for swelling of the face, dizziness or trouble breathing.
Should I report a hive to my society? | Yes. The lobby, terrace and nearby windows may need to be closed during removal, and residents with allergies should know.
When do bees build hives in Mumbai? | Swarms are most often seen in the flowering months from about November to May. A resting swarm may leave on its own within two days.`,
  'moth-control': `
How long does moth treatment take? | The visit takes one to two hours. It can take four to six weeks for the last larvae to develop, so traps stay in place to watch for them.
Is there re-treatment cover for moths? | The re-treatment window is written on your quote. It depends on the source being removed, such as an infested packet or shawl.
What are the small moths in my kitchen? | Usually Indian meal moths. They come in with rice, rava, nuts or bird seed. Check every open packet and look for webbing.
What are the grey cases stuck to my wall? | They are plaster bagworms, the larvae of a small moth. They feed on dust, lint and cobwebs. Vacuum them and lower the damp.
How do I store silk saris and woollens? | Wash or dry-clean them first, because larvae prefer cloth with sweat and food marks. Then keep them in sealed bags and air them twice a year.
Do adult moths eat clothes? | No, only the larvae do. The adults you see flying are mostly males, so killing them does not stop the damage.
Can freezing clothes kill moth larvae? | Yes. Seal the garment in a bag and freeze it for at least three days, let it warm up, then repeat. This suits woollens and small items.
Do pheromone traps remove all moths? | They catch males and show whether moths are still there. They do not clear larvae, so use them with cleaning and treatment.`,
  'flea-control': `
How long does it take to clear fleas? | About three to four weeks in most homes. Pupae are protected inside cocoons and keep hatching for a while after treatment.
Is the second flea visit included? | It is agreed when you book, usually for about two weeks later. That timing catches fleas that hatched after the first round.
How do I check whether bites are from fleas? | Walk around in white socks for a few minutes. Fleas show up as tiny dark specks that jump. Bites are mostly below the knee.
Should I vacuum after flea treatment? | Vacuum before the visit. After it, wait as long as your technician advises, then vacuum daily, because the vibration makes pupae hatch.
Can fleas live in a car? | Yes, if your pet travels in it. Vacuum the seats and mats and wash the pet blanket on the day the home is treated.
Do indoor cats get fleas? | Yes. Fleas come in on shoes, visiting pets, rats and stray cats near a window. Ask your vet about regular prevention.
Can fleas make people ill? | Bites itch and can get infected. Rat fleas can carry murine typhus, so clearing rats matters when there is no pet at home.
Do salt or baking soda kill fleas? | They may dry out a few larvae, but not eggs or pupae. Vacuuming and hot washing do much more.`,
  'tick-control': `
How many visits does tick control need? | At least two. Eggs survive the first round and hatch in the following weeks, so the repeat visit is planned when you book.
How long until ticks are gone? | Usually four to eight weeks with vet treatment for the dog and repeat visits at home. A gap in either lets the cycle start again.
Why are ticks climbing my walls? | After feeding they drop off the dog and climb to find a crack to moult or lay eggs. That is why we treat well above the skirting.
Can ticks live in a home without a dog? | They can survive for months without a meal. A flat where the last tenant had a dog may still have ticks in cracks.
Which months are worst for ticks in Mumbai? | They are active all year and rise with the warmth and humidity around the first rains. Keep the dog's prevention going in every month.
Can you treat a kennel or pet boarding centre? | Yes. Dogs must be moved out until surfaces are dry, and every kennel should be treated on the same day.
What are signs of tick fever in dogs? | Fever, tiredness, loss of appetite, pale gums or nosebleeds. Take the dog to a vet the same day, because early treatment matters.
Is it safe to crush a tick with my fingers? | No, its fluid may carry infection. Drop it in soapy water or spirit, close the lid and wash your hands.`,
  'millipede-centipede-control': `
How long does the treatment last? | Through most of a wet season if the soil is kept away from the wall and drains are covered. A blocked gutter can bring them back in days.
Is there re-treatment cover for millipedes? | The re-treatment window is written on your quote. It works best when the drying and sealing steps have been done too.
What is the difference between a millipede and a centipede? | Millipedes are slow, round and curl up. Centipedes are flat, fast and can bite. Millipedes eat dead leaves and centipedes hunt insects.
Are millipedes harmful to children or pets? | They do not bite, but their fluid can sting eyes and skin. Wash with soap and water, and stop pets from chewing them.
How do I remove millipedes from the floor? | Sweep them into a pan and put them outside, away from the wall. Do not crush them, because the fluid stains and smells.
Why are there centipedes in my bathroom? | They come up through floor traps or gaps around pipes, following damp and cockroaches. A hinged drain cover stops most of them.
Do they come from potted plants? | Often. Wet soil and leaf litter in planters suit millipedes. Let the soil dry between watering and raise pots off the floor.
Can salt or lime keep them out? | A dry line of lime at a doorstep may slow them for a day, but rain and mopping remove it. A door sweep is a better barrier.`,
  'drain-fly-control': `
How long before drain flies disappear? | About two to three weeks. Adults already flying live for up to two weeks or so, while cleaning stops new ones from hatching.
What if one drain stays active after treatment? | We recheck it within the agreed window. A drain that stays active often has a cracked joint or leak behind the tiles.
How do I find which drain the flies come from? | Place tape sticky side down over part of each drain overnight. The drain with flies on the tape is the source.
Will bleach or acid kill drain flies? | It runs past the slime they live in, so larvae survive. Acid can also damage pipes and is dangerous if mixed with other cleaners.
Are drain flies the same as fruit flies? | No. Drain flies are grey, fuzzy and moth-like and rest on bathroom walls. Fruit flies are tan with red eyes and hover near fruit.
Why do they appear after I return from a holiday? | The water seal in an unused floor trap dries out, and flies breed in the pipe. Pour a mug of water into each drain before you travel.
Can drain flies come from the neighbour's bathroom? | Yes, if you share a stack or there is a leak between floors. If your own drains test clear, the building line should be checked.
Do you treat drain flies in gyms and hotels? | Yes. Showers, pantry sinks and AC drain lines are the usual sources, and we can add them to a commercial contract.`,
  'stored-product-pests': `
How long does it take to clear grain pests? | A home kitchen is usually clear in two to four weeks once the infested packet is out. Shops with old stock take longer.
Do warehouses get regular monitoring? | Yes. Warehouses and food units are covered under a monitoring contract, with traps checked on each visit.
How do weevils get into sealed packets? | Eggs may already be inside the grain when it is packed. Some beetles can also chew through plastic and paper.
Do neem or bay leaves keep weevils out of rice? | They help a little in clean, dry rice. They will not clear weevils that are already there.
Does freezing atta kill insects? | Yes. Four days or longer in the freezer kills eggs and larvae. Let the packet return to room temperature before opening it, so it does not get damp.
Which foods get infested first? | Atta, rava, rice, dal, dry fruit, spices, chocolate and pet food. Check the packets at the back of the shelf first.
Can a kirana shop be treated while open? | Inspection and trapping can. Cleaning and crack treatment are done after closing, with stock moved away from the shelves.
Do you fumigate grain? | Fumigation uses restricted gases and needs licensed operators. If your stock needs it, we will say so and not attempt it in a home or shop.`,
  'fabric-pests-control': `
How long does carpet beetle treatment take to work? | Larvae grow slowly, so expect a few weeks. Weekly vacuuming under furniture speeds it up more than extra product.
Is there re-treatment cover for fabric pests? | The re-treatment window is written on your quote. Items that were not cleaned can bring the problem back, so we list them for you.
What do carpet beetle larvae look like? | They are 4 to 5 mm long, brown, striped and covered in bristles. You usually find their empty skins before you see a live one.
Do carpet beetles eat cotton? | They prefer wool, silk, leather and feathers. Cotton is usually safe unless it is stained with food or sweat.
Where do carpet beetles come from? | Adults fly in from flowers and balconies. Bird nests, dead insects in light fittings and old woollen rugs are typical breeding spots.
Can you save a silk sari with holes? | Treatment stops further damage but cannot mend cloth. Have it cleaned first, then take it to a darner if it is worth repairing.
How should rugs be stored? | Clean and dry them fully, roll them with the pile inwards, wrap them in breathable cloth and unroll them for a check every few months.
Can you treat costume stores and tailoring units? | Yes. We inspect racks, lint and offcuts, and treat the edges and joints. Stock is cleaned or heat-treated, not sprayed.`,
}).map(([slug, text]) => [slug, parse(text)]));
