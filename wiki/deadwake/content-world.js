/* Deadwake wiki text. "=== id | Title | Category | summary" starts an article. ## and ### are headings, "- " is a list,
   "| a | b |" is a table (first row = headers), "@ key: value" fills the fact box, "! photo | caption" shows a photo,
   [[id|label]] links to an article and ~x_y~ is a sprite from sprites.js. */
(window.WIKI=window.WIKI||[]).push(String.raw`
=== start | Getting started | Basics | Your first day, from waking up in the wrong house to locking the door behind you.
It's day one. The power is on, the taps run and the shelves are mostly full. None of that lasts. You start at 8 AM in spring, usually in a house that isn't yours, and the only goal is to stay alive.
! ss_suburb | The suburbs on day one.
## The first hour
- **Tapping only walks.** Hold your finger on something to use it: cupboards, fridges, doors, cars, bodies. Hold on yourself for your own actions.
- Search the house you woke up in. Random starts always have one improvised weapon somewhere inside.
- Put on the first bag you find. Your pockets carry very little, and a bag makes what's inside it weigh less. See [[bags]].
- Take food and water, but leave the heavy stuff. Going over your limit slows you down.
- Fight zombies one at a time, or don't fight at all. Only the zombie that sees or hears you comes for you.
## Before dark
- Pick a house with few ground-floor windows and shut the doors. Zombies can't open doors, they have to break them.
- Find a hammer, nails and planks, then [[defense|board up]] the windows. Up to 4 planks go on each opening.
- Fill every bottle, pot and canteen while the taps still work.
- Sleep in a real bed. It restores energy half again as fast as the floor, and wounds mend faster.
## The first two weeks
- Power and water go off on separate random days between day 7 and day 14 on normal settings. The radio warns you.
- Read the carpentry magazine, [[skills-magazines|Handyman Monthly]], as soon as you see one. A lot of building needs it.
- Get a car running. See [[driving]].
- Find a way to make [[power|water and power]] of your own, and start a [[farming|garden]] while it's still spring.
- Keep an ear on the [[radio|radio]]. It gives away supply stashes, and some of them are lies.
## Things people learn the hard way
- A bite kills you in 3 days. Cutting off the bitten arm or leg within an hour is the one thing you can do on the spot. See [[wounds]].
- Raw meat, raw fish and unboiled pond water all make you ill.
- Gunfire carries about 20 to 28 tiles. A sneaking footstep carries less than one.
- Bodies start to stink after 6 hours. Don't pile them up where you sleep.
- Leaving an electric stove burner on can burn the house down.
There's also a guided **Tutorial** on the main menu. It takes 5 to 10 minutes and ends badly for everyone involved.

=== controls | Controls and screen | Basics | Tapping, holding, the joystick, a gamepad and driving.
Deadwake plays in portrait or landscape. Tap to move, hold to do things.
## On foot
| Do this | To |
| Tap the ground | Walk there, or as close as you can get |
| Double-tap the ground | Run there |
| Hold on open ground | Keep walking toward your finger |
| Tap a zombie | Attack it |
| Hold on anything | Open its menu: search, open, eat, dismantle and so on |
| Hold on yourself | Bag, crafting, rest, exercise and other personal actions |
| Tap a status icon | See what it means |
| Pinch | Zoom |
An on-screen joystick is in Options if you'd rather steer.
## Buttons worth knowing
- **Sneak** makes you slow, quiet and harder to see. You can't sprint while sneaking.
- **Furniture** in the bottom bar picks up, places, rotates and cancels.
- **Quick wheel** offers food, drink, bandages and weapon swaps without opening the bag.
- **Time speed** goes to 2x or 3x. It drops back to 1x when you move, or when something notices you.
## Gamepad
| Button | On foot | In a car |
| Left stick | Walk | Steer |
| Right stick | Look around | - |
| A | Use, talk or search. Hold for the full menu | Car menu |
| X | Attack the nearest threat | - |
| B | Back or stop | - |
| Y | Bag | - |
| LB | Quick wheel | - |
| RB | Run on or off | - |
| RT | Run while held | Gas |
| LT | Aim with the right stick | Brake |
| Left stick click | Sneak | - |
| D-pad | Hotbar | - |
| Start / Select | Pause / Map | - |
## Map
The full map is hidden until you explore it. Tap to drop one of 12 marker types, hold a marker to write a note, rename it or track it on screen. An Area Map or Topo Map item fills in ground you haven't walked.
## Options worth knowing
Text size, colorblind colors, a left-handed layout, vibration, separate volume sliders, and a low-end mode for older phones. The game comes in 11 languages.

=== world-settings | World settings | Basics | The three presets, every slider, and what they change.
You pick these when you make a world. Choose a preset, or change anything and it becomes Custom.
## Presets
| Setting | Easy | Survivor | Nightmare |
| Zombies | Sparse | Normal | Swarming |
| Zombie speed | Slow | Normal | Fast |
| Zombie strength | Weak | Normal | Strong |
| Sight and hearing | Poor | Normal | Sharp |
| How long they hunt you | Short | About 10 seconds | Long |
| Length of a day | 90 real minutes | 60 real minutes | 30 real minutes |
| Starts in | Spring | Spring | Fall |
| Loot | Abundant | Normal | Scarce |
| Power and water | 2 months | Day 7 to 14 | Off from the start |
| Raiders | Rare | Normal | Often |
| Survivors | Many | Normal | Few |
| Horde events | Rare | Normal | Often |
| Hunger and thirst | Slow | Normal | Fast |
| Heat and cold | Mild | Normal | Harsh |
| Evacuation | Day 30 to 45 | Day 30 to 45 | Day 45 to 60 |
| Free trait points | 10 | 5 | 0 |
## What the options do
- **Zombie speed** runs from 75% to 135% of normal. **Strength** runs from 60% to 150% damage.
- **Sight and hearing** changes how far away they notice you, from 70% to 130%.
- **Memory** is how long they keep hunting after losing you: 5, 10, 20 or 40 seconds.
- **Bites infect** can be turned off. Bites still bleed.
- **Evacuation** picks the window when the [[evacuation]] happens, or switches it off.
- **Power and water** can fail immediately, on random days 7 to 14, after 2 months, or never.
- **Free trait points** are what you start with before taking any flaws. See [[survivor]].
New features usually only appear in new worlds. If something on this wiki isn't in your game, your world may be older than it.

=== survivor | Making a survivor | Basics | Starting scenarios, jobs and every trait with its price.
Four steps: world settings, who you are, what you are, and where you wake up.
## Where you wake up
| Scenario | What you get |
| ~s_random~ Random | A random house that isn't yours, with nothing but the clothes on your back. |
| ~s_home~ Home Sweet Home | Your own house in town, locked up tight. A kitchen knife, your school bag, some snacks and the house key. The easy one. |
| ~s_mall~ Mall Rat | Holed up in a store at Westgate Mall with a hockey stick, a fanny pack and a soda. The halls are crawling. |
| ~s_crash~ Fender Bender | Your car's busted up on an empty country road. Tire iron, half a tank, one bandage for a bleeding leg, and no roof over your head. |
| ~s_night~ Night Shift (Hard) | HARD MODE. The break room at Calder General Hospital, in the middle of the night, with no weapon. Scrubs, bandages and painkillers, and a building full of the dead. |
| ~s_beach~ Beach Bum | The Gull Point boardwalk in sunglasses and sandals, with a water and a bag of chips. Not much else. |
## Jobs
Jobs only give bonuses. They cost points from the same pool as traits, and a couple of them can't be combined with the trait they'd duplicate.
| Job | Points | You start with |
| ~i_newspaper~ Unemployed | 0 | No head start. Every point goes on traits. |
| ~i_fishrod~ Fisherman | 2 | Fishing 3, a rod and tackle. |
| ~i_sewkit~ Tailor | 2 | Tailoring 3 and a sewing kit. |
| ~i_pan~ Chef | 3 | Cooking 3, chef's whites and a kitchen knife. |
| ~i_pitchfork~ Farmer | 3 | Farming 3, Foraging 1, overalls and seeds. |
| ~i_stethoscope~ Nurse | 4 | First Aid 3, scrubs, bandages and painkillers. |
| ~i_wrench~ Mechanic | 4 | Mechanics 3, coveralls, a wrench and a screwdriver. |
| ~i_hammer~ Carpenter | 4 | Carpentry 3, work clothes, a hammer and nails. |
| ~i_compoundbow~ Hunter | 4 | Archery 2, Sneaking 1, Foraging 1, camo and a hunting knife. |
| ~i_lockpick~ Burglar | 4 | Sneaking 2, Mechanics 1, picks locks and hotwires in half the time, a hoodie and a crowbar. |
| ~i_policecap~ Cop | 6 | Aiming 2, Melee 1, the uniform, a pistol with 6 rounds and a flashlight. |
| ~i_firehelmet~ Firefighter | 6 | Fitness 2, Strength 2, turnout gear and a fire axe. |
## Good traits
| Trait | Points | Effect |
| ~i_sneakers~ Fast Runner | costs 4 | Runs 15% faster and tires 30% slower while running. |
| ~i_kevlar~ Tough | costs 6 | Takes 20% less damage and heals twice as fast. |
| ~i_crowbar~ Scavenger | costs 4 | Searches containers in half the time. |
| ~i_balaclava~ Quiet Steps | costs 4 | The dead hear you from 40% less distance. |
| ~i_steak~ Hearty | costs 3 | Gets hungry and thirsty 30% slower. |
| ~i_binoculars~ Eagle-Eyed | costs 3 | Spots things 20% farther away. |
| ~i_nvg~ Night Owl | costs 2 | Sees 30% farther in the dark. |
| ~i_book~ Fast Learner | costs 5 | Every skill levels 30% faster. |
| ~i_sledge~ Strong | costs 4 | Carries 4 more weight and hits 15% harder in melee. |
| ~i_rabbitfoot~ Lucky | costs 4 | Now and then finds something extra in a search. |
| ~i_bandage~ First Aider | costs 2 | Starts with First Aid 2 and a few bandages. |
| ~i_screwdriver~ Grease Monkey | costs 3 | Starts with Mechanics 2 (enough to hotwire) and a screwdriver. |
| ~i_saw~ Handy | costs 3 | Starts with Carpentry 2 and a hammer. |
| ~i_pan~ Home Cook | costs 2 | Starts with Cooking 2. |
| ~i_fishrod~ Angler | costs 2 | Starts with Fishing 2 and a fishing rod. |
| ~i_bow~ Hunter | costs 3 | Starts with Aiming 1, Archery 1, Foraging 1 and a hunting knife. |
| ~i_compass~ Outdoorsman | costs 3 | Cold and heat get to you 30% slower, and rain soaks you less. |
| ~i_coffee~ Wakeful | costs 3 | Needs 25% less sleep. |
| ~i_tincan~ Iron Gut | costs 2 | Stale and spoiled food never makes you sick (rotten still can). |
| ~i_helmet~ Brave | costs 3 | Panic builds half as fast. |
| ~i_backpack~ Organized | costs 4 | Bags hold 20% more. |
| ~i_rifle~ Marksman | costs 4 | Starts with Aiming 2. |
| ~i_leathergloves~ Brawler | costs 3 | Starts with Melee 2 and Strength 1. Fists hit twice as hard. |
| ~i_toolkit~ Dextrous | costs 3 | Timed jobs (barricading, crafting, lockpicking, butchering...) go 25% faster. |
| ~i_vitamins~ Resilient | costs 3 | Gets sick less badly and shakes illness off faster. |
## Flaws
Flaws give points back. You can't finish below zero, and opposites can't be taken together.
| Flaw | Points | Effect |
| ~i_cigs~ Smoker | gives 3 | Starts hooked on cigarettes, with a pack and a lighter. Go about 7 hours without one and the cravings start (stress, boredom, shaky aim). |
| ~i_oldboot~ Clumsy | gives 3 | Makes 30% more noise moving about. |
| ~i_comic~ Slow Learner | gives 4 | Every skill levels 30% slower. |
| ~i_crutch~ Weak | gives 4 | Carries 3 less weight and hits 15% softer in melee. |
| ~i_chips~ Out of Shape | gives 4 | Runs 10% slower and tires 30% faster when running. |
| ~i_glasses~ Short-Sighted | gives 3 | Spots things 25% closer in. |
| ~i_feather~ Pacifist | gives 2 | Melee, Aiming and Archery level half as fast. |
| ~i_scalpel~ Squeamish | gives 2 | Butchering and stitching take 50% longer, and getting hurt sends panic up. |
| ~i_suture~ Thin-Skinned | gives 5 | Takes 25% more damage. |
| ~i_splint~ Slow Healer | gives 3 | Heals half as fast. |
| ~i_alarmclock~ Sleepyhead | gives 3 | Needs 25% more sleep. |
| ~i_funnelcake~ Big Appetite | gives 3 | Gets hungry and thirsty 30% faster. |
| ~i_stomachmeds~ Weak Stomach | gives 2 | Bad food and dirty water hit you 50% harder. |
| ~i_teddy~ Cowardly | gives 3 | Panic builds 50% faster. |
| ~i_tape~ Butterfingers | gives 3 | Timed jobs take 25% longer. |
| ~i_cards~ Unlucky | gives 3 | Sometimes something's already gone from a container. |
| ~i_printbag~ Disorganized | gives 3 | Bags hold 20% less. |
| ~i_antibiotics~ Sickly | gives 3 | Gets sick worse and takes longer to get over it. |
| ~i_scarf~ Thin-Blooded | gives 2 | Cold gets to you 30% faster. |
| ~i_paperback~ Slow Reader | gives 2 | Reading takes twice as long. |

=== needs | Hunger, sleep and mood | Basics | What drains, how fast, and what each status icon is telling you.
## The basics
- A full stomach lasts about 22 in-game hours awake. A full water bar lasts about 15. Sleeping slows both.
- At zero food or water you lose health, about 10 points an hour, until you eat, drink or die.
- With both above a third and no bleeding or illness, you slowly heal.
- You can carry 8 weight in your pockets, plus 0.6 for each level of Strength. Bags don't count at full weight.
## Sleep and rest
| Where | How fast you recover |
| The floor | Normal |
| A chair, couch or bench | 25% faster |
| A bed | 50% faster, and wounds mend 50% faster |
| A sleeping bag | 40% faster anywhere, and it eases stress |
**Rest** uses the nearest seat or bed within about 3 tiles. Stress and pain both slow recovery. A [[decorating|cozy room]] speeds it up. After a proper sleep you'll get a dream, and nightmares are more likely if you went to bed hurt or frightened.
## Keeping your head
Stress, boredom and sadness build up quietly. Books, comics, hot food, a coffee, exercise and company bring them down. Panic comes from having the dead right on top of you, and it makes you miss shots and search slower.
## Status icons
| Status | What it means and what to do |
| Bleeding, then bleeding heavily | A wound is bleeding. Bandage it from your bag or the status window. |
| Feverish, then very sick | Something's wrong. A bite may have infected you. |
| Infected wound, then blood poisoning | A wound has gone bad and won't heal. Clean it with antiseptic or alcohol, or take antibiotics, before the fever spreads. |
| Upset stomach, then violently ill | Your stomach's churning: you'll get hungry and thirsty faster, and you may throw up (loudly). Rest (a bed helps a lot), keep drinking, and take stomach medicine if you have it. |
| Hurt, then badly hurt | You're injured. Use a bandage; you also heal slowly while fed and watered. |
| Chilly, then hypothermia | You're getting cold. Put on warmer clothes, get indoors or sit by a fire. |
| Hot, then heatstroke | You're overheating and sweating; you'll get thirsty fast. Lose a layer or get in the shade. |
| Smoke, then thick smoke | You're breathing smoke. It hurts and you're coughing loud enough to draw the dead. A filtered mask blocks it. |
| Hungry, then starving | Eat something soon. |
| Thirsty, then parched | Drink something soon. |
| Tired, then exhausted | Rest or sleep to get your energy back. |
| Heavy load, then overloaded | You're carrying more than you can manage. You move slower and tire faster running. Wear a bag or drop something. |
| Queasy | Something you ate didn't agree with you. You'll get hungry and thirsty faster for a while. |
| Stench, then overpowering stench | The smell of the rotting dead. It's getting to you. A gas mask or respirator with a filter blocks it. |
| Damp, then soaked | Rain is soaking in. Wet clothes keep you much less warm. A raincoat keeps it off. |
| Sore, then in pain | Your wounds hurt. You swing and search a little slower. Painkillers help. |
| Panicked, then terrified | Zombies are on you. Your hands shake: you miss more and search slower. |
| Stressed, then very stressed | Pain, hunger and danger are getting to you. Rest doesn't recover as much energy. Reading and a hot meal help. |
| Down, then depressed | You feel low. Wounds heal slower. Books, hot food and getting out help. |
| Bored, then very bored | Sitting around indoors is getting to you. Get outside, do something, or read. |
| Hunted | A zombie is chasing you and it's close. |

=== wounds | Wounds, bites and illness | Basics | Bleeding, infection, amputation, stomach bugs, cold, heat and bad habits.
Most zombie hits aren't bites. Of the hits that break skin, about 60% are scratches, 33% are lacerations and 7% are bites. [[clothing|Clothing]] can stop any of them.
## Wounds
| Wound | Bleeds for | Heals in | Can go septic |
| Scratch | 20 minutes | 4 hours | 25% |
| Laceration | 90 minutes | 12 hours | 70% |
| Glass cut | 90 minutes | 12 hours | 70% |
| Bite | Until bandaged | 1 day | - |
| Amputation | Until bandaged | 2 days | - |
- A **bandage** stops bleeding and doubles healing speed. Two rags or half a bed sheet make one.
- **Antiseptic** cleans a wound so it can't go bad, and heals it 50% faster.
- An open, dirty wound goes septic after 3 to 6 hours. A bandage makes that three times slower. A septic wound won't heal, and the fever can kill you. Antiseptic, alcohol or antibiotics fix it.
- A **suture kit** closes your worst deep wound, and a **splint** helps an arm or leg.
## Bites
A bite infects you. The infection takes 3 days to kill, and antibiotics only slow the fever down.
- **Amputate.** If the bite is on an arm, hand, leg or foot, you can cut it off within 60 minutes. That stops the infection. A bite to the head or torso can't be cut away.
- **Life after.** A crutch gets you walking again but uses up a hand. A [[crafting-medical|hook prosthetic]] goes on a lost hand once the stump has healed.
- There are rumors about a lab on the coast. See [[secrets]] if you don't mind spoilers.
## Stomach trouble
| Cause | How bad |
| Stale food | Mild |
| Raw meat or fish | Queasy to sick |
| Unboiled pond, rain or barrel water | Stomach bug |
| Odd mushrooms | Nasty |
| Rotten food | Very bad |
Keep drinking, rest in a bed and take **Stomach Relief**, which clears it twice as fast for 6 hours. If you run out of food and water while you're ill, it gets worse instead of better, and it can kill you.
## Cold and heat
What matters is the air temperature plus your clothes, any fire nearby, and how wet you are. Being soaked takes away 9 degrees. Below 35 °C body temperature you start losing health, and at 31.5 °C you're dead. Heatstroke works the same way at the other end. Get indoors, dry off, light a fire, or change your clothes.
## Smoke and stench
Bodies stink from 6 hours after death. Enough of them will make you ill. Smoke is worse: it hurts, and coughing is loud. A **gas mask** (10 hours per filter) or **half respirator** (5 hours per cartridge pair) blocks both. The filter only runs down while there's something to block.
## Habits
Cigarettes, coffee and alcohol are all useful, and all addictive. Have enough and you're hooked, and going without brings stress, tiredness or shaky hands that ruin your aim. Cravings peak after about a day and ease off over the next few.

=== combat | Combat and noise | Basics | How hits land, how far sounds carry and how not to be noticed.
Melee swings always connect. Only ranged weapons can miss.
! ss_melee | One swing can catch more than one of them, if the weapon is wide enough.
## Melee
- Zombies wind up before they swing. Step back, let it miss, then hit it.
- Hitting a zombie staggers it and interrupts its attack.
- Wide weapons hit 2 or 3 zombies at once. The extra ones take about 70% damage.
- Strength adds 4% melee damage a level and Melee adds 2%.
- Weapons wear out. Duct tape, wood glue and a whetstone bring them back. See [[melee]].
- Your hands have to be free. You can't swing while carrying a couch.
## Shooting
Base accuracy is 72%, plus 3% for each level of Aiming or Archery and the gun's own bonus.
| Makes it worse | By |
| Moving while you shoot | 15% |
| Distance, at the edge of the weapon's range | 15% |
| Panic | 10% to 22% |
| Pain | 5% to 12% |
| Withdrawal shakes | It varies |
Arrows and bolts usually survive. Search the body to get them back.
## Noise
Every sound has a radius. Anything inside it comes to look, and at night sounds carry 40% further.
| Sound | Heard from |
| Sneaking | Under 1 tile |
| Walking | 2 tiles |
| Running | 4 tiles |
| A melee fight | 3 to 7 tiles |
| Bows and crossbows | 3 to 4 tiles |
| A running generator | 14 tiles |
| Pistols and SMGs | 20 to 22 tiles |
| Rifles and shotguns | 23 to 28 tiles |
| Driving | 26 tiles |
- Rain halves the noise you make. Snow and wind cover about a third.
- Sneakers, slippers and insulated hunting boots are quiet. Heels, dress shoes and platform boots aren't.
## Being seen
A zombie with a clear line of sight spots you from about 9 tiles in daylight. Sneaking cuts that to 60%, or 40% at night. Fog, rain and darkness help too. A ghillie suit cuts it by more than half outdoors, and a hi-vis vest does the opposite. Break line of sight for about 10 seconds and they give up.
Zombies don't call each other over. The exception is the [[zombies|Screamer]].

=== skills | Skills | Basics | All 15 skills, how much XP they take, and four ways to learn faster.
Skills go from 0 to 10 and grow as you use them.
| Skill | Each level gives |
| Fitness | 5% less energy used running, 1.5% faster |
| Strength | +4% melee damage, +0.6 carry weight |
| Melee | 3% faster swings, +2% damage, less wear |
| Aiming | +3% accuracy, 3% faster reloads |
| Archery | +3% accuracy, +4 bow damage, 3% faster draw |
| Carpentry | 5% faster building and barricading, better repairs |
| Cooking | 6% chance of extra food, better canning seals |
| First aid | Wounds heal 8% faster |
| Sneaking | 5% less noise walking |
| Scavenging | 5% faster searches, 5% chance of an extra item |
| Farming | 4% faster digging, bigger harvests |
| Foraging | Bigger hauls, fewer bad mushrooms |
| Fishing | +4% catch chance, more big fish |
| Tailoring | Better patches, more rags |
| Mechanics | Faster car work, fewer broken parts. Level 2 hotwires |
## XP for each level
| Level | Total XP |
| 1 | 30 |
| 2 | 80 |
| 3 | 160 |
| 4 | 280 |
| 5 | 450 |
| 6 | 680 |
| 7 | 980 |
| 8 | 1,360 |
| 9 | 1,830 |
| 10 | 2,400 |
Fitness and Strength slip if you go more than 3 days without using them. They never drop below level 1.
## Magazines
| Magazine | Teaches |
| ~i_mag_carp~ Handyman Monthly | Carpentry recipes and the better building pieces |
| ~i_mag_cook~ Home Cooking Vol. 1 | Bean Stew |
| ~i_mag_weap~ Survival Weapons | Spiked Bat |
| ~i_mag_mech~ Car Repair Monthly | Basic mechanics, hotwiring included |
## Other ways to learn
- **TV shows.** One episode at 8 AM and one at 8 PM, while the power lasts. Re-runs stop after day 21. See [[radio]].
- **RedRay discs.** One for every skill in three tiers. Play one on a powered TV. Intermediate discs need skill level 2 and Expert discs need level 4.
- **Exercise.** Push-ups build Strength, sit-ups build Fitness and squats do a bit of both. Five sets in one day leaves you sore the next.
- **Dress the part.** Chef's clothes give 30% more Cooking XP, and coveralls give 30% more Mechanics XP.
- **Target practice.** Shooting ranges teach faster than fighting does. See [[minigames]].

=== looting | Looting | Basics | What's in the cupboards, who lived there, and how to get into locked things.
Containers hold what you'd expect. Fridges are usually full, nightstands usually aren't.
## How it works
- About 70% of what you find is in perfect condition. The rest has seen some use. Goods in stores are always like new.
- Stores were panic-bought. Water, medicine, batteries and ammo are thin there.
- Every week, places you haven't searched lose about 10% of what's in them, down to half.
- Searching a body also covers every other body within 3 tiles.
- In the loot window you can take only certain kinds of thing: ammo, medical, food, drinks and so on.
## Who lived here
A bit over half of homes belonged to someone in particular, and it shows.
| Home | Look for |
| Hunter | Rifle and shotgun ammo, bows, binoculars, traps, ghillie gear |
| Doctor | Bandages, antibiotics, sutures, a stethoscope |
| Mechanic | Wrenches, a jack, car parts, a siphon hose |
| Prepper | Canned food, MREs, a crank radio, purification tablets, a gas mask |
| Gardener | Seeds, fertilizer, a shovel |
| Cop | 9mm rounds, a baton, a kevlar vest |
| Bookworm | Novels and every magazine |
| Partier | Whiskey, cigarettes, a boombox, firecrackers |
Guns in ordinary homes are rare, about 1 house in 25. Hunters, cops and preppers are much better bets.
## Locked things
| Way in | Works on | Loud? |
| The key | Whatever it fits. House and safe keys turn up in drawers of the same building | No |
| Lockpick set or toolkit | Doors, tills, lockboxes, safes | No |
| Bolt cutters | Padlocks on lockers, tool chests and cabinets | No |
| Cordless drill | Safes, lockboxes, tills | A little |
| Blowtorch and propane | Doors, padlocks, safes | A little |
| Glass cutter | Windows, with no shards left behind | No |
| Crowbar | Doors and boards | Yes |
Smash a window bare-handed and you'll cut yourself. Climb through broken glass and you'll cut yourself again. Clear the frame with a tool first.
## Buried stashes
Each world has 36 stashes buried in open grass, away from buildings. Sweep with a **metal detector** outdoors: the beeps get faster and it tells you which way to go. You need a **shovel** to dig. A message in a bottle can mark one for you.

=== death | Death and legacy | Basics | What happens to your world when you die, and why your old backpack might bite you.
Death is permanent for the survivor, not for the world.
- Your next survivor wakes up in the same world. Buildings, vehicles, your base and everything you stashed are still there.
- Skills don't carry over.
- Your old survivor gets back up as a zombie, wearing and carrying everything they had. Find them and you can take it all back.
- The hall of past survivors remembers everyone who died in that world: how long they lasted, what killed them and their best weapon.
- The death screen shows a timeline, a portrait, your photos and an epitaph that isn't very sympathetic.
## Your journal
The journal logs big moments on its own and keeps a stats page. You can add notes. A **disposable camera** has 24 shots, with filters, and the pictures go in the journal.
## Ways out
There is one happy ending. See [[evacuation]].

=== places | The map | The map | Every district, how dangerous it is, and what it's good for.
Every new world uses the same layout. The districts, roads and lakes are always in the same place. House names, loot, vehicles and who's still walking around get shuffled each time.
| Place | Danger | Dead at the start | Good for |
| [[port-calder]] | Very high | about 7,000 | Everything, if you survive it |
| [[funtopia]] | Very high | about 1,900 | Arcade prizes, resort rooms |
| [[gull-point]] | Medium | about 380 | Sea fishing, sports drinks |
| [[halvorsen]] | Medium | about 350 | Medical gear, solar panels, a secret |
| [[seacliff]] | Medium | about 240 | Whiskey, pills, floor safes |
| [[airport]] | Medium | about 240 | Tools, bags, clothes |
| [[harlan-college]] | High | about 190 | Snacks, books, filters |
| [[port]] | Medium | about 190 | Bulk food, rope, box trucks |
| [[blackridge]] | Very high | about 180 | Riot armor |
| [[kessler]] | Very high | about 130 | Assault rifles, helmets, Humvees |
| [[mercy]] | High | about 130 | Medicine |
| [[fairgrounds]] | High | about 120 | Fair food, firecrackers |
| [[millbrook]] | High | about 120 | A second set of homes and shops |
| [[westgate]] | Very high | about 110 | Clothes, RedRay discs, parked cars |
| [[suburb]] | High | about 100 | Learning the ropes, food, beds |
| [[speedway]] | Low | about 100 | Nail guns, tire irons |
| [[pine-hollow]] | Medium | about 97 | Golf clubs and peace |
| [[landfill]] | Medium | about 96 | Car parts, sheet metal |
| [[downtown]] | Very high | about 94 | Weapons, medicine, police gear |
| [[shady-acres]] | High | about 92 | Kitchens, warm clothes |
| [[industrial]] | High | about 78 | Heavy tools, military gear |
| [[splashdown]] | High | about 78 | Burn gel, sunglasses |
| [[lakeside]] | Medium | about 65 | Fishing, cabins |
| [[st-marys]] | Medium | about 63 | Candles |
| [[logging-camp]] | Low | about 18 | Chainsaws, axes, lumber |
| [[truck-stop]] | Low | about 14 | Beds, topo maps |
| [[hunting-lodge]] | Low | about 8 | Hunting rifles, winter clothes |
| [[country]] | Low | Scattered | Crops, animals, quiet |
| [[wilds]] | Low | Scattered | Solitude, logs |
Danger is how tightly packed the dead are when a world starts on Normal. There are about 22,000 of them in total. Once you've cleared a place it stays clear, except for groups that [[events|walk in]] from the edges of the map.

=== suburb | The Suburbs | The map | Where most random starts happen, west side of the old town.
@ Danger: High
@ Dead at the start: about 100
@ Common vehicles: Silver Minivan, Moped, Station Wagon
! suburb | Tidy lawns, detached garages, no neighbors you'd want to meet.
Four rows of houses, plus Lincoln Elementary and a handful of small shops. It's the best place in the game to learn: lots of kitchens, lots of beds, and streets wide enough to run away down.
## Worth a visit
- **Hardware Store** for a hammer, nails and a saw. That's your barricades sorted.
- **Pharmacy** before the painkillers thin out.
- **Garages** with roll-up doors. They hold tools and car parts, and some have a car inside.
- **Lincoln Elementary** for school bags, a cafeteria and a library shelf or two.
! school | Lincoln Elementary, first floor.
## Who's still there
| Who you'll meet | Share |
| ~z_1~ Townsfolk | 49% |
| ~z_8~ Police officer | 10% |
| ~z_10~ Construction worker | 9% |
| ~z_9~ Nurse | 8% |
| ~z_11~ Heavyset | 7% |

=== downtown | Downtown | The map | The old town's center: police, fire, hospital, guns and groceries in six blocks.
@ Danger: Very high
@ Dead at the start: about 94
@ Common vehicles: Fire Engine, Sports Car, SWAT Truck
! downtown | Three-story offices over the shops.
Everything important in the old town is within a few minutes' walk of everything else. That goes for the dead, too.
## Worth a visit
- **Police Station**: evidence room, lockers and cells. Weapons, body armor and ammo.
- **Gun Store** for ammo, cleaning kits and gun racks.
- **Hospital** and **Downtown Pharmacy** for sutures, splints, antiseptic and antibiotics.
- **Fire Station** for fire axes and turnout gear.
- **Grocery**, **Clothing Store** and **Sporting Goods** for the obvious.
- **Commerce Tower**, **Harbor Offices** and **Elm Apartments** go up three floors.
## Who's still there
| Who you'll meet | Share |
| ~z_4~ Townsfolk | 42% |
| ~z_9~ Nurse | 11% |
| ~z_8~ Police officer | 7% |
| ~z_10~ Construction worker | 5% |
| ~z_11~ Heavyset | 5% |

=== industrial | The Industrial Park | The map | Warehouses, heavy tools and the National Guard Armory.
@ Danger: High
@ Dead at the start: about 78
@ Common vehicles: Humvee, Tow Truck, Dirt Bike
! industrial_in | Warehouse A.
East side of the old town. Four big warehouses with pallets, lockers and forklifts, and an armory that makes the trip worthwhile.
## Worth a visit
- **National Guard Armory**: riot gear, helmets, grenades and military vehicles outside.
- **Warehouses** for sledgehammers, pickaxes, brake pads and canned soup by the pallet.
- Humvees and tow trucks are more common here than almost anywhere.
## Who's still there
| Who you'll meet | Share |
| ~z_2~ Townsfolk | 38% |
| ~z_11~ Heavyset | 8% |
| ~z_9~ Nurse | 8% |
| ~z_10~ Construction worker | 7% |
| ~z_16~ Soldier | 6% |

=== country | Farms and countryside | The map | Farmhouses, barns, corn and the quiet life, with occasional screaming.

! country | A farm with corn ready to pick.
Farms sit along the county roads all around the old town. Each one has a two-story farmhouse, a big barn and fields.
- Corn and pumpkin fields can be picked by holding on them. Wild crops can be walked straight through.
- **Chickens** live by the coops and **goats** by the water troughs. You can lead them home. See [[homestead]].
- Hay bales give hay, beehives give honey, and dog houses are weirdly good for rope.
- Deer and turkeys wander the open ground. See [[hunting]].
- There's usually a roadside **gas station**, and the **Gun Shop** on Route 9 sits away from any crowd.
! farmhouse | A farmhouse kitchen. Always check the pantry.

=== lakeside | Lakeside Resort | The map | Log cabins, a marina and a lodge on the water, south of the suburbs.
@ Danger: Medium
@ Dead at the start: about 65
@ Common vehicles: Hearse, Silver Minivan, Lifted Hunting Truck
! lakeside_in | Lakeside Lodge.
Quiet by most standards. The lodge has two floors of guest rooms, and five rental cabins sit along the shore.
## Worth a visit
- **Bait & Tackle** and the docks for rods, worms, lures and nets.
- **Lakeside General Store** for food and camping gear.
- The lake itself. Freshwater [[fishing]] with somewhere to sleep right behind you.
The boats are searchable, but you can't take them out.
## Who's still there
| Who you'll meet | Share |
| ~z_18~ Fisherman | 25% |
| ~z_19~ Camper | 25% |
| ~z_1~ Townsfolk | 22% |
| ~z_11~ Heavyset | 6% |
| ~z_10~ Construction worker | 5% |

=== mercy | Mercy Regional | The map | The big hospital, a walk-in clinic and a nursing home on Route 9.
@ Danger: High
@ Dead at the start: about 130
@ Common vehicles: Moped, Blue Coupe, Silver Minivan
! mercy_in | Third floor. Bring a flashlight and low expectations.
The best medical loot near the old town, and the crowd to match. Three floors of wards, an ER and an ambulance bay.
## Worth a visit
- **Antibiotics, sutures, splints and crutches** in quantity.
- **Walk-in Clinic** next door has some of the same with fewer patients.
- **Sunset Pines Nursing Home** is good for medicine cabinets.
- Ambulances, usually with stocked trunks.
## Who's still there
| Who you'll meet | Share |
| ~z_20~ Patient | 33% |
| ~z_2~ Townsfolk | 17% |
| ~z_22~ Surgeon | 13% |
| ~z_9~ Nurse | 13% |
| ~z_21~ Doctor | 10% |

=== westgate | Westgate Mall | The map | Two floors of shops around a fountain. The Mall Rat scenario starts here.
@ Danger: Very high
@ Dead at the start: about 110
@ Common vehicles: Red Sedan, Silver Minivan, Hippie Microbus
! westgate | The fountain court.
Clothes, toys, electronics, food court. If you want to look good at the end of the world, it's this or [[port-calder|Port Calder]].
## Worth a visit
- Clothing stores for leather jackets, parkas and motorcycle helmets.
- **Sporting Outlet** and **Book Nook** in the strip outside.
- The toy shops for RedRay discs and [[minigames|claw machines]].
- The parking lot has more cars than anywhere outside the city.
Long sight lines make it easy to be seen. Clear one shop at a time and close the door.
## Who's still there
| Who you'll meet | Share |
| ~z_24~ Shopper | 46% |
| ~z_1~ Townsfolk | 20% |
| ~z_25~ Mall cop | 12% |
| ~z_10~ Construction worker | 4% |
| ~z_9~ Nurse | 3% |

=== kessler | Fort Kessler | The map | The army base at the east end of Route 9.
@ Danger: Very high
@ Dead at the start: about 130
@ Common vehicles: Humvee, Army Truck, Box Truck
! kessler | The training yard.
Barracks, a mess hall, a motor pool and the thing you came for: the **Base Armory**. Its door is locked, and one soldier somewhere on the base is carrying the key.
## Worth a visit
- **Base Armory** for assault rifles, SMGs, 5.56 ammo and grenades.
- **Motor Pool** for Humvees and Army trucks.
- **Mess Hall** for MREs.
- **Barracks** for combat helmets, jackets, boots and pants.
Soldiers have 50 HP instead of 30, because helmets and plates work for them too. A fence with razor wire runs all the way around and there's one gate, so don't let a crowd get between you and it.
! armory | Inside the Base Armory.
## Who's still there
| Who you'll meet | Share |
| ~z_16~ Soldier | 35% |
| ~z_2~ Townsfolk | 26% |
| ~z_10~ Construction worker | 8% |
| ~z_9~ Nurse | 6% |
| ~z_8~ Police officer | 4% |

=== millbrook | Millbrook | The map | A second small town to the south, with a school and fewer visitors.
@ Danger: High
@ Dead at the start: about 120
@ Common vehicles: Red Sedan, Silver Minivan, Sports Car
! millbrook | Millbrook. It's the suburbs, but further from everything.
A copy-sized version of the suburbs with its own hardware store, pharmacy, diner and Lincoln Elementary branch. It's well placed as a base: homes and shops to strip, farms on both sides, and [[funtopia|Funtopia]] just far enough away.
## Who's still there
| Who you'll meet | Share |
| ~z_0~ Townsfolk | 45% |
| ~z_9~ Nurse | 9% |
| ~z_10~ Construction worker | 7% |
| ~z_11~ Heavyset | 6% |
| ~z_8~ Police officer | 6% |

=== blackridge | Blackridge State Prison | The map | Far northwest. Two cell blocks and a riot locker.
@ Danger: Very high
@ Dead at the start: about 180
@ Common vehicles: Police Cruiser, Red Sedan, Green SUV
! prison_in | Cell Block A.
Long corridors, small cells and a yard. It's a miserable place to fight, but the walls are good and the gear is better.
## Worth a visit
- **Riot armor, riot helmets and SWAT gear** in the staff areas. It's the best bite protection there is.
- Cigarettes, lighters and playing cards, in case you're starting an economy.
- Police cruisers parked outside.
Walking in earns the Jailbird [[trophies|trophy]].
## Who's still there
| Who you'll meet | Share |
| ~z_26~ Inmate | 51% |
| ~z_28~ Corrections officer | 24% |
| ~z_2~ Townsfolk | 10% |
| ~z_9~ Nurse | 3% |
| ~z_70~ Firefighter | 2% |

=== airport | Tri-County Airport | The map | A terminal, two hangars and a long runway along the river.
@ Danger: Medium
@ Dead at the start: about 240
@ Common vehicles: Yellow Pickup, Blue Coupe, Green SUV
! airport | The terminal.
The runway is wide open, so it's easy to see trouble coming and easy for trouble to see you. It's also one of the three places the [[evacuation]] helicopter can land.
## Worth a visit
- **Hangars** for drills, wrenches, toolkits and car batteries.
- **Luggage**: baggage carts and lost bags hold clothes, books, cameras and big bags.
- **Flight suits** and helmets from the pilots.
! hangar | Hangar 1.
## Who's still there
| Who you'll meet | Share |
| ~z_30~ Flight attendant | 32% |
| ~z_7~ Townsfolk | 20% |
| ~z_10~ Construction worker | 16% |
| ~z_29~ Pilot | 13% |
| ~z_8~ Police officer | 4% |

=== port | Rail Yard and Port | The map | Containers, boxcars and dock warehouses on the river.
@ Danger: Medium
@ Dead at the start: about 190
@ Common vehicles: Box Truck, Yellow Pickup, White Van
! port | The container yard.
Rows of shipping containers and boxcars, most of them searchable. You'll go home with rice and rope. It's another possible [[evacuation]] site.
## Worth a visit
- **Boxcars** and containers for bulk rice, cereal and beans.
- **Dock Warehouses** for tarps, lanterns, boomboxes and rope.
- Crab pots, harpoon guns and river fishing off the quay.
- Box trucks. They have some of the biggest trunks in the game.
! railyard | The rail yard.
## Who's still there
| Who you'll meet | Share |
| ~z_37~ Dockworker | 43% |
| ~z_10~ Construction worker | 20% |
| ~z_0~ Townsfolk | 17% |
| ~z_11~ Heavyset | 4% |
| ~z_9~ Nurse | 4% |

=== pine-hollow | Pine Hollow Country Club | The map | A clubhouse and nine holes of open grass.
@ Danger: Medium
@ Dead at the start: about 97
@ Common vehicles: Muscle Car, Green SUV, Red Sedan
! golf_in | The clubhouse.
Low danger and a lot of golf clubs. The clubhouse has two floors. Look out for golf carts, which sip gas but crawl along.
## Who's still there
| Who you'll meet | Share |
| ~z_35~ Golfer | 44% |
| ~z_1~ Townsfolk | 21% |
| ~z_23~ Shopper | 15% |
| ~z_8~ Police officer | 3% |
| ~z_13~ Runner | 3% |

=== harlan-college | Harlan College | The map | Lecture halls, three-story dorms and a stadium.
@ Danger: High
@ Dead at the start: about 190
@ Common vehicles: Red Sedan, Station Wagon, Green SUV
! dorm | Dorm Hall A.
Students left in a hurry and left everything behind: instant noodles, energy drinks, hoodies and more school bags than anyone needs.
## Worth a visit
- **Science Building** for filters, respirators and bleach.
- **Campus Library** for books and magazines.
- **Dorms** for snacks, clothes and mini fridges.
- Football players are tough to miss. So are cheerleaders, for different reasons.
! lecture | A lecture hall.
## Who's still there
| Who you'll meet | Share |
| ~z_31~ Student | 47% |
| ~z_2~ Townsfolk | 19% |
| ~z_32~ Football player | 14% |
| ~z_10~ Construction worker | 3% |
| ~z_8~ Police officer | 3% |

=== fairgrounds | County Fairgrounds | The map | Game booths, rides, corn dogs and clowns.
@ Danger: High
@ Dead at the start: about 120
@ Common vehicles: Station Wagon, Yellow Pickup, Blue Coupe
! fair | The midway.
Corn dogs, funnel cake, jars of honey and an alarming number of teddy bears. The prize booths have firecrackers, which are more useful than they sound: throw a string and every zombie nearby goes to look.
The **Livestock Barn** and **Exhibit Hall** are at the west end.
## Who's still there
| Who you'll meet | Share |
| ~z_34~ Carnie | 43% |
| ~z_0~ Townsfolk | 20% |
| ~z_33~ Clown | 15% |
| ~z_10~ Construction worker | 6% |
| ~z_8~ Police officer | 4% |

=== shady-acres | Shady Acres | The map | About 30 trailers in the northeast.
@ Danger: High
@ Dead at the start: about 92
@ Common vehicles: White Van, Station Wagon, Yellow Pickup
! trailer_in | A single-wide. Cozy, in a way.
Long, thin homes with one way in and usually no way out the back. Good for kitchens and flannel. Check under the counters.
## Who's still there
| Who you'll meet | Share |
| ~z_5~ Townsfolk | 48% |
| ~z_10~ Construction worker | 8% |
| ~z_9~ Nurse | 6% |
| ~z_83~ Gas station clerk | 5% |
| ~z_11~ Heavyset | 5% |

=== st-marys | St. Mary's | The map | A stone church, a funeral home and a very large cemetery.
@ Danger: Medium
@ Dead at the start: about 63
@ Common vehicles: Station Wagon, Red Sedan, Hearse
! church_in | St. Mary's Church.
Quiet, mostly. Candles by the armful, good shoes and black coats. The funeral home has hearses, which are better cargo haulers than you'd think.
! cemetery | The cemetery. The ones above ground are the problem.
## Who's still there
| Who you'll meet | Share |
| ~z_38~ Mourner | 38% |
| ~z_4~ Townsfolk | 20% |
| ~z_36~ Priest | 16% |
| ~z_11~ Heavyset | 6% |
| ~z_86~ Tennis player | 4% |

=== port-calder | Port Calder | The map | The big city out east: towers, subway, hotel, hospital and about 7,000 dead.
@ Danger: Very high
@ Dead at the start: about 7,000
@ Common vehicles: Blue Coupe, Red Sedan, Muscle Car
! city | Midtown.
Eleven blocks wide and more than twenty deep. You can climb the towers, some of them to the eighth floor. Go in with a plan, a full tank and somewhere to run.
## Landmarks
- **Calder Central Station**: the subway platform is a trophy all by itself.
- **Hotel Calder**: seven floors of rooms, minibars and bellhops.
- **Calder General Hospital**: six floors. The [[survivor|Night Shift]] scenario starts in the break room.
- **1st Precinct**: police weapons and armor.
- **The office district**: Atlas Insurance and Union Life Tower have eight floors each.
- **The nightlife strip**: The Velvet Room, Neon Lounge, Pulse and the Calder Palace Theater.
- **The park**: the only place in the city with trees.
! station | Calder Central Station.
## Worth a visit
Every block has ground-floor shops: delis, bookshops, drugstores, laundromats, electronics. Apartments above them hold food and clothes. City buses are parked all over, and they drive.
## Tips
- Buildings cut away when you walk behind them, so you can always see yourself. You can't always see what's around the corner.
- Take the stairs up and carry a **rope**. You can climb out of an upstairs window with it.
- Alarms and gunfire carry for blocks. Use a blade.
! hotel | Hotel Calder.
## Who's still there
| Who you'll meet | Share |
| ~z_40~ Office worker | 23% |
| ~z_23~ Shopper | 18% |
| ~z_7~ Townsfolk | 17% |
| ~z_8~ Police officer | 8% |
| ~z_41~ Businessman | 5% |

=== funtopia | Funtopia | The map | A theme park in the south with nearly 2,000 guests who never left.
@ Danger: Very high
@ Dead at the start: about 1,900
@ Common vehicles: Red Sedan, Station Wagon, Yellow Pickup
! rides | The rides.
Main Street, a haunted manor, a coaster, a log flume, a lagoon and a resort hotel. It has the second-largest crowd on the map, and a lot of them are dressed as bears.
## Worth a visit
- **Funtopia Resort** for three floors of guest rooms.
- **Pixel Palace Arcade** and the gift shops for prizes and [[minigames|claw machines]].
- **Funtopia Food Court** and **First Aid**.
- **Haunted Manor** if you like corners.
- The parking lot out front has plenty of cars.
! haunted | The Haunted Manor, with the lights on. It doesn't help.
## Who's still there
| Who you'll meet | Share |
| ~z_52~ Park guest | 24% |
| ~z_49~ Food vendor | 12% |
| ~z_47~ Buddy Bear mascot | 11% |
| ~z_53~ Teen staffer | 11% |
| ~z_48~ Ride operator | 11% |

=== halvorsen | Halvorsen Biotech | The map | A fenced lab campus at the top of the coast road. Doors need keycards.
@ Danger: Medium
@ Dead at the start: about 350
@ Common vehicles: Yellow Pickup, Sports Car, White Van
! labin | The main building, ground floor.
Two floors of labs and offices behind card readers. The doors are solid steel, so there's no picking or prying them. You need the right card, and the staff are still wearing theirs.
## Worth a visit
- Medical supplies, scalpels, bleach, hazmat gear and solar panels.
- Quarantine tents on the east lawn.
- Six memos that explain what went wrong.
## Tips
- Hazmat workers have 70 HP. Security has 45.
- Every window is bricked up. Go in through the front and remember the way back.
- A guide to the keycards and what's at the bottom is on the [[secrets]] page.
## Who's still there
| Who you'll meet | Share |
| ~z_56~ Scientist | 43% |
| ~z_58~ Halvorsen security | 21% |
| ~z_57~ Hazmat worker | 11% |
| ~z_1~ Townsfolk | 9% |
| ~z_9~ Nurse | 3% |

=== seacliff | Seacliff Estates | The map | Six gated mansions on the bluffs.
@ Danger: Medium
@ Dead at the start: about 240
@ Common vehicles: Sports Car, Grey Pickup, Blue Coupe
! estate | The private drive.
Pools, topiaries, wine racks and very expensive curtains. Half the staff stayed on.
## Worth a visit
- Sideboards and hutches for whiskey, fire pokers and cleavers.
- Bathrooms for sleeping pills and painkillers.
- Floor safes for revolvers, lever-action rifles and solar panels.
- Sports cars in the driveways.
The six houses are the Halvorsen, Whitcombe, Vanderley, Ashford, Calloway and Prescott estates. One of them has more going on than the others.
! mansion | Inside one of the estates.
## Who's still there
| Who you'll meet | Share |
| ~z_60~ Socialite | 21% |
| ~z_62~ Maid | 20% |
| ~z_2~ Townsfolk | 13% |
| ~z_59~ Estate owner | 10% |
| ~z_63~ Gardener | 10% |

=== gull-point | Gull Point | The map | Beach, boardwalk, pier and lighthouse. The Beach Bum scenario starts here.
@ Danger: Medium
@ Dead at the start: about 380
@ Common vehicles: Taxi, Ice Cream Truck, Green SUV
! boardwalk | The boardwalk.
Sunglasses, saltwater taffy and swimmers who went under and came back. Sea fishing starts here, and so do crabs.
## Worth a visit
- **Boardwalk shops**: an arcade, a taffy shop, fries, gifts and a surf shop.
- **Beach coolers** for sports drinks and trail mix.
- **The pier** for striped bass and the odd shark. See [[fishing]].
- **Gull Point Lighthouse**: four floors, one door, a great view.
You can wade in the shallows, slowly. Deep water stops you.
! lighthouse | Gull Point Lighthouse.
## Who's still there
| Who you'll meet | Share |
| ~z_66~ Swimmer | 45% |
| ~z_67~ Surfer | 12% |
| ~z_3~ Townsfolk | 10% |
| ~z_64~ Lifeguard | 10% |
| ~z_68~ Boardwalk vendor | 9% |

=== landfill | Ridgeback County Landfill | The map | Trash mountains and Hank's Auto Salvage, west of town.
@ Danger: Medium
@ Dead at the start: about 96
@ Common vehicles: Yellow Pickup, White Van, Blue Coupe
! salvage | Hank's Auto Salvage.
If you're fixing a car, come here first. Car doors, batteries, chain oil and sheet metal are all common, and at least 8 vehicles sit in the yard, most in poor shape.
- The **Scrap Crane** is a vehicle you can drive. It's slow, but nothing argues with it.
- Garbage trucks have big trunks and a big appetite for gas.
- Radiators, pipes and junked appliances give sheet metal, wire and scrap.
## Who's still there
| Who you'll meet | Share |
| ~z_10~ Construction worker | 23% |
| ~z_3~ Townsfolk | 21% |
| ~z_76~ Trucker | 19% |
| ~z_11~ Heavyset | 12% |
| ~z_37~ Dockworker | 9% |

=== splashdown | Splashdown Bay | The map | A water park south of Funtopia.
@ Danger: High
@ Dead at the start: about 78
@ Common vehicles: Classic Convertible, Green SUV, Station Wagon
! splash | The lazy river isn't.
Pools you can wade through, a tipping-bucket fort and a slide called the Kamikaze. Bring burn gel, or find some there.
The locker rooms, snack shack and first aid hut are worth a quick search. Lifeguards sometimes carry flares.
## Who's still there
| Who you'll meet | Share |
| ~z_65~ Swimmer | 51% |
| ~z_49~ Food vendor | 15% |
| ~z_64~ Lifeguard | 10% |
| ~z_7~ Townsfolk | 4% |
| ~z_53~ Teen staffer | 4% |

=== truck-stop | Big Rig Truck Stop | The map | Diesel, showers and the Starlite Motel, far out west.
@ Danger: Low
@ Dead at the start: about 14
@ Common vehicles: Semi Cab, Lifted Hunting Truck, Red Sedan
! truckstop_in | Inside the Big Rig.
About the calmest place with this many beds. Semi cabs fill the lot, the shop has topo maps and thermals, and the motel has rows of rooms with their own doors.
! motel_in | The Starlite Motel.
## Who's still there
| Who you'll meet | Share |
| ~z_2~ Townsfolk | 41% |
| ~z_10~ Construction worker | 15% |
| ~z_11~ Heavyset | 11% |
| ~z_13~ Runner | 7% |
| ~z_83~ Gas station clerk | 7% |

=== logging-camp | Riverside Sawmill | The map | A logging camp in the far north woods.
@ Danger: Low
@ Dead at the start: about 18
@ Common vehicles: Logging Truck, Yellow Pickup, Park Ranger Truck
! sawmill | The sawmill.
It's a long drive on a dirt road, and it's worth it for the tools: chainsaws, splitting mauls, fire axes and hatchets on the axe racks. The bunkhouse and mess hall hold leather gloves, pancake mix and maple syrup.
Log piles and stacked lumber all over the yard save you a lot of chopping.
## Who's still there
| Who you'll meet | Share |
| ~z_3~ Townsfolk | 46% |
| ~z_9~ Nurse | 11% |
| ~z_10~ Construction worker | 8% |
| ~z_76~ Trucker | 8% |
| ~z_83~ Gas station clerk | 8% |

=== speedway | The Speedway | The map | An oval track in the southwest with a pit lane full of tools.
@ Danger: Low
@ Dead at the start: about 100
@ Common vehicles: Stock Car, Blue Coupe, Red Sedan
! speedpits | One of the buildings at the speedway.
Stock cars, tire stacks and pit carts. The nail gun turns up here more than anywhere else. The track itself is a great place to find out what your car can do with nobody in the way.
## Who's still there
| Who you'll meet | Share |
| ~z_0~ Townsfolk | 40% |
| ~z_83~ Gas station clerk | 9% |
| ~z_10~ Construction worker | 8% |
| ~z_8~ Police officer | 7% |
| ~z_11~ Heavyset | 5% |

=== hunting-lodge | Pine Hollow Lodge | The map | A two-story log lodge deep in the southern woods.
@ Danger: Low
@ Dead at the start: about 8
@ Common vehicles: Lifted Hunting Truck, Park Ranger Truck, Dirt Bike
! lodge | The guest rooms upstairs.
Bolt-action rifles, thermals, hip waders, snake gaiters, deer calls and cocoa. There's a pond out back, a shooting bench, and very few neighbors with a pulse or otherwise.
**Black bears live in these woods and nowhere else.** Read [[animals-black-bears|this]] first.
## Who's still there
| Who you'll meet | Share |
| ~z_2~ Townsfolk | 47% |
| ~z_9~ Nurse | 13% |
| ~z_11~ Heavyset | 13% |
| ~z_12~ Crawler | 7% |
| ~z_78~ Retiree | 7% |

=== wilds | The wilds | The map | Hunting cabins, the quarry, the forest and the islands.

! cabin_in | A hunting cabin.
Past the last road there's a lot of map. Animals leave trails out here, and the dead are scattered thin.
- **Hunting cabins** are small, simple and all over. Each one is a bed, a stove and a few cupboards.
- **The quarry**, east of the old town, has a pit lake and an office.
- **The forest**, west of Millbrook, has the thickest trees on the map. It's the best place for logs.
- **The islands** lie off the coast. A causeway runs out to the biggest one. The rest are out of reach.
- Living out here is safer than anywhere in town. It's also a long way from medicine, and very dark at night.
! quarry | The quarry.
`);
