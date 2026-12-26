/* Below the Glow wiki text, part 1: guides, the cave, creatures.
   Format: "=== id | Title | Category | one-line summary" starts an article.
   ## and ### headings, "- " lists, "| a | b |" tables (first row = headers),
   "@ key: value" lines make the fact box, [[id|label]] links to another page
   (item ids such as [[steel_plate]] work and use the item's name), ~id~ draws an icon,
   "<<img file|alt|caption>>" a picture, "<<machines Power>>" a table made from data.js,
   and "<<tier 1>>", "<<path>>", "<<calc>>", "<<world>>" the special blocks. */
window.WIKI = [String.raw`
=== start | Getting started | Guides | Your first hour, from the bottom of the hole to your first finished research.
You fall into the Landing cave with one ~furnace~ [[furnace]], one ~coal_drill~ [[coal_drill]] and two ~coal_arm~ [[coal_arm|Coal arms]]. That's a whole tiny factory, and it runs on coal alone. Nothing lives in the Landing cave, so take your time.
## Your first production line
- Hand-mine 5 coal (black rocks) and 5 iron ore (purple-grey rocks with orange flecks). Tap a rock, then hold to keep going.
- Put the Coal drill on an iron rock. Tap it and add coal.
- Put the Furnace where the drill's orange arrow points and fuel it. Ore goes in, iron plates come out.
- Use the Coal arms to unload the furnace or feed it. An arm grabs from its cyan side and drops on its orange side.
## Getting power
- A [[generator]] takes 20 iron plates in all, counting its gears. After that, craft a [[power_pole]] and an [[assembler]]. The pole and the [[glow_circuit|glow circuits]] need glow shards, so visit the teal crystals.
- Machines within 4 tiles of a pole get power. Poles within 7 tiles of each other link up by themselves.
- Craft a [[lab]] and put it in a pole's reach.
- Set the Assembler to [[rust_pack|Rust Packs]] and get them into the Research Station.
## What to research first
All twelve [[tier-1|Tier 1]] techs cost only Rust Packs. A good order:
- **Copper Smelting**, then **Copper Wire**. Without them you can't make [[glow_pack|Glow Packs]], and everything after Tier 1 needs those.
- **Faster Furnaces**, **Better Drills** and **Faster Arms**. Cheap, permanent speed for machines you already own.
- **Belt Splitters**, as soon as one line has to feed two machines.
- **Bigger Bag I**. Twelve item types fills up sooner than you'd think.
## Good to know
- Nothing in the cave can hurt you. Creatures go for your walls and machines. See [[creatures]].
- Machine-made beats handmade. An Assembler is twice as fast as your hands and never gets bored.
- Picking up a building returns it and everything inside it, every time. Rearranging is free.
- Finishing **Lamps** switches on [[raids]]. Have a few lamps ready to place when you do.
- The game saves every 20 seconds, and whenever you leave the app.

=== controls | Controls and menus | Guides | Tapping, building, dragging items and every button on the screen.
Everything is a tap. There's no joystick and nothing to time.
## Moving and mining
<<img mining|The miner swinging a pickaxe at a cracked iron rock, with copper, coal and crystals around him|Everything cracks as you mine it. On plain rock, the cracks show how close it is to breaking. On ore and crystals, they fade once you stop.>>
- Tap the floor to walk there. Tap a rock to walk over and mine it.
- Hold on a rock to keep mining. When it breaks, you step into the gap and start on the next one in line, so holding digs a tunnel.
- Tapping fast isn't quicker than holding.
- You can walk over belts, rails, pipes and poles, and squeeze between machines that touch.
- Pinch to zoom, or use the + and - buttons.
## Building
- **Build** lists what you're carrying. Anything not researched yet stays hidden.
- Tap the spot, use **Turn** to rotate, then **Place**. If you have more of the same, you stay in placing mode. Belts and rails step forward by themselves.
- Arrows show direction. For arms, cyan is the side it grabs from and orange is the side it drops on.
- **Pick up** mode takes things back with a tap.
- Building on top of loose items scoops them into your bag.
## Moving items by hand
- Tap a machine to open it, then drag items between your bag and its slots.
- **Quick fill** moves in everything that machine can use.
- In a [[chest]], **Quick sort** drops in everything that matches what's already there, and **Take all** empties it.
## Your bag
The bag is limited by item types, not by amount. You start with 12 types. One type can stack as high as you like. Every bag tech together takes you to 47.
## Hand crafting
You can queue 16 crafts. If a recipe needs parts you don't have, the game crafts those first, as long as you've got the raw materials and the research. Cancelling gives everything back.
## Settings
| Setting | What it does |
| Sound, Music, Effects, Ambience | One switch for everything, plus a slider for each |
| Screen shake, Vibration | On or off |
| Performance mode | Turns off particles and screen effects. Try it on older phones |
| Cloud autosave | Uploads your save about every 5 minutes once you've signed in |
| Language | 11 languages, or Auto to follow your phone |
| Watch intro, Watch ending | Replays the cutscenes. The ending shows up after you've earned it |
| Reset tutorial hints | Brings back the nine starter tips |

=== modes | Game modes and saves | Guides | Normal, Creative, world seeds, save slots and cloud saves.
## Normal and Creative
| | Normal | Creative |
| Hand crafting | Costs materials and time | Free and instant |
| Placing buildings | Uses up the item | Free |
| Research | You earn it | Everything is unlocked |
| Achievements | Yes | No |
| Machines, power, creatures | Same | Same |
## World seeds
Type a seed when you start a new game, or leave it blank for a random one. Numbers and words both work. The same seed always gives the same caves. Your seed is shown on the pause screen.
## Saves
- There are three save slots. Deleting one asks first.
- The game saves every 20 seconds and whenever you switch apps.
- Cloud saves use Google Play Games, with one cloud save per slot. When you restore, you choose which slot it goes into.
## How long is it?
The game is balanced for about 15 hours on a first run. A very fast player can do it in about 8, and a relaxed one takes 20 or more.

=== tips | Tips and tricks | Guides | Things the tutorial doesn't tell you, straight from how the game works.
## Mining
- A drill speeds up with every ore tile under it. A Mining drill on four ore tiles is four times faster than on one, so line it up before you place it.
- Your pick gets 1 ore a hit. **Stack Training** and **Stress Analysis** add 1 each.
- For crystals it's **Second Crystal Processing** and **Deep Crystals**. Each doubles the shards, for 4 a hit with both.
- If the drill's output is blocked, it stops. No ore is wasted.
## Building
- One [[steam_gen]] can run every [[turbine]] that touches it. Each extra turbine burns more coal but adds a full 720 kW.
- Generators only burn fuel for power you use. Extra generators cost nothing while idle.
- If power runs short, machines closest to a generator stay on and the far ones go dark. Put your labs and lamps near the power.
- A machine holds up to 10 crafts' worth of each input. Long belts of spare parts aren't needed.
- Assemblers stop at 40 finished items. Furnaces stop at 100 plates.
## Exploring
- The rock between caves is at least 5 tiles thick, and each of those tiles holds 10 stone when you dig by hand. [[explosives]] clear it in one go.
- Rock tiles give stone when you mine them, but nothing when you blow them up.
- Iron, coal and crystal rocks hold twice as much once you leave the Landing cave. Copper is the opposite: your home patches are the richest in the world.
- The [[dig_mech]] keeps all the stone it digs.
## Research
- Switching to another tech keeps the progress on the old one.
- Every Research Station works on the same tech, so ten stations really are ten times faster.
- Late techs eat packs by the thousand. Automate each pack the moment you unlock it.

=== power | Power | Factory | Every generator compared, plus poles, batteries and what happens when you run out.
<<img water|Steam generators, turbines and a water wheel beside an underground lake|Two boilers with their turbines, a water pump and a water wheel sharing one lake.>>
Power is measured in kW. Connect a generator to your machines with poles and it works. There's no fuse to blow.
## Generators compared
| Generator | Power | Runs on | Fuel lasts | Needs |
| ~generator~ [[generator]] | 360 kW | Coal | 30 s | Nothing, you have it from the start |
| ~turbine~ [[turbine]] with a [[steam_gen]] | 720 kW each | Coal | 30 s | Boiler touching water, turbine touching the boiler |
| ~water_wheel~ [[water_wheel]] | 300 kW | Nothing | Forever | Touching water |
| ~thermal~ [[thermal]] | 540 kW | Nothing | Forever | At least 2 lava tiles underneath |
| ~oil_gen~ [[oil_gen]] | 960 kW | Crude oil | 7 s | A pipe or an arm |
| ~crystal_gen~ [[crystal_gen]] | 1,200 kW | Deep shards | 90 s | Nothing else |
| ~hydro_turbine~ [[hydro_turbine]] | 1,500 kW | Nothing | Forever | Touching water, 3x3 space |
| ~nuclear~ [[nuclear]] | 2,400 kW | Fuel rods | 4 min | Piped water |
"Fuel lasts" is at full load. At half load it lasts twice as long.
**Reactor Cooling** takes the nuclear generator to 3,600 kW, **Uranium Enrichment** doubles how long a rod lasts, and **Efficient Boilers** gives steam 50% more out of each coal.
## Poles
| Pole | Links to poles within | Powers machines within |
| ~power_pole~ [[power_pole]] | 7 tiles | 4 tiles |
| ~long_pole~ [[long_pole]] | 12 tiles | 7 tiles |
- **Pole Network** adds 2 tiles to a power pole's link, 4 to a long pole's, and 1 to both reaches.
- **Superconducting Wire** adds twice that again.
- When two poles are of different kinds, the shorter link range counts.
## Running out
Machines nearest a generator are powered first. When the supply runs out, everything further away switches off completely. Nothing runs slow. Watch the power bar at the top: it turns orange and pulses when you're short.
## Batteries
A [[battery]] stores 6,000 kW-seconds and gives back up to 200 kW, so a full one covers 200 kW for 30 seconds. **Battery Banks** triples the storage. They only charge from power nobody else is using.
## What machines use
<<img lava|Two thermal generators sitting on a lava pool in a moss warren|Thermal generators sit right on the lava. Lava can't hurt you or your machines.>>
Every machine's page lists its power use. The hungriest are the [[super_assembler]] (400 kW), [[large_assembler]] (150 kW), [[refinery]] and [[crystal_drill]] (120 kW each). Idle machines use nothing.

=== belts | Belts and splitters | Factory | Moving things in bulk: speeds, splitters, tunnels and bridges.
A belt tile holds two items and passes them along. Items wait at the end of a belt. They never fall off.
## Speeds
| Belt | Items a minute | Notes |
| ~conveyor~ [[conveyor]] | About 180 | From the start |
| ~fast_conveyor~ [[fast_conveyor]] | About 330 | Needs [[lubricated_gear|lubricated gears]] |
**Composite Belts** makes fast conveyors move 50% faster.
## Corners and merging
Belts turn into corner pieces by themselves when one feeds another from the side. A belt accepts items from behind and from both sides, but not head-on.
## Splitters
The [[splitter]] is two tiles wide and shares items evenly between its outputs. If one side is full, everything goes down the other.
Tap it to set a filter. Your chosen item leaves by the top (or left) side, everything else by the other. A filtered splitter is strict: if the filtered lane backs up, the line waits.
## Going under and over
| Piece | Gap it crosses | Unlocked by |
| ~underground_belt~ [[underground_belt]] | 4 tiles | Underground Belts |
| ~elevated_belt~ [[elevated_belt]] | 8 tiles | Elevated Belts |
| ~underground_pipe~ [[underground_pipe]] | 7 tiles | Pipes |
Place the entrance, then the exit in a straight line in front of it. The pair links up by itself. Both belt pieces need [[moss_fiber]].
## All logistics pieces
<<machines Logistics>>

=== arms | Arms | Factory | Nine kinds of arm, how fast they swing and how to filter them.
Arms move items between belts, chests and machines. The cyan side grabs, the orange side drops. An arm only picks up something its target will take, so it won't stuff coal into an assembler that doesn't want it.
## Arms compared
| Arm | Reach | Items a minute | Filter | Power |
| ~coal_arm~ [[coal_arm]] | 1 | About 35 | No | Burns coal |
| ~arm~ [[arm]] | 1 | About 63 | No | 30 kW |
| ~fast_arm~ [[fast_arm]] | 1 | About 106 | No | 45 kW |
| ~sorter_arm~ [[sorter_arm]] | 1 | About 63 | Yes | 35 kW |
| ~fast_sorter_arm~ [[fast_sorter_arm]] | 1 | About 106 | Yes | 50 kW |
| ~long_arm~ [[long_arm]] | 2 | About 63 | No | 45 kW |
| ~fast_long_arm~ [[fast_long_arm]] | 2 | About 106 | No | 65 kW |
| ~long_sorter_arm~ [[long_sorter_arm]] | 2 | About 63 | Yes | 50 kW |
| ~fast_long_sorter_arm~ [[fast_long_sorter_arm]] | 2 | About 106 | Yes | 70 kW |
Those are the speeds with no research. The [[cart_loader]] is a tenth kind that works on [[rails|mine carts]].
## Research that helps
- **Faster Arms:** 40% faster swings.
- **Stack Arms:** two items a swing, for every arm you own.
- **Electric Motors:** another 25% speed.
- **Smart Arms:** up to 3 filters on one arm, tried in the order you picked them.
- **Arm Speed:** 6% more per level, forever. See [[tier-7]].
## Fuel tricks
A Coal arm that's moving coal tops up its own tank from what it carries. Use one to feed a line of coal machines and it never needs you.

=== assembling | Smelting and assembling | Factory | Which machine makes what, and how fast each one is.
## Speed compared with your hands
| Machine | Speed | Size | Makes |
| Your hands | 1x | - | Anything you've unlocked, except machine-only recipes |
| ~assembler~ [[assembler]] | 2x | 2x2 | Any normal recipe |
| ~smart_assembler~ [[smart_assembler]] | 3x | 2x2 | Any normal recipe |
| ~large_assembler~ [[large_assembler]] | 4x | 3x3 | Any normal recipe |
| ~super_assembler~ [[super_assembler]] | 6x | 4x4 | Only the three drill sections |
**Fast Assemblers** makes them all 25% faster, and **Overclocked Assemblers** 50% faster on top. **Quick Hands** speeds up your hands instead.
## Smelting
| Machine | Seconds a plate | Plates a minute | Fuel |
| ~furnace~ [[furnace]] | 3.2 | 18 | 1 coal per 8 plates |
| ~electric_forge~ [[electric_forge]] | 1.6 | 37 | 90 kW |
- Furnaces handle iron, copper and lead. Copper needs the **Copper Smelting** tech. Lead doesn't.
- A furnace sticks to one metal at a time. Empty it to switch.
- [[steel_plate]] isn't smelted. It's an assembler recipe: 3 iron plates and 1 coal.
- **Deep Forge** doubles the Electric forge again.
## Machines with their own recipes
- The [[refinery]] turns crude oil into [[lubricant]] or [[sulfur]].
- The [[wire_loom]] makes 4 [[copper_wire]] from a plate. An assembler gets 2.
- The [[super_assembler]] builds the drill sections for the [[surface-drill]].
## Work out a whole line
Use the [[calculator]] to see how many machines any item needs.
## All production machines
<<machines Production>>

=== fluids | Oil, water and pipes | Factory | Pumping, piping and refining, and which machines drink what.
<<img oil|Three pumpjacks feeding a pipe that runs to two refineries and an oil generator|Three pumpjacks on one pipe, feeding two refineries and an oil generator.>>
There are two fluids: [[crude_oil]] and [[water]]. Pipes carry both.
## Oil
- Put a [[pumpjack]] on oil. On a full 2x2 patch it pumps about 180 a minute.
- A [[drill]] can mine oil too, at less than half the speed. That's how you get your first few barrels before Pumpjacks.
- Crude oil also travels on belts, in arms and in your bag. Pipes are just the tidy way.
- Oil turns up in the outer caves, two or more caves away from your landing spot.
## Water
- A [[water_pump]] on a shore pushes 2 water a second into a pipe.
- Water only travels by pipe.
- The [[nuclear]] uses 1 every 5 seconds and the [[scrubber]] 1 every 6. One pump easily runs ten of either.
- Steam generators, water wheels and hydro turbines don't need a pipe. They just have to touch the shore.
## Pipes
- Pipes join to their neighbours by themselves and hand fluid to any machine they touch that wants it.
- Each tile holds 3 units. Keep oil and water on separate pipes so one doesn't clog the other.
- [[underground_pipe|Underground pipes]] cross a 7-tile gap.

=== rails | Rails and mine carts | Factory | Hauling between caves: laying track, stations, loaders and smart routing.
<<img rails|A loop of mine rail with carts and two stations, below a row of big machines|A rail loop with two stations. Carts keep circling and drop off what each station asks for.>>
Rails are the cheapest way to cover distance: 4 tiles of track cost 2 iron plates and 2 stone.
## A simple line
- Lay [[mine_rail]] in a line. Pieces link up by themselves.
- Put a [[chest]] beside the track at each end.
- Drop a [[mine_cart]] on it. At a dead end, the cart empties into the chest there. If it arrives empty, it fills up from the chest instead. Then it turns around.
A cart carries 24 items and moves 3 tiles a second. **Powered Carts** doubles that and **Express Rails** adds 50% more.
## Stations
A [[rail_station]] replaces a piece of track. Carts stop, unload what the station wants into its crate, and roll on. Tap it to tick the items it should take. Tick nothing and it takes everything. Arms can empty the crate.
## Loaders
The [[cart_loader]] is an arm for carts. A cart waits about 2.5 seconds beside a powered loader, so it can load or unload mid-line without a dead end.
## Junctions
- Track can't fork until you research **Rail Junctions**. After that, carts take turns at each fork.
- With **Cart Networks**, a loaded cart picks the branch that leads to a station wanting its cargo.

=== research | Research | Factory | Science packs, Research Stations and how the seven tiers fit together.
Put science packs into a [[lab]], tap it and pick a tech. All your stations work on that one tech together.
## The seven packs
| Pack | Made from | You'll need it from |
| ~rust_pack~ [[rust_pack]] | Iron plate, gear | [[tier-1]] |
| ~glow_pack~ [[glow_pack]] | Glow circuit, 2 copper wire | [[tier-2]] |
| ~echo_pack~ [[echo_pack]] | Glow circuit, echo shard, stone, copper wire | [[tier-3]] |
| ~wire_pack~ [[wire_pack]] | Circuit board, 2 copper wire | [[tier-3]] |
| ~oil_pack~ [[oil_pack]] | Plastic, crude oil, gear | [[tier-4]] |
| ~deep_pack~ [[deep_pack]] | Deep shard, plastic, glow circuit, copper wire, lead plate | [[tier-5]] |
| ~atom_pack~ [[atom_pack]] | Fuel rod, deep shard, glow circuit, copper wire, 2 lead plates | [[tier-6]] |
## Speed
A powered station uses one pack every 3 seconds, or 20 a minute. More stations add up directly. The three **Research Boost** techs take that to about 45 a minute, and a long chain of small techs adds more.
## The tiers
- [[tier-1]]: faster basics and copper.
- [[tier-2]]: lights, steam, walls and the first big upgrades.
- [[tier-3]]: steel, rails, pipes and electric everything.
- [[tier-4]]: oil, processors, batteries and arrays.
- [[tier-5]]: deep crystals and huge machines.
- [[tier-6]]: uranium and the way out.
- [[tier-7]]: repeatable upgrades that never end.
## What you really need
Escaping takes 100 of the 172 one-off techs. The [[escape-path]] page has the full list, so you can skip the rest until you want them.

=== defense | Walls, lights and arrays | Factory | Keeping creatures out with light, sound and smell. There are no guns down here.
<<img defend|A lamplit base behind a stone and iron wall, with six creatures in the dark outside|Lamps, a floodlamp and a resonator behind stone and iron walls. The Lurker and the Spore Crawler are already regretting this.>>
You can't kill creatures, and you don't need to. Every defense makes them leave.
## What scares what
| Creature | Lamps | Resonator | Light or sound array | Smell array |
| ~lurker~ [[lurker]] | Yes | No | Yes | No |
| ~frost_mite~ [[frost-mite]] | Yes | No | Yes | No |
| ~spore_crawler~ [[spore-crawler]] | No | Yes | Yes | No |
| ~moss_stalker~ [[moss-stalker]] | No | Yes | Yes | No |
| ~glow_maw~ [[glow-maw]] | No | No | Yes | No |
| ~magma_crab~ [[magma-crab]] | No | No | Yes | No |
| ~lantern_slug~ [[lantern-slug]] | Attracted | No | Yes | Yes |
| ~rib_skitterer~ [[rib-skitterer]] | No | No | Yes | Yes |
The Light array and the Sound array each work on every creature. The Burst Suit does too.
## Range
| Defense | Range | Power |
| ~lamp~ [[lamp]] | 5 tiles | 10 kW |
| ~floodlamp~ [[floodlamp]] | 8 tiles | 40 kW |
| ~resonator~ [[resonator]] | 5 tiles | 15 kW |
| ~light_array~ [[light_array]] | 7-tile circle, 11 with Light Array II | 40 kW |
| ~sound_array~ [[sound_array]] | 10-tile cone, 15 and wider with Sound Array II | 60 kW |
| ~smell_array~ [[smell_array]] | 12-tile circle | 50 kW |
| ~combo_array~ [[combo_array]] | The light circle and the sound cone | 90 kW |
| ~triple_array~ [[triple_array]] | All three | 150 kW |
Everything here goes dead without power, so give your defenses a spot near the generators. See [[power]].
## Walls
| Wall | HP | Bites to break | Gate HP |
| ~stone_wall~ [[stone_wall]] | 60 | 12 | 30 |
| ~iron_wall~ [[iron_wall]] | 120 | 24 | 70 |
| ~steel_wall~ [[steel_wall]] | 320 | 64 | 160 |
- Bites are for a normal creature. A [[magma-crab]] does triple damage and a [[frost-mite]] about half.
- Walls stop you as well. Gates let you through and keep creatures out.
- Walls don't heal, so replace battered ones: pick the wall up and put it back.
## Burst Suit
The **Burst Suit** tech gives you a button that scares every creature within 6 tiles away for about 6 seconds. It uses 60% of the suit's charge, which refills in about 50 seconds. Scare 50 creatures this way for the Pest Control [[achievements|achievement]].

=== explosives | Explosives | Factory | Five charges for clearing rock, from a keg to an atomic bomb.
<<img blast|A demolition charge going off, with a round hole opening up in solid rock|A Demolition charge clears everything within 5 tiles. Yes, you can stand right next to it.>>
Place a charge, tap it to light it, and it goes off after 3.5 seconds. Charges only break cave rock. Your machines, your walls and you are perfectly safe.
| Charge | Clears | Tier | Key ingredient |
| ~powder_keg~ [[powder_keg]] | 2 tiles around it | 2 | Coal and stone |
| ~blast_charge~ [[blast_charge]] | 3 tiles | 3 | Brimstone |
| ~demo_charge~ [[demo_charge]] | 5 tiles | 4 | Sulfur, brimstone |
| ~seismic_charge~ [[seismic_charge]] | 8 tiles | 5 | Deep shards, brimstone |
| ~atomic_charge~ [[atomic_charge]] | 12 tiles | 6 | Fuel rods, brimstone |
## Good to know
- Blown-up rock leaves no stone behind. If you need stone, dig it.
- The outer edge of the world can't be broken by anything.
- All but the atomic charge are on the [[escape-path]].
- Every charge past the keg needs [[brimstone]] from an [[ember-basin]].

=== vehicles | Coal Buggy and Dig Mech | Factory | Two things to ride: one is fast, the other eats walls.
Craft one, and a **Ride** button appears while it's in your bag. You can only ride one at a time.
| | Coal Buggy | Dig Mech |
| Tech | Tier 3, Coal Buggy | Tier 5, Dig Mech |
| Speed | 1.5x walking | 0.85x walking |
| Fuel | Coal | None |
| Mining | No, hop out first | 3x3 rock every 2 seconds |
## ~coal_buggy~ Coal Buggy
<<img buggy|The miner driving a red Coal Buggy through a tunnel|>>
The tank holds 20 coal at 30 seconds each, so a full one lasts 10 minutes of driving. It burns nothing while parked. Tap **Fuel** to fill it from your bag. See [[coal_buggy]].
## ~dig_mech~ Dig Mech
<<img mech|The orange Dig Mech drilling into a rock wall, sparks flying|>>
Tap rock to clear a 3x3 block, or 5x5 after **Heavy Drill Heads**. All the stone goes into your bag. It's the best way to join caves together, and Heavy Drill Heads is on the [[escape-path]] anyway. See [[dig_mech]].

=== fog | Cave fog | The cave | Pollution: what makes it, what it does and how to get rid of it.
Working machines give off fog. It builds up around them, seeps into the area next door and slowly fades. Where it's thick you'll see a green haze.
## What fog does
Fog is measured in percent. You can read it on a [[scrubber]].
| Fog | Effect |
| 10% | Creatures within 16 tiles start drifting toward you |
| 15% | You start to slow down |
| 30% | You get a warning about thick air |
| 60% | [[raids|Raids]] can begin |
| 75% | Walking and hand mining are 40% slower, the most it can do |
| 150% | [[glow-maw|Glow Maws]] join the raids |
Creatures also move faster in fog, up to double speed.
## Who makes the most
| Machine | Fog rate |
| [[oil_gen]] | 1.8 |
| [[refinery]] | 1.2 |
| [[generator]] | 1.0 |
| [[steam_gen]] | 0.8 |
| [[furnace]], [[large_assembler]], [[super_assembler]] | 0.7 |
| [[coal_drill]], [[pumpjack]], [[smart_assembler]] | 0.6 |
| [[drill]] | 0.5 |
| [[assembler]], [[electric_forge]], [[crystal_drill]] | 0.4 |
| [[wire_loom]], [[nuclear]], [[crystal_gen]] | 0.3 |
| [[lab]] | 0.15 |
Water wheels, hydro turbines, thermal generators and turbines are completely clean. So are belts, arms and anything idle.
## Clearing it
- Spread out. Fog is counted in 8x8-tile squares, so two small factories are cleaner than one dense one.
- **Pollution Filters** cuts all fog by 30%.
- A [[scrubber]] cleans about 2% a second from its own square and a third of that from its neighbours.
- **Quiet Machines** halves how far away creatures notice fog.
- **Radiation Shielding** halves the slowdown and makes nuclear generators clean.
- **Pollution Neutralizer** in [[tier-5]] ends fog for good.
Fog isn't saved. It starts at zero when you load.

=== raids | Raids | Creatures | When creatures come for your machines, and how to stop them.
Raids start once you've researched **Lamps** and fog around a working machine passes 60%. Creatures then turn up in that cave and head for your machines, even in the Landing cave.
## What to expect
- Up to two arrive at a time, with at least 25 seconds between groups.
- At 60% fog you get one raider. Each extra 60% allows one more, up to six at once.
- Raiders are [[lurker|Lurkers]] and [[spore-crawler|Spore Crawlers]]. Past 150% fog, [[glow-maw|Glow Maws]] too.
- They leave after about 4 minutes, or sooner if the fog drops below 24%.
## Damage
A machine breaks after 12 bites and is gone for good. If nothing bites it for 3 seconds it starts to heal, and it's as good as new within about half a minute. A machine that's been bitten turns red.
## Stopping one
- Put a [[floodlamp]] and a [[resonator]] in your smokiest area. Between them they turn away every raider under 150% fog.
- For Glow Maws you need a [[light_array]], a [[sound_array]] or the Burst Suit.
- Cut the fog. No fog, no raids. See [[fog]].
- Walls buy time, because raiders stop to chew through them.
See off one raider for the Hold The Line [[achievements|achievement]].

=== world | The cave system | The cave | 66 caves, one map: how the world is laid out and what's where.
<<world>>
Every world is a grid of nine by nine spaces. 66 of them are caves and the rest is solid rock. You land in the middle.
@ Caves: 66
@ Map size: 690 x 690 tiles
@ Cave size: up to 72 x 72 tiles
@ Rock between caves: 5 tiles or more
@ Edge: unbreakable
## How it's arranged
| Distance from the middle | What you'll find |
| Landing cave | Iron, copper, coal and glow crystals. No creatures. Laid out the same in every world |
| 1 cave away (8 caves) | The same, with twice as much in each rock. Some lead, echo crystals and water |
| 2 or more caves away | Everything, including echo crystals in every cave, lava, oil, uranium and deep crystals |
| The outer edge | Eight [[crystal-vault|crystal vaults]] |
## What's guaranteed
Every world has at least eight caves with water, sixteen with lava and sixteen with oil. The game also tops up rare ores, so there's always enough to finish.
## Biomes
Forty caves belong to a biome, eight of each kind: [[glow-grotto]], [[frost-hollow]], [[ember-basin]], [[moss-warren]] and [[bone-pit]]. Each has its own creature and its own material. A cave's name tells you what it is: "Gloom grotto" is a glow grotto, "Rust pit" is a bone pit.
Fourteen caves are huge open caverns. They make great factory sites.
## Finding your way
- The map fills in as you walk. You see about 14 tiles around you, but not through rock.
- **Cave Scanner** marks ore in caves you haven't opened yet. **Cave Scanner II** adds crystals.

=== resources | Ores and crystals | The cave | Everything you can dig up, where it is and how much a rock holds.
| Resource | Found | Per rock | Mined by |
| ~n_iron~ [[iron_ore]] | Everywhere | 1,200 at home, 2,400 further out | Any drill |
| ~n_copper~ [[copper_ore]] | Everywhere | 1,200 at home, about 100 further out | Any drill |
| ~n_coal~ [[coal]] | Everywhere | 1,200 at home, 2,400 further out | Any drill |
| ~n_lead~ [[lead_ore]] | About half of the other caves | About 400 | Any drill |
| ~n_oil~ [[crude_oil]] | 2+ caves out | 800 | Pumpjack or Mining drill |
| ~n_uranium~ [[uranium_ore]] | 2+ caves out | 800 | Mining drill |
| ~n_glow~ [[crystal_shard|Glow crystal]] | Everywhere | 270 at home, 540 further out | Crystal drill |
| ~n_echo~ [[echo_shard|Echo crystal]] | Every cave 2+ out, some nearer | 540 | Crystal drill |
| ~n_deep~ [[deep_shard|Deep crystal]] | 2+ caves out, vaults | 810 | Crystal drill |
| ~n_glowcap~ [[glowcap]] | [[glow-grotto]] | 400 | Mining drill |
| ~n_frost~ [[frost_salt]] | [[frost-hollow]] | 400 | Mining drill |
| ~n_brimstone~ [[brimstone]] | [[ember-basin]] | 400 | Mining drill |
| ~n_moss~ [[moss_fiber]] | [[moss-warren]] | 400 | Mining drill |
| ~n_bone~ [[bone_dust]] | [[bone-pit]] | 400 | Mining drill |
Your pick can mine all of them. "Any drill" includes the [[coal_drill]].
## Making ore last
- The world holds only about 125,000 copper and 125,000 lead, against 2.5 million iron. Around 25,000 of that copper is in the Landing cave, so don't walk away from it.
- The [[escape-path]] uses roughly 43,000 copper, so you'll need patches from several caves.
- **Mining Productivity** in [[tier-7]] makes every rock last 10% longer per level.
- **Wide Drills** lets a drill also reach the ring of tiles around it, and **Mass Drills** makes that two rings.
- **Uranium Mining** doubles uranium speed.

=== landing-cave | Landing cave | Biomes | Home. Safe, dark and full of iron.
<<img landing|The Landing cave, with iron, copper, coal and glow crystals|The Landing cave. Ore sits in the same places in every world.>>
@ Creature: None
@ Ores: Iron, copper, coal, glow crystals
@ Distance: You're in it
The Landing cave is the only cave with the same layout every time: four patches each of iron, coal and glow crystals, and three of copper, all within about 14 tiles of where you land.
## Safe, mostly
Wandering creatures can't stay here. Anything that strays in gets turned around. [[raids|Raiders]] are the exception, and they only come if you let the [[fog]] build up.
## When to leave
You'll need lead, echo crystals and water before long, and none of them are here. Iron, copper and coal last a good while: each rock holds 1,200.

=== glow-grotto | Glow grotto | Biomes | Purple stone, teal mushrooms and slow, sweet slugs.
<<img glow-grotto|A purple and teal cave with a patch of glowing glowcaps and a Lantern Slug|A patch of glowcaps, and a Lantern Slug on its way somewhere.>>
@ Material: [[glowcap]]
@ Creature: [[lantern-slug]]
@ Extra ore: Coal, echo crystals
@ Caves: 8
Three patches of [[glowcap|glowcaps]] grow in every grotto. You need 6 for each [[light_array]], and nothing else uses them.
Extra coal makes it a decent spot for a steam plant, if there's water.
## Watch out for
[[lantern-slug|Lantern Slugs]] crawl toward lamps instead of away from them. Use a light, sound or smell array here.

=== frost-hollow | Frost hollow | Biomes | Pale blue ice, frost salt and something small and very quick.
<<img frost-hollow|An icy blue cave with snowy rock, frost salt, glow crystals and three Frost Mites|Frost salt crystals, glow crystals and a pack of Frost Mites.>>
@ Material: [[frost_salt]]
@ Creature: [[frost-mite]]
@ Extra ore: Glow crystals, lead
@ Caves: 8
[[frost_salt|Frost salt]] goes into two machines you'll want: the [[scrubber]] (3) and the [[nuclear]] (8).
With extra glow crystals and lead as well, a frost hollow is one of the best caves to settle.
## Watch out for
[[frost-mite|Frost Mites]] come in threes and they're the fastest thing down here. They hate lamps, so light the place first.

=== ember-basin | Ember basin | Biomes | Warm red rock, brimstone and crabs that wreck walls.
<<img ember-basin|A dark cave with glowing cracks, a patch of yellow brimstone and a Magma Crab|Brimstone, with iron close by and a Magma Crab on patrol.>>
@ Material: [[brimstone]]
@ Creature: [[magma-crab]]
@ Extra ore: Iron, coal
@ Caves: 8
[[brimstone|Brimstone]] is what turns a firecracker into a bomb. Every charge from the [[blast_charge]] up needs it, and so does the [[smell_array]]. The [[escape-path]] needs explosives research, but not brimstone itself.
Extra iron and coal make this the natural place for steel.
## Watch out for
[[magma-crab|Magma Crabs]] ignore lamps and resonators, and hit walls three times as hard as anything else. Bring an array.

=== moss-warren | Moss warren | Biomes | Green, soft and quiet, with something in it that runs.
<<img moss-warren|A mossy green cave with a small lake and a Moss Stalker|Moss, a small lake and a Moss Stalker minding its own business.>>
@ Material: [[moss_fiber]]
@ Creature: [[moss-stalker]]
@ Extra ore: Copper, glow crystals
@ Caves: 8
[[moss_fiber|Moss fiber]] binds [[underground_belt|underground]] and [[elevated_belt|elevated belts]], and the [[smell_array]] needs 6.
Copper is the scarcest common ore. The rocks out here are small, but there are extra patches of them.
## Watch out for
[[moss-stalker|Moss Stalkers]] rush you from up to 7 tiles away. A [[resonator]] keeps them off.

=== bone-pit | Bone pit | Biomes | Dusty, bleached and rattling with skitterers.
<<img bone-pit|A dusty tan cave with rows of bones, a horned skull and a Rib Skitterer|Bone fields. Grind them for steel walls.>>
@ Material: [[bone_dust]]
@ Creature: [[rib-skitterer]]
@ Extra ore: Lead, iron
@ Caves: 8
[[bone_dust|Bone dust]] goes into [[steel_wall|steel walls]] and [[steel_gate|steel gates]], 3 each.
It's also the richest cave for lead, which you'll want by the hundred for batteries, packs and reactors.
## Watch out for
[[rib-skitterer|Rib Skitterers]] are quick and bite walls half again as hard. Lamps don't bother them. Smell does.

=== crystal-vault | Crystal vault | Biomes | Eight caves on the edge of the world, packed with crystal.
<<img crystal-vault|A violet cave dotted with glow, echo and deep crystals, with a Glow Maw nearby|All three crystals in one cave.>>
@ Material: Glow, echo and deep crystals
@ Creature: No special one
@ Extra ore: All three crystals
@ Caves: 8, always on the outer edge
Vaults are where late-game science comes from. Each one has extra patches of all three crystals, and those extra crystals hold 810 shards apiece.
There's no vault creature, but one ordinary wanderer lives in each, like in any other cave.
## How to use one
- Bring [[crystal_drill|Crystal drills]]. Ordinary drills can't mine crystal.
- Run [[rails]] back home. Vaults are always four caves out, so belts take a while.
- A [[crystal_gen]] burns deep shards, so a vault can power itself.

=== creatures | Creatures | Creatures | Eight kinds, no fighting. Who lives where and what sends them running.
<<img creatures|All eight creatures in two rows, wide-eyed, in front of a Light array|All eight, mid-panic in front of a Light array. Top: Lurker, Spore Crawler, Glow Maw and Lantern Slug. Bottom: Frost Mite, Magma Crab, Moss Stalker and Rib Skitterer.>>
Creatures can't hurt you, and you can't hurt them. They chew on walls that stand between you and them, and on machines during [[raids]].
| Creature | Lives in | Speed | Wall damage | Driven off by |
| ~lurker~ [[lurker]] | Any cave | 1x | 5 | Lamps |
| ~spore_crawler~ [[spore-crawler]] | Any cave | 1x | 5 | Resonator |
| ~glow_maw~ [[glow-maw]] | Any cave | 1x | 5 | Arrays only |
| ~lantern_slug~ [[lantern-slug]] | [[glow-grotto]] | 0.6x | 5 | Arrays, smell |
| ~frost_mite~ [[frost-mite]] | [[frost-hollow]] | 1.7x | 3 | Lamps |
| ~magma_crab~ [[magma-crab]] | [[ember-basin]] | 0.8x | 15 | Arrays only |
| ~moss_stalker~ [[moss-stalker]] | [[moss-warren]] | 1x, 2.3x rushing | 5 | Resonator |
| ~rib_skitterer~ [[rib-skitterer]] | [[bone-pit]] | 1.2x | 8 | Arrays, smell |
"Arrays" means the [[light_array]] and the [[sound_array]]. Both work on everything. See [[defense]] for ranges.
## How they behave
- Each cave outside the Landing cave has one Lurker, Spore Crawler or Glow Maw. Biome caves also have two or three of their own.
- They wander until thick [[fog]] pulls them toward you.
- Outside of raids, they only bite a wall if you're on the other side of it, within 9 tiles.
- You'll hear a sting the first time one comes into view.

=== lurker | Lurker | Creatures | A shy thing that can't stand a lit room.
@ Lives in: Any cave but the Landing cave
@ Speed: 1x
@ Wall damage: 5
@ Afraid of: Lamps, floodlamps, your headlamp, light and sound arrays
@ Raids: Yes
Lurkers are the most common creature and the easiest to deal with. A powered [[lamp]] keeps them 5 tiles away and a [[floodlamp]] 8.
The **Headlamp** tech gives you a light of your own that keeps them about 3 tiles back wherever you walk.

=== spore-crawler | Spore Crawler | Creatures | A walking mushroom with sensitive hearing.
@ Lives in: Any cave but the Landing cave
@ Speed: 1x
@ Wall damage: 5
@ Afraid of: Resonators, light and sound arrays
@ Raids: Yes
Lamps mean nothing to a Spore Crawler. It's sound they can't bear, so put a [[resonator]] next to your lamps. You need echo shards for one, which means a trip out of the Landing cave.

=== glow-maw | Glow Maw | Creatures | Big, round and not impressed by your lamps.
@ Lives in: Any cave but the Landing cave
@ Speed: 1x
@ Wall damage: 5
@ Afraid of: Light and sound arrays, Burst Suit
@ Raids: Only above 150% fog
Neither a lamp nor a resonator will move a Glow Maw. You need a [[light_array]], a [[sound_array]] or the Burst Suit. Until you have one, keep your [[fog]] below 150% and they'll stay out of your raids.

=== lantern-slug | Lantern Slug | Creatures | It loves your lamps. That's the problem.
@ Lives in: [[glow-grotto]]
@ Speed: 0.6x
@ Wall damage: 5
@ Afraid of: Light, sound and smell arrays
@ Attracted to: Lamps and floodlamps
The only creature that comes toward light. It crawls up to a lamp and stays there. It'll follow your headlamp too. The slowest thing in the cave, and it never joins raids, so it's more of a houseguest than a threat.
You can use that: a lamp off to the side will keep slugs away from everywhere else.

=== frost-mite | Frost Mite | Creatures | Tiny, fast and always in a group of three.
@ Lives in: [[frost-hollow]]
@ Speed: 1.7x
@ Wall damage: 3
@ Afraid of: Lamps, floodlamps, your headlamp, light and sound arrays
Quick on its feet, but it has the weakest bite down here. A stone wall holds a single mite for 20 bites. Any lamp sends them off.

=== magma-crab | Magma Crab | Creatures | Slow, armoured and murder on walls.
@ Lives in: [[ember-basin]]
@ Speed: 0.8x
@ Wall damage: 15
@ Afraid of: Light and sound arrays, Burst Suit
A Magma Crab gets through a stone wall in 4 bites and an iron one in 8. Even steel only takes 22. Don't rely on walls here. Use an array.

=== moss-stalker | Moss Stalker | Creatures | Minds its own business until you get close.
@ Lives in: [[moss-warren]]
@ Speed: 1x, 2.3x when it rushes
@ Wall damage: 5
@ Afraid of: Resonators, light and sound arrays
A stalker wanders like anything else until you're within 7 tiles, then charges. It can't hurt you, but it'll make you jump. A [[resonator]] keeps them 5 tiles off.

=== rib-skitterer | Rib Skitterer | Creatures | All legs and ribs. Hates a bad smell.
@ Lives in: [[bone-pit]]
@ Speed: 1.2x
@ Wall damage: 8
@ Afraid of: Light, sound and smell arrays
Faster and bitier than average, and lamps don't bother it. The [[smell_array]] covers the widest circle against skitterers, 12 tiles.

=== surface-drill | The Surface Drill | Escape | Your way out. What it takes and how to put it together.
<<img drill|The finished Surface Drill, standing in a lamplit clearing|The finished Surface Drill. It fills a 3x3 space.>>
The Surface Drill is the goal of the whole game. Place it and you ride it home.
## The parts
| Part | Needs |
| ~drill_shaft~ [[drill_shaft]] | 120 steel plate, 90 gears, 60 copper plate, 30 lubricated gears, 30 lead plate, 15 deep shards, 12 processors |
| ~drill_core~ [[drill_core]] | 80 copper wire, 60 steel plate, 40 deep shards, 40 lead plate, 30 advanced circuits, 24 processors, 12 fuel rods |
| ~drill_plant~ [[drill_plant]] | 60 steel plate, 60 copper plate, 40 lead plate, 30 fuel rods, 30 pipes, 30 glow circuits, 15 deep shards, 12 batteries |
| ~surface_drill~ [[surface_drill]] | One of each part and 30 glow circuits |
The three parts can only be made in a [[super_assembler]]. At base speed each takes under a minute once the ingredients are in.
## Raw materials for the whole thing
About 1,390 iron ore, 800 copper ore, 360 coal, 200 lead ore, 190 crude oil, 190 glow shards, 130 uranium ore and 70 deep shards. That's not counting fuel.
The parts are the easy bit. The research is what takes the time: see the [[escape-path]].
## What happens next
<details><summary>Ending spoiler</summary><p>Placing the drill plays the ending. It climbs through every layer of the cave and bursts out into daylight. Then you see your time, techs, machines and world seed. You can go back to the title or keep playing in the same world, and "Watch ending" appears in Settings.</p></details>

=== escape-path | The escape path | Escape | Every tech you need for the Surface Drill, and nothing you don't.
You need 100 techs to build the [[surface-drill]]. The other 72 one-off techs are optional, though plenty of them will save you hours.
## Why so many?
The **Surface Drill Blueprint** won't start until 17 key techs are done: Floodlamps, Efficient Boilers, Steel Walls, Pole Network, Blasting Powder, Electric Motors, Wide Drills, Cave Scanner, Sturdy Belts, Demolition, Seismic Charges, Heavy Drill Heads, Battery Banks, Superconducting Wire, Reactor Cooling, Radiation Shielding and Crystal Power. It also sits at the end of a long chain of small techs that starts with **Deep Surveying** in Tier 2.
## Packs you'll need
<<path>>
## Worth it even though they're optional
- **Research Boost I, II and III.** They pay for themselves quickly on a path this long.
- **Large Assemblers** and **Electric Forge.** Double speed for the machines you have most of.
- **Crystal Drills.** The path needs over 47,000 Glow Packs, and every one of them takes 2 glow shards.
- **Belt Splitters** and **Underground Belts**, for your sanity.

=== achievements | Achievements | Escape | All 18, and how to get each one.
Achievements go to Google Play Games if you're signed in. They don't count in Creative.
| Achievement | How to get it |
| First Dig | Mine any ore or crystal by hand |
| Hot Stuff | Smelt your first plate |
| Hands Off | Place a drill |
| First Spark | Get a generator running |
| Assembly Line | Place an [[assembler]] |
| Let There Be Light | Place a [[floodlamp]] |
| Big Builder | Place 100 buildings |
| Blast Radius | Set off an [[explosives|explosive]] |
| Hold The Line | Outlast a [[raids|raider]] |
| Burst of Light | Use the Burst Suit |
| Pest Control | Scare off 50 creatures with the Burst Suit |
| Cave Cartographer | Visit five different [[world|biomes]] |
| Dig Deep | Ride the [[dig_mech]] |
| Echo Age | Finish every [[tier-3]] tech |
| Into The Deep | Finish every [[tier-5]] tech |
| Atomic Age | Finish every [[tier-6]] tech |
| Know It All | Finish every one-off tech |
| Daylight | Escape |
## Easy ones to miss
- Crystal vaults count as a biome for Cave Cartographer.
- For Hold The Line, let one raider live out its visit or lose interest when the fog drops. You don't have to be near it.

=== calculator | Factory calculator | Tools | Pick an item and a speed. Get the machines, the power and the ore.
<<calc>>

=== tier-1 | Tier 1: Foundations | Tech tree | Twelve cheap techs, all paid for with Rust Packs.
<<tier 1>>
=== tier-2 | Tier 2: Power and Light | Tech tree | Lights, steam, tougher walls and your first explosives.
<<tier 2>>
=== tier-3 | Tier 3: The Echo Age | Tech tree | Steel, rails, pipes and electric everything.
<<tier 3>>
=== tier-4 | Tier 4: Oil and Circuits | Tech tree | Oil, processors, batteries and arrays.
<<tier 4>>
=== tier-5 | Tier 5: The Deep | Tech tree | Deep crystals, enormous turbines and the Dig Mech.
<<tier 5>>
=== tier-6 | Tier 6: The Atomic Age | Tech tree | Uranium, reactors and the drill that takes you home.
<<tier 6>>
=== tier-7 | Endless upgrades | Tech tree | Five techs you can research again and again.
Each level costs 35% of the first level's price more than the one before. They open up after the **Atom Pack** tech.
<<tier 7>>
=== about | About the game | Tools | What Below the Glow is, and where these pages get their numbers.
Below the Glow is a factory game set in a giant cave. You fall in, build your way up from a single coal drill, and leave on a machine the size of a house. It's made by Goblin Stew for Android.
## In short
- One world of 66 caves, new every time, with seeds you can share.
- 177 techs in seven tiers.
- Eight creatures, no weapons.
- Four music tracks and a different sound for each biome.
- 11 languages: English, Spanish, Portuguese, German, French, Russian, Turkish, Indonesian, Japanese, Korean and Traditional Chinese.
## About this wiki
Recipes, costs, ranges and speeds come from the game files of version 1.0.13. Belt, arm and drill speeds were measured by running the game. Unless a page says otherwise, numbers are for a fresh game with no research. Pictures are from the game too. The world map shows seed 11.
`];
