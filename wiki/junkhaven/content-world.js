/* Junkhaven wiki text, part 1: basics, world, bosses, characters.
   Format: "=== id | Title | Category | one-line summary" starts an article.
   ## and ### headings, "- " lists, "| a | b |" tables (first row = headers),
   "@ key: value" lines make the fact box, [[id|label]] links to another article. */
window.WIKI = [String.raw`
=== start | Getting started | Basics | Your first few days, from the drone drop to your first settler.
One of [[debra|D.E.B.R.A.]]'s drones drops you in the [[suburbs]] like a sack of scrap. [[kathyrn|Kathyrn]] patches you up, clips a radio to your suit and hands out the first jobs. Follow her quests: they teach every system in order.
## First day
- Gather 10 Scrap and 10 Wood. Show Kathyrn, then keep them: they pay for your first build.
- Take her old computer and build the Computer Shed. That spot becomes the middle of your [[village]], so pick open ground.
- Build a Workbench, craft any weapon, then craft a Scrap Multitool and equip it from the Bag.
- Strip the old wreck by the road for 5 Scrap, 4 Cloth and the Gear Shift Knob, a +1% crit trinket.
- Put down a [[bed|bed]] before dark. Sleeping skips the night, and beds are respawn points.
## First week
- Build a Cooking Station and boil your pond water. Straight from the pond, it has a 1 in 5 chance of making you queasy. A Water Filter saves the firewood later. See [[survival]].
- Plant a Farm Plot and cook something. A cooked meal stops your hunger for a few minutes.
- Build a Settler House and put a bed inside. A newcomer arrives at dawn. Give them a [[settlers|job]].
- Stock a pantry. Settlers eat at 6 AM and 6 PM.
- Put up walls, a gate and a turret before the first [[raids|raid]].
## Good to know
- Nothing you craft or loot equips itself, and that includes your first weapon. Open the Bag and tap it. The hotbar only holds what you put there, too.
- From day 2, look out for red X marks in the dirt. See [[places-buried-treasure|buried treasure]].
- Crafting and building pull materials from nearby chests.
- Trees and rocks in the main world don't grow back. Trees sometimes drop saplings you can replant.
- The Field Guide Kathyrn gives you is a real object. Place it from the Bag and tap it to read the basics again.
- Save slots are separate worlds, and each world has its own difficulty and its own map.

=== controls | Controls and screen | Basics | Tapping, joystick, gamepad, keyboard and what the icons mean.
Junkhaven plays in portrait by default, with landscape as an option. Every layout does the same things, so pick whichever feels right.
## Ways to play
| Setup | How it works |
| Tap | Tap to walk, gather, talk or attack. Hold to keep walking. Swipe to dodge |
| Joystick | On-screen stick with a round dodge button. Pushing the stick closes open windows |
| Gamepad | Left stick walks, A uses, X attacks, B dodges, Y rides, LB swaps weapon, RB uses the chosen hotbar slot |
| Keyboard | WASD walks, E uses, F attacks, Space dodges, R rides, Q swaps weapon, 1 to 6 for the hotbar |
Keyboard windows: I for the Bag, C for Character, B for Craft and Build, T for Talents, M for the Map, J for Quests.
## On screen
- **Top left:** where you are, the time and the weather.
- **Top right:** the minimap, then the quest tracker. Tick up to 2 recipes to track their materials here too.
- **Bottom:** health, food and water, the hotbar, then the buttons for Bag, Character, Craft, Talents and Menu.
- **Boss bar:** appears when a boss is within 16 tiles.
- **Left side:** notices slide in as small cards, up to three at once.
## Map
- The map is dark until you explore it. Pinch to zoom.
- Tap anywhere on the big map to leave one of 10 marker icons. You can have 40. Tap a marker to remove it.
- The "?" button opens the symbol legend.
## Options worth knowing
D.E.B.R.A.'s voice, text size, left-handed layout, colorblind mode, auto-pause, screen shake, a 24-hour clock, low graphics and moving the HUD around. Photo mode is in the Menu and has seven filters, counting None.

=== survival | Survival | Basics | Health, hunger, thirst, hazards and what happens when you go down.
Three bars matter: health, food and water. Food and water at zero each take 0.6% of your max health a second, and they stack.
## Hunger
Cooked food gives the **Full** buff, and hunger stops completely while it lasts. That's 1 to 5 minutes depending on how filling the meal was. Raw food doesn't count. See [[food]].
## Thirst
Thirst drains 1.5 times as fast as hunger. At zero you're Parched, which also makes you 15% slower.
| Drink | Water | Notes |
| Clean Water | 40 | You keep the empty bottle |
| Soups, stews, teas, juice, chili | 25 | As well as their food value |
| Pond or sea water | 25 | 1 in 5 chance of Queasy |
| Murky Water (bottled) | 20 | Same chance of Queasy |
| Cactus | 12 | |
- **Desert:** thirst runs 1.6 times as fast, or 1.2 with the Cooling Loop. **Swamp:** 1.2 times.
- **Rain** slows thirst to 0.7. **Heat waves** push it to 1.5.
### Making clean water
| Source | How it works |
| Water Filter | Holds 10 Murky Water, cleans one every 30 seconds |
| Cooking Station | 2 Murky Water and 1 Wood make 2 Boiled Water. In the arctic, melt Frost Crystal instead |
| Water Pump | Drink free, plus 4 Clean Water each dawn. Needs a blueprint from [[rosa|Rosa]] |
| Rain Barrel | Fills in the rain |
Bottles are made at the Workbench: 1 Plastic makes 2. Plastic comes from scrap heaps and wrecks.
## Biome hazards
Every biome past the suburbs hurts you until you have its rig module or boat. This applies underground too: a dungeon is as hostile as the zone its door is in. See [[rig]].
## Getting knocked out
Dying in a dungeon costs you that run's loot. In the overworld it depends on difficulty.
| Difficulty | What happens |
| Easy | Concussed for half a day. You start 25% weaker and slower, fading to 5% |
| Normal | Your bag spills where you fell. You have 2 days to get it, and it's marked on the map |
| Hard | The bag rots at the next dawn. Whatever got you may run off with up to 3 stacks. It wears a little crown. Get it back |
Your hotbar, batteries, quest items and gear stay with you on every difficulty.
## Difficulty and enemies
Enemies wind up 10% faster on Normal and 20% faster on Hard, so you get less warning before a hit.

=== combat | Combat | Basics | Dodging, red zones, status effects, two-handed weapons and talents.
Every enemy attack shows a red zone first. If you're standing in it when it fires, it hits. Move or dodge.
## Basics
- Dodging also drops your target, so you won't walk straight back in.
- Dodge in the last quarter second before a hit lands and it's a **Perfect dodge**, with a beat of slow motion.
- Critical hits knock normal enemies out of a wind-up. Bosses don't care.
- Defense has no hard stop until 75%: 10 defense cuts damage by 17%, 30 by 37%, 50 by 50%, 100 by 67%.
- Enemies can't see through walls, gates or buildings. One that loses sight of you for 4 seconds gives up.
- Two-handed weapons switch off your [[gear|offhand]]. Every bow and crossbow is two-handed.
## Status effects you deal
| Effect | What it does |
| Bleed | Damage over time, stacks 3 times. Robots don't bleed |
| Poison | Damage over time, and the target hits weaker. Not robots |
| Chill | 3 stacks freeze the target solid |
| Shock | A short stun that jumps to the nearest enemy within 3 tiles. The Copper Shock Baton only jumps 1 hit in 10 |
| Armor Break | The target takes more damage |
| Daze | The target runs away |
| Burn | Damage over time |
| Slow and Pull | Exactly what they sound like |
Effects are half as long on bosses, and bosses can't be frozen or dazed.
### How often they happen
Only a Legendary weapon sets off its effect on every hit. Below that, it's a roll that depends on rarity.
| Rarity | Chance per hit |
| Common | 25% |
| Uncommon | 35% |
| Rare | 45% |
| Epic | 60% |
| Legendary | Always |
- A few weapons have their own chance below Legendary instead: the Nailer (20%) and the Hockey Stick (50%).
- The Boat Hook always pulls, and the Sun Rifle always burns on a crit.
- Shock and incendiary ammo roll the same way, using the gun's rarity. Armor-piercing rounds always work.
- The weapon's card in your Bag shows its exact chance.
## Status effects dealt to you
| Effect | Who does it, most likely first |
| Bleed | Logging Bot, Driller Bot, Axe Shambler, Moss Bear, Mutant Anglerfish, Two-Headed Gator, Crab Mech, Pirate Deckhand Bot, Vulture Drone, Mutant Cave Bat, Mutant Raccoon |
| Poison | Rattler Mutant, Glowing Acid Frog, Scorpion Tank, Spore Shroom, Mosquito Mutant, Bloated Brute, Sewer Rat, Shambler |
| Chill, freezing at 3 | Snowball Turret, Ice Crawler, Yeti Mutant, Frost Bat |
| Slow | Sludge Blob, Rusted Dredge Bot, Mudskipper Mutant, Sludgelet |
| Shock | Jellyfish Blob, Ski-Lift Drone, Overzealous Lifeguard Bot, Security Drone |
| Stun | Snowplow Bot, Rogue Taxi Bot, Hermit Tank, Glowing Stag |
| Daze, 25% slower | Sand Worm, Traffic Cone Bot |
| Burn | Gull Bomber Drone, Military Sentry |
These can't finish you off by themselves. Bandages and medkits clear bleed and poison.
## Talents
You earn a talent point every second level, up to level 40. An ability needs 5 ranks in the talent above it. The Farmer branch has no ability.
| Talent | Branch | Per rank | Ranks |
| ~icons_t_sc_gather~ Quick Hands | Scavenger | +5% gathering speed | 5 |
| ~icons_t_sc_luck~ Lucky Find | Scavenger | +2% double drops | 5 |
| ~icons_t_sc_move~ Light Feet | Scavenger | +2% move speed | 5 |
| ~icons_t_sc_sense~ Loot Sense | Scavenger | Ability: reveal nearby loot for 10s (30s cooldown) | 1 |
| ~icons_t_fi_dmg~ Hard Hitter | Fighter | +5% weapon damage | 5 |
| ~icons_t_fi_crit~ Keen Eye | Fighter | +2% crit chance | 5 |
| ~icons_t_fi_hp~ Tough Hide | Fighter | +5 max HP | 5 |
| ~icons_t_fi_whirl~ Whirlwind | Fighter | Ability: spin hit everything nearby (8s cooldown) | 1 |
| ~icons_t_en_ammo~ Thrifty | Engineer | 2% chance to not use ammo or batteries | 5 |
| ~icons_t_en_tech~ Overclock | Engineer | +5% gun, bow and tech damage | 5 |
| ~icons_t_en_bomb~ Demolitions | Engineer | +10% grenade damage | 3 |
| ~icons_t_en_turret~ Deploy Turret | Engineer | Ability: drop a turret for 15s (40s cooldown) | 1 |
| ~icons_t_fa_yield~ Green Thumb | Farmer | +5% crop yield and growth speed | 5 |
| ~icons_t_fa_cook~ Home Cook | Farmer | +5% hunger and healing from meals | 5 |
| ~icons_t_fa_slow~ Iron Stomach | Farmer | -5% hunger drain | 5 |
| ~icons_t_fa_buff~ Lasting Flavor | Farmer | +10% meal buff duration | 3 |
## Skills
Skills grow by doing, up to level 20.
| Skill | What each level gives |
| ~icons_sk_animals~ Animal Care | +3% chance of extra animal goods |
| ~icons_sk_bows~ Bows | +2% bow damage |
| ~icons_sk_cooking~ Cooking | +2% meal strength |
| ~icons_sk_engineering~ Engineering | Workbench, gunsmith and tech lab crafts: +1% better rarity |
| ~icons_sk_farming~ Farming | +3% crop yield |
| ~icons_sk_fishing~ Fishing | +3% chance of a bonus catch |
| ~icons_sk_guns~ Guns | +2% gun damage |
| ~icons_sk_melee~ Melee | +2% melee damage |
| ~icons_sk_mining~ Mining | Rocks and ore: +3% speed |
| ~icons_sk_scavenging~ Scavenging | Junk, scrap and wrecks: +3% speed and +1% double loot |
| ~icons_sk_smithing~ Smithing | Forge crafts: +1% better rarity |
| ~icons_sk_tech~ Tech Weapons | +2% tech weapon damage |
| ~icons_sk_woodcutting~ Woodcutting | Trees: +3% speed |

=== quests | Quests | Basics | The full main story in order, plus side jobs and bounties.
Quests come one at a time from whoever's in the story. Some only open once you've built the thing they need. The tracker tells you what that is.
## Main story
| Quest | From | What to do | Batteries | XP |
| Picking up the pieces | Kathyrn | Show her 10 Scrap and 10 Wood. You keep them | 7 | 5 |
| Plug it in | Kathyrn | Build the Computer Shed with her old computer | 14 | 10 |
| A place to work | Kathyrn | Build a Workbench | 10 | 7 |
| Something to swing | Kathyrn | Craft any weapon | 12 | 7 |
| The right tool | Kathyrn | Craft and equip a Scrap Multitool | 14 | 7 |
| Water works | Kathyrn | Build a Cooking Station and boil 2 Murky Water | 16 | 7 |
| A place to gather | Kathyrn | Build the Town Square | 16 | 8 |
| Grow something | Kathyrn | Plant seeds in a Farm Plot | 15 | 8 |
| Hot meal | Kathyrn | Cook at a Cooking Station | 15 | 8 |
| Survive the night | Kathyrn | Make it to morning | 19 | 10 |
| Fire it up | Kathyrn | Build a Forge | 22 | 10 |
| Room for one more | Kathyrn | Build a Settler House with a bed | 19 | 10 |
| New neighbor | Kathyrn | Get a settler to move in | 23 | 10 |
| Put 'em to work | Kathyrn | Give a settler a job | 22 | 10 |
| Stock the pantry | Kathyrn | Put 5 meals in a village pantry. Hank turns up | 29 | 12 |
| Down the drain | Hank | Reach the bottom of a sewer and climb out | 25 | 13 |
| Bunker business | Hank | Reach the bottom of a bunker and climb out | 29 | 17 |
| Dial it up | Hank | Give the Computer Shed its first upgrade, the Dial-Up Modem | 29 | 50 |
| Gear up | Hank | Upgrade any gear at a Forge | 28 | 13 |
| Batteries talk | Hank | Build Rosa's Spot and meet Rosa. Needs 2 settlers | 29 | 13 |
| Hold the line | Hank | Put up 4 walls, a gate and a turret | 40 | 15 |
| Mow 'em down | Hank | Build a Lawnmower Guard | 42 | 15 |
| The Hollow Matron | Hank | Beat [[matron|The Hollow Matron]] | 34 | 27 |
| A roof for Kathyrn | Hank | Build Kathyrn's Cottage | 38 | 18 |
| Hank's place | Hank | Build Hank's Garage-House | 47 | 20 |
| Breathe easy | Hank | Craft the Radiation Scrubber | 33 | 20 |
| Into the glow | Hank | Beat [[stag|The Blight Stag]] | 50 | 40 |
| The Tidecaller | Hank | Beat [[tidecaller|The Tidecaller]] | 42 | 50 |
| Crusher Unit 9 | Hank | Beat [[crusher|Crusher Unit 9]] | 51 | 73 |
| Somebody's out there | Hank | Find Mort at a ski lodge. Opens with the Insulated Lining | 42 | 40 |
| Tin foil and truth | Mort | Build Mort's Foil Shack | 40 | 33 |
| The Frostmaw | Mort | Beat [[frostmaw|The Frostmaw]] | 48 | 67 |
| Garage days | Hank | Build a Garage. Opens with the Hazmat Seal | 45 | 40 |
| Have you tried turning it off | Hank | Find Kevin in the city. Bring 3 batteries | 44 | 50 |
| Charging closet | Kevin | Build Kevin's Charging Closet | 55 | 40 |
| Office gossip | Kevin | Beat [[bloat|The Bloat]] | 54 | 87 |
| Follow the signal | Mort | Beat the [[warden|Dune Warden]]. Opens with the Cooling Loop | 57 | 100 |
| Dig deep | Mort | Beat [[excavator|The Excavator]] | 68 | 107 |
| Badge access | Kevin | Craft the Core Key. Opens with the Large Ship | 67 | 83 |
| Sea monster | Kevin | Beat [[leviathan|The Leviathan]] | 78 | 420 |
| D.E.B.R.A. | Hank | Beat [[debra-fight|D.E.B.R.A.]], both phases | 65 | 200 |
## Rosa's jobs
| Quest | What to do |
| A place of my own | Build Rosa's Shop-Home. This also unlocks the [[traders|Trading Post]] |
| Trade network | Bring 40 Battery and 6 Sea Glass. Traders carry more and charge 10% less |
| Open for business | Build the Trading Post |
## Hank's masterpiece
Hank has a dune buggy rusting behind his place. This opens with the Hazmat Seal, and it's how you get the [[vehicles|Buggy]]. Bring 4 Servo, 20 Metal Plate, 5 Fuel Can, 4 Circuit and 6 Bog Iron.
## Settler requests
Up to 3 at once, and each lasts 3 days. Some want items. Others want something for their home, like a lamp, a rug or a cozier room, and those pay 10 to 20 batteries.
## Bounty Board
Three jobs, replaced every 5 days: hunts, cooking and deliveries. Press Accept first, because nothing counts until you do. Unfinished jobs fail when the board changes.
## Village goals
| Goal | Needs | Pays |
| Full house | 15 settlers | 30 batteries |
| Fortress | 40 walls and gates | 2 Stabilizers |
| Robot pals | 4 robots running | 6 Servos |
| Ranch life | 6 animals in pens | 2 Rare Dye |
| Pretty place | 30 decorations | 20 batteries |
| All the amenities | Every village building | 3 Stabilizers |
| Bright lights | 6 solar panels, 2 battery banks | 10 Circuits |
| Best friends | A settler at 5 hearts | 1 Rare Dye, 15 batteries |

=== rig | Survival Rig | Basics | The suit under your armor, and the order that opens each biome.
The Survival Rig is the suit you're wearing when you're dropped. Nobody explains where you got it. Modules bolt onto it for good, so you never swap armor to survive a biome.
## Modules and boats, in order
| Unlocks | What you need | Made at | Cost |
| [[forest]] | Radiation Scrubber | Tech Lab | 3 Bunker Parts, 2 Circuit, 1 Matron's Fang |
| [[coast]] | Raft | Workbench | 10 Fiber, 1 Blight Antler, 20 Wood |
| [[city]] | Smog Filter | Tech Lab | 3 Bunker Parts, 6 Chemicals, 4 Circuit, 3 Plastic, 1 Tide Pearl |
| [[arctic]] | Insulated Lining | Tech Lab | 4 Circuit, 10 Cloth, 1 Crusher Core, 6 Metal Plate |
| [[swamp]] | Hazmat Seal | Tech Lab | 8 Chemicals, 4 Circuit, 6 Frost Crystal, 1 Frostmaw Fang, 4 Plastic |
| [[desert]] | Cooling Loop | Tech Lab | 1 Bloat Gland, 6 Bog Slime, 5 Circuit, 6 Sea Glass |
| [[sea]] | Large Ship | Workbench | 12 Cloth, 40 Metal Plate, 12 Sea Steel, 1 Excavator Turbine, 40 Wood |
You can walk into a biome early, but it drains you fast.
## Other ways in
- 2 pieces of Hazmat armor let you breathe in the swamp.
- 2 pieces of Desert Nomad armor ignore desert heat and sandstorms.
## Kathyrn's Radio
Also a rig module. You start with it. Kathyrn uses it for tips and to tell you when someone has a quest.
## Rig color
Four base colors, plus one more for every Rare Dye you own.

=== suburbs | Overgrown Suburbs | Biomes | Home. Ruined houses, junk piles, raccoons and killer vacuums.
@ Where: The middle, all around your landing spot
@ Hazard: None
@ Dungeons: Sewers, Bunkers
@ Boss: [[matron|The Hollow Matron]]
@ Bonus boss: [[gnome-king|The Gnome King]]
@ Material: Raw Copper
@ Weapon hits up to: 15
A grid of overgrown roads and ruined houses with junk piles, scrap heaps and car wrecks to pick through. Your [[village]] goes here.
## Creatures
| Creature | When | Health | Hit |
| ~anim_roomba_down_idle~ Feral Zoombo | Day | 18 | 6 |
| ~anim_raccoon_down_idle~ Mutant Raccoon | Day and night | 20 | 4 |
| ~anim_shambler_down_idle~ Shambler | Day and night | 24 | 8 |
| ~anim_chicken_down_idle~ Wild Mutant Chicken | Day | 12 | Harmless |
| ~anim_cow_down_idle~ Wild Two-Headed Cow | Day | 40 | Harmless |
| ~anim_sprinkler_down_idle~ Sprinkler Bot | Day and night | 30 | 9 |
| ~anim_gnome_down_idle~ Lawn Gnome Bot | Night | 26 | 9 |
| ~anim_axe_shambler_down_idle~ Axe Shambler | Night | 38 | 13 |
| ~anim_bloated_brute_down_idle~ Bloated Brute | Night | 90 | 18 |
| ~anim_mutant_shroom_down_idle~ Spore Shroom | Rain | 28 | 10 |
## Worth finding
- Raccoons steal junk, never gear. Gnomes only move while you move.
- Raw Copper comes from dead appliances: AC units, generators, fridges and water heaters.
- The only biome with everyday wild crops. Wheat is the most common and strawberries are the rarest.
- Walk-in places: Abandoned Gas Station, Bowl-O-Rama, Burger Barn Drive-Thru, Quik-E Mini Mart.
- [[barbog|Barbog's Stew Shack]] is somewhere right out at the edge.
- Stray dogs and cats turn up here. See [[pets]].

=== forest | Irradiated Forest | Biomes | Glowing trees, toxic pools and a very angry deer.
@ Where: One wedge past the suburbs
@ Hazard: Radiation
@ Fix: Radiation Scrubber
@ Dungeons: Bunkers, Glowshroom Caves
@ Boss: [[stag|The Blight Stag]]
@ Material: Ironbark
@ Weapon hits up to: 30
Dark woods full of light that shouldn't be there. Glow Trees give Heartwood, and glowmoss grows on the ground.
## Creatures
| Creature | When | Health | Hit |
| ~anim_deer_down_idle~ Glowing Deer | Day | 22 | Harmless |
| ~anim_stag_down_idle~ Glowing Stag | Day and night | 40 | 12 |
| ~anim_mutant_shroom_down_idle~ Spore Shroom | Day and night | 28 | 10 |
| ~anim_logbot_down_idle~ Logging Bot | Day and night | 48 | 14 |
| ~anim_goat_down_idle~ Wild Radioactive Goat | Day | 28 | Harmless |
| ~anim_bear_down_idle~ Moss Bear | Day and night | 110 | 18 |
| ~anim_axe_shambler_down_idle~ Axe Shambler | Night | 38 | 13 |
| ~anim_bloated_brute_down_idle~ Bloated Brute | Night | 90 | 18 |
| ~anim_shambler_down_idle~ Shambler | Rain | 24 | 8 |
## Worth finding
- Berry bushes here grow **Irradiated Berries**. Each one gives a random good or bad effect for 5 minutes: 5% on speed, damage or damage taken.
- Glow Pumpkins grow wild, rarely.
- Salvage gives Glowing Capacitors, which the [[village|village computer]] needs.
- Walk-in places: Crashed Airliner, Fire Lookout Tower.

=== coast | Flooded Coast | Biomes | A beach, then open water and islands.
@ Where: One wedge past the suburbs
@ Hazard: Open water
@ Fix: Raft
@ Dungeons: Sunken Canneries, Mutant Hives
@ Boss: [[tidecaller|The Tidecaller]]
@ Material: Sea Steel
@ Weapon hits up to: 45
You can walk the beach early, but most of the coast is water. Sea glass, driftwood and barnacled hulls wash up on the sand. Canneries sit on the shore and hives are out on the islands.
## Creatures
| Creature | When | Health | Hit |
| ~anim_crab_down_idle~ Crab Mech | Day and night | 46 | 13 |
| ~anim_gull_down_idle~ Mutant Gull | Day | 22 | 9 |
| ~anim_jelly_down_idle~ Jellyfish Blob | Day and night | 34 | 11 |
| ~anim_lifeguard_bot_down_idle~ Overzealous Lifeguard Bot | Day and night | 60 | 14 |
| ~anim_snail_down_idle~ Wild Giant Snail | Day | 30 | Harmless |
| ~anim_mudskipper_down_idle~ Mudskipper Mutant | Day and night | 44 | 12 |
| ~anim_shambler_down_idle~ Shambler | Night | 24 | 8 |
| ~anim_axe_shambler_down_idle~ Axe Shambler | Night | 38 | 13 |
## Worth finding
- Fog rolls in on dry days and hides monsters until they're close.
- Salvage gives Brass Fittings for the village computer.
- Walk-in places: Beached Cargo Ship, Lonely Lighthouse, Seaside Aquarium, Surf Shack.

=== city | Ruined City | Biomes | Two-lane roads, dead skyscrapers, taxis with legs.
@ Where: One wedge past the suburbs
@ Hazard: Smog
@ Fix: Smog Filter
@ Dungeons: Dead Skyscrapers, Robot Factories, Bunkers
@ Boss: [[crusher|Crusher Unit 9]]
@ Bonus boss: [[junk-titan|The Junk Titan]]
@ Material: Titanium Scrap
@ Weapon hits up to: 70
A dense grid of roads, sidewalks and big ruined buildings, with plazas and collapsed blocks. Old safes and server racks hold the good stuff.
## Creatures
| Creature | When | Health | Hit |
| ~anim_drone_down_idle~ Security Drone | Day and night | 30 | 10 |
| ~anim_cone_down_idle~ Traffic Cone Bot | Day and night | 40 | 13 |
| ~anim_pigeon_down_idle~ Mutant Pigeon | Day and night | 18 | 7 |
| ~anim_vending_down_idle~ Vending Machine Mimic | Day | 80 | 20 |
| ~anim_taxi_down_idle~ Rogue Taxi Bot | Day and night | 70 | 20 |
| ~anim_shambler_down_idle~ Shambler | Night | 24 | 8 |
| ~anim_axe_shambler_down_idle~ Axe Shambler | Night | 38 | 13 |
| ~anim_bloated_brute_down_idle~ Bloated Brute | Night | 90 | 18 |
## Worth finding
- [[kevin|Kevin]] waves at passers-by somewhere here, once his quest has come up.
- Salvage gives Fiber-Optic Bundles for the village computer.
- The Golden Wrench is in a buried stash at the "?" spot.
- Walk-in places: City Hospital, Department Store, Grand Castle Theater, Subway Station.

=== arctic | Frozen Arctic | Biomes | Tundra, ice fields, ski lodges and yetis.
@ Where: Outer ring, behind the city
@ Hazard: Cold
@ Fix: Insulated Lining
@ Dungeons: Ice Caves
@ Boss: [[frostmaw|The Frostmaw]]
@ Material: Cryonite
@ Weapon hits up to: 110
Snow, ice and mountain ridges you can't cross. Old ski lodges dot the snow, and their lifts still carry you uphill.
## Creatures
| Creature | When | Health | Hit |
| ~anim_yeti_down_idle~ Yeti Mutant | Day and night | 80 | 18 |
| ~anim_ice_crawler_down_idle~ Ice Crawler | Day and night | 40 | 14 |
| ~anim_snowplow_down_idle~ Snowplow Bot | Day and night | 95 | 20 |
| ~anim_snow_bat_down_idle~ Frost Bat | Day and night | 24 | 10 |
| ~anim_ski_lift_down_idle~ Ski-Lift Drone | Day | 50 | 15 |
| ~anim_snowman_turret_down_idle~ Snowball Turret | Day and night | 80 | 16 |
| ~anim_bloated_brute_down_idle~ Bloated Brute | Night | 90 | 18 |
## Worth finding
- [[mort|Mort]] is hiding in one of the lodges.
- Blizzards hide monsters and slow you by 15% without the Insulated Lining.
- The **Warm** buff from a sauna or hot tub halves cold damage.
- Walk-in places: Ice Fishing Hut, Listening Station, Polar Weather Station, Research Igloo, Snowed-In Diner.

=== swamp | Toxic Swamp | Biomes | Mud, dead trees, glowing water and two-headed gators.
@ Where: Outer ring, behind the forest
@ Hazard: Toxic air
@ Fix: Hazmat Seal, or 2 Hazmat armor pieces
@ Dungeons: Bog Crypts, Mutant Hives
@ Boss: [[bloat|The Bloat]]
@ Bonus boss: [[hive-mother|The Hive Mother]]
@ Material: Bog Iron
@ Weapon hits up to: 135
Bog shrooms and bog slime are everywhere. Don't breathe in.
## Creatures
| Creature | When | Health | Hit |
| ~anim_gator_down_idle~ Two-Headed Gator | Day and night | 90 | 20 |
| ~anim_sludge_down_idle~ Sludge Blob | Day and night | 60 | 14 |
| ~anim_frog_down_idle~ Glowing Acid Frog | Day and night | 34 | 15 |
| ~anim_dredge_down_idle~ Rusted Dredge Bot | Day and night | 110 | 22 |
| ~anim_snail_down_idle~ Wild Giant Snail | Day | 30 | Harmless |
| ~anim_mosquito_down_idle~ Mosquito Mutant | Day and night | 40 | 13 |
| ~anim_shambler_down_idle~ Shambler | Night | 24 | 8 |
| ~anim_bloated_brute_down_idle~ Bloated Brute | Night | 90 | 18 |
## Worth finding
- Silkreed grows here. Its fibre makes Bogsilk Cloth and the Acid-Proof fishing line.
- Moonmelons grow wild, rarely.
- Walk-in places: Cypress Treehouse, Moonshine Still, Rusted Riverboat, Stilt House, Sunken Chapel.

=== desert | Desert Wasteland | Biomes | Dunes, sandstorms, scorpion tanks and two bosses.
@ Where: Outer ring, behind the coast
@ Hazard: Heat and sandstorms
@ Fix: Cooling Loop, or 2 Desert Nomad pieces
@ Dungeons: Buried Missile Silos, Robot Factories, Bunkers
@ Bosses: [[warden|Dune Warden]], [[excavator|The Excavator]]
@ Material: Sunsteel
@ Weapon hits up to: 150
Dunes, cactus, sandstone and buried car wrecks. Sandstorms roll through some days and slow you down. Bring water.
## Creatures
| Creature | When | Health | Hit |
| ~anim_scorpion_tank_down_idle~ Scorpion Tank | Day and night | 120 | 22 |
| ~anim_sand_worm_down_idle~ Sand Worm | Day and night | 100 | 26 |
| ~anim_vulture_down_idle~ Vulture Drone | Day | 40 | 16 |
| ~anim_msentry_down_idle~ Military Sentry | Day and night | 85 | 20 |
| ~anim_rattler_down_idle~ Rattler Mutant | Day and night | 70 | 22 |
| ~anim_axe_shambler_down_idle~ Axe Shambler | Night | 38 | 13 |
| ~anim_bloated_brute_down_idle~ Bloated Brute | Night | 90 | 18 |
## Worth finding
- Kevin's Stapler is in a buried stash at the "?" spot.
- Desert oases have suburb fish.
- Walk-in places: Ghost Town Saloon, Starlight Motel.

=== sea | The Drowned Sea | Biomes | The last ring. Islands, whirlpools and D.E.B.R.A.'s core.
@ Where: The outermost ring, all the way around
@ Hazard: Deep water
@ Fix: Large Ship
@ Dungeons: Whirlpools (Sunken Grotto), Island Tech Bunkers
@ Boss: [[leviathan|The Leviathan]]
@ Final boss: [[debra-fight|D.E.B.R.A.]]
@ Material: Orichalcum
@ Weapon hits up to: 200
The final biome rings the whole map. Shallows run along the shore, then deep water that only the Large Ship can cross. The islands have palms, wrecks, orichalcum reefs and 10 points of interest.
## Creatures
| Creature | When | Health | Hit |
| ~anim_pirate_bot_down_idle~ Pirate Deckhand Bot | Day and night | 120 | 26 |
| ~anim_hermit_tank_down_idle~ Hermit Tank | Day | 170 | 30 |
| ~anim_bomber_gull_down_idle~ Gull Bomber Drone | Day and night | 60 | 22 |
| ~anim_angler_down_idle~ Mutant Anglerfish | Day and night | 110 | 30 |
| ~anim_squid_down_idle~ Ink Squid | Day and night | 80 | 22 |
## Worth finding
- D.E.B.R.A.'s Map only drops in island tech bunkers, after you've made the Core Key. It's the only way to put her core on your map.
- Walk-in places: Beached Mega-Yacht, Crashed Seaplane, Island Lighthouse, Rusted Oil Rig, Wrecked Galleon.

=== wreckage | The Wreckage | Biomes | The rubble between the wedges, and the scrapyards in it.
@ Where: Between the forest, coast and city, and out past the sea
@ Bosses: [[rust-wyrm|The Rust Wyrm]], [[crane-hydra|The Crane Hydra]]
@ Opens: After the ending
Gray rubble fills the gaps between the forest, coast and city. You can't walk through most of it.
## Scrapyards
Two walkable pockets of dirt and concrete, open to the sea and full of junk piles. You reach them by ship. After the ending, Mort radios in that something big is moving out there, and both boss lairs go on your map. You can build here.
## Creatures
| Creature | When | Health | Hit |
| ~anim_raccoon_down_idle~ Mutant Raccoon | Day and night | 20 | 4 |
| ~anim_axe_shambler_down_idle~ Axe Shambler | Day and night | 38 | 13 |
| ~anim_taxi_down_idle~ Rogue Taxi Bot | Day and night | 70 | 20 |
| ~anim_vending_down_idle~ Vending Machine Mimic | Day | 80 | 20 |
| ~anim_bloated_brute_down_idle~ Bloated Brute | Day and night | 90 | 18 |
| ~anim_shambler_down_idle~ Shambler | Night | 24 | 8 |
| ~anim_dredge_down_idle~ Rusted Dredge Bot | Night | 110 | 22 |
=== mini-biomes | Mini-biomes | Biomes | 40 small special spots hidden inside the big biomes.
There are five mini-biomes in every biome except the [[sea|Drowned Sea]]. Each has its own ground, resources, critters, a twist, and an Explorer's Cache in the middle.
## How they work
- Walking in puts it on your map as a "Special spot", and Kathyrn radios a hint.
- Open the Explorer's Cache to learn that spot's one furniture blueprint. You also get 2 of its special material and 2 batteries.
- That furniture is under **Build > Field Finds**.
## All 40
| Spot | Biome | Lives there | Kathyrn says | Special material | Blueprint | What it does | Cost |
| ~sprites_pf_windmill~ Abandoned Mini-Golf | Suburbs | 2 Mutant Raccoon | Mini-golf! I used to cheat at this. Dig around the holes, there's always lost balls. | Golf Ball | Mini-Golf Windmill | Its blades actually spin. | 4 Golf Ball, 4 Scrap, 12 Wood |
| ~sprites_pf_pool_lounger~ Backyard Pool | Suburbs | 3 Glowing Acid Frog | Eww, that pool's gone swampy. Wading slows you down, and the frogs moved in. | Pool Noodle | Pool Float Lounger | Sit in it and you heal a little. | 2 Cloth, 6 Plastic, 3 Pool Noodle |
| ~sprites_pf_pumpkin_house~ Garden Gone Wild | Suburbs | 3 Lawn Gnome Bot | Look at the size of those veggies! Somebody's gnomes are guarding 'em, so watch it. | Mega Seed | Giant Pumpkin House | A hollowed-out mega pumpkin. Holds 12 stacks. | 6 Fiber, 3 Mega Seed, 10 Wood |
| ~sprites_pf_trampoline~ Trampoline Yard | Suburbs | 2 Mutant Raccoon | Trampolines! Walk onto one and it'll fling you, hun. Wheee! | Spring Coil | Trampoline | Walk onto it and it flings you the way you're going. | 6 Cloth, 6 Metal Plate, 3 Spring Coil |
| ~sprites_pf_flamingos~ Yard Sale | Suburbs | 2 Mutant Raccoon | A yard sale! Nobody's minding it... except maybe the raccoons. Grab and run. | Old Coin | Lawn Flamingo Pair | They turn to watch whoever walks by. | 4 Plastic, 2 Old Coin |
| ~sprites_pf_sat_dish~ Crashed Satellite | Forest | 2 Security Drone | A satellite came down! The wreck still sparks, so mind the red. Good circuits in there. | Satellite Circuit | Satellite Dish | Tap it for the weather forecast. | 8 Metal Plate, 3 Satellite Circuit, 4 Wire |
| ~sprites_pf_glowcap_lamp~ Glow Grove | Forest | 3 Spore Shroom | Pretty, right? It's twice as hot in there, so don't hang around. Grab some Glowcaps. | Glowcap | Glowcap Lamp | Lights up at night. No power needed. | 2 Glowmoss, 4 Glowcap, 4 Wood |
| ~sprites_pf_apiary~ Mutant Beehive Tree | Forest | 2 Glow Bee | Bees the size of my fist! Their honey's amazing, but they won't like you taking it. | Glow Honey | Apiary Box | Makes Glow Honey every day. Tap it to collect. | 2 Cloth, 3 Glow Honey, 10 Wood |
| ~sprites_pf_stone_table~ Petrified Woods | Forest | 2 Glowing Stag | Trees turned to stone! You get stone AND wood off them. And look for amber. | Amber | Stone Tree Table | Carved from a petrified trunk, with amber inlay. | 2 Amber, 14 Stone |
| ~sprites_pf_root_arch~ Sinkhole Hollow | Forest | 3 Mutant Cave Bat | The ground just caved in there. There's ore down at the bottom, and bats. Lots of bats. | Deep Ore | Root Archway | A natural archway you can walk under. | 2 Deep Ore, 14 Wood |
| ~sprites_pf_compactor~ Crusher Yard | Wreckage | 2 Axe Shambler | The presses still slam! Lure stuff under 'em and squish. Just don't get squished. | Dense Scrap | Junk Compactor | Crunches junk into 2 metal every day. Tap it to collect. | 2 Battery, 10 Metal Plate, 3 Dense Scrap |
| ~sprites_pf_magnet_pole~ Magnet Field | Wreckage | 1 Rogue Taxi Bot | Something in there pulls metal like crazy. Scrap gives double inside! | Lodestone | Magnet Pole | Nodes you break nearby sometimes give a bit of extra metal. | 8 Metal Plate, 3 Lodestone, 4 Wire |
| ~sprites_pf_plane_couch~ Plane Graveyard | Wreckage | 2 Rogue Taxi Bot | Old planes! Those fuel barrels go BOOM when you break 'em, so step back quick. | Jet Fuel | Airplane Seat Couch | Row 12, seats A to C. Please fasten your seatbelt. | 6 Cloth, 6 Metal Plate, 2 Jet Fuel |
| ~sprites_pf_tire_swing~ Tire Mountain | Wreckage | 3 Mutant Raccoon | Climb the top of Tire Mountain and you'll see for miles. Watch for tire fires, hun. | Rubber | Tire Swing | Sit and swing. | 2 Cloth, 4 Rubber, 8 Wood |
| ~sprites_pf_caboose_bunk~ Train Wreck | Wreckage | 3 Shambler | A whole train jumped the tracks. Every car's a little loot room. Check the mail! | Old Letter | Caboose Bunk | A bunk bed from the caboose. Sleep in it. | 6 Cloth, 2 Old Letter, 12 Wood |
| ~sprites_pf_buffet_table~ Beached Cruise Ship | Coast | 2 Overzealous Lifeguard Bot | A whole cruise ship! The buffet's still out... it's a coin flip if it's food or food poisoning. | Fancy Plate | Buffet Table | Holds 8 stacks. Put food on it. | 2 Cloth, 3 Fancy Plate, 10 Wood |
| ~sprites_pf_kelp_rack~ Kelp Forest Shallows | Coast | 2 Jellyfish Blob | Kelp everywhere. It's slow going in the shallows, and the jellies hide in it. | Kelp | Kelp Drying Rack | Dries out 3 fiber every day. Tap it to collect. | 6 Kelp, 8 Wood |
| ~sprites_pf_beacon_lamp~ Lighthouse | Coast | 3 Mutant Gull | The old lighthouse! Climb up and you'll see the whole coast from the top. | Lens Glass | Mini Beacon Lamp | A bright lamp from the lighthouse. No power needed. | 2 Battery, 6 Metal Plate, 3 Lens Glass |
| ~sprites_pf_ship_bottle~ Message-in-a-Bottle Beach | Coast | 2 Crab Mech | Bottles wash up there every day with notes inside. Some are sweet. Some are weird. | Doubloon | Ship in a Bottle Shelf | How'd they get it in there? | 2 Doubloon, 2 Sea Glass, 6 Wood |
| ~sprites_pf_aquarium~ Tide Pools | Coast | 3 Crab Mech | Tide pools! The clams only show at low tide: mornings and evenings. Pearls, hun! | Pearl | Aquarium Tank | Shows off the fish you've caught. | 4 Metal Plate, 2 Pearl, 6 Sea Glass |
| ~sprites_pf_turnstile~ Collapsed Subway Entrance | City | 4 Sewer Rat | It's pitch dark down by the subway. Bring a light... and something for the rats. | Subway Token | Turnstile | Clack, clack. You can walk through it. | 6 Metal Plate, 4 Subway Token |
| ~sprites_pf_car_bench~ Flooded Parking Garage | City | 2 Garage Eel | Waist-deep water and something electric swimming in it. Go slow... it's not like you've got a choice. | Spark Plug | Car Seat Bench | Pulled from a sedan. Still smells like air freshener. | 4 Cloth, 4 Metal Plate, 2 Spark Plug |
| ~sprites_pf_vending~ Mall Food Court | City | 3 Mannequin | The mannequins in there... they only move when you look away. Don't. Look. Away. | Food Court Tray | Working Vending Machine | Put in 3 scrap, get something random. | 2 Circuit, 10 Metal Plate, 3 Food Court Tray, 2 Sea Glass |
| ~sprites_pf_jukebox~ Radio Tower | City | 2 Security Drone | An old broadcast tower! Climb it and you'll see the whole city. And I can hear you better too! | Radio Valve | Jukebox | Tap it to change the music. | 2 Circuit, 3 Radio Valve, 2 Sea Glass, 8 Wood |
| ~sprites_pf_planter~ Rooftop Garden | City | 3 Mutant Pigeon | Somebody kept a garden up there! Herbs, berries, and the pigeons think it's theirs. | Rooftop Herbs | Planter Box | Grows 2 herbs every day. Tap it to collect. | 3 Rooftop Herbs, 4 Stone, 8 Wood |
| ~sprites_pf_space_heater~ Abandoned Research Station | Arctic | 2 Snowplow Bot | The station's heaters still work! You stay warm in there. Read their logs... or don't. Creepy. | Research Notes | Space Heater | Keeps you warm when you're close, no fire needed. | 3 Battery, 8 Metal Plate, 2 Research Notes |
| ~sprites_pf_star_projector~ Aurora Ridge | Arctic | 1 Yeti Mutant | Come back at night, hun. The aurora makes you stronger, and star shards fall up there. | Star Shard | Star Projector | Throws aurora light around at night. | 4 Metal Plate, 3 Star Shard, 2 Sea Glass |
| ~sprites_pf_ice_hut~ Frozen Lake | Arctic | 2 Ice Crawler | Careful on the lake, it's slippery! And, um... something big is under the ice. Following you. | Ice Fish | Ice Fishing Hut | Catches 2 fish every day while you're out. Tap it to collect. | 4 Cloth, 3 Ice Fish, 10 Wood |
| ~sprites_pf_hot_tub~ Hot Spring | Arctic | None | A hot spring! Stand in it and warm up, it heals you too. The yetis won't come near. | Mineral Salt | Hot Tub | Stand next to it to heal and warm up. | 4 Metal Plate, 3 Mineral Salt, 6 Stone, 12 Wood |
| ~sprites_pf_ice_chandelier~ Ice Cave | Arctic | 2 Frost Bat | Icicles keep falling in there, watch for the red. There's loot frozen in the walls! | Ice Gem | Ice Crystal Chandelier | Glitters at night. No power needed. | 4 Frost Crystal, 4 Metal Plate, 2 Ice Gem |
| ~sprites_pf_mushroom_stools~ Fairy Ring | Swamp | 2 Glowing Acid Frog | A fairy ring! Step in once a day for a blessing... or a curse. It's random, so good luck! | Fairy Dust | Mushroom Stool Set | Squishy. Fairy-approved. | 4 Bog Slime, 4 Fiber, 2 Fairy Dust |
| ~sprites_pf_frog_fountain~ Giant Lily Pads | Swamp | 3 Glowing Acid Frog | Lily pads as big as tables! It's mucky going, and the frogs are huge too. | Lily Bloom | Frog Fountain | A stone frog spitting water. Ribbit. | 3 Lily Bloom, 12 Stone, 2 Clean Water |
| ~sprites_pf_sludge_lamp~ Sludge Geyser Field | Swamp | 2 Sludge Blob | Geysers! They blow on a timer, so watch for the red and scoop the crust after. | Sludge Gel | Sludge Lamp | Bloop... bloop. Lights up at night. | 2 Metal Plate, 3 Sludge Gel, 3 Sea Glass |
| ~sprites_pf_tombstone~ Sunken Graveyard | Swamp | 2 Shambler | Graves sinking in the mud. Digging 'em up gets loot... and wakes the neighbors. | Grave Trinket | Tombstone | Tap it to read what it says. | 1 Grave Trinket, 8 Stone |
| ~sprites_pf_cauldron~ Witch's Shack | Swamp | 2 Glowing Acid Frog | A witch's shack on stilts. Her cauldron plans are in there somewhere. Bring me potions! | Witch's Herb | Witch's Cauldron | Brew swamp potions here. | 10 Metal Plate, 3 Witch's Herb, 6 Stone |
| ~sprites_pf_dino_skull~ Bone Yard | Desert | 2 Scorpion Tank | Giant bones! Something HUGE died there. Fossils for days, and a scorpion nest. Be careful. | Fossil | Dino Skull Trophy | RAWR. | 3 Fossil, 8 Stone |
| ~sprites_pf_card_table~ Ghost Town | Desert | 2 Axe Shambler | A whole old west town! The saloon's still standing. Find the sheriff's badge, hun. | Tin Star | Saloon Card Table | Tap it to bet 5 scrap on a hand of cards. | 2 Cloth, 1 Tin Star, 10 Wood |
| ~sprites_pf_stained_glass~ Glass Field | Desert | 1 Sand Worm | Lightning turned the sand to glass! At noon the glare's blinding though. | Fulgurite | Stained Glass Window | Glows in pretty colors at night. | 3 Fulgurite, 6 Sea Glass, 4 Wood |
| ~sprites_pf_palm_hammock~ Oasis | Desert | 1 Vulture Drone | An oasis! Real water! Rest up in there, it heals you. Dates on the palms too. | Dates | Palm Hammock | Sleep in it. Swaying included. | 6 Cloth, 4 Dates, 8 Wood |
| ~sprites_pf_sand_clock~ Sandstorm Basin | Desert | 1 Sand Worm | Storms roll through that basin all the time. You can't see a thing, but they dig up buried crates. | Storm Glass | Sand Timer Clock | Tap it to check the time. | 2 Storm Glass, 2 Sea Glass, 6 Wood |
## Surveyor rewards
Kathyrn thanks you for finding them.
| Spots found | Reward |
| 3 | 3 Battery, 1 Circuit |
| 8 | 6 Battery, 2 Bunker Parts |
| 16 | 8 Battery, 4 Titanium Scrap |
| 25 | 10 Battery, 3 Orichalcum |
| 40 | 20 Battery, 6 Orichalcum |
## Swamp brews
Made at the Witch's Cauldron, once you've built one.
| Brew | Food | Heals | Buff | Cost |
| ~icons_i_pm_brew_quick~ Swamp Brew: Quick | 4 | 10 | +20% speed | 2 Bog Slime, 1 Witch's Herb, 1 Clean Water |
| ~icons_i_pm_brew_strong~ Swamp Brew: Strong | 4 | 10 | +20% damage | 1 Fairy Dust, 1 Witch's Herb, 1 Clean Water |
| ~icons_i_pm_brew_mend~ Swamp Brew: Mending | 4 | 25 | Heals over time | 1 Lily Bloom, 1 Witch's Herb, 1 Clean Water |
## Creatures only found here
- **Glow Bee:** fat, striped and green-eyed. Break a hive and they come out.
- **Mannequin:** freezes while you face it. Keep facing it.
- **Garage Eel:** rises out of a puddle.

=== dungeons | Dungeons | World | All fifteen kinds, their puzzles, vaults, traps and loot rules.
Dungeons are off your map until you find them, read a map or hear a rumor. Every kind has its own puzzle to open the way down, its own three traps and its own bonus vault.
## The rules
- A dungeon remembers everything until the **second dawn** after you first went in. Then it refills.
- Leave by an exit and you keep everything. Get knocked out and you lose that run's loot.
- The bottom floor always has a way out right by the big chest, so you don't have to walk back up. Dungeons with 3 or more floors can have one partway down too.
- An Escape Flare gets you out from anywhere.
- The zone's hazard still hurts underground.
- Any chest can also hold relics, audio logs, blueprints, hats and maps.
- If there's an Epic or Legendary inside, the chest shows it off before it opens.
## Every kind
| Dungeon | Where | Puzzle to go down | What it asks of you |
| ~obj_dchest_sewer_big~ Sewer | Suburbs | Pressure valve | Turn the wheel to keep the needle in the green |
| ~obj_dchest_bunker_big~ Bunker | Suburbs, forest, city, desert | Code console | Enter the code |
| ~obj_ent_mine~ Old Mine | Every biome, 2 each | None listed | Dig ore. Bring a good multitool |
| ~obj_ent_shroomcave~ Glowshroom Cave | Forest | Glow Caps | Light every mushroom. Each tap flips its neighbours |
| ~obj_ent_cannery~ Sunken Cannery | Coast | Bulkhead Lock | Slide the sardine label back together |
| ~obj_ent_hive~ Mutant Hive | Coast, swamp | Nerve cluster | Tap the heart on the beat |
| ~obj_ent_tower~ Dead Skyscraper | City | Elevator password | Find each floor's password note, and climb |
| ~obj_ent_factory~ Robot Factory | City, desert | Control Board | Turn tiles to join the battery to the motor |
| ~obj_ent_icecave~ Ice Cave | Arctic | Ice Seal | Trace each crack without lifting your finger |
| ~obj_ent_bogcrypt~ Bog Crypt | Swamp | Rune Seal | Memory match. Each miss lets out gas |
| ~obj_ent_silo~ Missile Silo | Desert | Guidance console | Tune the sliders until the waves line up |
| ~obj_dchest_whirlpool_big~ Whirlpool | Drowned Sea | Tide Lock | Turn the rings to the marker before the air runs out |
| ~obj_ent_techbunker~ Island Tech Bunker | Drowned Sea | Firewall Terminal | Tap the pink blocks, leave the green ones |
| D.E.B.R.A.'s Core | Drowned Sea | Security Check | Prove you're not a robot |
| Endless Factory | After the ending | Control Board | See how deep you get |
## Bonus vaults
Some floors have a sealed vault with one big and one small chest. The lock is a harder version of the dungeon's puzzle, except in the skyscraper, where you repeat a sequence of breakers. **Fail once and the vault is shut until the dungeon refills.** The puzzles that open the way down never lock you out.
## Maps found in dungeons
- **Boss maps** only drop in the boss's own biome.
- **Radio Tower Maps** show the nearest tower you haven't found.
- **Scavenger's Maps** show one hidden place.
## Loot
Weapons in a chest come from that dungeon's biome or the one before it. This is where most of the good [[weapons]] and [[armor]] are, since you can't craft them.

=== places | Points of interest | World | Walk-in places, their keepsakes, and why to check the back room.
Points of interest are landmarks you can search. Many are buildings you walk into, with locals inside and 2 to 3 chests.
## How they work
- The keepsake is in the display chest at the back, on the top floor or down in the hold.
- Taking the keepsake finishes the place for good. Points of interest **never refill**.
- Until then you can leave and come back.
## Bigger places
- **3 floors:** Lonely Lighthouse.
- **2 floors:** Hospital, Department Store, Fire Lookout, Saloon, Oil Rig, Island Lighthouse.
- **A deck and a hold:** Cargo Ship, Galleon, Mega-Yacht.
- **Side rooms:** the Motel has 2, and the Aquarium has a shark tank and a gift shop. The Castle Theater, Airliner, Subway, Diner, Burger Barn, Bowl-O-Rama, Gas Station, Mini Mart, Listening Station and Igloo have one each.
## Buried treasure
A red X in the dirt means somebody buried something. You need a [[gear-shovel|Shovel]] to dig it up.
- Three new ones turn up every morning from day 2, and up to 8 can be waiting at once.
- They're always outside your village, and only in biomes your [[rig]] can handle.
- Carry a [[gear-metal-detector|Metal Detector]] and they show on your map.
| What's inside | How often |
| 3 to 6 Battery, a few more in later biomes | Always |
| Two kinds of common materials | Always |
| 1 to 3 of the biome's own material | Always |
| A relic, audio log, blueprint or other collectible | Sometimes |
| A piece of decor, a Scavenger's Map or a trinket | 15% each |
## All 50 places
| Place | Biome | Keepsake | Loot | What you find there |
| ~obj_poi_gas_station~ Abandoned Gas Station | Suburbs | Old Gas Pump | 4 Battery, 4 Fuel Can, 8 Scrap | The register's still full of money. Useless. The vending machine's still full of snacks. Also useless, they're 40 years expired. |
| ~obj_poi_bowling~ Bowl-O-Rama | Suburbs | Giant Bowling Pin | 4 Cloth, 8 Scrap | Lane 7 still has a score up: D.E.B.R.A. 300. Of course. |
| ~obj_poi_burger~ Burger Barn Drive-Thru | Suburbs | Burger Mascot | 5 Battery, 2 Fuel Can, 3 Raw Meat | The speaker crackles: 'Welcome to Burger Barn. Your order is... doom.' Then it plays jazz. |
| ~obj_poi_water_tower~ Old Water Tower | Suburbs | Plastic Flamingo | 4 Metal Plate, 6 Clean Water, 4 Wire | Someone painted 'WELCOME TO PLEASANTVILLE' on the side. Someone else painted 'LOL' under it. |
| ~obj_poi_minimart~ Quik-E Mini Mart | Suburbs | Slushie Machine | 2 Bandage, 5 Battery, 4 Berries | The slushie machine is still running. Nobody knows what flavor 'Blue' is. |
| ~obj_poi_playground~ Rusty Playground | Suburbs | Spring Horse | 5 Metal Plate, 3 Wire | The swings creak in the wind. Someone carved 'ROBOTS DROOL' into the slide. |
| ~obj_poi_airliner~ Crashed Airliner | Forest | Mannequin | 6 Battery, 3 Circuit, 10 Cloth | Flight 1138 to somewhere sunny. The in-flight magazine has a D.E.B.R.A. ad: 'Let me handle it!' |
| ~obj_poi_ranger_tower~ Fire Lookout Tower | Forest | Fire Danger Sign | 4 Battery, 4 Cloth, 10 Wood | The last ranger's log: 'Day 40. The trees are glowing. The deer are glowing. I'm glowing.' |
| ~obj_poi_crater~ Glowing Crater | Forest | Glowing Meteorite | 6 Battery, 4 Chemicals, 4 Glowmoss | Mort swears this is where it all started. Mort swears a lot of things. |
| ~obj_poi_campground~ Lakeside Campground | Forest | Red Canoe | 3 Battery, 6 Cloth, 3 Raw Fish | Marshmallows still on sticks. A guitar with one string. Somebody was having a good night. |
| ~obj_poi_logging~ Logging Camp | Forest | Carved Wooden Bear | 3 Metal Plate, 14 Wood | A half-carved bear watches you from the sawmill. The logging bots left without finishing it. |
| ~obj_poi_cargo_ship~ Beached Cargo Ship | Coast | Ship's Wheel | 6 Battery, 3 Circuit, 8 Metal Plate | Thousands of shipping crates. Every single one is full of rubber ducks. |
| ~obj_poi_ferris_wheel~ Boardwalk Ferris Wheel | Coast | Giant Donut Sign | 5 Battery, 5 Metal Plate, 5 Sea Glass | It still turns when the wind blows. The seagulls have claimed the top car as a kingdom. |
| ~obj_poi_lighthouse~ Lonely Lighthouse | Coast | Mini-Golf Dinosaur | 4 Chemicals, 3 Fuel Can, 6 Sea Glass | The keeper's log ends: 'Light still works. Robots don't care about boats. Going fishing.' Good for him. |
| ~obj_poi_aquarium~ Seaside Aquarium | Coast | Fish Tank | 3 Chemicals, 2 Glowfish, 5 Sea Glass | The fish escaped. Honestly? Good for them. |
| ~obj_poi_pier~ Sunken Pier | Coast | Rusty Anchor | 3 Metal Plate, 3 Raw Fish, 6 Sea Glass | Half the pier is underwater. The fish don't seem to mind. |
| ~obj_poi_surf_shack~ Surf Shack | Coast | Surfboard | 5 Battery, 6 Cloth | SURF'S UP. SO ARE THE ROBOTS. NO REFUNDS. |
| ~obj_poi_hospital~ City Hospital | City | Anatomy Skeleton | 4 Bandage, 5 Chemicals, 1 Medkit | The robo-nurse still asks how you'd rate your pain. You say 'medium'. It seems satisfied. |
| ~obj_poi_billboard~ D.E.B.R.A. Billboard | City | Neon Diner Sign | 6 Battery, 4 Circuit, 6 Wire | A giant smiling screen: 'D.E.B.R.A. — Because You Deserve A Break.' Someone has added 'FROM BEING ALIVE' in spray paint. |
| ~obj_poi_department~ Department Store | City | Claw Machine | 6 Battery, 10 Cloth | Mannequins everywhere. Some of them have moved. Probably. |
| ~obj_poi_theater~ Grand Castle Theater | City | Popcorn Stand | 6 Battery, 6 Cloth | Now showing: 'ATTACK OF THE ROBOTS 4'. The robots were not amused. |
| ~obj_poi_school_bus~ Overturned School Bus | City | Traffic Light | 3 Bandage, 6 Cloth, 10 Scrap | Field trip permission slips everywhere. 'Destination: D.E.B.R.A. Inc. Headquarters. Bring a lunch!' |
| ~obj_poi_subway~ Subway Station | City | Subway Turnstile | 2 Circuit, 6 Metal Plate, 5 Wire | A train is still waiting at the platform. Doors open. Nobody's in a hurry anymore. |
| ~obj_poi_gondola~ Fallen Gondola | Arctic | Gondola Car | 3 Frost Crystal, 6 Metal Plate | Car #12 to the summit. It came down a lot faster than it was supposed to. |
| ~obj_poi_ice_hut~ Ice Fishing Hut | Arctic | Mounted Fish | 2 Frost Crystal, 2 Fuel Can, 5 Raw Fish | A sign: 'GONE FISHING. BACK IN 5 MINS.' The sign is very, very old. |
| ~obj_poi_satellite_dish~ Listening Station | Arctic | Arcade Cabinet | 6 Circuit, 4 Frost Crystal, 2 Servo | The dish is still pointed at the sky. The rec room has an arcade machine and a note: 'Stop playing during shifts. —Mgmt.' |
| ~obj_poi_weather_station~ Polar Weather Station | Arctic | Anemometer | 4 Circuit, 3 Frost Crystal, 4 Wire | The last forecast is still on the printer: 'Cloudy, with a chance of robots.' It was right. |
| ~obj_poi_igloo~ Research Igloo | Arctic | Telescope | 5 Battery, 4 Circuit, 4 Frost Crystal | Notes about 'weird signals from the desert.' They figured it out. Too late. |
| ~obj_poi_snow_diner~ Snowed-In Diner | Arctic | Snowman Statue | 6 Battery, 2 Fuel Can, 3 Raw Meat | The pie case is still full. Frozen solid. Perfectly preserved. Tempting. |
| ~obj_poi_treehouse~ Cypress Treehouse | Swamp | Birdhouse | 3 Bog Slime, 4 Cloth, 10 Wood | A sign on the trunk says NO ROBOTS ALLOWED. The robots respected it. Mostly. |
| ~obj_poi_gator_farm~ Gator Farm | Swamp | Gator Statue | 5 Bog Slime, 3 Raw Meat | 'PET A GATOR $5'. The gators have since unionized. |
| ~obj_poi_moonshine~ Moonshine Still | Swamp | Copper Still | 6 Chemicals, 4 Fuel Can | A jug labeled 'XXX: DO NOT DRINK. DO NOT EVEN SMELL.' |
| ~obj_poi_riverboat~ Rusted Riverboat | Swamp | Gumball Machine | 6 Battery, 5 Bog Slime, 6 Metal Plate | The 'Swamp Queen' casino boat. The slot machines all say JACKPOT. They're broken. Or are they? |
| ~obj_poi_stilt_house~ Stilt House | Swamp | Rocking Chair | 4 Battery, 4 Cloth, 8 Wood | A rocking chair on the porch rocks by itself. It's just the wind. It's just the wind. |
| ~obj_poi_sunken_church~ Sunken Chapel | Swamp | Chapel Bell | 6 Battery, 5 Metal Plate, 3 Sea Glass | The bell rings when the swamp shifts. The frogs gather to listen. |
| ~obj_poi_drive_in~ Desert Drive-In | Desert | Jukebox | 8 Battery, 4 Fuel Can, 3 Sun Shard | Tonight's feature: 'ROBOTS ATTACK!' Last showing was the night it actually happened. Nobody stayed for the ending. |
| ~obj_poi_saloon~ Ghost Town Saloon | Desert | Player Piano | 6 Battery, 2 Chemicals, 8 Wood | The player piano still plays. Just the one song. Over and over. |
| ~obj_poi_launchpad~ Rocket Launchpad | Desert | Toy Rocket | 4 Circuit, 6 Fuel Can, 2 Sun Shard | Someone left in a hurry. Lucky them. |
| ~obj_poi_motel~ Starlight Motel | Desert | Motel Sign | 6 Battery, 6 Cloth | VACANCY. There's always vacancy now. |
| ~obj_poi_wind_farm~ Wind Farm | Desert | Mini Wind Turbine | 4 Battery, 8 Metal Plate, 6 Wire | The turbines still spin. D.E.B.R.A. was powering herself on these. |
| ~obj_poi_yacht~ Beached Mega-Yacht | Drowned Sea | Yacht Porthole | 12 Battery, 10 Cloth | Seven bathrooms. One lifeboat. Says a lot about the owner. |
| ~obj_poi_containers~ Container Pile | Drowned Sea | Giant Rubber Duck | 6 Metal Plate, 14 Scrap | One container was full of rubber ducks. They've drifted everywhere. They're watching. |
| ~obj_poi_seaplane~ Crashed Seaplane | Drowned Sea | Seaplane Propeller | 4 Circuit, 4 Fuel Can, 6 Wire | Flight log, last entry: 'Autopilot says the island is closer than it looks. Autopilot sounds smug.' |
| ~obj_poi_lighthouse_isle~ Island Lighthouse | Drowned Sea | Ship's Bell | 10 Battery, 6 Sea Glass | The light still turns. Somebody keeps changing the bulb. Nobody lives here. |
| ~obj_poi_pirate_cove~ Pirate Cove | Drowned Sea | Pirate Treasure Chest | 15 Battery, 4 Sea Steel | Robot pirates buried their treasure here: a chest full of AA batteries. Arr. |
| ~obj_poi_radar~ Radar Platform | Drowned Sea | Radar Dish | 6 Circuit, 3 Titanium Scrap | The radar shows one blip, far out, blinking pink. The label just says HER. |
| ~obj_poi_oil_rig~ Rusted Oil Rig | Drowned Sea | Rig Oil Lamp | 10 Fuel Can, 8 Metal Plate | WORKER OF THE MONTH: a photo of a robot. Every month. For 30 years. |
| ~obj_poi_statue_head~ Sunken Statue Head | Drowned Sea | Stone Head | 2 Orichalcum, 12 Stone | A giant stone face, half under the waves. It looks a little like D.E.B.R.A.'s logo. Coincidence. Probably. |
| ~obj_poi_buoy_station~ Weather Buoy Station | Drowned Sea | Diving Helmet | 6 Battery, 1 Orichalcum, 8 Wire | Today's forecast: wet. Tomorrow: also wet. The buoy has lost hope. |
| ~obj_poi_galleon~ Wrecked Galleon | Drowned Sea | Galleon Figurehead | 8 Battery, 6 Sea Steel | A replica pirate ship from a theme park. The gift shop survived. The pirates did not. |

=== weather | Weather and seasons | World | Four seasons, storms, fog, heat waves and what they change.
A full day lasts 20 real minutes. Each season is 14 days, and the last day of each is a [[festivals|festival]].
## Weather
| Weather | What it does |
| ~icons_wx_rain~ Rain | Waters crops, fills barrels, slows thirst to 0.7 |
| ~icons_wx_storm~ Thunderstorm | Lightning hits for 40 on enemies and 12 on you |
| ~icons_wx_heat~ Heat wave | Thirst at 1.5, and farms dry out twice as fast. Never in the arctic |
| ~icons_wx_fog~ Fog | Coast, sea and swamp. Monsters past 4.5 tiles are hidden |
| ~icons_wx_blizzard~ Blizzard | Arctic, and the green zones in winter. Hides monsters. You're 15% slower without the Insulated Lining, and cold hurts 1.6 times as much |
| ~icons_wx_sand~ Sandstorm | Desert only. Slows you down |
Bosses always show, whatever the weather.
## Seasons
Seasons change the suburbs, forest, coast, city and Wreckage. Heat waves are most common in summer, and winter rain falls as snow. Crops grown out of season take twice as long, except in a greenhouse. See [[farming]].

=== festivals | Festivals | World | One a season, with a minigame, a treat stand and tickets.
Festivals run from 8 AM to 10 PM on the last day of each season. Build the [[buildings-town-square-upgrades|Town Square]] and everyone gathers there. All settlers except guards take the day off.
| Festival | Season | Minigame | Treat | Big prize |
| Bloom Fest | Spring | Flower Pick | Flower Cookie | Maypole |
| Sun Fest | Summer | Hook a Duck | Snow Cone | Lantern Post |
| Harvest Fest | Fall | Pumpkin Carving | Candy Apple | Pumpkin Pile |
| Frost Fest | Winter | Snowball Toss | Hot Cocoa | Giant Snow Globe |
## Tickets
Win tickets at the game booth. You get 3 goes per festival. Spend them at the treat stand.
| Buy | Tickets |
| This festival's treat | 2 |
| Another festival's treat | 3 |
| Recipe card | 4 |
| Festival song on CD, for the radio | 5 |
| Festival furniture blueprint | 6 |
| Big prize blueprint | 8 |
## Festival-only blueprints and recipes
| Festival | Furniture | Recipes |
| Bloom Fest | Potted Blossom Tree, Flower Cart, Birdbath | Spring Salad, Blossom Tea |
| Sun Fest | Beach Umbrella, Tiki Torch, Kiddie Pool | Grilled Corn, Melon Pops |
| Harvest Fest | Hay Wagon, Corn Stalk Bundle, Leaf Pile | Pumpkin Pie, Corn Chowder |
| Frost Fest | Decorated Pine, Brick Hearth, Sled | Gingerbread, Frost Fest Roast |
## Weddings
At each festival, the closest pair of unmarried best friends has a 25% chance to marry. They move in together and free up a house.

=== creatures | Creatures | World | Everything that wants to bite, zap or adopt you, by biome.
The in-game Bestiary fills in as you fight. Your 200th kill of any regular creature earns a stone statue of it for the village.
## By biome
These are base numbers. Creatures get tougher in later biomes and deeper dungeons.
| Creature | Where | Health | Hit | Watch for | Drops |
| ~anim_roomba_down_idle~ Feral Zoombo | Suburbs | 18 | 6 | A vacuum with a knife taped on | Battery, Scrap |
| ~anim_raccoon_down_idle~ Mutant Raccoon | Suburbs, Wreckage | 20 | 4 | Steals junk, never gear | Cloth, Raw Meat |
| ~anim_shambler_down_idle~ Shambler | Suburbs, Forest, Wreckage, Coast, City, Swamp | 24 | 8 | Claws a box straight in front of it | Cloth, Pistol Ammo, Rot |
| ~anim_sprinkler_down_idle~ Sprinkler Bot | Suburbs | 30 | 9 | Its splash waters your crops | Clean Water, Wire |
| ~anim_gnome_down_idle~ Lawn Gnome Bot | Suburbs, night | 26 | 9 | Only moves while you move | Circuit, Wire |
| ~anim_axe_shambler_down_idle~ Axe Shambler | Suburbs, Forest, Wreckage, Coast, City, Desert | 38 | 13 | Wide swipe | Cloth, Metal Plate, Scrap |
| ~anim_bloated_brute_down_idle~ Bloated Brute | Suburbs, Forest, Wreckage, City, Arctic, Swamp, Desert | 90 | 18 | Slow and heavy | Bandage, Chemicals, Cloth |
| ~anim_deer_down_idle~ Glowing Deer | Forest | 22 | - | Harmless | Raw Meat |
| ~anim_stag_down_idle~ Glowing Stag | Forest | 40 | 12 | Charges | Glowmoss, Raw Meat |
| ~anim_mutant_shroom_down_idle~ Spore Shroom | Suburbs, Forest | 28 | 10 | Lingering spores | Chemicals, Glowmoss |
| ~anim_logbot_down_idle~ Logging Bot | Forest | 48 | 14 | Two saws | Circuit, Metal Plate, Wire |
| ~anim_bear_down_idle~ Moss Bear | Forest | 110 | 18 | Bigger than it looks | Glowmoss, Raw Meat |
| ~anim_taxi_down_idle~ Rogue Taxi Bot | Wreckage, City | 70 | 20 | Walks on four legs | Circuit, Fuel Can, Metal Plate |
| ~anim_vending_down_idle~ Vending Machine Mimic | Wreckage, City | 80 | 20 | Not a vending machine | Battery, Corn Bread, Metal Plate |
| ~anim_dredge_down_idle~ Rusted Dredge Bot | Wreckage, Swamp | 110 | 22 | Slow and tough | Fuel Can, Metal Plate, Servo |
| ~anim_crab_down_idle~ Crab Mech | Coast | 46 | 13 | Pinches | Metal Plate, Scrap, Sea Glass |
| ~anim_gull_down_idle~ Mutant Gull | Coast | 22 | 9 | Flies | Fiber, Raw Meat |
| ~anim_jelly_down_idle~ Jellyfish Blob | Coast | 34 | 11 | Leaves electric pools | Chemicals, Sea Glass |
| ~anim_lifeguard_bot_down_idle~ Overzealous Lifeguard Bot | Coast | 60 | 14 | Throws bombs. Wears sunglasses | Bandage, Circuit, Wire |
| ~anim_mudskipper_down_idle~ Mudskipper Mutant | Coast | 44 | 12 | Leaves you covered in mud | Raw Fish, Sea Glass |
| ~anim_drone_down_idle~ Security Drone | City | 30 | 10 | Flies | Battery, Circuit, Wire |
| ~anim_cone_down_idle~ Traffic Cone Bot | City | 40 | 13 | Dazes you | Scrap, Servo |
| ~anim_pigeon_down_idle~ Mutant Pigeon | City | 18 | 7 | Never alone | Raw Meat |
| ~anim_yeti_down_idle~ Yeti Mutant | Arctic | 80 | 18 | Slams both arms | Cloth, Raw Meat |
| ~anim_ice_crawler_down_idle~ Ice Crawler | Arctic | 40 | 14 | Burrows and ambushes | Frost Crystal, Raw Meat |
| ~anim_snowplow_down_idle~ Snowplow Bot | Arctic | 95 | 20 | Stuns | Metal Plate, Servo |
| ~anim_snow_bat_down_idle~ Frost Bat | Arctic | 24 | 10 | Nests around ski lodges | Frost Crystal |
| ~anim_ski_lift_down_idle~ Ski-Lift Drone | Arctic | 50 | 15 | Nests around ski lodges | Circuit, Wire |
| ~anim_snowman_turret_down_idle~ Snowball Turret | Arctic | 80 | 16 | An evil snowman. Fast snowballs | Frost Crystal, Servo |
| ~anim_gator_down_idle~ Two-Headed Gator | Swamp | 90 | 20 | Twice the teeth | Cloth, Raw Meat |
| ~anim_sludge_down_idle~ Sludge Blob | Swamp | 60 | 14 | Splits in two | Bog Slime, Chemicals |
| ~anim_frog_down_idle~ Glowing Acid Frog | Swamp | 34 | 15 | Sticky shots slow you | Chemicals, Glowmoss |
| ~anim_mosquito_down_idle~ Mosquito Mutant | Swamp | 40 | 13 | Flies | Bog Slime |
| ~anim_scorpion_tank_down_idle~ Scorpion Tank | Desert | 120 | 22 | Tail and treads | Fuel Can, Metal Plate, Sun Shard |
| ~anim_sand_worm_down_idle~ Sand Worm | Desert | 100 | 26 | Waits under the sand | Raw Meat, Sun Shard |
| ~anim_vulture_down_idle~ Vulture Drone | Desert | 40 | 16 | Flies | Circuit, Scrap |
| ~anim_msentry_down_idle~ Military Sentry | Desert | 85 | 20 | Plasma shots | Circuit, Pistol Ammo, Shotgun Shells |
| ~anim_rattler_down_idle~ Rattler Mutant | Desert | 70 | 22 | The most poisonous thing here | Chemicals, Raw Meat |
| ~anim_pirate_bot_down_idle~ Pirate Deckhand Bot | Drowned Sea | 120 | 26 | Cutlass and a peg leg | Battery, Metal Plate, Sea Steel |
| ~anim_hermit_tank_down_idle~ Hermit Tank | Drowned Sea | 170 | 30 | A crab with a turret | Metal Plate, Orichalcum, Sea Glass |
| ~anim_bomber_gull_down_idle~ Gull Bomber Drone | Drowned Sea | 60 | 22 | Drops fire | Circuit, Wire |
| ~anim_angler_down_idle~ Mutant Anglerfish | Drowned Sea | 110 | 30 | Waits buried | Orichalcum, Raw Fish |
| ~anim_squid_down_idle~ Ink Squid | Drowned Sea | 80 | 22 | Ink darkens your screen | Chemicals, Raw Fish |
| ~anim_rat_down_idle~ Sewer Rat | Sewers | 14 | 5 | Comes in packs | Raw Meat, Scrap |
| ~anim_cavebat_down_idle~ Mutant Cave Bat | Mines, caves | 22 | 9 | Flies | Raw Meat, Stone |
| ~anim_sentry_down_idle~ Bunker Sentry | Bunkers | 34 | 12 | Guards the good chests | Bunker Parts, Circuit, Pistol Ammo |
| ~anim_driller_down_idle~ Driller Bot | The Excavator's quarry | 70 | 18 | Backs up, then charges | Metal Plate, Servo, Wire |
| ~anim_sludgelet_down_idle~ Sludgelet | Swamp | 18 | 8 | Half a Sludge Blob | Bog Slime |
| ~anim_scout_down_idle~ D.E.B.R.A. Scout Drone | Anywhere | 20 | - | Watches for 13 seconds, then calls for backup | Battery, Circuit |
| ~anim_glow_bee_down_idle~ Glow Bee | [[mini-biomes|Beehive]] | 28 | 13 | Guards the hives | Glow Honey |
| ~anim_mannequin_down_idle~ Mannequin | [[mini-biomes|Food court]] | 31.2 | 8 | Freezes while you face it | Cloth, Plastic |
| ~anim_garage_eel_down_idle~ Garage Eel | [[mini-biomes|Parking garage]] | 55 | 18 | Rises out of a puddle | Spark Plug, Raw Fish |
## Livestock
Mutant chickens, two-headed cows, radioactive goats and giant snails can be caught with an Animal Crate. See [[farming]].

=== bosses | Boss guide | Bosses | Every boss at a glance: key, health, hit and trick.
There are 14 lair bosses plus D.E.B.R.A. herself. Every lair needs a crafted key, and **the key is used up when you walk in**. Leave before you win and you need another.
## Story bosses
| Boss | Key | Made at | Health | Hit |
| ~anim_boss_matron_down_idle~ [[matron|The Hollow Matron]] | Matron's Music Box | Workbench | 330 | 30 |
| ~anim_boss_blightstag_down_idle~ [[stag|The Blight Stag]] | Glowing Salt Lick | Chemistry Set | 1,080 | 44 |
| ~anim_boss_tidecaller_down_idle~ [[tidecaller|The Tidecaller]] | Conch Horn | Workbench | 1,690 | 58 |
| ~anim_boss_crusher9_down_idle~ [[crusher|Crusher Unit 9]] | Override Keycard | Tech Lab | 2,620 | 72 |
| ~anim_boss_frostmaw_down_idle~ [[frostmaw|The Frostmaw]] | Frozen Bait | Cooking Station | 4,290 | 92 |
| ~anim_boss_bloat_down_idle~ [[bloat|The Bloat]] | Stink Bomb | Chemistry Set | 7,250 | 102 |
| ~anim_boss_dunewarden_down_idle~ [[warden|Dune Warden]] | Warden's Sigil | Forge | 7,610 | 108 |
| ~anim_boss_excavator_down_idle~ [[excavator|The Excavator]] | Foreman's Badge | Tech Lab | 15,170 | 112 |
| ~anim_boss_leviathan_down_idle~ [[leviathan|The Leviathan]] | Siren Shell | Workbench | 18,450 | 116 |
| ~anim_boss_debra_down_idle~ [[debra-fight|D.E.B.R.A.]] | Core Key | Tech Lab | 8,620 then 26,030 | 90 then 122 |
## Bonus bosses
These open after the ending.
| Boss | Key | Made at | Health | Hit |
| ~anim_boss_gnomeking_down_idle~ [[gnome-king|The Gnome King]] | Golden Garden Rake | Forge | 16,030 | 102 |
| ~anim_boss_junktitan_down_idle~ [[junk-titan|The Junk Titan]] | Magnet Lure | Tech Lab | 20,170 | 130 |
| ~anim_boss_hivemother_down_idle~ [[hive-mother|The Hive Mother]] | Royal Jelly Jar | Chemistry Set | 17,930 | 116 |
| ~anim_boss_rustwyrm_down_idle~ [[rust-wyrm|The Rust Wyrm]] | Grinding Bait | Workbench | 14,220 | 122 |
| ~anim_boss_cranehydra_down_idle~ [[crane-hydra|The Crane Hydra]] | Crane Remote | Tech Lab | 23,100 | 130 |
## Moves most of them share
- **Triple bomb:** three blasts, one after another, on and around you. Keep moving.
- **Charge:** a long red lane. Step sideways.
- **Slam:** a big ring around the boss, only when you're close. Back off.
- **Spore cloud:** lingers and keeps hurting. The Matron is the only one who never uses it.
- **Summon:** helpers join in. They vanish when the boss dies.
## Before you go in
- Each den has one floor of followers before the boss.
- Bring bandages. They heal 20 plus 12% of your max health, and medkits heal 50 plus 30%.
- Bosses can't be stunned out of an attack.
- Armor-piercing rounds hurt robot bosses more.
## Grudge matches
Beat any of the 14 lair bosses and its Grudge Token recipe appears. The rematch has 1.75 times the health, hits 1.5 times as hard and learns one new trick. Win and you get its statue.
| Boss | New trick | Token made at | Token cost |
| ~anim_boss_matron_down_idle~ The Hollow Matron | Twice the help | Workbench | 12 Cloth, 6 Raw Copper, 32 Scrap, 1 Stabilizer, 16 Wire |
| ~anim_boss_blightstag_down_idle~ The Blight Stag | Blasts a ring around itself | Chemistry Set | 12 Chemicals, 16 Glowmoss, 10 Ironbark, 1 Stabilizer, 40 Stone |
| ~anim_boss_tidecaller_down_idle~ The Tidecaller | Throws up a shield | Workbench | 20 Metal Plate, 32 Sea Glass, 10 Sea Steel, 1 Stabilizer, 12 Wire |
| ~anim_boss_crusher9_down_idle~ Crusher Unit 9 | Rages at half health | Tech Lab | 20 Battery, 20 Circuit, 32 Metal Plate, 1 Stabilizer, 10 Titanium Scrap |
| ~anim_boss_frostmaw_down_idle~ The Frostmaw | Blasts a ring around itself | Cooking Station | 12 Chemicals, 10 Cryonite, 20 Frost Crystal, 20 Raw Meat, 1 Stabilizer |
| ~anim_boss_bloat_down_idle~ The Bloat | Heals if you stop hitting it | Chemistry Set | 10 Bog Iron, 32 Bog Slime, 20 Chemicals, 12 Rot, 1 Stabilizer |
| ~anim_boss_dunewarden_down_idle~ Dune Warden | Throws up a shield | Forge | 20 Circuit, 40 Metal Plate, 1 Stabilizer, 20 Sun Shard, 12 Sunsteel |
| ~anim_boss_excavator_down_idle~ The Excavator | Rages at half health | Tech Lab | 20 Circuit, 50 Metal Plate, 1 Stabilizer, 20 Sunsteel |
| ~anim_boss_leviathan_down_idle~ The Leviathan | Twice the help | Workbench | 30 Battery, 20 Orichalcum, 40 Sea Glass, 1 Stabilizer, 12 Sunsteel |
| ~anim_boss_gnomeking_down_idle~ The Gnome King | Twice the help | Forge | 60 Battery, 30 Circuit, 50 Metal Plate, 1 Stabilizer |
| ~anim_boss_junktitan_down_idle~ The Junk Titan | Rages at half health | Tech Lab | 60 Battery, 70 Metal Plate, 30 Servo, 1 Stabilizer |
| ~anim_boss_hivemother_down_idle~ The Hive Mother | Heals if you stop hitting it | Chemistry Set | 50 Bog Slime, 40 Chemicals, 30 Snail Slime, 1 Stabilizer |
| ~anim_boss_rustwyrm_down_idle~ The Rust Wyrm | Blasts a ring around itself | Workbench | 40 Battery, 24 Fuel Can, 60 Metal Plate, 20 Raw Meat, 1 Stabilizer |
| ~anim_boss_cranehydra_down_idle~ The Crane Hydra | Throws up a shield | Tech Lab | 60 Battery, 30 Circuit, 16 Plastic, 24 Servo, 1 Stabilizer |

=== matron | The Hollow Matron | Bosses | A giant raccoon in an apron and pearls. Your first boss.
@ Where: Old house on a hill, [[suburbs]]
@ Key: Matron's Music Box (Workbench)
@ Key cost: 6 Cloth, 3 Raw Copper, 16 Scrap, 8 Wire
@ Health: 330
@ Hit: 30
@ XP: 120
@ Summons: Mutant raccoon kits
@ Song: Mother of All Trash
@ Unlocks: Radiation Scrubber
She keeps house in the ruins and throws trash at guests.
## How she fights
- **Her rule:** she takes 60% less damage while any kit is alive.
- **Pounce:** leaps onto the spot you're standing on.
- She's the only boss who never uses the spore cloud.
## Beating her
Kill the kits first, every time. After that she's all pounces and trash, so keep moving sideways.
## Drops
- Matron's Fang, both the boss part and the weapon
- Matron's Purse, an [[gear|offhand]] that throws out a raccoon kit to fight for you
- Cloth and Chemicals

=== stag | The Blight Stag | Bosses | Rotting, fast, and all antlers.
@ Where: Deep in the [[forest]]
@ Key: Glowing Salt Lick (Chemistry Set)
@ Key cost: 6 Chemicals, 8 Glowmoss, 5 Ironbark, 20 Stone
@ Health: 1,080
@ Hit: 44
@ XP: 160
@ Summons: None
@ Song: Beneath the Blighted Crown
@ Unlocks: Raft
Sheds black flakes as it runs, so you can see it coming. You won't have long.
## How it fights
- **Its rule:** charges leave toxic clouds behind.
- **Antler Volley:** five charge lanes fanned out at you.
- Throws seed pods.
## Beating it
It's the fastest of the early bosses. Dodge between the lanes, not away from them, and don't fight in the clouds it leaves.
## Drops
Blight Antler, Heartwood, Glowmoss.

=== tidecaller | The Tidecaller | Bosses | A giant purple crab that hides in its shell.
@ Where: A far island, [[coast]]
@ Key: Conch Horn (Workbench)
@ Key cost: 10 Metal Plate, 16 Sea Glass, 5 Sea Steel, 6 Wire
@ Health: 1,690
@ Hit: 58
@ XP: 220
@ Summons: None
@ Song: Shell Shock
@ Unlocks: Smog Filter
Trails bubbles, and it hits harder than bubbles suggest.
## How it fights
- **Its rule:** at 75%, 50% and 25% health it shells up for 3 seconds. It can't be hurt and heals a little.
- **Tidal Wave:** a very wide wave rolls at you.
- Leaves pools of water that slow you by 20%.
## Beating it
Save your big hits for right after it comes out of the shell. Use the shell time to heal.
## Drops
- Tide Pearl, Sea Glass, Metal Plate
- Tidecaller's Harpoon
- Tidecaller's Shell, an offhand that bounces a thrown attack back every 15 seconds

=== crusher | Crusher Unit 9 | Bosses | Factory compactor. Big fists, bigger anger.
@ Where: [[city]]
@ Key: Override Keycard (Tech Lab)
@ Key cost: 10 Battery, 10 Circuit, 16 Metal Plate, 5 Titanium Scrap
@ Health: 2,620
@ Hit: 72
@ XP: 280
@ Summons: None
@ Song: Directive-Destroy
@ Unlocks: Insulated Lining
A robot, so armor-piercing rounds work well.
## How it fights
- **Its rule:** every fourth attack it overheats. It stalls for 3 seconds and takes double damage.
- **Compactor:** walls slam in on both sides of you, then the middle.
- Throws crushed cubes and leaves oil.
## Beating it
Count to four, then hit it with everything. For the Compactor, wait for the sides to close, then step out of the middle.
## Drops
- Crusher Core, Servos, Circuits
- Crusher's Fist
- Crusher's Spare Fist, an offhand that lands a second punch every 15 seconds

=== frostmaw | The Frostmaw | Bosses | Ice-blue yeti, jagged mouth, bad breath.
@ Where: Mountains of the [[arctic]]
@ Key: Frozen Bait (Cooking Station)
@ Key cost: 6 Chemicals, 5 Cryonite, 10 Frost Crystal, 10 Raw Meat
@ Health: 4,290
@ Hit: 92
@ XP: 340
@ Summons: Frost bats
@ Song: Avalanche Incarnate
@ Unlocks: Hazmat Seal
## How it fights
- **Its rule:** standing within 3 tiles slows you down.
- **Icicle Rain:** icicles crash down around you.
- Leaves ice you slide across and can't steer on.
## Beating it
Fight it from range if you can. If you're melee, go in, hit, and get out before a slam.
## Drops
Frostmaw Fang, Frostmaw Hide, Frost Crystals, Raw Meat, and Frostbite, a bow.

=== bloat | The Bloat | Bosses | A swollen purple sack with a pipe in it.
@ Where: [[swamp]]
@ Key: Stink Bomb (Chemistry Set)
@ Key cost: 5 Bog Iron, 16 Bog Slime, 10 Chemicals, 6 Rot
@ Health: 7,250
@ Hit: 102
@ XP: 400
@ Summons: Sludgelets
@ Song: Unnatural Selection
@ Unlocks: Cooling Loop
Leaks green gas. You'll smell it first.
## How it fights
- **Its rule:** it swallows its own sludgelets to heal.
- **Burst:** a ring of toxic clouds around it.
- Throws goo that leaves poison pools.
## Beating it
Pop the sludgelets before it eats them, or this takes all night.
## Drops
Bloat Gland, Bog Slime, Chemicals, and the Bloat Blaster, which fires Bog Slime.

=== warden | Dune Warden | Bosses | A robot guard with a glaive and a lot of sand.
@ Where: [[desert]]
@ Key: Warden's Sigil (Forge)
@ Key cost: 10 Circuit, 20 Metal Plate, 10 Sun Shard, 6 Sunsteel
@ Health: 7,610
@ Hit: 108
@ XP: 460
@ Summons: Vulture drones
@ Song: Guardian of Nothing
## How it fights
- **Its rule:** at half health it splits off two sand mirages. One hit pops a mirage.
- **Glaive Spin:** eight blades sweep out in a star.
- Leaves blinding sand. Stand in it and 85% of your attacks miss.
## Beating it
Never swing from inside the sand. When the mirages appear, tap each one once and get back to the real one.
## Drops
Dune Heart (needed for the Core Key), Sun Shards, Servos, Warden's Glaive.

=== excavator | The Excavator | Bosses | A digger the size of a house, in its own quarry.
@ Where: Quarry pit, [[desert]]
@ Key: Foreman's Badge (Tech Lab)
@ Key cost: 10 Circuit, 25 Metal Plate, 10 Sunsteel
@ Health: 15,170
@ Hit: 112
@ XP: 500
@ Summons: Driller bots
@ Song: Dig Your Own Grave
@ Unlocks: Large Ship
Its arena is a wide pit ringed with boulders you can duck behind.
## How it fights
- **Its rule:** burrows underground, where it can't be hurt, then erupts under you.
- **Rock Slide:** three lanes of falling boulders.
- Leaves mud.
## Beating it
It's slow, but the drillers keep coming. Clear them while it's underground, and keep walking so it comes up behind you.
## Drops
Excavator Turbine, Sunsteel, Servos.

=== leviathan | The Leviathan | Bosses | A sea serpent in its own lake.
@ Where: Its own island, [[sea]]
@ Key: Siren Shell (Workbench)
@ Key cost: 15 Battery, 10 Orichalcum, 20 Sea Glass, 6 Sunsteel
@ Health: 18,450
@ Hit: 116
@ XP: 520
@ Summons: Ink squids
@ Song: God of the Drowned
The arena is a lake with a walkable shore and jetties.
## How it fights
- **Its rule:** dives, where it can't be hurt, then surfaces near land and throws 10 water balls.
- **Maelstrom:** drags you toward it, then slams down.
- Its squids' ink clouds darken your screen.
## Beating it
It hits hardest of the nine story lairs. Stay on the shore, run from the pull early, and kill squids first.
## Drops
Leviathan Scale (needed for the Core Key), Orichalcum, Sea Steel.

=== gnome-king | The Gnome King | Bosses | Bonus boss. His Royal Shortness.
@ Where: [[suburbs]], opposite the forest
@ Key: Golden Garden Rake (Forge)
@ Key cost: 30 Battery, 15 Circuit, 25 Metal Plate
@ Health: 16,030
@ Hit: 102
@ XP: 1,000
@ Summons: Lawn gnome bots
@ Song: His Royal Shortness
@ Opens: After the ending
## How he fights
- **His rule:** hit him while his gnomes are near and he may swap places with one.
- **Rake Sweep:** three spinning sweeps, each wider than the last.
- Throws gnomes at you. Leaves electric pools that stun.
## Drops
25 to 35 batteries, Stabilizers, a Rare Dye, the Junk Crown hat and a legendary piece of gear.

=== junk-titan | The Junk Titan | Bosses | Bonus boss. A mountain of scrap with a magnet.
@ Where: [[city]]
@ Key: Magnet Lure (Tech Lab)
@ Key cost: 30 Battery, 35 Metal Plate, 15 Servo
@ Health: 20,170
@ Hit: 130
@ XP: 1,200
@ Summons: Feral Zoombos
@ Song: Monument to Waste
@ Opens: After the ending
## How it fights
- **Its rule:** every few seconds its magnet yanks you in.
- **Junk Barrage:** junk lands in a line marching at you.
- Leaves scrap shards all over the floor.
## Beating it
A 4-piece Salvaged Power Frame or 2-piece Wreck Rig stops the magnet pulling you.
## Drops
30 to 40 batteries, Stabilizers, Servos, the Antenna Headband hat and legendary gear.

=== hive-mother | The Hive Mother | Bosses | Bonus boss. So many eggs.
@ Where: Far edge past the forest, [[swamp]]
@ Key: Royal Jelly Jar (Chemistry Set)
@ Key cost: 25 Bog Slime, 20 Chemicals, 15 Snail Slime
@ Health: 17,930
@ Hit: 116
@ XP: 1,100
@ Summons: Jellyfish blobs
@ Song: Mother of Millions
@ Opens: After the ending
## How she fights
- **Her rule:** her eggs hatch into jellies after 6 seconds unless you break them.
- **Spore Spiral:** clouds spiral out from her.
- Spits fast acid.
## Beating her
Eggs first. Always eggs.
## Drops
25 to 35 batteries, Stabilizers, Sea Glass, the Tinfoil Hat and legendary gear.

=== rust-wyrm | The Rust Wyrm | Bosses | Bonus boss. A grinder with a tail.
@ Where: A scrapyard in [[wreckage]]
@ Key: Grinding Bait (Workbench)
@ Key cost: 20 Battery, 12 Fuel Can, 30 Metal Plate, 10 Raw Meat
@ Health: 14,220
@ Hit: 122
@ XP: 950
@ Summons: Worms
@ Song: Writhing Wreck
@ Opens: After the ending
## How it fights
- **Tunnel:** dives underground and bursts up under you.
- **Scrap Spit:** a fan of five junk lanes.
## Drops
- 3 to 4 Wyrm Plates, which [[rosa|Rosa]] buys for 15 batteries each
- 20 to 30 Metal Plate and 1 to 2 Stabilizers
- Wyrmjaw Maul, on your first win
- Wyrm Fin Band hat and Wyrm Jaw Trophy

=== crane-hydra | The Crane Hydra | Bosses | Bonus boss. Three cranes, one grudge.
@ Where: A scrapyard in [[wreckage]]
@ Key: Crane Remote (Tech Lab)
@ Key cost: 30 Battery, 15 Circuit, 8 Plastic, 12 Servo
@ Health: 23,100
@ Hit: 130
@ XP: 1,300
@ Summons: Zoombos
@ Song: Multiple Points of Failure
@ Opens: After the ending
The most health of any lair boss.
## How it fights
- **Claw Grab:** drags you in every few seconds.
- **Triple Slam:** three claws march at you.
- Its thrown claws hold you in place. Leaves oil.
## Drops
- 3 to 4 Hydra Claws, which [[rosa|Rosa]] buys for 15 batteries each
- 5 to 8 Servos and 1 to 2 Stabilizers
- Hydra Hookshot, on your first win. It never needs ammo
- Crane Operator's Cap and Crane Claw Trophy

=== debra-fight | D.E.B.R.A.'s core | Bosses | The final boss, in two phases.
@ Where: An island in the [[sea]]
@ Key: Core Key (Tech Lab)
@ Needs: Large Ship, D.E.B.R.A.'s Map
@ Phase 1: 8,620 health, 90 a hit
@ Phase 2: 26,030 health, 122 a hit
@ Songs: Your Efforts Are Adorable, then I Was Being Polite
Her core is three floors deep, and she talks the whole way down. Her big speech before the fight only plays in full the first time. The floors are shut by security checks that ask you to prove you're not a robot.
The Core Key costs 6 Circuit, 3 D.E.B.R.A. Key Chip, 1 Dune Heart, 1 Leviathan Scale, 4 Sun Shard. Key Chips come from big Robot Factory chests.
## Phase 1: the screen
- She never moves. She can't be hurt while she's talking.
- Twin lasers sweep the whole room.
- **System Purge:** four lasers in a cross.
- Calls in security drones.
## Phase 2: the mech
About 10 seconds after the screen breaks, she uploads herself into a walking tank.
- **Missile Salvo:** 11 missiles in a ring around you, then one right on you.
- Uses every shared boss move and calls in scorpion tanks.
## After the fight
<details><summary>Show the ending (spoilers)</summary><p>You choose to <strong>destroy</strong> her or <strong>reprogram</strong> her. Destroy her and she stays silent for good. Reprogram her and she keeps talking, softer now, and you can call her on the village radio. Either way the village throws a party and the game carries on. See <a href="#endgame">Endgame</a>.</p></details>

=== endgame | Endgame | Bosses | What opens after the ending.
<details open><summary>Everything here is a spoiler for the ending</summary><p>Close this if you'd rather find out yourself.</p></details>
- **Five bonus bosses:** the [[gnome-king|Gnome King]], [[junk-titan|Junk Titan]], [[hive-mother|Hive Mother]], [[rust-wyrm|Rust Wyrm]] and [[crane-hydra|Crane Hydra]].
- **The Blood Moon:** every 14 days, a raid of elites and the Behemoth. See [[raids]].
- **The Endless Factory:** a robot factory with no bottom.
- **Grudge matches:** tougher rematches for any lair boss. See [[bosses]].
- **New Game+:** start over and keep your talents and skills. Nothing else.

=== debra | D.E.B.R.A. | Characters | The AI running the world. She's not mad, just disappointed.
@ Role: Rogue AI overlord
@ Lives in: Her core, [[sea|the Drowned Sea]]
@ Looks like: A battered purple monitor, later a tank
@ Name stands for: Nobody knows
D.E.B.R.A. controls the robots. She watches you through her drones and comments on your life over the radio in the voice of a disappointed parent. Nobody in the wasteland knows what the letters mean, and she isn't telling.
## Things she does
- Radios in every 5 to 15 minutes with an opinion. Her biggest lines are spoken out loud, in English. Turn her voice down or off in Options.
- Pays attention. She only mentions your hat if you're wearing one, or the rain if it's raining.
- Reviews each biome the first time you walk in, and your day the [[bed|morning after]].
- Names your first backpack. She's upset if you take it off.
- Reminds you to drink water and stretch after 45 minutes of play.
- Sends tougher robots as you get stronger.
## Things she's said
- "You keep tapping trees like they owe you money. They don't. I checked their records."
- "I'm not saying your fence is weak. I'm saying a strong breeze has opinions."
- "I practiced being nice today. It lasted almost four seconds. Personal best."
- "I watched you fish for an hour. I was rooting for the fish."
- "Nice hat. Did you lose a bet?"
- "You have so many chests. I looked inside one. It was sticks. Why so many sticks?"
See [[debra-fight|how to fight her]].

=== kathyrn | Kathyrn | Characters | Carpenter, first aid, pink ponytail. She finds you first.
@ Role: Carpenter and your guide
@ Found: She runs over when you land
@ Home: Kathyrn's Cottage
@ Likes: Berries
@ Family: [[hank|Hank]] is her dad
Caring, but she'd rather you didn't mention it. She teaches you to build, gives the opening quests and talks to you over the radio for the rest of the game.
## Friendship perks
| Hearts | Perk |
| 2 | Bandages and medkits heal 30% more |
| 3 | Leaves you gifts now and then |
| 4 | Teaches Kathyrn's Carpenter's Apron: +15 max health, +8% gathering |

=== hank | Hank | Characters | Grumpy mechanic. Kathyrn's dad. Knows more than he says.
@ Role: Mechanic
@ Found: Walks in after "Stock the pantry"
@ Home: Hank's Garage-House
@ Likes: Fuel
Turns up looking for his daughter, tells her off for being so far from home, and stays. He gives most of the main story quests and fixes up the [[vehicles|Buggy]].
## Friendship perks
| Hearts | Perk |
| 2 | Repairs cost 25% less |
| 4 | Teaches Hank's Lucky Wrench: +12% gathering, +4% crit |

=== rosa | Rosa | Characters | Sharp businesswoman. Batteries only.
@ Role: Trader
@ Found: Build Rosa's Spot once you have 2 settlers
@ Home: Rosa's Shop-Home
@ Likes: Glowmoss, Heartwood, Glow Pie
@ Teaches: Rosa's Lucky Charm (+8% double drops, +3% crit)
Rosa sells, buys and never gives change. She restocks every morning. Friendship is worth up to 15% off.
## Always on her stall
Bandages, pistol ammo, arrows and cloth. Other stock changes daily.
## Blueprints only she sells
| Blueprint | What it is | Price |
| ~sprites_teleporter~ Teleporter | A pad at home. Teleport Charges bring you back to it from anywhere | 450 |
| ~sprites_pocket_chest~ Pocket Chest | Endless storage, shared between every Pocket Chest. Food never spoils | 3,750 |
| ~sprites_water_pump~ Water Pump | Free water, and 4 bottles each dawn | 750 |
| ~obj_bh_shed_medium~ Shed | An empty walk-in room, 3x3 inside | 45 |
| ~obj_bh_shed_large~ Big Shed | An empty walk-in room, 4x4 inside | 90 |
| ~sprites_smokehouse~ Smokehouse | Turns raw meat and fish into food that never spoils | 120 |
| ~sprites_composter~ Composter | Turns Rot into Compost | 60 |
| ~sprites_rain_tower~ Rain Barrel Tower | Fills 4 times as fast as a barrel | 135 |
| ~sprites_sauna~ Barrel Sauna | Half your health back, and Warm for 8 minutes | 180 |
| ~sprites_library~ Junk Library | Opens your Collection, and gives a settler job XP daily | 225 |
| ~sprites_drivein~ Drive-In Screen | Films from 7 PM to 1 AM. Comes with a Car Bench Seat | 300 |
| ~sprites_market_stall~ Market Stall | Sells what you leave in it | 180 |
| ~sprites_pf_trampoline~ Trampoline | It's a trampoline | 90 |
| Floors and wallpapers | For the inside of any building | 45 to 135 |
Prices are before any friendship discount.

=== mort | Mort | Characters | Conspiracy theorist. Wrong about most of it.
@ Role: Theorist
@ Found: An old ski lodge, [[arctic]]
@ Home: Mort's Foil Shack
@ Likes: Sea glass
Mort has been listening to the static for years. Some of his theories are even true. His arc leads you toward D.E.B.R.A.'s core.
## Friendship perks
| Hearts | Perk |
| 2 | Tells you where something's hidden, once a day |
| 4 | Teaches Mort's Foil Cap |
With a [[radio|Radio Station]] you can ring him for a theory.

=== kevin | Kevin | Characters | D.E.B.R.A.'s former intern. Still has the lanyard.
@ Role: Ex-intern robot
@ Found: Waving at people in the [[city]]
@ Home: Kevin's Charging Closet
@ Likes: Batteries
A lanky office robot who quit. He knows D.E.B.R.A.'s habits and will absolutely gossip about them. His name comes from an old nametag.
## Friendship perks
| Hearts | Perk |
| 2 | Your robots get 25% more health |
| 4 | Teaches Kevin's Overclock Chip: +8% attack speed, +8% tech damage |

=== barbog | Barbog Stewbringer | Characters | An orc with a pot. One bowl a day.
@ Role: Cook
@ Found: One shack per world, at the far edge of the [[suburbs]]
@ Price: 12 batteries a bowl
Barbog runs the Stew Shack, behind a beat-up picket fence. There's a different stew each weekday. A bowl gives 90 food, 50 health and two long buffs. Sunday's gives all four.
You get one bowl a day. You can try to buy a second. He'll shout.
Barbog is also the face of Goblin Stew, the studio that made the game. The stew is made **of** goblins, not **by** goblins.
## The week in stew
Day 1 of your world is a Monday.
| Stew | Day | Buffs | Barbog says |
| ~icons_i_barbog_mon~ Scrap-Iron Goulash | Monday | Damage, Gathering | Got real iron in it. Puts hair on ya teef an' muscle on ya arms. |
| ~icons_i_barbog_tue~ Toothy Chowder | Tuesday | Gathering, Healing | Fish wiv teef. Now YOU got da teef. Chew careful. |
| ~icons_i_barbog_wed~ Bog Gumbo | Wednesday | Healing, Speed | Fresh from da swamp. Mostly fresh. Da bubbles is free. |
| ~icons_i_barbog_thu~ Thunder Stew | Thursday | Speed, Gathering | Makes ya loud. Makes ya fast. Makes da ground shake a bit. |
| ~icons_i_barbog_fri~ Boom Chili | Friday | Damage, Healing | Da hottest fing I make. Don't stand near nuffin' flammable after. |
| ~icons_i_barbog_sat~ Krumpin' Pot | Saturday | Damage, Speed | Fightin' food! Eat it, den go hit somefin' big. |
| ~icons_i_barbog_sun~ Big Roast Slop | Sunday | Damage, Healing, Speed, Gathering | Sunday special. Everyfin' in it. EVERYFIN'. Don't ask. |
=== traders | Traders and the Trading Post | Characters | Seven traders, each with stock nobody else has.
@ Building: Trading Post
@ Unlocked by: Building Rosa's Shop-Home
@ Open: 6 AM to 6 PM, every other day
Traders only come to the Trading Post. A different one minds the counter each time it opens.
## Who sells what
| Trader | Usual stock | Furniture set |
| Dusty Pete | Fuel, rifle ammo, shells, water, Escape Flares, Scavenger's Maps | Western |
| Two-Bag Tina | Animal crates, cloth, bandages, smoke bombs, Rare Dye, loose finds | Creepy |
| Old Man Gears | Servos, Stabilizers, circuits, wire, shock and armor-piercing ammo | Gothic |
| Marla the Mule | Shotgun shells, incendiary ammo, grenades, caltrops, medkits | Hauler's |
| Sal 'No Refunds' | Combat chems, tavern drinks, a top hat, junk uniques | Pastel Princess |
| Juniper | Rare seeds, compost, glowmoss, Mend-Juice | Strawberry Cottage |
| Velvet Vi | [[looks|Outfits]], four you don't own per visit | None |
## What each one always brings
- Two pieces of their furniture set you don't have yet. See [[furniture]].
- Their set's building style.
- One of their own three furniture blueprints, and a recipe card.
| Trader | Own furniture | Recipe |
| Dusty Pete | Cow Skull Lamp, Saddle Stool, Wagon Wheel Table | Trail Chili |
| Two-Bag Tina | Sack Beanbag, Hoarder's Shelf, Bag Rack | Pocket Pies |
| Old Man Gears | Gear Clock, Tesla Lamp, Toaster Bot | Tinker's Hash |
| Marla the Mule | Crate Table, Hay Bale Couch, Pack Rack | Mule Kick Jerky |
| Sal 'No Refunds' | Velvet Throne, Golden Flamingo, Neon $ Sign | Sal's "Famous" Meatballs |
| Juniper | Glowcap Lamp, Mossy Armchair, Wind Chimes | Moonflower Tea |
`];
