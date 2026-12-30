// Six local questions per area, one per line: Question? | Answer
// src/faqs.js adds the area's own question, its prices, its coverage and three questions
// about its common pests, to make 12 per page. Keep these true for this area only.
import { parse } from './faqs-services.js';

export const areaFaqs = Object.fromEntries(Object.entries({
  girgaon: `
Is your office in Girgaon open to visitors? | Our main office is in 3rd Kumbharwada, Khetwadi, near Moti Talkies. Please call before you come, because the team is often out on jobs.
Why are bed bugs common in Girgaon chawls? | Rooms share thin partitions and a common passage, so bugs pass through wall gaps. Treating three or four rooms in a row works much better than one.
Can you work in a wadi with very narrow lanes? | Yes. Our equipment is carried by hand, so a lane that a vehicle cannot enter is not a problem.
A tower is being built beside our chawl. What should we expect? | Rats usually move out in the first weeks of digging. Close pipe gaps and the space under doors before then, and set traps in the passage.
Do Khetwadi printing and paper units need special treatment? | Paper stock attracts silverfish and termites. We treat shelves and wall edges, not the paper, and suggest raising stacks off the floor.
Can common toilets in a chawl be treated? | Yes. Large cockroaches breed in those drain chambers, so treating them helps every room on the floor. The residents or landlord should book it together.`,
  colaba: `
Can you treat a heritage flat in Colaba without damaging the floor? | We look for access points along existing joints and unpolished edges first. Show us old tiles or wooden floors before any drilling is planned.
Why are there so many flies near Sassoon Dock? | Fish waste gives them a place to breed every day. Homes nearby gain most from fine mesh and closed bins, with treatment as support.
How can a Colaba guest house avoid bed bug complaints? | Train housekeeping to check mattress piping and the headboard at every checkout. Close a room at the first sign, along with those on each side.
Can pigeon nets be fitted in Cuffe Parade towers? | Yes, after the society approves the colour and fixing. Strong sea wind means the hooks need to be closer together than usual.
Does the sea air make termite problems worse in Colaba? | It keeps timber damp, and damp wood is easier for termites to use. Painting or oiling bare window frames helps after they have been treated.
Can cafés on the Causeway be treated before opening? | Yes, early morning or after closing. Gel work in cabinets and counters does not delay service.`,
  fort: `
How do you protect old records in a Fort office? | We treat shelves, skirting and wall cracks, and leave the paper untouched. Files should go into closed boxes away from outer walls.
Do you need permission to work in a heritage building in Fort? | Normal gel and trap work does not usually need it. Drilling or fixing anything to the structure should be cleared with the building owner first.
Why do rats appear only at night in our Fort office? | The streets and offices empty out, and food waste from eateries is left behind. Rats then use the gaps behind partitions to move between floors.
Can you treat a khau galli stall or small eatery in Fort? | Yes. We treat the storage box, drain and counter base after closing. Stalls that share a drain should book on the same night.
Can library or bank locker rooms be treated? | Yes, with your staff present. We use crack treatment and traps, and nothing is sprayed on lockers, books or equipment.
What is the best month to treat a Fort office? | May. Record rooms are still dry, and treatment is in place before the damp brings out silverfish and termites.`,
  churchgate: `
Can you treat built-in teak cupboards in a Marine Drive flat? | Yes. We work from the back and underside, where the wood is unpolished, and test a hidden spot first.
How do I keep pigeons off a rounded Art Deco balcony? | A net can follow the curve if hooks are set close together. We measure the balcony and agree the look with your society before fixing.
Do Nariman Point offices need monthly pest control? | Offices with a pantry on each floor usually do well with a monthly visit. Those without food areas can often manage with a quarterly one.
Why does wood powder appear under our old dining table? | Fresh, pale powder means wood borer larvae are active. Sweep it, mark the date, and send us a photo if it returns within a week.
Do salt winds damage window mesh at Marine Lines? | Yes, iron mesh rusts fast. Fibreglass or stainless steel lasts longer and keeps mosquitoes out through the monsoon.
Can work be done in a building with restricted visitor hours? | Yes. Tell us the permitted hours and gate rules when you book, and we will plan the visit around them.`,
  byculla: `
How do you control rats near the Byculla vegetable market? | Shops need closed bins, sealed shutters and bait stations on the outer wall. One shop alone sees rats return, so a row of shops should book together.
Can a leather or bag workshop be treated for insects? | Yes. We treat racks, offcut bins and wall edges. Finished goods are covered or moved and never sprayed.
Do mosquitoes come from Rani Baug zoo? | Some may, but tyres, drums and terrace tanks close to homes breed far more. Check your own compound first.
Can an old Irani café kitchen be treated without closing for a day? | Yes. Gel and drain treatment can be done after closing and the kitchen used the next morning.
What pests should I expect in a new Byculla high-rise? | Rats and cockroaches moving from older neighbours, and pigeons on service ledges. Ask the society to mesh the ducts early.
Is the smell from a scrap godown linked to rats? | Food residue in scrap draws them, and the piles give shelter. Moving and washing scrap often does more than bait alone.`,
  worli: `
Can BDD Chawl rooms be treated one at a time? | It can be done, but it gives a short result because rooms share walls and drains. A full floor on one day works much better.
What are the tiny flies in my Worli guest bathroom? | Most likely drain flies. The floor trap dries out when a bathroom is not used, and they breed in the pipe below.
Do sea-facing flats at Worli get fewer mosquitoes? | Wind helps on the sea side, yet mosquitoes breed in planters and AC trays inside the flat. A weekly check is still needed.
Do you treat homes in Worli Koliwada? | Yes. Fish storage and shared drains are the main points there. Gel, traps and drain treatment suit homes where the family stays in.
Can ornamental ponds in a Worli tower be treated? | Yes, with a larvicide that suits the pond. Keeping the pump running also stops mosquitoes from laying eggs.
How do we manage pests while a tower next door is being built? | Ask the site to drain pits weekly and place bait stations on the boundary. In your building, close duct and pipe gaps before the digging begins.`,
  'lower-parel': `
Can several restaurants in one Lower Parel compound share a contract? | Yes, and it works better. Shared drains, service lanes and garbage points can then be treated in the same visit.
How do I keep cockroaches out of coffee machines? | Unplug and clean the drip tray and base every night. We place gel in the gaps around the machine and never inside the water system.
Do bars and pubs need fly control? | Usually yes. Fruit flies breed in bar drains, drip mats and garnish trays. Drain cleaning matters more than a UV trap here.
Our office is above a food court. How do we stop cockroaches? | Seal cable and pipe risers between floors, treat the pantry and ask the building to include the shaft in its contract.
Can you give us a visit after 1 am? | Late slots can be arranged for kitchens that close at that hour. Please book a few days ahead so a team is assigned.
Do Currey Road homes get rats from the old mill plots? | Yes, whenever a plot is cleared. Ground and first floors should close pipe gaps and keep window grilles meshed.`,
  parel: `
How should a lodge near Tata Memorial or KEM deal with bed bugs? | Check beds at each guest change, close an affected room quickly, and treat the rooms sharing its walls. Regular checks cost less than a full outbreak.
Our lane at Hindmata floods. What should we do before June? | Fit drain covers, raise stored items, and close gaps at ground level. After a flood, clean and dry the home before any treatment.
Are there special rules for pest control near patients? | Tell us if anyone at home has low immunity or breathing trouble, and ask their doctor. We then use gel and traps and keep that room out of the work.
How do Lalbaug masala shops stop beetles? | Clear old stock first, clean grinder joints, store spices in airtight drums and use traps to spot new activity.
Do rats from the Sewri godowns reach homes? | They can travel along drains and compound walls. Homes nearby should seal low gaps and avoid leaving garbage out overnight.
Can old mill chawls be treated along with new towers beside them? | If both managements agree, yes. It closes the usual route, in which pests simply move from one to the other.`,
  dadar: `
Do homes near Dadar flower market need more visits? | Often, yes. Flies and rats have food there every day, so mesh, closed bins and a shorter gap between visits all help.
Can old wooden windows in Hindu Colony be saved from termites? | Usually, if the frame is still firm when probed. We inject the frame, treat the wall around it and tell you which parts need replacing.
Why do rats come from the trees at Shivaji Park? | Branches that touch a building work like a bridge. Trimming them back by about a metre removes the route.
Can a Dadar sari shop be treated for silverfish? | Yes. We treat shelf joints and wall edges after closing. Cloth is moved or covered and never sprayed.
Do you treat old lofts used for storage? | Yes. Please bring down cartons if you can. Lofts in older Dadar homes often hide termite tubes that nobody has seen for years.
Is parking a problem for the service team in Dadar? | It can be near the station and markets. Morning visits are easier, and a parking spot in your compound helps.`,
  matunga: `
How do I keep weevils out of rice stored in bulk? | Dry it in the sun, use airtight drums and finish old stock before opening new. Check the top layer every two weeks in the monsoon.
Can a South Indian restaurant kitchen be treated between shifts? | Yes, although the window is short. We split the work: gel and equipment on one night, drains and storage on the next.
Do temple flower stalls attract insects to homes nearby? | Wet petals bring flies and ants. Closed bins and an evening wash of the footpath reduce them more than sprays.
Why are there millipedes in flats near Five Gardens? | Damp soil and leaf litter suit them, and they wander indoors in heavy rain. Door strips and a clear strip along the wall help.
Can student hostels in Matunga be treated during vacations? | That is the best time. Empty rooms let us reach every cot, cupboard and wall gap.
Are pests a problem in old Matunga buildings with teak stairs? | Wood borer and termites both like them. Ask for the underside of the stairs to be checked, since damage starts there.`,
  mahim: `
Do floor traps need covers in Mahim? | On the ground floor, yes. When the sewer fills at high tide, a hinged cover keeps both water and cockroaches out.
Are the small flies near the creek mosquitoes? | Many are midges, which do not bite. If you are being bitten at dusk, those are mosquitoes, and mesh is your best protection.
How do I stop damp and silverfish in a lower-floor Mahim flat? | Leave a gap between cupboards and outer walls, air them on dry days, and repair seepage before treatment.
Can a bungalow off Cadell Road be treated for termites? | Yes. We inspect the plinth, garden side and roof timber, then quote. Homes with soil contact need the outer line treated too.
Do you treat homes in Mahim Koliwada? | Yes. Drains, fish storage areas and shared walls are checked first. Neighbours who book together get a longer result.
What time do mosquitoes come in from the mangroves? | Mostly around sunset. Keep creek-side windows shut or meshed for about an hour before and after.`,
  sion: `
What should a ground-floor Sion shop do after waterlogging? | Throw away wet food stock, wash and dry the floor, then look for droppings behind racks. Book treatment once the shop is dry.
Why are there cockroaches in every flat of our transit building? | They use the long corridor and common pipes. Treating single flats moves them around, so the whole floor needs one date.
Can fish and meat stalls at Sion Koliwada control flies? | Yes, with covered displays, waste cleared every few hours and drains washed at closing. Treatment supports that routine.
Do hospital visitors staying in Sion bring bed bugs? | Any room with a quick change of guests is at risk. Check mattress seams between stays, wherever the guest comes from.
Are meter rooms a common place for rats? | Yes. They are warm, dry and seldom opened. Close cable gaps with mesh and have an electrician present if panels must be moved.
Do you serve Chunabhatti and Pratiksha Nagar? | Yes, both, along with Sion Koliwada and the circle area. Building-wide bookings can be planned floor by floor.`,
  wadala: `
Why does a new Wadala flat already have wood borer? | The larvae came inside the ply used by the carpenter. Treat it early and show the powder to your interior contractor.
Are salt-pan mosquitoes harmful? | All biting mosquitoes are a nuisance, and some spread malaria. Clean water inside your home is the bigger dengue risk.
Do godowns near the truck terminal need a contract? | Usually. Trucks bring rats and insects every day, so scheduled checks of doors and bait stations work better than single visits.
Can Bhakti Park societies treat common gardens? | Yes. Shrubs, planters and drains can be added to a society plan, with larvicide only where water cannot be emptied.
Does construction at New Cuffe Parade increase pests? | Pits hold water and debris shelters rats. Ask the site to drain and clear weekly, and mesh your own podium vents.
When should I treat a newly furnished flat in Wadala? | After the carpentry ends and before you move clothes in. Cabinet backs and lofts are easy to reach then.`,
  dharavi: `
Can a small unit in Dharavi be treated without stopping work for a day? | Often, yes. We treat cracks, racks and drains in sections, before the shift or on a weekly off.
Is pest control possible in a one-room home with a baby? | Yes, with gel and traps only. Take the baby out while we work, and tell us when you book so nothing else is planned.
Can food units making papad or farsan be treated? | Yes. Food and trays are covered or moved, and we use gel and traps in cracks, away from the work surface.
What damages leather stock in Dharavi? | Hide beetles and their larvae. Keep hides dry and off the floor, clear scraps weekly and have the racks checked before the monsoon.
How can our lane share the cost of pest control? | Collect the number of rooms and one contact name. We quote for the lane as one job, which costs less per room.
Why do rats come up from the gutter? | Rising water and food waste push and pull them. Mesh on the drain mouth and a closed bin at each door make a real difference.`,
  bandra: `
Can you treat a cottage in Ranwar without harming old wood? | Yes. We probe it first, inject through small holes in hidden faces and brush the bare timber. Painted fronts are left alone.
How do I clear ticks from a Pali Hill garden? | Cut shaded grass short, treat the wall and hedge line, and have your vet treat the dog in the same week.
Do cafés on Hill Road need fly control all year? | Yes, with extra attention in mango season and the monsoon. A monthly visit with trap checks suits most of them.
Is Bandra East worse for mosquitoes than Bandra West? | The creek side and building sites in the east usually have more. In the west, garden ponds and planters are the common source.
Do you handle Bandra homes with several pets? | Yes. Tell us the kind and number. Cats, birds and fish need different care, and we plan rooms so they can stay elsewhere.
Can work be kept discreet in a residential tower? | Yes. Share the gate and lift rules with us, and we will follow them and keep to the time agreed.`,
  'bandra-kurla-complex': `
How often should a BKC office floor be treated? | Monthly suits most floors with a pantry or cafeteria. Areas without food can be checked every quarter.
Can treatment be done on a Sunday in BKC? | Yes. Please arrange the work permit, lift access and one facility contact in advance.
Are server rooms safe to treat? | We use traps and gel only, away from equipment, with your IT or facility staff present. Nothing is sprayed or fogged there.
How do we reduce mosquitoes in outdoor seating? | Clear planter trays and drains each week, run fans in the evening and treat shaded shrubs. The river side needs this most.
What do you check first in a BKC tower? | The basement garbage room, the food court drains and the service shaft. Pests on upper floors usually start from one of these.
Can food courts in BKC have a separate schedule? | Yes. Kitchens need more frequent night visits than offices, so they are planned and recorded separately.`,
  khar: `
Who is responsible for rats from a redevelopment site in Khar? | The developer should control pests on the plot. Your society should still seal its own drains and ducts, because that is what protects you.
Why do flies increase near Khar Danda in summer? | Fish drying peaks in the dry months. Fine mesh on the sea-side windows helps more than repeated spraying.
Can new interiors in a Khar flat be protected from borer? | Yes. Bare ply can be treated before the laminate goes on. Ask your carpenter to leave the backs open for us.
Do mid-rise buildings in Khar need rat guards? | If drain pipes run outside next to windows, yes. Guards on common pipes need society approval.
Can shops on Linking Road be treated after closing? | Yes. Stock rooms, false ceilings and the back lane are the usual points. We need one person with keys.
How long before moving in should a rebuilt flat be treated? | About a week is enough. It lets surfaces dry and leaves time to deal with anything we find in ducts.`,
  santacruz: `
How do shared flats in Kalina stop bed bugs coming back? | Treat every bed on the same day, wash all bedding hot and check second-hand mattresses before they come in.
Are snakes seen near the Kalina campus? | Now and then, in the monsoon. Call the forest helpline 1926, keep your distance and do not try to move the snake.
Can airport staff on night duty book daytime visits? | Yes. Tell us your shift and sleeping hours, and we will suggest a slot that leaves time for rooms to dry.
What causes cockroaches in older Santacruz West societies? | A common drainage shaft that nobody treats. Treat the shaft and the flats on the same line together.
Do hotels near the domestic airport need bed bug checks? | Yes. Luggage arrives every day. A check of headboards and luggage racks at each checkout catches problems early.
Do you cover Vakola and Hasmukh Nagar? | Yes, both, along with Kalina and the west side up to Juhu Tara. Share a landmark, since some lanes are hard to find.`,
  juhu: `
How do I keep mosquitoes out of a pool or lily pond in Juhu? | Run the pump daily, clear leaves and add larva-eating fish where they suit. A pool that is not in use should be covered or drained.
Do beach-side restaurants in Juhu need special fly control? | They need closed bins, frequent waste pick-up and indoor glue-board units. Sea wind blows outdoor treatment away quickly.
Can termites come from the garden into a Juhu bungalow? | Yes, through soil piled against the wall, tree roots and wooden edging. Keep a clear strip around the plinth.
Can you treat guard dog kennels? | Yes. The dogs should be out until the floor and walls are dry, and their vet treatment should be done on the same day.
Is a bungalow quoted differently from a flat? | Yes. We measure the plot, outer walls and garden as well as rooms. A general range for termite work on a house is ₹8,000 to ₹15,000.
Does sandy soil affect termite treatment? | It drains fast, so the treatment line and dose have to be planned for it. We check the soil during the visit.`,
  'vile-parle': `
How do I protect old books in a Parle home? | Keep shelves off outer walls, dust monthly and place dry silica packets. If you see grazed pages, have the shelf treated.
Can a tiffin kitchen be treated on a Sunday? | Yes. Finish the last batch, clear the sink cabinet, and we treat hinges, drains and appliance gaps.
Do hostels near the colleges need bed bug checks each year? | Yes, best in the vacation before new students arrive. Empty rooms make the work faster and cheaper.
Why are there ants in my sweet shop every evening? | Sugar residue on trays and floor joints draws them after closing. Bait on the trail and a wet clean at night solve most cases.
Do planes or the airport affect pests in Vile Parle? | Not directly. Open ground and drains near the boundary hold mosquitoes and rats, which reach the closest lanes.
Is treatment suitable for elderly people at home? | Yes, with planning. We do one room at a time so nobody has to go out, and avoid strong smells for those with asthma.`,
  andheri: `
Which pests are common in MIDC and SEEPZ units? | Rats at loading bays, cockroaches in canteens and flies near garbage points. Start with those three spots.
Can factories in Marol be treated between shifts? | Yes. We divide the floor into zones and treat each during its break or change of shift.
Do hotels near the international airport use steam for bed bugs? | Steam suits hotels well, because it leaves little residue and rooms can return to use sooner. Rooms beside the affected one are checked too.
Why are there more rats along the metro route? | Digging disturbed old drains and burrows. Sealing ground-level gaps in your building protects it better than bait alone.
Do small offices in Saki Naka need a yearly contract? | If you have a pantry or shared washrooms, a quarterly plan is usually enough. A single room without food may need only one visit.
Do you treat homes in JB Nagar and Sher-e-Punjab? | Yes. Cockroaches and termites are the usual calls there. Older buildings should have door frames checked before the rains.`,
  'andheri-west': `
Should a tenant treat a flat in Lokhandwala before moving in? | Yes. An empty flat takes less time, and you avoid inheriting bed bugs or cockroaches from the last tenant.
How bad are mosquitoes on the Lokhandwala back road? | Worse than further inland, because of the mangroves. Mesh on that side and closed windows at dusk are the basics.
Can film studios and costume stores be treated? | Yes. We treat racks, wall edges and set storage. Costumes are cleaned or moved, never sprayed.
How do I check a second-hand sofa for bed bugs? | Turn it over in daylight and look at the staples, seams and dust cover. Dark dots or shed skins mean you should leave it.
Can pigeon nets be fixed in Oshiwara towers? | Yes, with society approval. Ask about the permitted net colour before you book.
Do cafés in Versova Road and Four Bungalows get late visits? | Yes, after closing. Tell us when the kitchen is cleaned down, since gel holds best on clean, dry surfaces.`,
  versova: `
Why do I have fleas when I do not own a pet? | Stray cats near the fish landing area carry them. Look for a cat resting on your ledge or under the stairs.
Does the sea air reduce the life of pest control? | Indoors, very little. Outdoors, salt and wind wear off treatment and rust metal mesh much sooner.
Can Yari Road buildings treat common areas together? | Yes. Stairwells, garbage points and lift pits can go into one society plan with a fixed day.
How do I keep flies away during fish drying season? | Keep sea-side windows meshed, wash bins daily and cover food. Baits placed outdoors help near the entrance.
Do low cottages in Aram Nagar need rat proofing? | Yes. Roof edges, floor gaps and doors sit low, so mesh and metal strips do more there than traps alone.
Can rental rooms near the beach be treated between guests? | Yes. Allow a few hours for drying. Bed bug work also needs follow-up visits, so block those dates early.`,
  jogeshwari: `
How do hillside homes in Jogeshwari East keep rats out? | Keep the uphill drain clear, mesh its mouth and store food in hard containers. Traps along the back wall catch those that get in.
Do towers on JVLR get insects from Aarey? | Yes, mostly after dark, drawn by lights. Warm yellow bulbs and mesh on the green side cut them down.
Can workshops in Behram Baug be treated along with homes above? | Yes, and it is the better way. Cockroaches travel between the shop and the flat through the same pipes.
Are centipedes in the bathroom a sign of something else? | They hunt cockroaches and other insects. If you see several, have the drains checked for cockroaches too.
What can be done about damp walls on the slope side? | Improve the drainage behind the wall first. Treatment on a wet wall does not last.
Do you serve Poonam Nagar and Majaswadi? | Yes, along with Meghwadi and Behram Baug. Whole-wing bookings can be done on one day.`,
  goregaon: `
Are snakes common in Gokuldham? | They are seen in the monsoon because the forest is close. Call 1926 for a live snake and ask your society to clear rubble and close drain gaps.
Can termites be treated in Motilal Nagar's older homes? | Yes. Single-storey homes touch the soil, so the floor line and outer wall are treated along with the woodwork.
Why are there so many flies near Aarey? | Cattle sheds give them a place to breed. Mesh, closed bins and door curtains matter most for homes nearby.
How do Film City Road societies deal with wasps? | Check eaves, AC brackets and terraces in April, before nests grow. Small nests are quicker and cheaper to remove.
Can we fog the garden before a society event? | Yes. Fogging a few hours before gives short relief. Remove standing water that week for a better result.
Do monkeys fall under pest control? | No. Monkeys are wildlife, so contact the Forest Department. Closing bins and netting balconies makes your building less inviting.`,
  malad: `
How do 24-hour offices keep pantries free of cockroaches? | Empty bins each shift, ban food at desks and treat the pantry in halves so one side stays open.
Do homes near Marve Road need mosquito work before June? | Yes. Start in May with drains, tanks and mesh. The mangroves cannot be treated, so your own compound is where you gain.
Can old cottages in Orlem be checked for termites? | Yes. We look at roof beams, door frames and the garden wall. An annual check suits houses of that age.
What brings millipedes to Kurar lanes in the rains? | Runoff from the hill carries them with leaves and soil. A raised door sill and a clear drain keep most out.
Do Evershine Nagar societies book by wing? | Many buildings find it easier. Give us the flat count, and we will plan a day per wing with a notice for residents.
Is Malwani covered for bed bug treatment? | Yes. Homes there are close together, so neighbours should inspect at the same time.`,
  kandivali: `
Do Thakur Village flats need protection from snakes? | High floors rarely do. Ground floors, podium gardens and car parks near the hill should have drains covered and gaps closed.
When should a Charkop row house have a termite check? | Once a year, best in May. Look at the plinth, rear wall and door frames for mud tubes.
There is a wasp nest near my Lokhandwala Township balcony. What now? | Keep the door shut and send us a zoomed photo. Removal is done at dusk, when the wasps are calm.
Can food stalls and shops in Mahavir Nagar share a visit? | Yes. Treating a row on the same night stops cockroaches from shifting to the next shop.
Do leopards or other wild animals need a pest company? | No. Call the Forest Department on 1926 and stay indoors. We handle insects, rodents and proofing.
Are rats in Poisar linked to the nullah? | Often. They nest along the bank and enter through drains. A mesh on every drain mouth is the first step.`,
  borivali: `
How do we stop bees nesting on our Borivali tower? | Clean old wax from ledges and close hollow gaps. Terrace checks from November help you find a new swarm early.
Do IC Colony bungalows get ticks? | Yes, where there are dogs, shrubs and shaded walls. Treat the garden edge and the pet in the same week.
Can Gorai sector homes be treated for mosquitoes as a group? | Yes. A sector can share one plan for drains, tanks and common gardens, starting in May.
What insects come from the national park in the rains? | Moths, beetles, wasps and large spiders, mostly drawn by lights. Mesh and warm bulbs keep most of them outside.
Why do cockroaches return in old societies near the station? | Their shafts connect every bathroom. Treat the full vertical line rather than one flat.
Do you visit Shimpoli, Eksar and Devipada? | Yes, all three, along with IC Colony and Gorai. Call before noon if you want to try for the same day.`,
  dahisar: `
Is Dahisar inside your same-day service area? | Usually, if you call before noon. Heavy rain can delay the highway, so we confirm the time by phone.
How do ground-floor homes in Kandarpada keep rats out? | Put covers on floor traps, a metal strip under the door and mesh on the kitchen drain before June.
Are lift pits really a mosquito problem? | Yes. Water collects there and nobody looks. New towers should have them drained and treated every fortnight in the rains.
What should Ketkipada residents do about snakes? | Keep firewood and rubble away from the house, use a torch at night and call 1926 if you see one.
Can treatment be done in a building with metro work outside? | Yes. We also check for rats displaced by digging, and close the ground-level gaps that face the road.
Do you treat both sides of the Dahisar river? | Yes, including Anand Nagar, Rawalpada and Kandarpada. Homes on the bank need drain protection first.`,
  kurla: `
How do scrap yards in Kurla stop dengue mosquitoes? | Keep tyres and drums under a roof or drill holes so water runs out. A weekly walk-round takes minutes.
What should I do if the Mithi floods my ground-floor home? | Wait for the water to go, wash and dry the rooms, discard wet food and then call for treatment.
Can MHADA buildings in Nehru Nagar book together? | Yes. One date for the whole building lets us treat the shafts as well as each kitchen.
Do travellers near LTT bring bed bugs home? | Luggage from trains and lodges can carry them. Unpack on a hard floor and wash clothes hot.
Can shops in a mall be treated at night? | Yes, once mall management has approved the work permit. Kiosks and food outlets are planned separately.
Do auto garages need rat control? | Yes. Rats chew wiring in parked cars. Bait stations along the back wall and no food waste on site help most.`,
  ghatkopar: `
When should I check my yearly wheat stock? | Every month from June to September. Look for dust at the bottom, webbing and small beetles near the lid.
How do farsan shops in Ghatkopar keep ants away? | Close sugar and besan bins, wipe oil and syrup nightly and have the trail baited instead of sprayed.
Can khau galli stalls get fly control? | Yes. Drains, bins and storage carts are treated after closing, and stall owners get better results as a group.
Do Garodia Nagar buildings need termite checks? | Yes, because many are decades old. Door frames, lofts and ground-floor walls should be tapped and checked each May.
How do Asalpha homes deal with runoff and rats? | Keep the drain behind the house open, mesh its mouth and close gaps where pipes enter the wall.
Can bird nets be put up in Pant Nagar? | Yes. Old ledges need a firm surface for hooks, so we check the plaster before we quote.`,
  vikhroli: `
Can mosquitoes be controlled near the Vikhroli mangroves? | The mangroves are protected and are not treated. Mesh, closed windows at dusk and dry compounds bring the numbers down at home.
How are old Kannamwar Nagar blocks best treated? | Wing by wing, with ducts and garbage points on the same day. Single flats see pests return through the duct.
Why do I notice flies when the wind changes? | Wind from the landfill side can bring both smell and flies. Keep that side meshed and bins closed.
Do offices off the Eastern Express Highway need evening treatment? | Mosquito work suits the evening, while pantry gel can be done at any quiet hour.
Do Parksite homes flood with rats in the rains? | Hillside drains push them down into the lanes. Seal low gaps by the end of May.
Is Kanjurmarg East covered for society contracts? | Yes. Larger complexes there usually combine podium, basement and garbage room work in one plan.`,
  powai: `
Do you have a local address near Powai? | Yes, at Sangam Lok Milan on Chandivali Farm Road. Call before you visit, because teams are usually out on jobs.
Do midges from Powai lake spread disease? | No, they do not bite. They leave marks on walls and gather near lights. Dimmer, warmer bulbs help most.
Can start-up offices with open pantries be treated on weekends? | Yes. Saturday visits give surfaces time to dry before Monday, and snack shelves should be cleared first.
Why are there ants on lower floors in Hiranandani Gardens? | Landscaped beds hold large nests close to the building. Bait at the entry point and trim plants that touch the wall.
Are snakes seen near Chandivali and IIT Bombay? | Occasionally, near the hill and in the monsoon. Stay back, warn the guard and call 1926.
Can student rooms or PG flats in Powai be treated? | Yes. All beds in the flat should be checked on the same day, with the warden or owner present.`,
  bhandup: `
Why does our new Bhandup complex have rats? | Many complexes stand on old factory plots where rats already lived. Ask the builder to seal basements and place stations on the boundary.
Do homes near the pumping station get more mosquitoes? | Yes, because of the wetlands. Focus on mesh and on water inside your compound, which breeds the ones that bite indoors.
How do I check for a pre-construction termite certificate? | Ask the builder or society for the treatment record and date. Without it, have ground floors and lofts inspected.
Why does Tembipada see centipedes in the monsoon? | Water seeps through the hill and into walls. Drain covers and a dry strip outside reduce them.
Are flamingo wetlands affected by pest control? | We do not treat wetlands. Work stays within your building and compound, and we avoid product near open water.
Can hill lanes be reached by your team? | Yes, on foot with hand-carried equipment. Share a landmark and a contact who can meet us.`,
  mulund: `
What should I do about a snake near Yogi Hills? | Keep people and pets back, watch where it goes and call 1926. Afterwards, ask us about rats and gaps.
Can old teak furniture in Mulund be saved from borer? | Usually. If the piece still bears weight, injecting each hole and a later recheck stop the damage.
Is Mulund too far for a same-day visit? | Not usually. Call before noon, and we will confirm by phone depending on that day's jobs.
How do I keep scorpions out of a ground-floor home? | Clear rubble and wood piles, fit a door sweep and shake out shoes. Use a torch when you walk outside at night.
Do societies in Mulund Colony need bee checks? | Yes, especially beside the forest. Look at water tanks, ledges and tall trees between November and May.
Do trees near our Mulund building bring ants and rats? | Yes, if branches touch the walls. Ask for permission to trim them before the rains.`,
  chembur: `
How can homes in Govandi keep flies out of the kitchen? | Fit fine mesh, use a bin with a lid and clear waste every evening. A glue-board trap near the door catches the rest.
Do refinery colonies in Chembur get snakes? | The green, older quarters do at times. Keep grass short and call 1926 if one is seen.
A bungalow near Diamond Garden is being pulled down. Will rats come to us? | Very likely for a few weeks. Set traps along the shared wall and close drain and pipe gaps before work starts.
Can Sindhi Camp food stalls be treated on the same night? | Yes. A shared booking lets us treat drains and garbage points that no single stall controls.
Is Tilak Nagar covered from Chembur or Kurla? | Both. It lies between the two, so give us a landmark when you call.
Do you treat ant and termite problems in RCF Colony? | Yes. Gardens and old quarters have both. We check trees, door frames and the plinth in the same visit.`,
  thane: `
Do homes near Talao Pali need extra mosquito control? | In the monsoon, yes. Start with your own stormwater chambers, terrace and planters before blaming the lake.
Can old wadas in Naupada be treated for termites? | Yes. Timber posts, stairs and roof beams are probed first, and weak pieces are pointed out before treatment.
Do Wagle Estate factories need pest records? | Most clients and auditors ask for them. We can plan numbered stations and visit records from the first month.
How are dense buildings in Mumbra treated? | As a whole building where possible. Ducts, garbage points and all kitchens on the same day give the best result.
Is Diva covered for rat control? | Yes. Homes near the creek and railway line should also close drain mouths, or new rats will follow.
Can a Thane society combine cleaning and pest control? | Yes. Tank, terrace and garbage room cleaning should come first, followed by treatment.`,
  'ghodbunder-road': `
Are snakes a risk in Ghodbunder Road towers? | Mostly at podium and ground level near the Yeoor side. Mesh drains, keep gardens open and brief the guards.
Why is there powder below my new kitchen cabinets? | It is probably wood borer from the ply. Take dated photos, tell your contractor and have it treated before the next monsoon.
How do I check a flat at possession for pests? | Look behind ply, in lofts, at duct openings and floor traps with a torch. Write any gap in the snag list.
Do creek-facing flats at Kasarvadavali need window mesh? | Yes. It is the most useful single step against mosquitoes from the mangrove side.
Do scorpions come into homes near Manpada? | Rarely, and mostly on low floors beside open ground. Clear building debris and fit door sweeps.
Can bees on a high ledge at Hiranandani Estate be removed? | Yes, if the ledge can be reached safely. Rope work is quoted separately and needs society permission.`,
  dombivli: `
Can you come after office hours in Dombivli? | Evening slots can be arranged for people who commute. Allow time for rooms to dry before you sleep.
Do MIDC bungalows need yearly termite checks? | Yes. Garden soil touches the walls, so check the plinth, gate posts and door frames each May.
Do field rats enter homes in Palava? | They can after harvest or heavy rain. Close the gap under doors and keep garbage off the balcony.
Why do old buildings near the station have so many cockroaches? | Open gutters and shared pipes connect them. Drain treatment for the building matters more than sprays in one flat.
Do lights attract insects to Palava flats? | Yes, white light most of all. Switch balcony lights to warm yellow and close curtains in the evening.
Is Thakurli part of your Dombivli service? | Yes, along with Manpada Road, Lodha Heaven and Phadke Road.`,
  kalyan: `
What should homes near Durgadi do before the rivers rise? | Move food and paper higher, close drain mouths and set traps in store rooms. Treat only after the floor is dry again.
How do grain traders in Kalyan prevent beetles? | Sell old stock first, sweep floor dust daily and hang pheromone traps. Isolate a sack as soon as you see beetles.
Can wood-framed houses in old Kalyan be treated? | Yes. We separate termite and borer damage first, because each needs its own treatment.
Are snakes seen around Khadakpada? | Yes, at the edge of fields and new sites. Keep the ground floor clear of rubble and call 1926 for a live snake.
Do you go as far as Titwala? | We cover the Titwala side of Kalyan. For places beyond it, call so we can confirm the team and timing.
Do new buildings on Birla College Road need pest control? | One treatment before moving in is worthwhile. After that, a visit every three to four months suits most flats.`,
  ulhasnagar: `
How can a furniture showroom check stock for borer? | Look for pinholes on unpolished backs and powder below. Keep new arrivals apart for two weeks before display.
Do denim and garment units need moth control? | Silverfish and beetles are more likely than moths on cotton. Keep rolls off the floor and clear lint every week.
Why are there rats in the old barracks buildings? | Later floors left hollow joints and hidden spaces. We trace the runs first, then seal with cement and mesh.
Can wood be treated before it is made into furniture? | Yes, that is the best stage. Bare timber absorbs the oil fully, which finished pieces cannot do.
Do shops in Gajanan Market get night service? | Yes, after closing. Food shops and cloth shops need different work, so tell us what you sell.
Are all five camps covered? | Yes, Camp 1 to Camp 5, with Vithalwadi and Shahad. Give us the camp and section number when you call.`,
  ambernath: `
What should a factory in Anand Nagar MIDC prepare before a survey? | A floor plan, shift timings, safety rules and any past audit remarks. It saves a second visit.
Do chemical units allow normal pest control? | Often with limits. Share your rules on flame, solvents and entry, and we will use traps and gel where sprays are not allowed.
Are mosquitoes worse near Chikhloli dam? | In the rains, yes. Construction pits and terrace water nearby usually add more than the dam does.
How are old ordnance quarters checked for termites? | We tap door frames, look at floor edges and check trees that touch the roof. Damage is often on the shaded side.
Do centipedes come into Ambernath flats on the ground floor? | Yes, after heavy rain. Drain covers and a dry strip outside the wall stop most of them.
Do you serve homes as well as factories in Ambernath? | Yes. Home visits cover Shivaji Chowk, Kansai Section, Chikhloli and nearby areas.`,
  badlapur: `
How should a riverside home in Badlapur prepare for floods? | Before June, lift stored goods, close drain mouths and fix door gaps. After a flood, dry the home before treatment.
What damages a farmhouse that is left empty? | Termites, wasps and rats, mainly because nobody sees the early signs. A monthly walk-round finds them in time.
Can thatch and bamboo be treated? | Yes, although they need repeat work because they weather quickly. We check roof ties and supports first.
Is there an extra charge for Barvi Dam Road? | It depends on distance and the size of the job. We tell you the full price before the visit.
What should I do if I find a snake in a weekend home? | Leave the room, shut the door and call 1926. Before your next stay, have store rooms and wood piles cleared.
Do new flats in Katrap need ant treatment? | Ants are the most common early complaint there. Bait works better than spray, because the nest is usually in the open plot outside.`,
  bhiwandi: `
How many bait stations does a Bhiwandi warehouse need? | It depends on the wall length, dock doors and activity. We mark positions on your floor plan during the survey.
Do pallets bring pests into a warehouse? | Yes. Wooden pallets can carry beetles and borers. Inspect them at the dock and keep damaged ones outside.
Can pharma or food stores be treated without spraying? | Yes. Traps, gel, bait stations and sealing do the main work, and product areas are not sprayed.
Do powerloom units have a pest problem? | Lint under looms shelters silverfish and cockroaches. Weekly vacuuming and crack treatment keep them low.
How can workers' lodging be cleared of bed bugs? | Treat all beds on one day and repeat at the planned follow-ups. Metal cots are easier to keep clear than wooden ones.
Do you serve Padgha and Kalher? | Yes, with Mankoli, Anjur Phata and Dapoda. Large sites are surveyed before we quote.`,
  'navi-mumbai': `
Are holding ponds the cause of mosquitoes in Navi Mumbai? | They add to it, but tanks, planters and drains in your own sector are easier to fix and often matter more.
Why do CIDCO buildings get termites? | Age, cracked plinths and seepage give them moisture and a route in. Repair the leak first, then treat.
Do you serve industrial units on the Thane-Belapur belt? | Yes, including Rabale, Mahape and Turbhe. We survey first and agree a schedule that suits your shifts.
Is Ulwe covered although much of it is under construction? | Yes. New flats there often need work for mosquitoes and rats from open plots.
Do homes near the Parsik hills see snakes? | Sometimes in the rains. Keep boundary drains covered and call 1926 for any live snake.
Can a whole sector or society take one contract? | Yes. Common drains, gardens and garbage points are covered together, and flats can be added by choice.`,
  vashi: `
How do APMC traders control beetles in stored grain? | Move the oldest sacks out first, sweep spillage daily and use traps to spot activity before it spreads.
Why does my flat near Turbhe have so many rats? | Market waste feeds them. Close pipe and shutter gaps, and ask your society for stations along the outer wall.
Do Palm Beach Road towers need pigeon nets? | Many do, on utility balconies and AC ledges. Creek wind is strong there, so good tension matters.
Can fruit traders reduce fruit flies? | Yes. Clear spoiled fruit daily, wash crates and keep drains free of pulp. Traps help once that is done.
Are shafts in Vashi's older sectors treated by the society? | They should be, because the shaft links every kitchen. Ask your committee to add it to the yearly plan.
Can shops in Sector 17 be treated on a weekday? | Yes, after closing. Food outlets should finish cleaning first so that gel and drain treatment hold.`,
  nerul: `
How do I inspect a rented room in Nerul for bed bugs? | Lift the mattress, look along the piping and shine a torch into the cot joints. Dark dots are the clearest sign.
Do Seawoods flats need mosquito mesh on high floors? | Yes. Wind and lifts carry mosquitoes up, and wetlands are close by.
Can village homes in Darave be treated together? | Yes. Homes stand wall to wall, so a lane-wide visit stops rats from moving next door.
Are the insects near the flamingo lake harmful? | Most are midges that do not bite. They live for a few days and gather at bright lights.
Can hostels near DY Patil be treated in term time? | Yes, room by room, but a vacation visit is faster because all beds are free.
Do you offer evening visits in Juinagar? | Yes, by arrangement. Tell us when you will be home and which rooms you need for the night.`,
  'kopar-khairane': `
Why do ants keep coming through my side wall? | Row houses share that wall, and the nest may be next door. Bait on the trail and sealing of cable gaps both help.
Can three or four row houses book on the same day? | Yes, and it is the best way to treat shared walls. Tell us how many houses are taking part, and we will quote for the group.
Do IT offices in Mahape need canteen treatment every month? | Large canteens usually do. Desk areas can be checked every quarter.
How do floor-wise rentals raise bed bug risk? | Each new tenant brings furniture and bags. Owners should check beds when a floor is handed over.
Is foam enough to close a rat hole? | No, rats chew through it. Use cement with mesh, or a metal plate for larger holes.
Do homes by the holding pond need fogging? | Only for short relief. Weekly removal of water at home and window mesh make a bigger difference.`,
  airoli: `
Do Airoli homes near the creek need pest control before the monsoon? | Yes. In May, check mesh, tanks and drains so mosquitoes find fewer places to breed.
How do shift offices in Airoli stop cockroaches in cable trays? | No food at desks, sealed floor boxes and gel placed near warm equipment by trained staff.
Are flamingos or mangroves affected by your work? | We do not treat the creek or mangroves. Work stays inside buildings and compounds.
Do Rabale factories get snakes? | In the rains, some do, because plots meet the hill. Clear scrap, control rats and train guards to call 1926.
Is Digha covered for home pest control? | Yes, along with Diva Gaon and all Airoli sectors.
Which side of an Airoli flat needs mesh first? | The side facing the creek, and the kitchen window. Those are the usual entry points at dusk.`,
  kharghar: `
Do Belpada and Owe homes need rat control? | Older village homes there stand close together, so rats move between them. Mesh on drains and a lane-wide booking work best.
Do flats near Kharghar hill get scorpions? | Ground floors sometimes do in the rains. Door sweeps and a clear, lit entrance help.
Do golf course and park-side homes get more bees? | They can, because of flowers and tall trees. A swarm that is only resting may leave within two days.
Why are there tiny flies in a flat nobody uses? | The water seal in the drains has dried out. Refill it, clean the drain and treat it if the flies continue.
How do student rentals near the colleges avoid bed bugs? | Use metal cots, check used mattresses and inspect rooms each time a student leaves.
Is Taloja side served from Kharghar? | Yes. Homes and industrial plots are quoted differently, so tell us which one you have.`,
  panvel: `
What should old Panvel homes do when the Gadhi floods? | Stay out of the water, discard wet food, dry the home fully and then call for treatment.
How do steel yards in Kalamboli control rats? | Move stacks in rotation, remove food waste and keep bait stations along the boundary wall.
Are farmhouses near Panvel treated for snakes? | We help by controlling rats and closing gaps. For a live snake, the forest helpline is 1926.
Why are cockroaches common in Kamothe? | Buildings are close together and share drains. A treatment that includes the shaft lasts longer than one flat alone.
Do New Panvel and old Panvel need different treatment? | Old Panvel has more flooding and timber, so drains and termites come first. New Panvel mostly calls for cockroaches and ants.
Can Taloja factories get a yearly contract? | Yes, after a site survey. The schedule and emergency call-outs are written into the contract.`,
  'mira-road': `
Why are mosquitoes so heavy in Mira Road? | Salt pans and mangroves hold water near homes, and open construction pits add more. Mesh and weekly checks are essential.
Can termites be treated during external building repairs? | Yes, it is a good time. Open cracks and scaffolding give access that is not normally possible.
How do tenants in Naya Nagar avoid bed bugs? | Look at mattresses and cot joints before moving in, and refuse used beds that show dark spots.
Do steel utensil workshops in Bhayandar need rat control? | Yes. Rats shelter behind stock and machines. Clear a gap along walls so stations can be placed.
Do you cover Kashimira and the highway hotels? | Yes. Hotels there should plan regular room checks, because guests change daily.
How often should a flat near the salt pans be treated? | For general pests, every three months. For mosquitoes, use a monthly plan during and after the monsoon.`,
  vasai: `
How do I stop mosquitoes breeding in a well? | Cover it with fine net and keep larva-eating fish in it. Do not pour any product into a well used for drinking.
Can old roof timber in Vasai Gaon be treated without removing tiles? | Often from below, if we can reach the rafters. Some tiles may have to be lifted where damage is hidden.
Do banana groves near the house bring pests? | They shelter snails, rats and mosquitoes. Keep a clean strip between the grove and the wall.
What should Evershine City ground floors do before the rains? | Fit drain covers, raise storage and seal pipe gaps. Floodwater brings rats and sewer cockroaches first.
Do industrial units at Waliv get weekend visits? | Yes. We can treat loading areas and canteens when the lines are stopped.
Do you cover Naigaon on both sides? | Yes, along with Papdy, Ambadi Road and Vasai Gaon.`,
  nalasopara: `
What is the best time to book pest control in Nalasopara? | April or May, before waterlogging starts. A second visit in October clears what the rains brought in.
Can one flat control rats when the building gap is full of waste? | Only for a short time. The gap has to be cleared by the society, then sealed and baited.
Do you treat homes when there is water on the road? | We wait until the team can reach you safely and your floor is dry, because product on a wet surface is wasted.
Is there a low-odour choice for a small 1 RK? | Yes. Gel and traps suit small homes, and the family can stay close by while we work.
How do I stop cockroaches coming from the common drain? | Fit a hinged cover on your floor trap, seal around the pipe and ask neighbours on the same line to do it too.
Do you serve Sopara Gaon and Nilemore? | Yes, along with Achole Road, Tulinj and Alkapuri. Building-wide bookings are welcome.`,
  virar: `
Why does my new Global City flat have mosquitoes? | The land was marshy, and open plots still hold rain. Keep windows meshed and report stagnant water to your society.
How far north do you travel from Virar? | We cover Virar including Agashi and Arnala. For places beyond, call and we will tell you plainly if we can come.
Do beach resorts need bed bug checks every week? | A quick check before each weekend is wise. It takes a few minutes per room and saves refunds.
Are snakes common near Jivdani hill? | They are seen in the rains. Keep steps and drains clear of leaves, and call 1926 if one enters the compound.
Do coconut and flower farms bring insects into homes? | Yes, ants, beetles and mosquitoes. Keep fallen fruit and shells cleared, since shells hold water.
Should a new Bolinj flat be treated before the interiors? | Treat the bare walls and drains first if you can, then check the ply after the first monsoon.`,
}).map(([slug, text]) => [slug, parse(text)]));
