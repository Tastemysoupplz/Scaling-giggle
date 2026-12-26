/* Junkhaven wiki text, part 2: gear, items, village life, collecting. Same format as content-world.js. */
window.WIKI.push(String.raw`
=== weapons | Weapons | Gear and items | Every weapon, where it drops and what it does on a hit.
Most weapons are **found, not made**. Dungeon chests hand out weapons from their own biome or the one before it. You can craft one or two per biome to keep up.
## How they work
- **Rarity** goes Common, Uncommon, Rare, Epic, Legendary. It's rolled when the weapon is made or found, and it caps how far you can [[upgrades|upgrade]].
- **Crafted weapons** roll up to Rare and are 15 to 20% weaker than the same weapon found.
- **Hit** is damage at Common with no upgrades. Each step of rarity adds 15%, and each upgrade level adds 6%.
- **Seconds** is the time between attacks, so lower is faster.
- **Effect** only happens on every hit if the weapon is Legendary. Below that it's 25% for Common, 35% Uncommon, 45% Rare and 60% Epic, unless the table gives its own chance. See [[combat-how-often-they-happen|how often effects happen]].
- Tech weapons run on batteries, which are also your money.
## Craftable
| Weapon | Type | Biome | Hit | Seconds | Crit | Effect | Made at | Cost |
| ~icons_w_pipe~ Rusty Pipe | Melee | Starter | 7 | 0.75 | 5% | - | By hand | 4 Scrap |
| ~icons_w_bow~ Scrap Bow | Bow, arrows, two-handed | Starter | 9 | 0.9 | 12% | - | Workbench | 6 Fiber, 6 Wood |
| ~icons_w_bat~ Nail Bat | Melee, two-handed | Starter | 11 | 0.85 | 8% | - | Workbench | 4 Scrap, 6 Wood |
| ~icons_w_copper_baton~ Copper Shock Baton | Melee | Suburbs | 9 | 0.65 | 10% | Shock | Workbench | 6 Raw Copper, 6 Scrap, 2 Wire |
| ~icons_w_ironbark_cleaver~ Ironbark Cleaver | Melee | Forest | 19 | 0.65 | 12% | - | Forge | 2 Heartwood, 8 Ironbark, 4 Metal Plate |
| ~icons_w_ironbark_bow~ Ironbark Longbow | Bow, arrows, two-handed | Forest | 23.5 | 0.95 | 15% | - | Workbench | 6 Fiber, 8 Ironbark |
| ~icons_w_sea_cutlass~ Sea-Steel Cutlass | Melee | Coast | 21.5 | 0.55 | 14% | - | Forge | 4 Metal Plate, 8 Sea Steel |
| ~icons_w_titan_smg~ Titanium SMG | Gun, pistol ammo | City | 15 | 0.25 | 6% | - | Gunsmith Bench | 2 Circuit, 6 Metal Plate, 8 Titanium Scrap |
| ~icons_w_cryo_lance~ Cryo Lance | Tech, battery, two-handed | Arctic | 70.5 | 0.9 | 8% | Chill | Tech Lab | 6 Battery, 4 Circuit, 8 Cryonite |
| ~icons_w_bog_crossbow~ Bog-Iron Crossbow | Bow, arrows, two-handed | Swamp | 110 | 1.1 | 20% | - | Workbench | 8 Bog Iron, 4 Ironbark, 4 Wire |
| ~icons_w_sun_greatsword~ Sunsteel Greatsword | Melee, two-handed | Desert | 101.5 | 0.9 | 14% | - | Forge | 10 Metal Plate, 2 Servo, 10 Sunsteel |
| ~icons_w_orichalcum_harpoon~ Orichalcum Harpoon Gun | Gun, arrows, two-handed | Drowned Sea | 200 | 1.05 | 20% | - | Gunsmith Bench | 10 Orichalcum, 6 Sea Steel, 2 Servo |
## Found in chests, by biome
| Weapon | Type | Biome | Hit | Seconds | Crit | Effect |
| ~icons_w_crossbow~ Crossbow | Bow, arrows, two-handed | Suburbs | 9 | 1.2 | 15% | - |
| ~icons_w_hockey_stick~ Hockey Stick | Melee, two-handed | Suburbs | 9 | 0.7 | 8% | Daze (50%). Slapshot, sends them skidding |
| ~icons_w_machete~ Machete | Melee | Suburbs | 8.5 | 0.6 | 12% | Bleed. Every third swing is a finisher |
| ~icons_w_nailer~ Nailer | Gun, pistol ammo | Suburbs | 4 | 0.3 | 5% | Shock (20%) |
| ~icons_w_pistol~ Pipe Pistol | Gun, pistol ammo | Suburbs | 7.5 | 0.7 | 8% | - |
| ~icons_w_pitchfork~ Pitchfork | Melee, two-handed | Suburbs | 12.5 | 0.85 | 8% | Three quick stabs |
| ~icons_w_sledge~ Rebar Sledge | Melee, two-handed | Suburbs | 13.5 | 1.1 | 6% | Armor Break. Ground slam, splash damage |
| ~icons_w_saw_boomerang~ Saw-Blade Boomerang | Bow, no ammo | Suburbs | 13.5 | 1.0 | 8% | Bleed. Hits going out and coming back |
| ~icons_w_shotgun~ Scrap Shotgun | Gun, shotgun shells, two-handed | Suburbs | 5 | 1.1 | 5% | Pump-action kick |
| ~icons_w_antler_spear~ Antler Spear | Melee, two-handed | Forest | 24.5 | 0.85 | 12% | Slow |
| ~icons_w_glow_slingshot~ Glowcap Slingshot | Bow, no ammo, two-handed | Forest | 17 | 0.6 | 10% | Slow. Slingshot snap |
| ~icons_w_woodsman_axe~ Woodsman's Axe | Melee, two-handed | Forest | 30 | 1.05 | 10% | - |
| ~icons_w_anchor_flail~ Anchor Flail | Melee, two-handed | Coast | 45 | 1.15 | 8% | Armor Break. Spins round, hitting everything close |
| ~icons_w_boat_hook~ Boat Hook | Melee, two-handed | Coast | 34 | 0.85 | 10% | Pulls them in. Hooks and reels them in |
| ~icons_w_speargun~ Speargun | Gun, arrows, two-handed | Coast | 40.5 | 1.0 | 15% | - |
| ~icons_w_chainsaw~ Chainsaw | Melee, fuel can, two-handed | City | 9.5 | 0.2 | 4% | Revs and throws sparks |
| ~icons_w_compound_bow~ Compound Bow | Bow, arrows, two-handed | City | 41.5 | 0.9 | 18% | - |
| ~icons_w_flamethrower~ Flamethrower | Tech, fuel can, two-handed | City | 14.5 | 0.3 | 2% | Burn |
| ~icons_w_rifle~ Hunting Rifle | Gun, rifle ammo, two-handed | City | 54 | 1.3 | 15% | - |
| ~icons_w_rebar_katana~ Rebar Katana | Melee | City | 38 | 0.6 | 15% | Bleed. Every third swing is a finisher |
| ~icons_w_reel_harpoon~ Reel Harpoon | Gun, arrows, two-handed | City | 47.5 | 1.25 | 10% | Pulls the target to you |
| ~icons_w_riot_shotgun~ Riot Shotgun | Gun, shotgun shells, two-handed | City | 16 | 1.0 | 5% | Pump-action kick |
| ~icons_w_shrink_ray~ Shrink Ray | Tech, battery | City | 16 | 1.1 | 5% | Half size and a quarter of the damage for 10 seconds. Not on bosses |
| ~icons_w_stop_sign_axe~ Stop Sign Axe | Melee, two-handed | City | 70 | 1.1 | 10% | Armor Break. Ground slam, splash damage |
| ~icons_w_zapper~ Zapper | Tech, battery | City | 22 | 0.9 | 5% | Shock |
| ~icons_w_frost_repeater~ Frost Repeater | Bow, arrows, two-handed | Arctic | 48.5 | 0.5 | 10% | Chill |
| ~icons_w_ice_pick~ Ice Pick | Melee | Arctic | 48.5 | 0.5 | 18% | Chill. Every third swing is a finisher |
| ~icons_w_plow_blade~ Plow Blade | Melee, two-handed | Arctic | 110 | 1.2 | 8% | Armor Break. Ground slam, splash damage |
| ~icons_w_bog_blowgun~ Bog Blowgun | Bow, no ammo, two-handed | Swamp | 65 | 0.55 | 15% | Poison. Poison puff |
| ~icons_w_gator_club~ Gator Jaw Club | Melee, two-handed | Swamp | 135 | 1.15 | 10% | Poison. Ground slam, splash damage |
| ~icons_w_alloy_blade~ Alloy Blade | Melee | Desert | 66 | 0.6 | 12% | - |
| ~icons_w_gravity_gun~ Gravity Gun | Tech, battery, two-handed | Desert | 88 | 1.0 | 5% | - |
| ~icons_w_stinger_glaive~ Stinger Glaive | Melee, two-handed | Desert | 101.5 | 0.85 | 14% | Bleed |
| ~icons_w_sun_rifle~ Sun Rifle | Gun, rifle ammo, two-handed | Desert | 150 | 1.25 | 20% | Burn on crits |
| ~icons_w_trident~ Trident | Melee, two-handed | Drowned Sea | 179 | 0.85 | 14% | Three quick stabs |
## Unique weapons
Always Legendary, and you can't craft them.
| Weapon | Type | Hit | Seconds | Crit | Effect | Where |
| ~icons_w_rubber_chicken~ The Rubber Chicken | Melee | 3 | 0.45 | 25% | Daze, every hit | Junk piles, rare |
| ~icons_w_leaf_blower~ Leaf Blower 9000 | Tech, battery, two-handed | 3 | 0.35 | 2% | - | Junk piles, rare |
| ~icons_w_golden_wrench~ Golden Wrench | Melee | 13 | 0.6 | 20% | Daze, every hit | Buried stash in the city |
| ~icons_w_kevin_stapler~ Kevin's Stapler | Gun, no ammo | 9.5 | 0.35 | 10% | - | Buried stash in the desert |
| ~icons_w_matron_fang~ Matron's Fang | Melee | 5.5 | 0.55 | 12% | - | [[matron|The Hollow Matron]] |
| ~icons_w_tide_harpoon~ Tidecaller's Harpoon | Gun, no ammo, two-handed | 40.5 | 1.5 | 15% | - | [[tidecaller|The Tidecaller]] |
| ~icons_w_crusher_fist~ Crusher's Fist | Melee | 47.5 | 1.0 | 8% | - | [[crusher|Crusher Unit 9]] |
| ~icons_w_frostbite~ Frostbite | Bow, arrows, two-handed | 48.5 | 0.8 | 20% | Chill | [[frostmaw|The Frostmaw]] |
| ~icons_w_bloat_blaster~ Bloat Blaster | Tech, bog slime | 62.5 | 0.7 | 5% | Poison | [[bloat|The Bloat]] |
| ~icons_w_warden_glaive~ Warden's Glaive | Melee, two-handed | 70.5 | 0.8 | 12% | - | [[warden|Dune Warden]] |
| ~icons_w_wyrmjaw~ Wyrmjaw Maul | Melee, two-handed | 200 | 1.1 | 10% | - | [[rust-wyrm|The Rust Wyrm]] |
| ~icons_w_hydra_hook~ Hydra Hookshot | Gun, no ammo, two-handed | 200 | 1.2 | 20% | - | [[crane-hydra|The Crane Hydra]] |
## Ammo
| Ammo | How to get it |
| ~icons_i_arrow~ Arrows | Workbench, dungeon chests, Rosa |
| Pistol, rifle and shotgun ammo | Gunsmith Bench, from empty shells |
| Shock, incendiary and armor-piercing rounds | Found or bought only. Bunkers, tech bunkers, skyscrapers and traders |
## Throwables
| Item | Effect | Made at |
| Pipe Grenade, Mega Grenade | Boom | Chemistry Set |
| ~icons_i_shrapnel_grenade~ Shrapnel Grenade | Damages and slows for 4 seconds | Gunsmith Bench |
| ~icons_i_stun_grenade~ Stun Grenade | Stuns for 3 seconds, not bosses | Gunsmith Bench Lv2 |
| ~icons_i_firebomb~ Firebomb | Burns for 4 seconds | Chemistry Set |
| ~icons_i_caltrops~ Caltrops | Slows for 8 seconds | Workbench |
| ~icons_i_smoke_bomb~ Smoke Bomb | Stuns enemies inside, shields you for 3 seconds | Chemistry Set |
## Combat chems
Each lasts 15 seconds.
| Chem | Effect |
| Rush | +60% move speed |
| Fury | +50% damage |
| Ironhide | Take half damage |
| Focus | +30% crit chance |
| Mend-Juice | Heals 4 a second |

=== armor | Armor sets | Gear and items | 16 sets you can craft and 16 you have to find.
Armor is light, medium or heavy. Light is fastest, heavy protects most and slows you down. Wearing 2 or 4 pieces of a set adds its bonus.
## Craftable sets
Two per biome, no blueprint needed: a light cloth set from the Workbench and a metal set from the Forge.
| Set | Biome | Weight | Defense | 2 pieces | 4 pieces | Made at | All four pieces cost |
| ~icons_i_cw1_body~ Patchwork | Suburbs | Light | 10 | +5% gathering | +10 max HP | Workbench | 19 Cloth, 19 Fiber, 8 Scrap |
| ~icons_i_cm1_body~ Copperclad | Suburbs | Medium | 12 | +4% defense | +10 max HP | Forge | 19 Raw Copper, 25 Metal Plate, 14 Scrap |
| ~icons_i_cw2_body~ Mossweave | Forest | Light | 14 | +6% gathering | +15 max HP | Workbench | 25 Cloth, 14 Glowmoss, 8 Ironbark |
| ~icons_i_cm2_body~ Ironbark | Forest | Medium | 17.5 | +5% defense | Attackers take 2 damage | Forge | 8 Raw Copper, 19 Ironbark, 30 Metal Plate |
| ~icons_i_cw3_body~ Salvager | Wreckage | Light | 13 | +5% double drops | +15 max HP | Workbench Lv2 | 25 Cloth, 14 Plastic, 14 Wire |
| ~icons_i_cm3_body~ Wreck-Iron | Wreckage | Medium | 15 | +6% defense | +4% melee damage | Forge Lv2 | 10 Bunker Parts, 38 Metal Plate, 25 Scrap |
| ~icons_i_cw4_body~ Tidewalker | Coast | Light | 18.5 | +5% move speed | +20 max HP | Workbench Lv2 | 30 Cloth, 14 Sea Glass, 8 Sea Steel |
| ~icons_i_cm4_body~ Sea Steel | Coast | Medium | 22 | +6% defense | +20 max HP | Forge Lv2 | 8 Raw Copper, 38 Metal Plate, 19 Sea Steel |
| ~icons_i_cw5_body~ Streetwear | City | Light | 22 | +6% move speed | +3% crit chance | Workbench Lv2 | 4 Circuit, 30 Cloth, 19 Plastic, 8 Titanium Scrap |
| ~icons_i_cm5_body~ Titanium | City | Heavy | 32 | +7% defense | +4% damage | Forge Lv2 | 8 Circuit, 44 Metal Plate, 19 Titanium Scrap |
| ~icons_i_cw6_body~ Furlined | Arctic | Light | 28 | +6% move speed | +25 max HP | Workbench Lv3 | 38 Cloth, 8 Cryonite, 10 Frost Crystal, 14 Glowing Wool |
| ~icons_i_cm6_body~ Cryonite | Arctic | Heavy | 40 | +8% defense | +30 max HP | Forge Lv3 | 19 Cryonite, 8 Frost Crystal, 44 Metal Plate |
| ~icons_i_cw7_body~ Bogsilk | Swamp | Light | 33.5 | +8% gathering | +30 max HP | Workbench Lv3 | 8 Bog Iron, 25 Bogsilk Cloth, 19 Silkreed Fibre |
| ~icons_i_cm7_body~ Bog Iron | Swamp | Heavy | 46.5 | +8% defense | Attackers take 4 damage | Forge Lv3 | 19 Bog Iron, 10 Bog Slime, 49 Metal Plate |
| ~icons_i_cw8_body~ Dune Runner | Desert | Light | 38 | +8% move speed | +4% crit chance | Workbench Lv3 | 44 Cloth, 14 Sun Shard, 10 Sunsteel |
| ~icons_i_cm8_body~ Sunsteel | Desert | Heavy | 54.5 | +9% defense | +6% damage | Forge Lv3 | 55 Metal Plate, 8 Sun Shard, 19 Sunsteel |
Defense is for all four pieces together.
## Found sets
These come from dungeon chests in the biome listed or the one after it, and from some bosses. They have the bigger bonuses.
| Set | Found in | Weight | Defense | 2 pieces | 4 pieces |
| ~icons_i_home_overalls~ Homesteader | Suburbs | Light | 9 | +20% crop yield, meal buffs last 30% longer | +20% more crops and +10% gathering |
| ~icons_i_scav_vest~ Scavenger | Suburbs | Light | 10 | +20% gathering, +10% double drops | 25% chance of double loot from junk piles |
| ~icons_i_mc_coveralls~ Wasteland Mechanic | Suburbs | Medium | 12 | +15% gathering speed | +20% gun, bow and tech damage, +8% attack speed |
| ~icons_i_br_ribs~ Bone Raider | Suburbs | Medium | 14 | +8% crit chance | Heal 6% of the damage you deal |
| ~icons_i_jk_plate~ Junk Knight | Suburbs | Heavy | 16 | +10% defense, attackers take 4 damage | Blocks one hit every 6 seconds |
| ~icons_i_riot_vest~ Riot Gear | Suburbs | Heavy | 18 | +15% defense | +10% melee damage, double knockback |
| ~icons_i_gw_mantle~ Grove Warden | Forest | Light | 15 | +10% gathering | Within 2 tiles of a tree you heal 1 health a second, and food heals 30% more |
| ~icons_i_dv_suit~ Deep Diver | Coast | Heavy | 26.5 | Fish bite sooner, +25% chance of a bonus catch | +30% defense on the Flooded Coast and the Drowned Sea |
| ~icons_i_nc_jacket~ Neon Courier | City | Light | 15 | +12% move speed | Dodge comes back 35% sooner |
| ~icons_i_rs_body~ Robot Scrap | City | Heavy | 31.5 | +12% defense | Attackers take 6 damage |
| ~icons_i_pf_chest~ Salvaged Power Frame | City | Heavy | 34 | +15% defense | +20% melee damage, and nothing can pull you around (like the Junk Titan's magnet) |
| ~icons_i_fb_parka~ Frostbound | Arctic | Medium | 32 | +20% move speed in the Frozen Arctic | In the Arctic: +25% damage, and nothing can slow you |
| ~icons_i_ranger_coat~ Wasteland Ranger | Arctic | Medium | 34.5 | +12% gun, bow and tech damage | +8% crit chance |
| ~icons_i_hz_suit~ Hazmat | Swamp | Light | 33 | Breathe freely in the Toxic Swamp, even without the rig module | In the swamp: +25% damage and +25% defense |
| ~icons_i_nm_robe~ Desert Nomad | Desert | Light | 38.5 | Shrug off desert heat and sandstorms, even without the rig module | In the desert: +20% move speed and +30% gathering |
| ~icons_i_wr_chest~ Wreck Rig | Drowned Sea | Heavy | 70.5 | +18% defense, and nothing can pull you around | +20% damage, and anything that hits you takes 12 damage back |
The Wreck Rig has the most defense of any set.
## Helmets worth wearing
All of these are found in chests or sold by traders.
| Helmet | Weight | Defense | Bonus |
| ~icons_i_chef_hat~ Chef's Toque | Light | 1 | Meal buffs last 25% longer |
| ~icons_i_propeller_cap~ Propeller Cap | Light | 2 | +8% move speed |
| ~icons_i_top_hat~ Dapper Top Hat | Light | 2 | +6% double drops |
| ~icons_i_cowboy_hat~ Cowboy Hat | Light | 3 | +4% crit |
| ~icons_i_hard_hat~ Hard Hat | Light | 3 | +10% gathering |
| ~icons_i_junk_crown~ Junk Crown | Light | 3 | +5% crit, +5% double drops |
| ~icons_i_cone_helm~ Traffic Cone Helm | Light | 4 | 10% chance to squeak-stun attackers |
| ~icons_i_foil_cap~ Mort's Foil Cap | Light | 5 | +4% crit, +8% double drops |
| ~icons_i_football_helmet~ Football Helmet | Medium | 6 | +30% knockback |
| ~icons_i_moto_helmet~ Moto Helmet | Medium | 7 | +4% move speed |
| ~icons_i_viking_helm~ Scrap Viking Helm | Heavy | 8 | +10% melee damage |
| ~icons_i_welding_mask~ Welding Mask | Heavy | 9 | +10% gun, bow and tech damage |
## Gloves and boots
- **Combat Gloves:** +10% attack speed.
- **Utility Gloves:** +15% gathering.
- **Rocket Boots:** your dodge becomes a rocket dash that burns whatever you pass through.
## Permanent armor upgrades
Made once from a biome material and fitted for good. Each needs the one before it.
| Upgrade | Effect | Made at | Cost |
| ~icons_up_armor_copper~ Copper Mesh Lining | +2 armor, +5 max health | Sewing Table | 6 Cloth, 8 Raw Copper |
| ~icons_up_armor_ironbark~ Ironbark Plates | +2 armor, +10 max health | Workbench | 4 Cloth, 10 Ironbark |
| ~icons_up_armor_sea_steel~ Sea-Steel Scales | +2 armor, barnacles bite back for 6 | Forge | 4 Cloth, 10 Sea Steel |
| ~icons_up_armor_titanium~ Titanium Frame | +2 armor, +5% move speed | Forge | 4 Metal Plate, 10 Titanium Scrap |
| ~icons_up_armor_cryonite~ Cryonite Lining | +15 max health | Sewing Table | 6 Cloth, 10 Cryonite |
| ~icons_up_armor_bog_iron~ Bog-Iron Spikes | +2 armor, spikes bite back for 10 | Forge | 10 Bog Iron, 4 Metal Plate |
| ~icons_up_armor_sunsteel~ Sunsteel Plating | +20 max health, +10% armor | Forge | 6 Metal Plate, 12 Sunsteel |
| ~icons_up_armor_orichalcum~ Orichalcum Weave | +3 armor, +25 max health | Sewing Table | 8 Cloth, 12 Orichalcum |

=== gear | Offhands, trinkets and bags | Gear and items | Shields, canteens, lucky coins and backpacks.
## Offhands
A two-handed weapon switches your offhand off.
| Offhand | Effect | From | Cost |
| ~icons_i_pot_lid~ Pot Lid | Every 5 seconds, one hit does half damage | Workbench | 6 Scrap, 2 Wood |
| ~icons_i_hubcap~ Hubcap Shield | Every 5 seconds, one hit does a quarter | Forge | 2 Cloth, 6 Metal Plate, 6 Scrap |
| ~icons_i_stop_sign~ Stop Sign Shield | Every 5 seconds, blocks one hit. You move 8% slower | Forge | 12 Metal Plate, 8 Scrap, 2 Wire |
| ~icons_i_flashlight~ Flashlight | More light at night and more minimap underground | Workbench | 2 Battery, 2 Plastic, 2 Wire |
| ~icons_i_taser~ Taser | Every fourth attack does 50% more and stuns | Tech Lab | 4 Battery, 2 Circuit, 2 Plastic, 3 Wire |
| ~icons_i_matron_purse~ Matron's Purse | Throws out a raccoon kit every 12 seconds | The Hollow Matron | - |
| ~icons_i_tide_shell~ Tidecaller's Shell | Bounces a thrown attack back every 15 seconds | The Tidecaller | - |
| ~icons_i_spare_fist~ Crusher's Spare Fist | A second punch every 15 seconds | Crusher Unit 9 | - |
## The Other slot
| Item | Effect | Made at | Cost |
| ~icons_i_canteen~ Canteen | Holds 4 Clean Water and drinks by itself when you're under half | Workbench | 2 Cloth, 3 Metal Plate, 1 Wire |
| ~icons_i_big_jug~ Big Jug | The same, with 8 | Workbench | 2 Cloth, 2 Metal Plate, 6 Plastic |
| ~icons_i_lunchbox~ Lunchbox | Packs 3 meals and eats one when you're under half | Workbench | 1 Cloth, 4 Metal Plate, 2 Plastic |
| ~icons_i_crank_radio~ Hand-Crank Radio | Raid warnings at 5 PM instead of 6 PM | Tech Lab | 2 Battery, 2 Circuit, 3 Plastic, 4 Wire |
| ~icons_i_bandolier~ Ammo Bandolier | Ammo takes no bag slots | Sewing Table | 6 Cloth, 4 Fiber, 2 Metal Plate |
| ~icons_i_tackle_box~ Tackle Box | Faster bites, more rare fish | Workbench | 2 Metal Plate, 4 Plastic, 2 Wire |
## Trinkets
You can wear three. Trinkets can't be upgraded.
| Trinket | Effect | From | Cost |
| ~icons_i_shift_knob~ Gear Shift Knob | +1% crit | The wreck near your landing spot | - |
| ~icons_i_rabbit_foot~ Lucky Rabbit's Foot | +5% crit | Junk piles, chests | - |
| ~icons_i_dog_tags~ Old Dog Tags | +15 max health | Junk piles, chests | - |
| ~icons_i_lucky_coin~ Lucky Coin | +10% double drops | Junk piles, chests | - |
| ~icons_i_battery_pack~ Spare Battery Pack | +15% gun, bow and tech damage | Junk piles, chests | - |
| ~icons_i_duck_keychain~ Rubber Duck Keychain | 12% chance to squeak-stun attackers | Junk piles, chests | - |
| ~icons_i_glowing_rock~ Glowing Rock | Lights up the dark around you | Junk piles, chests | - |
| ~icons_i_patch_charm~ Patchwork Charm | +20 max health, +4% double drops | A settler teaches it | 8 Cloth, 6 Fiber, 1 Glowmoss |
| ~icons_i_rosa_charm~ Rosa's Lucky Charm | +8% double drops, +3% crit | Rosa teaches it | 5 Battery, 4 Cloth, 2 Glowmoss |
| ~icons_i_hank_wrench~ Hank's Lucky Wrench | +12% gathering, +4% crit | Hank teaches it | 2 Fuel Can, 6 Metal Plate, 1 Servo |
| ~icons_i_overclock_chip~ Kevin's Overclock Chip | +8% attack speed, +8% tech damage | Kevin teaches it | 4 Battery, 4 Circuit, 2 Wire |
| ~icons_i_kath_apron~ Kathyrn's Carpenter's Apron | +15 max health, +8% gathering | Kathyrn teaches it | 6 Cloth, 4 Fiber, 6 Wood |
## Backpacks
| Bag | Extra slots | Made at | Cost |
| ~icons_i_junk_tote~ Junk Tote | 4 | Workbench. You know it from the start | 3 Cloth, 4 Fiber, 3 Scrap |
| ~icons_i_satchel~ Satchel | 6 | Sewing Table | 5 Cloth, 6 Fiber |
| ~icons_i_rucksack~ Rucksack | 12 | Sewing Table | 1 Bunker Parts, 10 Cloth, 8 Fiber |
| ~icons_i_hiker_pack~ Hiker Pack | 18 | Sewing Table Lv2 | 16 Cloth, 4 Glowing Wool, 1 Servo |
| ~icons_i_expedition_pack~ Expedition Pack | 24 | Sewing Table Lv2 | 6 Bog Iron, 8 Bogsilk Cloth, 1 Frostmaw Hide, 1 Stabilizer |
Every bag also rolls effects, one for a Common up to five for a Legendary: more slots, speed, gathering, slower hunger, slower thirst or luck. Put on your first bag and [[debra|D.E.B.R.A.]] will name it.
## Digging tools
Keep these in your Bag. They work from there.
| Tool | What it does | Made at | Cost |
| ~icons_i_shovel~ Shovel | Digs up [[places-buried-treasure|buried treasure]], digs ditches, clears rubble and gets an extra find from junk piles | Workbench | 3 Metal Plate, 6 Wood |
| ~icons_i_metal_detector~ Metal Detector | Puts buried treasure and hidden stashes on your map. Junk piles have a 30% chance of an extra part | Tech Lab | 2 Battery, 2 Circuit, 2 Metal Plate, 4 Wire |

=== upgrades | Upgrades and the Lucky Table | Gear and items | Taking gear to +15, repairs, rerolls and scrapping.
## Upgrading at the Forge
- Costs scrap and parts. Each level adds 6% to a weapon's damage.
- Rarity sets the limit: +5 Common, +8 Uncommon, +10 Rare, +12 Epic, +15 Legendary.
- Every upgrade up to +10 always works. After that the odds are 70%, 60%, 50%, 40%, then 30%, and a failure drops the item a level.
- A **Stabilizer** saves you from the drop. Make one at the Tech Lab for 6 Battery, 2 Bunker Parts, 4 Circuit, or get them from bonus bosses, traders and quests.
- Offhands, trinkets and Other-slot items can't be upgraded.
## Lucky Table
A junk slot machine for your gear. One pull costs 50 batteries.
| Result | What happens |
| Lower rarity | Nothing. It never goes down |
| Same rarity | Its bonuses are rerolled |
| Higher rarity | It goes up and rolls new bonuses. A weapon's [[combat-how-often-they-happen|effect]] happens more often, too |
This is the only way to reroll bonuses, and the only way to push crafted gear past Rare. Building it costs 40 Metal Plate, 15 Circuit, 8 Servo, 50 Battery and 10 Sea Glass.
## Repairs
Gear wears out with use. The Workbench has a **Repair all** button for everything you carry. Multitools only ever ask for scrap and wire, so a broken one never needs something you'd have to mine.
## Moving and scrapping
- The Tech Lab moves upgrade levels from one piece to another.
- Scrapping gives back half the scrap that went in.

=== multitools | Multitools | Gear and items | Nine tiers, each built from the last.
Your multitool gathers everything. Its mining power decides what you can break, and the tool made from one biome's material can mine the next biome's.
| Multitool | Mining power | Bonus | Made at | Cost |
| ~icons_i_multitool_1~ Scrap Multitool | 1 | - | Workbench | 6 Scrap, 3 Wood |
| ~icons_i_multitool_copper~ Copper Multitool | 1 | +15% gathering speed | Workbench | 8 Raw Copper, 6 Scrap, 4 Wire |
| ~icons_i_multitool_2~ Ironbark Multitool | 2 | +30% gathering speed, wears out 25% slower | Workbench | 8 Ironbark, 4 Metal Plate, 2 Wood |
| ~icons_i_multitool_3~ Sea-Steel Multitool | 3 | +40% gathering speed, wears out 25% slower | Forge | 3 Ironbark, 6 Metal Plate, 8 Sea Steel |
| ~icons_i_multitool_4~ Titanium Multitool | 4 | +40% gathering speed, wears out 25% slower, +10% chance of double drops | Forge | 2 Circuit, 3 Sea Steel, 10 Titanium Scrap |
| ~icons_i_multitool_5~ Cryonite Multitool | 5 | +60% gathering speed, wears out 25% slower, +10% chance of double drops | Tech Lab | 4 Battery, 10 Cryonite, 3 Titanium Scrap |
| ~icons_i_multitool_6~ Bog-Iron Multitool | 6 | +80% gathering speed, wears out 50% slower, +10% chance of double drops | Forge | 12 Bog Iron, 3 Cryonite, 8 Metal Plate |
| ~icons_i_multitool_7~ Sunsteel Multitool | 7 | +115% gathering speed, wears out 50% slower, +10% chance of double drops | Forge | 3 Bog Iron, 2 Servo, 12 Sunsteel |
| ~icons_i_multitool_8~ Orichalcum Multitool | 8 | +155% gathering speed, wears out 50% slower, +10% chance of double drops | Tech Lab | 6 Circuit, 14 Orichalcum, 4 Sunsteel |
Each one also uses up the one before it. If you lose one, the Scrap Multitool can always be crafted again.
Without a multitool you gather with your bare hands.

=== materials | Materials | Gear and items | What everything is and where to get it.
Stacks go up to 99. Batteries don't take a bag slot.
## Biome materials
| Material | Biome | Gather from | Mining power |
| ~icons_i_copper~ Raw Copper | Suburbs | Dead appliances | 1 |
| ~icons_i_ironbark~ Ironbark | Forest | Ironbark Tree | 1 |
| ~icons_i_sea_steel~ Sea Steel | Coast | Barnacled Hull | 2 |
| ~icons_i_titanium~ Titanium Scrap | City | Toppled Server Rack | 3 |
| ~icons_i_cryonite~ Cryonite | Arctic | Cryonite Cluster | 4 |
| ~icons_i_bog_iron~ Bog Iron | Swamp | Bog Iron Lump | 5 |
| ~icons_i_sunsteel~ Sunsteel | Desert | Sunsteel Vein | 6 |
| ~icons_i_orichalcum~ Orichalcum | Drowned Sea | Orichalcum Reef | 7 |
You can also mine each one in its biome's two Old Mines.
## Everyday materials
| Material | Where |
| ~icons_i_scrap~ Scrap | Scrap heaps, wrecks, many robots |
| ~icons_i_wood~ Wood | Trees, driftwood |
| ~icons_i_stone~ Stone | Rocks, rubble |
| ~icons_i_fiber~ Fiber | Bushes, cactus |
| ~icons_i_cloth~ Cloth | Raccoons, Shamblers, junk piles, or made from fiber |
| ~icons_i_wire~ Wire | Scrap heaps, wrecks, rubble |
| ~icons_i_metal~ Metal Plate | Wrecks, rubble, ore veins |
| ~icons_i_plastic~ Plastic | Scrap heaps, sometimes wrecks |
| ~icons_i_chem~ Chemicals | Hot rocks, bog shrooms, Spore Shrooms, junk piles |
| ~icons_i_circuit~ Circuit | Old safes, server racks, ore veins, robots |
| ~icons_i_battery~ Battery | Wrecks, safes, robots, quests, selling |
| ~icons_i_brick~ Brick | Made at the Forge |
| ~icons_i_servo~ Servo | Robots, factory chests, or made at the Tech Lab |
| ~icons_i_fuel~ Fuel Can | Dredge Bots, Scorpion Tanks, Taxi Bots, or made at the Chemistry Set |
| ~icons_i_rot~ Rot | Spoiled food, Shamblers. Good for compost |
## Rarer materials
| Material | Where |
| ~icons_i_heartwood~ Heartwood | Glow Trees, the Blight Stag |
| ~icons_i_glowmoss~ Glowmoss | Forest ground, Spore Shrooms |
| ~icons_i_sea_glass~ Sea Glass | Driftwood, hulls, Crab Mechs |
| ~icons_i_frost_crystal~ Frost Crystal | Ice rocks, Ice Crawlers, Frost Bats |
| ~icons_i_bog_slime~ Bog Slime | Dead trees, bog shrooms, Sludge Blobs |
| ~icons_i_swamp_fiber~ Silkreed Fibre | Silkreed in the swamp |
| ~icons_i_bogsilk~ Bogsilk Cloth | Sewing Table: 4 Silkreed Fibre and 1 Cloth |
| ~icons_i_sun_shard~ Sun Shard | Sandstone, Scorpion Tanks, Sand Worms |
| ~icons_i_snail_slime~ Snail Slime | Giant snails |
| ~icons_i_glow_wool~ Glowing Wool | Radioactive goats |
| ~icons_i_stabilizer~ Stabilizer | Bonus bosses, traders, Rosa, quests |
| ~icons_i_dye~ Rare Dye | Gnome King, traders, quests |
## Computer salvage
The [[village|village computer]] eats these.
| Part | Where |
| ~icons_i_bunker_parts~ Bunker Parts | Old safes, bunker and factory chests, Bunker Sentries |
| ~icons_i_glow_capacitor~ Glowing Capacitor | Forest: crashed drones, power poles, jeeps, logging rigs |
| ~icons_i_brass_fittings~ Brass Fittings | Coast: buoys, lanterns, outboard motors, crab pots |
| ~icons_i_fiber_optics~ Fiber-Optic Bundle | City: ATMs, vending machines, traffic lights, arcade cabinets |
| ~icons_i_thermal_cell~ Thermal Cell | Arctic: snowmobiles, weather stations, ski-lift chairs, sleds |
## Trash
Regular creatures have a 35% chance to drop a piece. A Recycler turns every 5 pieces into 1 Scrap.

=== food | Food and cooking | Gear and items | Every meal with its ingredients, buff and unlock.
Meals are cooked at a Cooking Station. "Lv2" and "Lv3" are the station's level, and "Cooking 6" is your own skill. The craft list puts whatever you can cook right now at the top.
## Freshness
- Raw food lasts about 3 days and meals about 5. Plain berries last 1.
- At zero, the whole stack turns into Rot.
- A powered fridge or Cold Store stops the clock. Without power it still slows it to a quarter.
- Never spoil: wheat, rice, jerky, trail mix, beet chips, tavern drinks and smoked food.
## Meals
| Meal | Food | Heals | Buff | Ingredients | Unlock |
| ~icons_i_beet_burger~ Beet Burger | 60 | 25 | +20% damage | 2 Beet, 1 Lettuce, 2 Wheat | Card: Old Man Gears |
| ~icons_i_beet_chips~ Beet Chips (makes 2) | 25 | 0 | - | 2 Beet, 1 Wood | Lv1 |
| ~icons_i_cobbler~ Berry Cobbler | 45 | 30 | Heals over time | 4 Berries, 1 Two-Headed Milk, 2 Wheat | Lv2 |
| ~icons_i_blossom_tea~ Blossom Tea (makes 2) | 15 | 25 | Heals over time | 2 Berries, 1 Strawberries, 1 Clean Water | Card: Bloom Fest |
| ~icons_i_boiled_rice~ Boiled Rice | 40 | 0 | - | 2 Rice, 1 Clean Water | Lv1 |
| ~icons_i_breakfast_wrap~ Breakfast Wrap | 45 | 20 | +40% gathering | 2 Mutant Egg, 1 Lettuce, 1 Wheat | Lv2 |
| ~icons_i_camp_chili~ Campfire Chili | 65 | 25 | +20% damage | 1 Chemicals, 2 Corn, 2 Raw Meat | A settler teaches it |
| ~icons_i_catfish_fry~ Catfish Fry | 50 | 15 | - | 1 Catfish Fillet, 1 Corn | Lv1 |
| ~icons_i_corn_bread~ Corn Bread | 45 | 5 | +20% speed | 3 Corn, 1 Clean Water | Lv1 |
| ~icons_i_corn_chowder~ Corn Chowder | 55 | 20 | Heals over time | 1 Carrot, 2 Corn, 1 Two-Headed Milk | Card: Harvest Fest |
| ~icons_i_corn_dog~ Corn Dogs (makes 2) | 35 | 15 | +20% speed | 2 Corn, 1 Raw Meat, 1 Wheat | Card: Dusty Pete |
| ~icons_i_corn_mush~ Corn Mush | 35 | 0 | - | 2 Corn, 1 Clean Water | Lv1 |
| ~icons_i_crab_cakes~ Crab Cakes | 50 | 20 | +20% speed | 2 Crab Meat, 1 Mutant Egg, 1 Wheat | Lv1 |
| ~icons_i_eel_bowl~ Eel Rice Bowl | 60 | 20 | +20% speed | 1 Eel Fillet, 2 Rice | Lv1 |
| ~icons_i_egg_soup~ Egg Drop Soup | 40 | 30 | Heals over time | 1 Carrot, 2 Mutant Egg, 1 Clean Water | Card: Old Man Gears |
| ~icons_i_fish_chowder~ Fish Chowder | 60 | 35 | Heals over time | 1 Corn, 1 Two-Headed Milk, 2 Raw Fish | Card: Marla the Mule |
| ~icons_i_fish_tacos~ Fish Tacos | 55 | 25 | +20% speed | 2 Corn, 2 Raw Fish | Card: Sal 'No Refunds' |
| ~icons_i_fish_rice~ Fish and Rice | 55 | 20 | - | 1 Raw Fish, 2 Rice | Lv1 |
| ~icons_i_fishermans_feast~ Fisherman's Feast | 100 | 60 | +40% gathering | 1 Crab Meat, 2 Rice, 1 Rad Salmon Fillet, 1 Tuna Steak | 20 kinds of fish caught |
| ~icons_i_flatbread~ Flatbread | 35 | 0 | - | 1 Clean Water, 2 Wheat | Lv1 |
| ~icons_i_calamari~ Fried Calamari | 45 | 20 | +20% speed | 2 Squid Rings, 1 Wheat | Lv1 |
| ~icons_i_fried_rice~ Fried Rice | 60 | 20 | +20% speed | 1 Carrot, 1 Mutant Egg, 2 Rice | Lv1 |
| ~icons_i_frost_roast~ Frost Fest Roast | 80 | 35 | +20% damage | 2 Beet, 1 Carrot, 2 Raw Meat | Card: Frost Fest |
| ~icons_i_fugu~ Fugu (expertly prepared) | 40 | 45 | Heals over time | 1 Puffer Meat (careful), 1 Rice | Cooking 6 |
| ~icons_i_garden_salad~ Garden Salad | 35 | 15 | +20% speed | 1 Carrot, 2 Lettuce, 1 Tomato | Lv1 |
| ~icons_i_gingerbread~ Gingerbread (makes 3) | 30 | 15 | +20% speed | 2 Berries, 1 Mutant Egg, 2 Wheat | Card: Frost Fest |
| ~icons_i_glow_curry~ Glow Curry | 70 | 35 | +20% damage | 1 Carrot, 1 Chemicals, 1 Glow Pumpkin, 2 Rice | Card: Juniper, Lv2 |
| ~icons_i_glow_pie~ Glow Pie | 60 | 25 | +40% gathering | 2 Berries, 1 Corn, 1 Glow Pumpkin | Lv1 |
| ~icons_i_pumpkin_soup~ Glow Pumpkin Soup | 60 | 35 | Heals over time | 1 Glow Pumpkin, 1 Two-Headed Milk, 1 Clean Water | Card: Marla the Mule |
| ~icons_i_bone_broth~ Grandma's Bone Broth | 40 | 45 | Heals over time | 2 Carrot, 2 Raw Meat, 1 Clean Water | A settler teaches it |
| ~icons_i_grilled_corn~ Grilled Corn (makes 2) | 35 | 10 | +40% gathering | 2 Corn, 1 Wood | Card: Sun Fest |
| ~icons_i_grilled_fish~ Grilled Fish | 35 | 15 | - | 1 Raw Fish, 1 Wood | Lv1 |
| ~icons_i_shark_grill~ Grilled Shark | 60 | 30 | +20% damage | 1 Shark Steak, 1 Wood | Lv1 |
| ~icons_i_harvest_feast~ Harvest Feast | 100 | 50 | Heals over time | 1 Beet, 2 Carrot, 2 Corn, 1 Glow Pumpkin, 2 Raw Meat | Lv3 |
| ~icons_i_hearty_stew~ Hearty Stew | 80 | 30 | +20% damage | 2 Carrot, 2 Corn, 1 Two-Headed Milk, 2 Raw Meat | Lv3, Cooking 10 |
| ~icons_i_honey_cake~ Honey Cake | 45 | 20 | +20% speed | 1 Mutant Egg, 2 Honey, 2 Wheat | Apiary |
| ~icons_i_honey_ham~ Honey-Glazed Ham | 60 | 25 | +20% damage | 1 Honey, 2 Raw Meat, 1 Wood | Apiary |
| ~icons_i_icefish_chowder~ Icefish Chowder | 60 | 25 | - | 1 Carrot, 1 Icefish Fillet, 1 Two-Headed Milk | Lv1 |
| ~icons_i_jam_toast~ Jam Toast | 30 | 0 | - | 2 Strawberries, 1 Wheat | Lv1 |
| ~icons_i_lobster_roll~ Lobster Roll | 60 | 30 | +40% gathering | 1 Lettuce, 1 Lobster Tail, 1 Wheat | Lv1 |
| ~icons_i_meat_pie~ Meat Pie | 60 | 25 | +20% damage | 1 Carrot, 2 Raw Meat, 2 Wheat | Lv2 |
| ~icons_i_meat_skewer~ Meat Skewer | 40 | 10 | +20% damage | 2 Raw Meat, 1 Wood | Lv1 |
| ~icons_i_melon_pops~ Melon Pops (makes 2) | 25 | 20 | Heals over time | 1 Moonmelon, 1 Clean Water | Card: Sun Fest |
| ~icons_i_melon_salad~ Melon Salad | 45 | 35 | +40% gathering | 1 Lettuce, 1 Moonmelon, 2 Strawberries | Card: Sal 'No Refunds' |
| ~icons_i_moon_tea~ Moonflower Tea | 20 | 35 | Heals over time | 2 Berries, 1 Glowmoss, 1 Clean Water | Card: Juniper |
| ~icons_i_melon_cake~ Moonmelon Cake | 70 | 50 | +20% speed | 2 Mutant Egg, 1 Two-Headed Milk, 1 Moonmelon, 3 Wheat | Lv3 |
| ~icons_i_milkshake~ Moonmelon Shake | 50 | 30 | Heals over time | 1 Two-Headed Milk, 1 Moonmelon | Lv2, Cooking 6 |
| ~icons_i_sorbet~ Moonmelon Sorbet | 40 | 40 | +40% gathering | 2 Berries, 1 Frost Crystal, 1 Moonmelon | Card: Sal 'No Refunds', Lv2 |
| ~icons_i_mule_jerky~ Mule Kick Jerky (makes 3) | 25 | 10 | +20% damage | 3 Raw Meat, 1 Clean Water | Card: Marla the Mule |
| ~icons_i_jerky~ Mutant Jerky (makes 3) | 30 | 10 | +20% damage | 1 Chemicals, 3 Raw Meat | Card: Dusty Pete |
| ~icons_i_pocket_pie~ Pocket Pies (makes 2) | 35 | 15 | +20% speed | 2 Berries, 1 Mutant Egg, 2 Wheat | Card: Two-Bag Tina |
| ~icons_i_pumpkin_bread~ Pumpkin Bread | 50 | 20 | +40% gathering | 1 Mutant Egg, 1 Glow Pumpkin, 2 Wheat | Lv2 |
| ~icons_i_pumpkin_pie~ Pumpkin Pie | 60 | 20 | +20% damage | 1 Mutant Egg, 1 Glow Pumpkin, 1 Two-Headed Milk, 2 Wheat | Card: Harvest Fest |
| ~icons_i_borscht~ Rad Borscht | 55 | 25 | Heals over time | 2 Beet, 1 Raw Meat, 1 Clean Water | Lv1 |
| ~icons_i_roast_roots~ Roast Roots | 40 | 0 | - | 1 Beet, 1 Carrot, 1 Wood | Lv1 |
| ~icons_i_sal_meatballs~ Sal's "Famous" Meatballs | 60 | 25 | +40% gathering | 2 Raw Meat, 2 Tomato, 1 Wheat | Card: Sal 'No Refunds' |
| ~icons_i_gumbo~ Scavenger's Gumbo | 85 | 40 | +20% damage | 1 Raw Fish, 1 Raw Meat, 2 Rice, 1 Tomato | Card: Juniper, Lv2 |
| ~icons_i_seared_tuna~ Seared Tuna | 55 | 30 | +20% damage | 1 Tuna Steak, 1 Wood | Lv1 |
| ~icons_i_trail_mix~ Settler Trail Mix (makes 2) | 30 | 10 | +20% speed | 4 Berries, 1 Corn | A settler teaches it |
| ~icons_i_shepherds_pie~ Shepherd's Pie | 75 | 35 | Heals over time | 2 Carrot, 1 Corn, 1 Two-Headed Milk, 2 Raw Meat | Card: Two-Bag Tina |
| ~icons_i_smoked_salmon~ Smoked Salmon | 45 | 25 | Heals over time | 1 Rad Salmon Fillet, 2 Wood | Lv1 |
| ~icons_i_spring_salad~ Spring Salad | 45 | 15 | +20% speed | 1 Carrot, 2 Lettuce, 1 Strawberries | Card: Bloom Fest |
| ~icons_i_jam_tart~ Strawberry Jam Tart | 40 | 30 | +40% gathering | 1 Mutant Egg, 3 Strawberries, 2 Wheat | Card: Two-Bag Tina |
| ~icons_i_shortcake~ Strawberry Shortcake | 55 | 30 | +40% gathering | 1 Mutant Egg, 1 Two-Headed Milk, 3 Strawberries, 2 Wheat | Lv2, Cooking 5 |
| ~icons_i_stuffed_tomato~ Stuffed Tomatoes | 55 | 25 | +20% speed | 1 Raw Meat, 1 Rice, 3 Tomato | Card: dungeon chests only |
| ~icons_i_surf_turf~ Surf and Turf | 80 | 45 | +20% damage | 1 Corn, 2 Raw Fish, 2 Raw Meat | Lv3 |
| ~icons_i_sushi~ Sushi Platter | 70 | 35 | +40% gathering | 1 Lettuce, 2 Raw Fish, 3 Rice | Lv3 |
| ~icons_i_pm_brew_mend~ Swamp Brew: Mending | 4 | 25 | Heals over time | 1 Lily Bloom, 1 Witch's Herb, 1 Clean Water | Witch's Cauldron |
| ~icons_i_pm_brew_quick~ Swamp Brew: Quick | 4 | 10 | +20% speed | 2 Bog Slime, 1 Witch's Herb, 1 Clean Water | Witch's Cauldron |
| ~icons_i_pm_brew_strong~ Swamp Brew: Strong | 4 | 10 | +20% damage | 1 Fairy Dust, 1 Witch's Herb, 1 Clean Water | Witch's Cauldron |
| ~icons_i_tinker_hash~ Tinker's Hash | 55 | 30 | Heals over time | 2 Carrot, 1 Mutant Egg, 1 Raw Meat | Card: Old Man Gears |
| ~icons_i_pasta~ Tomato Pasta | 55 | 20 | +20% speed | 2 Tomato, 1 Clean Water, 2 Wheat | Lv2 |
| ~icons_i_tomato_soup~ Tomato Soup | 45 | 20 | - | 3 Tomato, 1 Clean Water | Lv1 |
| ~icons_i_trail_chili~ Trail Chili | 65 | 30 | +20% damage | 1 Corn, 2 Raw Meat, 2 Tomato, 1 Clean Water | Card: Dusty Pete |
| ~icons_i_veggie_stew~ Veggie Stew | 55 | 20 | Heals over time | 2 Berries, 2 Carrot, 1 Clean Water | Lv1 |
| ~icons_i_lasagna~ Wasteland Lasagna | 90 | 40 | +20% damage | 2 Two-Headed Milk, 2 Raw Meat, 3 Tomato, 3 Wheat | Lv3 |
| ~icons_i_omelette~ Wasteland Omelette | 45 | 15 | +20% speed | 1 Carrot, 2 Mutant Egg | Cooking 3 |
| ~icons_i_wasteland_pizza~ Wasteland Pizza | 75 | 25 | +20% damage | 1 Two-Headed Milk, 2 Tomato, 3 Wheat | Lv2, Cooking 4 |
| ~icons_i_porridge~ Wheat Porridge | 45 | 0 | - | 1 Two-Headed Milk, 2 Wheat | Lv1 |
| ~icons_i_grog~ Tavern Grog | 5 | 10 | +20% damage | 3 batteries | Tavern |
| ~icons_i_fizz~ Rad Fizz | 5 | 10 | +20% speed | 3 batteries | Tavern |
| ~icons_i_tea~ Mort's Tinfoil Tea | 5 | 20 | Heals over time | 4 batteries | Tavern |
| ~icons_i_smoked_meat~ Smoked Meat | 40 | 14 | +20% damage | 1 Raw Meat | Smokehouse |
| ~icons_i_smoked_fish~ Smoked Fish | 36 | 20 | Heals over time | 1 Raw Fish | Smokehouse |
| ~icons_i_honey~ Honey | 8 | 6 | - | Made by bees | Apiary |
## Recipe cards
A card teaches you one recipe for good. Any card can also turn up in a dungeon chest. The table says which [[traders|trader]] or [[festivals|festival]] sells it.
[[barbog|Barbog]]'s seven stews can't be made at home.
## Cooking Log
| Meals cooked | Reward |
| 10 | Chef's Hat |
| 25 | Line Cook trophy |
| 45 | All meals fill 5% more |
| All 79 | Cookbook trophy |

=== farming | Farming and livestock | Village life | Crops, seasons, seeds, honey and strange animals.
## Growing crops
- Build a Farm Plot, tap it and pick a seed.
- Dry crops take twice as long. Rain, Rain Barrels, Clean Water or an enemy Sprinkler Bot will all water them.
- A plot touching water never dries out, and corners count. That can be a Pond, the coast or a ditch you dug.
- Out of season, crops take twice as long. A **Greenhouse** ignores the seasons and doubles growth speed.
- Harvesting doesn't give seeds back. The Farming Station turns one crop into 0 to 3 seeds.
| Crop | Days | Harvest | In season |
| ~icons_i_carrot~ Carrot | 1 | 2 to 3 | Spring, Fall |
| ~icons_i_lettuce~ Lettuce | 1 | 1 to 2 | Spring, Winter |
| ~icons_i_beet~ Beet | 1.08 | 2 to 3 | Fall, Winter |
| ~icons_i_wheat~ Wheat | 1.17 | 3 to 5 | Summer, Fall |
| ~icons_i_corn~ Corn | 1.25 | 2 to 4 | Summer, Fall |
| ~icons_i_tomato~ Tomato | 1.33 | 2 to 4 | Summer |
| ~icons_i_rice~ Rice | 1.42 | 3 to 5 | Spring, Summer |
| ~icons_i_strawberry~ Strawberries | 1.5 | 2 to 4 | Spring, Summer |
| ~icons_i_glowpumpkin~ Glow Pumpkin | 1.67 | 1 to 2 | Fall, Winter |
| ~icons_i_moonmelon~ Moonmelon | 2 | 1 to 2 | Summer. Greenhouse only |
## Where seeds come from
- Wild crops, one packet each. They don't grow back.
- [[rosa|Rosa]] and [[traders|Juniper]].
- The Farming Station.
## Livestock
Craft an Animal Crate, catch the wild animal and put it in an Animal Pen. Feed it and it produces on a timer.
| Animal | Eats | Gives | Every | Found in |
| ~anim_chicken_down_idle~ Mutant Chicken | Fiber | 2 to 3 Mutant Egg | 4 minutes | Suburbs |
| ~anim_cow_down_idle~ Two-Headed Cow | Corn | 1 to 2 Two-Headed Milk | 5 minutes | Suburbs |
| ~anim_goat_down_idle~ Radioactive Goat | Fiber | 1 to 2 Glowing Wool | 6 minutes | Forest |
| ~anim_snail_down_idle~ Giant Snail | Berries | 1 to 3 Snail Slime | 4.7 minutes | Coast, swamp |
## Bees
An Apiary makes honey every 2.5 minutes, faster with a farm within 6 tiles, and holds 6. Its blueprint is in hives and Glowshroom Caves.
## Trees and stone
Settlers can run a Tree Farm and a Stone Quarry for you. See [[settlers]].

=== fishing | Fishing | Gear and items | All 60 fish, by biome, and the rod you need.
Stand by water and tap Reel when the bobber dips. Common fish bite about 10 times as often as rare ones, and uncommon about 4 times.
## Rod upgrades
Each needs the one before it.
| Upgrade | Opens | Made at | Cost |
| Glowing Bobber | Forest | Workbench | 4 Glowmoss, 4 Fiber, 1 Wire |
| Reinforced Handle | Coast, city, arctic | Forge | 4 Ironbark, 4 Metal Plate, 2 Wire |
| Acid-Proof Line | Swamp | Chemistry Set | 3 Silkreed Fibre, 6 Bog Slime, 4 Chemicals |
| Mechanical Assist | Drowned Sea | Tech Lab | 3 Servo, 3 Circuit, 4 Sea Steel |
## Every fish
| Fish | Biome | How rare | Gives |
| ~icons_i_fish_bluegill~ Bluegill | Suburbs | Common | Raw Fish |
| ~icons_i_fish_sewer_carp~ Sewer Carp | Suburbs | Common | Raw Fish |
| ~icons_i_fish_mutant_minnow~ Mutant Minnow | Suburbs | Common | Raw Fish |
| ~icons_i_fish_twohead_perch~ Two-Headed Perch | Suburbs | Uncommon | Raw Fish |
| ~icons_i_fish_golden_koi~ Golden Koi | Suburbs | Rare | Raw Fish |
| ~icons_i_fish_glow_minnow~ Glowing Minnow | Forest | Common | Glowfish |
| ~icons_i_fish_rad_salmon~ Rad Salmon | Forest | Common | Rad Salmon Fillet |
| ~icons_i_fish_moss_trout~ Moss Trout | Forest | Common | Raw Fish |
| ~icons_i_fish_glowbass~ Spotted Glowbass | Forest | Uncommon | Raw Fish |
| ~icons_i_fish_ghost_pike~ Ghost Pike | Forest | Rare | Raw Fish |
| ~icons_i_fish_mackerel~ Mackerel | Coast | Common | Raw Fish |
| ~icons_i_fish_sardine~ Sardine | Coast | Common | Raw Fish |
| ~icons_i_fish_flounder~ Flounder | Coast | Common | Raw Fish |
| ~icons_i_fish_sea_bass~ Sea Bass | Coast | Common | Raw Fish |
| ~icons_i_fish_rusty_cod~ Rusty Cod | Coast | Common | Raw Fish |
| ~icons_i_fish_mutant_crab~ Mutant Crab | Coast | Uncommon | Crab Meat |
| ~icons_i_fish_lobster~ Rust Lobster | Coast | Uncommon | Lobster Tail |
| ~icons_i_fish_pufferfish~ Pufferfish | Coast | Uncommon | Puffer Meat |
| ~icons_i_fish_glass_wrasse~ Sea Glass Wrasse | Coast | Uncommon | Raw Fish |
| ~icons_i_fish_barnacle_grouper~ Barnacle Grouper | Coast | Rare | Raw Fish |
| ~icons_i_fish_canal_shad~ Canal Shad | City | Common | Raw Fish |
| ~icons_i_fish_neon_tetra~ Neon Tetra | City | Common | Raw Fish |
| ~icons_i_fish_rusty_bream~ Rusty Bream | City | Common | Raw Fish |
| ~icons_i_fish_fountain_goldfish~ Fountain Goldfish | City | Uncommon | Raw Fish |
| ~icons_i_fish_chrome_carp~ Chrome Carp | City | Rare | Raw Fish |
| ~icons_i_fish_icefish~ Icefish | Arctic | Common | Icefish Fillet |
| ~icons_i_fish_arctic_char~ Arctic Char | Arctic | Common | Raw Fish |
| ~icons_i_fish_frost_cod~ Frost Cod | Arctic | Common | Raw Fish |
| ~icons_i_fish_snow_smelt~ Snow Smelt | Arctic | Uncommon | Raw Fish |
| ~icons_i_fish_glacier_sturgeon~ Glacier Sturgeon | Arctic | Rare | Raw Fish |
| ~icons_i_fish_swamp_eel~ Swamp Eel | Swamp | Common | Eel Fillet |
| ~icons_i_fish_bog_catfish~ Bog Catfish | Swamp | Common | Catfish Fillet |
| ~icons_i_fish_mud_fish~ Mudfish | Swamp | Common | Raw Fish |
| ~icons_i_fish_swamp_gar~ Swamp Gar | Swamp | Common | Raw Fish |
| ~icons_i_fish_bowfin~ Bowfin | Swamp | Common | Raw Fish |
| ~icons_i_fish_bullhead~ Bullhead | Swamp | Common | Raw Fish |
| ~icons_i_fish_slime_loach~ Slime Loach | Swamp | Uncommon | Raw Fish |
| ~icons_i_fish_toxic_pike~ Toxic Pike | Swamp | Uncommon | Raw Fish |
| ~icons_i_fish_lungfish~ Lungfish | Swamp | Uncommon | Raw Fish |
| ~icons_i_fish_threeeye_gar~ Three-Eyed Gar | Swamp | Rare | Raw Fish |
| ~icons_i_fish_bluefin_tuna~ Bluefin Tuna | Drowned Sea | Common | Tuna Steak |
| ~icons_i_fish_mahi_mahi~ Mahi-Mahi | Drowned Sea | Common | Raw Fish |
| ~icons_i_fish_barracuda~ Barracuda | Drowned Sea | Common | Raw Fish |
| ~icons_i_fish_halibut~ Halibut | Drowned Sea | Common | Raw Fish |
| ~icons_i_fish_red_snapper~ Red Snapper | Drowned Sea | Common | Raw Fish |
| ~icons_i_fish_yellowtail~ Yellowtail | Drowned Sea | Common | Raw Fish |
| ~icons_i_fish_flying_fish~ Flying Fish | Drowned Sea | Common | Raw Fish |
| ~icons_i_fish_giant_squid~ Giant Squid | Drowned Sea | Uncommon | Squid Rings |
| ~icons_i_fish_reef_shark~ Reef Shark | Drowned Sea | Uncommon | Shark Steak |
| ~icons_i_fish_swordfish~ Swordfish | Drowned Sea | Uncommon | Raw Fish |
| ~icons_i_fish_blue_marlin~ Blue Marlin | Drowned Sea | Uncommon | Raw Fish |
| ~icons_i_fish_lantern_angler~ Lantern Angler | Drowned Sea | Uncommon | Raw Fish |
| ~icons_i_fish_ocean_sunfish~ Ocean Sunfish | Drowned Sea | Uncommon | Raw Fish |
| ~icons_i_fish_manta_ray~ Manta Ray | Drowned Sea | Uncommon | Raw Fish |
| ~icons_i_fish_moray_eel~ Moray Eel | Drowned Sea | Uncommon | Raw Fish |
| ~icons_i_fish_lionfish~ Lionfish | Drowned Sea | Uncommon | Raw Fish |
| ~icons_i_fish_hammerhead~ Hammerhead | Drowned Sea | Rare | Raw Fish |
| ~icons_i_fish_oarfish~ Oarfish | Drowned Sea | Rare | Raw Fish |
| ~icons_i_fish_coelacanth~ Coelacanth | Drowned Sea | Rare | Raw Fish |
| ~icons_i_fish_orichalcum_koi~ Orichalcum Koi | Drowned Sea | Rare | Raw Fish |
## Fish Log rewards
| Kinds caught | Reward |
| 10 | Little Aquarium |
| 20 | Fisherman's Feast recipe |
| 40 | Fishing hat |
| 60 | Grand Aquarium |

=== village | The village computer | Village life | Six levels that grow your land and unlock buildings.
The Computer Shed is the heart of your village. The square around it is where village buildings go. Upgrading the computer makes the square bigger, allows more houses and unlocks buildings.
| Upgrade | Level | Cost | Square | Houses | Unlocks |
| ~obj_bh_computer_shed~ Computer Shed | 0 | 1 Kathyrn's Computer, 10 Scrap, 10 Wood | 40x40 | 2 | Settler Houses |
| ~icons_ui_up_modem~ Dial-Up Modem | 1 | 3 Bunker Parts, 10 Metal Plate, 30 Scrap, 10 Wire | 65x65 | 5 | - |
| ~icons_ui_up_netcard~ Network Card | 2 | 6 Glowing Capacitor, 12 Ironbark, 15 Metal Plate, 40 Scrap | 90x90 | 8 | Tavern, Bounty Board |
| ~icons_ui_up_mainframe~ Mainframe Core | 3 | 6 Brass Fittings, 10 Ironbark, 20 Metal Plate, 50 Scrap, 12 Sea Steel | 115x115 | 11 | Training Hall, Heal-o-Matic 2.0, Tool Shed |
| ~icons_ui_up_fiber~ Fiber Backbone | 4 | 6 Fiber-Optic Bundle, 60 Scrap, 14 Titanium Scrap, 20 Wire | 140x140 | 14 | Museum, Greenhouse |
| ~icons_ui_up_thermal~ Thermal Mainframe | 5 | 14 Bog Iron, 12 Sea Steel, 6 Thermal Cell, 25 Wire | 165x165 | 17 | Fancy Fountain |
Level 3 needs the shed expanded first: 30 Wood, 8 Metal Plate, 12 Brick. It grows one tile left and one back, so leave room. Villages from very old saves keep their bigger 75x75 start.
## Safe light
Monsters don't spawn inside the village square. Raids still come.
## Power
| Build | Cost | Effect |
| ~sprites_solar~ Solar Panel | 2 Circuit, 4 Metal Plate, 2 Sea Glass | +3 power by day |
| ~sprites_battery_bank~ Battery Bank | 6 Battery, 2 Circuit, 4 Metal Plate | Stores 80 for the night |
| ~sprites_lightning_rod~ Lightning Rod | 2 Circuit, 8 Raw Copper, 6 Metal Plate, 6 Wire | Catches storm bolts within 9 tiles |
Fridges get power first. Lamps and turrets only run at night if there's enough left over for the fridges until morning.
## Outer camps
You can build anywhere in the world. Settlers can live in a camp if it's at least 100 tiles from the village: 2 per camp, 6 across all camps. Raids never hit camps.
## Fast travel
Fix a [[vehicles|radio tower]] and the computer gets a Travel tab. Once you have a pet it gets a Pets tab too.

=== settlers | Settlers | Village life | Up to 17 neighbors. Jobs, friendships, rivalries, weddings.
## Getting settlers
- Build a Settler House inside the village and put a bed in it. One settler per house, up to 17.
- One moves in at dawn, or two if your [[radio|Radio Station]] is on air.
- Everyone has a random look, a quirk and a personality: Grumpy, Sweet, Gossip, Weirdo, Nervous or Joker.
## What they need
- **Food:** one cooked meal at 6 AM and one at 6 PM, from a village pantry.
- **Water:** each Water Pump covers 6 settlers. Otherwise they take Clean Water from storage.
- **Sleep:** a bed. Day shift sleeps 10 PM to 6 AM, night shift 10 AM to 6 PM.
They won't work after missing both meals in a day, or after missing meals two days running.
## Jobs
| Job | Does | Each level | At level 5 becomes |
| ~icons_job_farmer~ Farmer | Plants, tends and harvests. Looks after pens | +5% harvest | Master Grower. 1 harvest in 6 is double |
| ~icons_job_scavenger~ Scavenger | Brings materials home daily | +6% brought home | Salvage Expert. A Metal Plate every day |
| ~icons_job_guard~ Guard | Fights anything that gets in | +6% damage, 3% less taken | Sentinel. Gets back up, every 3 hours |
| ~icons_job_chef~ Chef | Cooks from the Settler Kitchen into your pantries | 5% faster | Head Chef. 1 meal in 5 is double |
| ~icons_job_woodcutter~ Woodcutter | Works a Tree Farm | +5% wood | Lumberjack. 1 tree in 4 is double |
| ~icons_job_miner~ Miner | Works a Stone Quarry, 2 at a time | +5% stone | Quarry Boss. Raw copper 3 times as often |
- Jobs go to level 10. At 5 they stop learning until you promote them, and a promotion is **permanent**.
- Changing jobs starts over at level 1, once every 5 days. You have 30 minutes of game time to undo a mistake.
- Settlers wear armor and carry weapons you leave in a **Gear Locker**. Guards pick first.
- You can pick where a settler puts what they bring in. Talk to them, tap **Storage**, then choose from the list or tap **Point** and tap the chest itself. It works for every job except Guard.
- Only Farmers and Chefs can be sent to a pantry or fridge. If the spot you picked is full, they go back to their usual one.
- A Scavenger makes one trip a day and learns from it. If there's no room for their finds, they hold on to them until you make some.
## Friendship with you
Talk daily, give gifts they like and do their requests. Each heart makes trades with them 8% cheaper. At 3 hearts they leave gifts. At 4, some teach a recipe.
## Friendship with each other
| Bond | Work bonus |
| Married | +10% |
| Best friends in the same job | +10% |
| Friends in the same job | +5% |
| Rivals in the same job | -5% |
Weddings happen at [[festivals]].
## Cozy homes
Furnish a home and its settler works better.
| Home | Bonus |
| Homey | +5% |
| Cozy | +10% |
| Dreamy | +15% |
Lamps and plants count most, then rugs and decor. Three or more pieces of one set adds a bonus.
## If they get hurt
Settlers are only ever knocked out. In a raid they're down until morning, and any other time for 3 hours.

=== buildings | Buildings and stations | Village life | What to build, what it costs and what it does.
Builds go up instantly once you pay. The **Pick Up** tool packs a build into your bag so you can place it again for free. **Remove** gives half back.
Crafting stations, storage and most other small builds can be turned four ways before you place them. Walk-in buildings, floors, rugs and paths can't.
## Crafting stations
Each upgrades from Lv1 to Lv3 for materials.
| Station | Cost | Makes |
| ~obj_st_workbench~ Workbench | 6 Scrap, 8 Wood | Basic tools and weapons, cloth armor, boats, repairs |
| ~obj_st_cooking~ Cooking Station | 4 Scrap, 8 Stone | [[food|Meals]] |
| ~obj_st_forge~ Forge | 3 Metal Plate, 14 Stone | Metal weapons and armor, bricks, upgrades |
| ~obj_st_chemistry~ Chemistry Set | 3 Chemicals, 8 Scrap, 4 Wood | Medkits, grenades, fuel, chems |
| ~obj_st_gunsmith~ Gunsmith Bench | 6 Metal Plate, 2 Wire, 6 Wood | Guns, ammo |
| ~obj_st_techlab~ Tech Lab | 3 Circuit, 8 Metal Plate, 4 Wire | [[rig|Rig modules]], servos, tech |
| ~obj_st_sewing~ Sewing Table | 4 Cloth, 2 Scrap, 8 Wood | Bags, hats, gloves |
| ~obj_st_botshop~ Bot Workshop | 3 Circuit, 10 Metal Plate, 2 Servo, 4 Wire | [[robots|Robot helpers]] |
| ~obj_st_farmstation~ Farming Station | 6 Fiber, 4 Scrap, 12 Wood | Seeds, compost, animal crates |
| ~obj_st_garage~ Garage | 6 Ironbark, 12 Metal Plate, 2 Servo, 4 Wire, 10 Wood | Vehicles and paint |
| ~sprites_lucky_table~ Lucky Table | 50 Battery, 15 Circuit, 40 Metal Plate, 10 Sea Glass, 8 Servo | Rerolls |
## Village buildings
| Building | Cost | What it does |
| ~obj_bh_house~ Settler House (4x4) | 10 Brick, 6 Cloth, 4 Metal Plate, 20 Stone, 40 Wood | A home for one, once it has a bed |
| ~obj_bh_player_home~ Your House | 12 Brick, 10 Cloth, 6 Metal Plate, 24 Stone, 50 Wood | Yours. One only |
| ~obj_st_town_square~ Town Square (8x6) | 10 Stone, 10 Wood | Where [[festivals]] happen |
| ~sprites_rosa_spot~ Rosa's Spot | 5 Wood | Brings Rosa |
| ~obj_bh_tavern~ Tavern | 16 Brick, 6 Metal Plate, 40 Wood | Drinks, rumors and somewhere to go at night |
| ~sprites_bulletin~ Bounty Board | 4 Scrap, 8 Wood | [[quests|Bounties]] |
| ~obj_bh_radio_station~ Radio Station | 4 Circuit, 10 Metal Plate, 8 Wire, 10 Wood | Music and more newcomers. See [[radio]] |
| ~obj_bh_barracks~ Training Hall | 12 Brick, 8 Metal Plate, 24 Wood | Better guards |
| ~obj_bh_clinic~ Heal-o-Matic 2.0 | 6 Battery, 6 Circuit, 14 Metal Plate, 3 Servo, 6 Wire | Full heal. 30 minutes pass |
| ~obj_bh_toolshed~ Tool Shed | 5 Metal Plate, 12 Scrap, 18 Wood | Scavengers bring 50% more |
| ~obj_bh_museum~ Museum | 16 Brick, 6 Sea Glass, 30 Stone, 20 Wood | Shows your [[collectibles|relics]] |
| ~obj_bh_greenhouse~ Greenhouse | 10 Metal Plate, 12 Sea Glass, 12 Wood | 9 plots at double speed |
| ~sprites_barbotron~ Barb-o-tron 3000 | 6 Battery, 4 Circuit, 4 Cloth, 10 Metal Plate, 6 Wire | [[looks|Hair, beards and makeup]] |
| ~obj_bh_trading_post~ Trading Post | 15 Battery, 20 Brick, 10 Cloth, 12 Metal Plate, 40 Wood | [[traders|Traders]] |
| ~sprites_teleporter~ Teleporter | 15 Battery, 10 Circuit, 20 Metal Plate, 4 Sea Glass, 10 Wire | Where Teleport Charges land you |
| ~sprites_fountain~ Fancy Fountain | 16 Brick, 4 Metal Plate, 4 Sea Glass, 40 Stone | Looks nice. Needs its blueprint |
## Town Square upgrades
Tap the sign on the square to add these, in order. They never get in the way of the festival stands.
| Upgrade | Cost | What it adds |
| ~sprites_ts_bench~ Benches and flowers | 4 Metal Plate, 10 Stone, 20 Wood | Four park benches and two planters. Settlers come and sit |
| ~sprites_ts_fountain~ Fountain | 10 Brick, 6 Metal Plate, 30 Stone | A stone fountain in the middle |
## For your settlers
| Building | Cost | What it does |
| ~sprites_settler_kitchen~ Settler Kitchen | 6 Brick, 1 Circuit, 3 Raw Copper, 6 Metal Plate, 10 Stone | Where a Chef works |
| ~obj_st_tree_farm~ Tree Farm (6x6) | 12 Fiber, 6 Stone, 30 Wood | Where Woodcutters work |
| ~obj_st_quarry~ Stone Quarry (6x6) | 6 Fiber, 6 Metal Plate, 16 Stone, 24 Wood | Where Miners work |
| ~sprites_salvage_station~ Salvage Station | 8 Metal Plate, 20 Scrap, 3 Wire, 12 Wood | Scavengers unload here at 6 PM |
## Styling
Every building has a small placard over its door. Tap it to change the style, floor and walls. The six styles are Strawberry, Pastel Princess, Gothic, Creepy, Western and Hauler's. Each comes from that set's [[traders|trader]].
## More to build
| Build | Cost | What it does |
| ~obj_bh_kath_house~ Kathyrn's Cottage | 14 Brick, 12 Cloth, 8 Metal Plate, 30 Stone, 70 Wood | Home for Kathyrn |
| ~obj_bh_hank_garage~ Hank's Garage-House | 24 Brick, 40 Metal Plate, 20 Stone, 50 Wood | Home for Hank |
| ~obj_bh_rosa_home~ Rosa's Shop-Home | 12 Battery, 30 Brick, 20 Cloth, 10 Metal Plate, 60 Wood | Home and shop for Rosa |
| ~obj_bh_mort_shack~ Mort's Foil Shack | 12 Metal Plate, 60 Scrap, 16 Wire, 40 Wood | Home for Mort |
| ~obj_bh_kevin_closet~ Kevin's Charging Closet | 12 Battery, 8 Circuit, 40 Metal Plate, 10 Wire, 30 Wood | Home for Kevin |
| ~obj_bh_shed_small~ Small Shed | 2 Metal Plate, 5 Scrap, 15 Wood | Empty room, 2x2 inside |
| ~obj_bh_shed_medium~ Shed | 4 Metal Plate, 15 Scrap, 20 Wood | Empty room, 3x3 inside. Blueprint from Rosa |
| ~obj_bh_shed_large~ Big Shed | 2 Bunker Parts, 2 Metal Plate, 15 Scrap, 30 Wood | Empty room, 4x4 inside. Blueprint from Rosa |
| ~sprites_zipline~ Zipline Post | 6 Fiber, 4 Metal Plate, 8 Wire, 10 Wood | Tap to zip to the nearest other post. Found blueprint |
| ~sprites_hottub~ Hot Tub | 10 Metal Plate, 10 Scrap, 6 Stone, 4 Clean Water | Heals 3 a second and warms you. Found blueprint |
| ~sprites_sauna~ Barrel Sauna | 6 Metal Plate, 10 Stone, 30 Wood | Heals and warms you. Blueprint from Rosa |
| ~sprites_library~ Junk Library | 6 Cloth, 4 Plastic, 10 Scrap, 30 Wood | Settlers learn faster. Blueprint from Rosa |
| ~sprites_drivein~ Drive-In Screen | 3 Circuit, 10 Cloth, 12 Metal Plate, 6 Wire, 24 Wood | Movie nights. Blueprint from Rosa |
| ~sprites_market_stall~ Market Stall | 8 Cloth, 6 Scrap, 20 Wood | Sells what you leave on it. Blueprint from Rosa |
| ~sprites_pf_trampoline~ Trampoline | 8 Cloth, 8 Metal Plate, 6 Scrap | Bounce. Blueprint from Rosa |
| ~sprites_smokehouse~ Smokehouse | 4 Scrap, 8 Stone, 20 Wood | Smokes meat and fish. Blueprint from Rosa |
| ~sprites_composter~ Composter | 4 Fiber, 12 Wood | Rot into compost. Blueprint from Rosa |
| ~sprites_rain_tower~ Rain Barrel Tower | 4 Metal Plate, 6 Plastic, 14 Wood | A lot of rain water. Blueprint from Rosa |
| ~sprites_apiary~ Apiary | 4 Cloth, 6 Fiber, 4 Scrap, 16 Wood | Honey. Found blueprint |
| ~sprites_water_filter~ Water Filter | 4 Fiber, 2 Plastic, 2 Scrap, 6 Stone, 8 Wood | Cleans Murky Water |
| ~sprites_water_pump~ Water Pump | 6 Scrap, 8 Stone, 4 Wood | Free water. Blueprint from Rosa |
| ~sprites_barrel~ Rain Barrel | 2 Plastic, 2 Scrap, 6 Wood | Catches rain |
| ~terrain_b_farm~ Farm Plot | 2 Fiber, 2 Wood | Grows one crop |
| ~sprites_pen~ Animal Pen | 6 Fiber, 12 Wood | Holds one animal |
| ~obj_pond_icon~ Pond | 4 Stone, 2 Clean Water | Fish in it |
| ~sprites_campfire~ Campfire | 3 Stone, 5 Wood | Light and warmth. Monsters stay away |
| ~sprites_torch_stand~ Torch Stand | 1 Cloth, 2 Scrap, 4 Wood | Light. No power needed |
| ~sprites_lamp~ Lamp | 1 Metal Plate, 1 Sea Glass, 2 Wire | Light. Needs power |
| ~terrain_b_road~ Road | 2 Stone | Faster walking and driving |
=== bed | Beds and sleeping | Village life | Skipping the night, naps and respawn points.
Any bed works for sleeping and as a respawn point. A plain Bed costs 3 Cloth and 6 Wood.
- You can't sleep in the village during a raid. If one is due tonight, you can sleep until it starts at 9 PM.
- Away from the village you can sleep through a raid. It plays out without you.
- A **Sleeping Bag** (4 Cloth, 4 Fiber) works anywhere but doesn't set your respawn point.
- Naps heal you and cost 15 water.
- Tap while the sky rolls by to skip ahead.
## Morning recap
Be in your village or at one of your camps at dawn and you get a card with yesterday's numbers: monsters beaten, loot bagged, batteries, fish, levels and knockouts. [[debra|D.E.B.R.A.]] adds a review. Tap the card to close it.

=== storage | Storage | Village life | Chests, pantries, fridges and a pocket dimension.
Crafting reaches into nearby chests. **Sort into storage** sends each item to a nearby chest that already holds some.
You, your settlers and your pets can walk over chests. Monsters can't. Pantries and fridges still block the way.
| Storage | Slots | Cost | Notes |
| ~sprites_chest~ Storage Chest | 8 | 2 Scrap, 8 Wood |  |
| ~sprites_chest16~ Reinforced Crate | 16 | 4 Raw Copper, 6 Metal Plate, 12 Wood |  |
| ~sprites_chest32~ Steel Locker | 32 | 3 Circuit, 14 Metal Plate, 6 Titanium Scrap |  |
| ~sprites_chest64~ Vault Safe | 64 | 6 Circuit, 6 Cryonite, 24 Metal Plate, 8 Sunsteel |  |
| Linked Chest | 16 | 4 Circuit, 6 Metal Plate, 2 Sun Shard | All share one store. Opens after Crusher Unit 9 |
| ~sprites_pocket_chest~ Pocket Chest | Endless | 25 Battery, 16 Circuit, 30 Metal Plate, 6 Orichalcum, 6 Sea Glass, 8 Titanium Scrap | All share one store. Food never spoils |
| ~sprites_pantry4~ Crate Pantry | 4 | 4 Fiber, 8 Wood | Food only |
| ~sprites_pantry8~ Pantry Cupboard | 8 | 2 Cloth, 4 Ironbark, 4 Scrap, 16 Wood | Food only |
| ~sprites_pantry16~ Big Pantry | 16 | 4 Cloth, 3 Raw Copper, 6 Metal Plate, 24 Wood | Food only |
| ~sprites_fridge_mini~ Mini Fridge | 4 | 2 Bunker Parts, 1 Circuit, 3 Raw Copper, 4 Metal Plate | Keeps food fresh with power |
| ~sprites_pantry_fridge~ Fridge Pantry | 16 | 2 Bunker Parts, 2 Circuit, 4 Raw Copper, 10 Metal Plate, 2 Plastic | Keeps food fresh with power. Opens after your first Mini Fridge |
| ~sprites_pantry32~ Cold Store | 32 | 4 Battery, 3 Circuit, 4 Cryonite, 16 Metal Plate | Keeps food fresh with power |
| ~sprites_gear_locker~ Gear Locker | - | 4 Metal Plate, 6 Scrap, 10 Wood | Gear for settlers |
| ~sprites_recycler~ Recycler | - | 1 Circuit, 6 Metal Plate, 10 Scrap, 4 Wire | 5 trash into 1 scrap, 10 hours |
| ~sprites_zoombo_dropoff~ Zoombo Drop-off | 16 | 6 Metal Plate, 2 Plastic, 10 Scrap, 2 Wire | Where a Zoombo leaves loot |
## Loot bags
Kills drop a bag. Drops within 10 tiles merge into one, and a bag lasts 16 in-game hours.

=== furniture | Furniture sets | Village life | Trader sets, zone pieces and what they do for you.
Furniture turns four ways. Lamps glow at night, and any bed works.
## Trader sets
Each trader brings 2 pieces you don't have. Learn all seven for a [[trophies|trophy]].
| Set | Trader | Pieces |
| Strawberry Cottage | Juniper | Strawberry Bed, Gingham Chair, Shortcake Table, Strawberry Lamp, Berry Cupboard, Gingham Rug, Strawberry Basket |
| Pastel Princess | Sal 'No Refunds' | Canopy Bed, Heart Chair, Tea Party Table, Fringe Lamp, Princess Armoire, Heart Rug, Heart Vanity |
| Gothic | Old Man Gears | Gothic Bed, Cathedral Chair, Candlelit Table, Candelabra, Cathedral Armoire, Damask Rug, Rose Mirror |
| Creepy | Two-Bag Tina | Coffin Bed, Bone Chair, Seance Table, Jack-o'-Lantern Lamp, Coffin Closet, Cobweb Rug, Specimen Shelf |
| Western | Dusty Pete | Wagon Wheel Bed, Ladderback Chair, Poker Table, Hitching Post Lantern, Saloon Armoire, Cowhide Rug, Saloon Piano |
| Hauler's | Marla the Mule | Pallet Bed, Crate Chair, Cable Spool Table, Storm Lantern, Cargo Locker, Rope Rug, Hand Truck |
## Zone furniture
Any hostile kill in a biome has a 1 in 500 chance to teach you one of its three pieces. Each gives a small bonus while it stands in your village. Duplicates don't stack.
| Piece | Biome | Bonus |
| ~sprites_bz_porch_swing~ Porch Swing | Suburbs | 3% slower hunger |
| ~sprites_bz_mailbox~ Mailbox Planter | Suburbs | +3% crop yield |
| ~sprites_bz_grill~ Backyard Grill | Suburbs | +5% from meals |
| ~sprites_bz_stump_stool~ Glowstump Stool | Forest | +3% gathering speed |
| ~sprites_bz_shroom_table~ Glowcap Table | Forest | +10% meal buff time |
| ~sprites_bz_firefly_jar~ Firefly Jar | Forest | +1% crit |
| ~sprites_bz_boat_shelf~ Rowboat Shelf | Coast | +1% double drops |
| ~sprites_bz_buoy_lamp~ Buoy Lamp | Coast | 2% chance not to use ammo |
| ~sprites_bz_shell_chair~ Clamshell Chair | Coast | +5 max health |
| ~sprites_bz_traffic_light~ Traffic Light | City | +3% gun, bow and tech damage |
| ~sprites_bz_bus_bench~ Bus Stop Bench | City | +2% move speed |
| ~sprites_bz_water_cooler~ Water Cooler | City | 5% slower thirst |
| ~sprites_bz_ice_throne~ Ice Throne | Arctic | +2% damage |
| ~sprites_bz_snowman~ Snowman | Arctic | +5 max health |
| ~sprites_bz_aurora_lamp~ Aurora Crystal | Arctic | +1% crit |
| ~sprites_bz_lily_table~ Lily Pad Table | Swamp | +3% crop yield |
| ~sprites_bz_wisp_lantern~ Wisp Lantern | Swamp | +5% grenade damage |
| ~sprites_bz_gator_chair~ Gator Jaw Chair | Swamp | +2% damage |
| ~sprites_bz_cactus_lamp~ Fairy-Light Cactus | Desert | 5% slower thirst |
| ~sprites_bz_sandstone_bench~ Sandstone Bench | Desert | 3% slower hunger |
| ~sprites_bz_urns~ Painted Urns | Desert | +1% double drops |
## Metal sets
Seven sets, one for each biome material past copper. Each has a bed, chair, table, lamp, wardrobe, rug and one special piece.
| Material | Special piece |
| Ironbark | Glowfern Planter |
| Sea Steel | Ship's Wheel Clock |
| Titanium | Hi-Fi Speaker |
| Cryonite | Ice Sculpture |
| Bog Iron | Swamp Terrarium |
| Sunsteel | Sundial |
| Orichalcum | Orichalcum Globe |
## More furniture
- [[mini-biomes|Mini-biomes]] teach 40 pieces, one each.
- [[festivals|Festivals]] have their own.
- Basic pieces come in Classic, Painted and Scrap-built. Restyling is free.

=== robots | Robot helpers | Village life | Reprogrammed robots that guard, fix, farm and tidy.
Build these at the Bot Workshop. You can name them. A robot that breaks reboots at dawn.
| Robot | What it does | Health | Cost |
| ~anim_mower_down_idle~ Lawnmower Guard | Patrols and shreds monsters. Your first one, from Hank's quest | 80 | 2 Battery, 6 Metal Plate, 10 Scrap, 2 Servo |
| ~anim_repair_down_idle~ Repair Drone | Flies around fixing walls, gates and turrets | 50 | 3 Battery, 2 Circuit, 2 Servo, 4 Wire |
| ~anim_farmbot_down_idle~ Farm Bot | Waters and harvests village crops | 60 | 2 Battery, 4 Metal Plate, 2 Servo, 8 Wood |
| ~anim_zoombot_down_idle~ Zoombo | A tamed vacuum. Collects loot bags and takes them to its Drop-off | 40 | 2 Battery, 1 Circuit, 3 Plastic, 6 Scrap, 1 Servo |
You can run 4 at once.
## Plating
| Plating | Health | Cost |
| Bare | Normal | Free |
| ~icons_plating_1~ Scrap Plating | 1.6 times | 2 Metal Plate, 12 Scrap |
| ~icons_plating_2~ Iron Plating | 2.3 times | 1 Bunker Parts, 8 Metal Plate |
| ~icons_plating_3~ Steel Plating | 3.2 times | 3 Bunker Parts, 14 Metal Plate, 1 Servo |
## Weapons
| Weapon | Hit | Seconds | Range | Cost |
| ~icons_bw_blades~ Spinning Blades | 9 | 0.8 | 1.3 tiles | Free |
| ~icons_bw_nailgun~ Nail Gun | 6 | 0.6 | 4.5 tiles | 3 Metal Plate, 6 Scrap, 2 Wire |
| ~icons_bw_taser~ Taser Prongs | 5 | 1.0 | 2.5 tiles | 2 Battery, 2 Circuit, 2 Wire |
The Taser Prongs also stun. Reaching 2 hearts with [[kevin|Kevin]] gives every robot 25% more health.

=== raids | Raids and defense | Village life | Night attacks, walls, turrets and the Blood Moon.
Every few nights something attacks the village. You get a warning at 6 PM, or 5 PM with a Hand-Crank Radio. It starts at 9 PM.
## What to expect
| Raid | Who comes |
| First | 3 Zoombos |
| Second | 3 Shamblers, 2 Axe Shamblers, 1 Bloated Brute |
| Third | Two waves of Zoombos and Sprinkler Bots |
| Fourth on | 2 to 4 waves of 3 to 8, from the biome you're up to and the next one |
Raiders come from any side. They only damage **walls, gates and turrets**.
When the alarm goes, your guards run to the side the raid is coming from and hold there. Everyone else runs home. Most raiders carry torches, or red lamps if they're robots, so you can spot them in the dark.
Survive and you also get what they left behind: 10 Scrap, 2 Circuit and 1 Servo from robots, or 5 Cloth, 3 Chemicals and 3 Raw Meat from mutants.
## Walls and gates
| Build | Health | Cost |
| ~obj_junkwall~ Junk Wall | 80 | 3 Scrap |
| ~obj_woodwall~ Wood Wall | 140 | 4 Wood |
| ~sprites_brickwall~ Brick Wall | 240 | 4 Brick |
| ~sprites_metalwall~ Metal Wall | 400 | 4 Metal Plate, 2 Scrap |
| ~sprites_gate~ Wood Gate | 180 | 1 Metal Plate, 10 Wood |
| ~sprites_metalgate~ Metal Gate | 380 | 6 Metal Plate, 2 Wire |
Repairing one costs just 1 of its main material.
## Turrets and traps
| Build | What it does | Cost |
| ~sprites_turret_gun~ Gun Turret | Range 6, 7 damage | 2 Circuit, 6 Metal Plate, 3 Wire |
| ~sprites_turret_zap~ Zapper Turret | Range 5, 9 damage, chains to 3 | 3 Battery, 4 Circuit, 6 Metal Plate |
| ~sprites_turret_flame~ Flamethrower Turret | Range 3, burns an area | 6 Chemicals, 8 Metal Plate, 2 Wire |
| ~sprites_trebuchet~ Trash Trebuchet | Range 11, 30 damage, fires over walls | 8 Metal Plate, 12 Scrap, 4 Wire, 24 Wood |
| ~sprites_searchlight~ Searchlight | Slows enemies in its beam | 3 Circuit, 10 Metal Plate, 2 Sea Glass, 6 Wire |
| ~sprites_watchtower~ Watchtower | Shows where raids come from, +2 turret range nearby | 6 Stone, 16 Wood |
| ~sprites_spikes~ Spike Trap | Hurts what stands on it | 6 Scrap, 4 Wood |
| ~sprites_beartrap~ Bear Trap | Holds one monster, rearms | 2 Metal Plate, 4 Scrap |
| ~sprites_tripbomb~ Tripwire Bomb | One blast | 2 Chemicals, 3 Scrap, 1 Wire |
## Blood Moon
This starts after the ending. The first rises 14 days later, then one comes every 14 days.
- Five waves, 30 seconds apart, each from a new side. Every enemy is an elite: more health, more damage, bigger and red.
- The last wave brings the **Blood Moon Behemoth**: 1,400 health, 42 damage.
- **Win:** 120 Battery, 6 Chemicals, 6 Circuit, 4 Titanium Scrap, 2 Orichalcum and a legendary piece of gear.

=== radio | Radio Station | Village life | Music, strangers on shortwave, and phone calls with Mort.
Build one in the village and use the console inside. While it's on air, two newcomers can arrive each dawn instead of one.
| Tab | What it does |
| Music | Pick what the village hears |
| Shortwave | Five transmissions a day from strangers. Some mark a place on your map |
| Call-in | Ring Mort for a theory or Kevin for gossip |
## Unlocking songs
- Every boss has a theme song. Beat the boss and its song joins the list.
- [[festivals|Festival]] songs are on CD at the treat stand, 5 tickets each.

=== vehicles | Vehicles and travel | World | From a bicycle to a ship, plus towers and teleporting.
Land vehicles come from the Garage. The Garage costs 6 Ironbark, 12 Metal Plate, 2 Servo, 4 Wire, 10 Wood.
| Vehicle | Speed | Fuel | Cost |
| ~sprites_bike~ Bicycle | 1.45 times walking | None | 4 Ironbark, 4 Metal Plate, 12 Scrap, 2 Wire |
| ~sprites_motorbike~ Motorbike | 2 times walking | 1 can every 90 tiles | 2 Circuit, 2 Fuel Can, 14 Metal Plate, 3 Servo, 5 Titanium Scrap, 6 Wire |
| ~sprites_buggy~ Buggy | 2.3 times walking | 1 can every 120 tiles | [[quests|Hank's masterpiece]] |
| ~sprites_raft~ Raft | Open water | None | 10 Fiber, 1 Blight Antler, 20 Wood |
| ~sprites_ship~ Large Ship | Deep water | None | 12 Cloth, 40 Metal Plate, 12 Sea Steel, 1 Excavator Turbine, 40 Wood |
- The Buggy rams small monsters and has an 8-slot trunk.
- The Garage can tune any land vehicle: 12% faster, then 25%.
- Gathering or attacking gets you off a land vehicle by itself. Tap an enemy and you ride up to it first.
- You can't fight or gather from the Raft or the Large Ship. Get to land. Fishing from the Raft is fine.
- Roads speed up walking a little and driving a lot.
- You can name your vehicles. There are 12 paints, and each costs 1 Rare Dye except the factory one.
## Radio towers
Clear the robots guarding a tower, then fix it with 2 Circuit, 6 Metal Plate, 4 Wire. It becomes a fast travel point. You can rename towers. If you can't find them, look for **Radio Tower Maps**.
## Teleporter
Build one from [[rosa|Rosa's]] blueprint. A Teleport Charge (4 Battery, 2 Circuit, 1 Sea Glass) takes you home from anywhere, dungeons included, and you keep your loot.
## Grapple Hook
Pulls you up to 9 tiles, across water and gaps. It also drags loot bags to you. Its blueprint is in mines, ice caves and canneries.
## Zone maps
Made at the Workbench. Each marks one biome on your map, and takes 3 of the previous biome's material plus 2 Cloth and 2 Fiber.

=== economy | Batteries and prices | Village life | Earning money and what's worth spending it on.
Batteries are the only currency. They don't take a bag slot, but they also power tech weapons, robots and some recipes, so every shot costs you.
## Earning
| Source | Roughly |
| Main quests | 7 for the first up to 78 near the end |
| Bounty Board | 6 to 30 a job |
| Settler requests | 4 to 9 for items, 10 to 20 for home wishes |
| Bonus bosses | 25 to 40 a win |
| Blood Moon | 120 |
| Selling to Rosa | Slow and steady |
Mid-game income is around 25 to 35 a day, plus quests.
## What Rosa pays
| You give | You get |
| ~icons_i_hydra_claw~ 1 Hydra Claw | 15 |
| ~icons_i_wyrm_plate~ 1 Wyrm Plate | 15 |
| ~icons_i_circuit~ 1 Circuit | 2 |
| ~icons_i_heartwood~ 1 Heartwood | 2 |
| ~icons_i_chem~ 2 Chemicals | 1 |
| ~icons_i_glowmoss~ 2 Glowmoss | 1 |
| ~icons_i_metal~ 2 Metal Plate | 1 |
| ~icons_i_cloth~ 3 Cloth | 1 |
| ~icons_i_raw_fish~ 3 Raw Fish | 1 |
| ~icons_i_wire~ 3 Wire | 1 |
| ~icons_i_beet~ 4 Beet | 1 |
| ~icons_i_carrot~ 4 Carrot | 1 |
| ~icons_i_corn~ 4 Corn | 1 |
| ~icons_i_tomato~ 4 Tomato | 1 |
| ~icons_i_berries~ 5 Berries | 1 |
| ~icons_i_scrap~ 5 Scrap | 1 |
| ~icons_i_fiber~ 6 Fiber | 1 |
| ~icons_i_rice~ 6 Rice | 1 |
| ~icons_i_stone~ 6 Stone | 1 |
| ~icons_i_wheat~ 6 Wheat | 1 |
| ~icons_i_wood~ 6 Wood | 1 |
| ~icons_i_rot~ 10 Rot | 1 |
## Paying less
- Friendship with Rosa: up to 15% off.
- Rosa's Trade network quest: 10% off with traders.
- A **Market Stall** sells about half of each pile you leave in it, every dawn.

=== pets | Pets | Collecting | 19 to find, one to follow you, all of them good.
Strays turn up in the suburbs, forest, coast and city, never near your village. Feed one, name it, and it walks home by itself.
## Finding them
- The first stray shows up early. After that there's a 50/50 chance every 2 days, always a breed you don't have.
- Dogs want Raw Meat and cats want Raw Fish. The Robo-Cat wants a battery.
- Not carrying food? Tap the stray anyway. It waits, and it goes on your tracker.
## All 19
| Pet | Kind | Favorite places | About |
| ~anim_pet_dog_down_idle~ Mutt | Dog | Suburbs, Forest | A scruffy bit of everything. Loyal to a fault and nose-first into every trash heap. |
| ~anim_pet_dog_beagle_down_idle~ Beagle | Dog | Forest, Suburbs | A nose on legs. Follows a smell for miles and howls when it finds it. |
| ~anim_pet_dog_corgi_down_idle~ Corgi | Dog | Suburbs, City | Short legs, big opinions. Herds chickens, settlers and you. |
| ~anim_pet_dog_dalmatian_down_idle~ Dalmatian | Dog | City, Suburbs | An old firehouse dog. Still runs toward smoke, which is mostly a problem now. |
| ~anim_pet_dog_doodle_down_idle~ Goldendoodle | Dog | Suburbs, City | A curly apricot cloud that sheds nothing and forgives everything. |
| ~anim_pet_dog_golden_down_idle~ Golden Retriever | Dog | Suburbs, Forest | Sunny, fluffy and sure that everyone is its best friend. Even the raiders. |
| ~anim_pet_dog_husky_down_idle~ Husky | Dog | Forest, Coast | Built for snow and loud about everything. Sings along when the wind howls. |
| ~anim_pet_dog_lab_down_idle~ Black Lab | Dog | Suburbs, Coast | Loves water, loves people, loves anything that might be food. Usually all three at once. |
| ~anim_pet_dog_shepherd_down_idle~ German Shepherd | Dog | City, Forest | Sharp, steady and always on watch. A police dog once, by the look of the collar. |
| ~anim_pet_dog_twohead_down_idle~ Two-Headed Dog | Mutant | Forest | A forest mutant: two heads, one belly, double the appetite. They argue over who gets petted first. |
| ~anim_pet_cat_down_idle~ Grey Tabby | Cat | Suburbs, City | A classic stripy alley cat. Knows every rooftop in town. |
| ~anim_pet_cat_black_down_idle~ Black Cat | Cat | City, Forest | Silent, sleek and lucky, for whoever it decides to keep. |
| ~anim_pet_cat_calico_down_idle~ Calico | Cat | Suburbs, Coast | A patchwork of orange, black and white, with a temper to match. |
| ~anim_pet_cat_mainecoon_down_idle~ Maine Coon | Cat | Forest, Coast | Huge, fluffy and gentle, with ear tufts made for cold sea winds. |
| ~anim_pet_cat_orange_down_idle~ Orange Tabby | Cat | Suburbs, Coast | Shares one brain cell with every other orange cat, and uses it well. |
| ~anim_pet_cat_robo_down_idle~ Robo-Cat | Mutant | City | A city mutant: half cat, half pre-war appliance. Purrs at sixty hertz and eats batteries. |
| ~anim_pet_cat_siamese_down_idle~ Siamese | Cat | City, Coast | Blue eyes and a loud voice. Tells you about its day whether you ask or not. |
| ~anim_pet_cat_sphynx_down_idle~ Sphynx | Cat | City, Suburbs | No fur, all warmth. Always after a sunny spot or your lap. |
| ~anim_pet_cat_tuxedo_down_idle~ Tuxedo | Cat | City, Suburbs | Dressed for a party that ended years ago. Still very formal about dinner. |
## Life with pets
- One follows you at a time. Hold on a pet for its menu.
- Followers dig up or bring back small finds, and warn you when a monster is within 6 tiles.
- Petting heals you 10, once a day.
- Feeding is optional. More hearts means better finds, sooner. A meal is +1 heart a day and a treat is +0.5, twice a day.
- The rest roam the village, nap, play and follow settlers around.
## Pet furniture
| How you get it | Pieces |
| Craftable once you have a pet | Food Bowl, Water Bowl, Ball on a String, Tennis Ball Bucket |
| Traders | Scratching Post, Fluffy Dog Bed, Cat Tower, Squeaky Toy Pile, Box Fort |
| Dungeon chests | Doghouse, Tire Jump, Laser Pointer Bot |
Food goes in a bowl, up to 10 servings. The laser bot is solar, so it only works in daylight.

=== looks | Hair, hats and outfits | Collecting | Looking good at the end of the world.
You pick skin, hair and eyes when you start. Your hair, beard and makeup can change later at the **Barb-o-tron 3000**. Skin and eyes can't.
## Hats
Wardrobe hats are only for looks and turn up in loot, always one you don't own. There are 60:
| Hat |
| ~sprites_hat_fishing~ Angler's Bucket Hat |
| ~sprites_hat_antenna~ Antenna Headband |
| ~sprites_hat_aviator~ Aviator Cap |
| ~sprites_hat_cap~ Ball Cap |
| ~sprites_hat_bandana~ Bandana |
| ~sprites_hat_beanie~ Beanie |
| ~sprites_hat_beret~ Beret |
| ~sprites_hat_bike~ Bike Helmet |
| ~sprites_hat_cake~ Birthday Cake |
| ~sprites_hat_bowler~ Bowler Hat |
| ~sprites_hat_goggles~ Brass Goggles |
| ~sprites_hat_bucket~ Bucket Hat |
| ~sprites_hat_bunny_ears~ Bunny Ears |
| ~sprites_hat_captain~ Captain's Hat |
| ~sprites_hat_cat_ears~ Cat Ears |
| ~sprites_hat_chef~ Chef's Hat |
| ~sprites_hat_colander~ Colander Helmet |
| ~sprites_hat_conical~ Conical Straw Hat |
| ~sprites_hat_coonskin~ Coonskin Cap |
| ~sprites_hat_cowboy~ Cowboy Hat |
| ~sprites_hat_hood~ Cozy Hood |
| ~sprites_hat_crab~ Crab Hat |
| ~sprites_hat_crane_cap~ Crane Operator's Cap |
| ~sprites_hat_deerstalker~ Deerstalker |
| ~sprites_hat_fedora~ Fedora |
| ~sprites_hat_fez~ Fez |
| ~sprites_hat_flower_crown~ Flower Crown |
| ~sprites_hat_frog~ Frog Hat |
| ~sprites_hat_grad_cap~ Graduation Cap |
| ~sprites_hat_head_wrap~ Head Wrap |
| ~sprites_hat_headlamp~ Headlamp |
| ~sprites_hat_hen~ Hen Hat |
| ~sprites_hat_jester~ Jester Hat |
| ~sprites_hat_crown~ Junk Crown |
| ~sprites_hat_knight~ Knight's Helm |
| ~sprites_hat_lampshade~ Lampshade |
| ~sprites_hat_mall_cop~ Mall Cop Cap |
| ~sprites_hat_mohawk~ Mohawk Wig |
| ~sprites_hat_newsboy~ Newsboy Cap |
| ~sprites_hat_paper_bag~ Paper Bag |
| ~sprites_hat_party~ Party Hat |
| ~sprites_hat_tricorn~ Pirate Tricorn |
| ~sprites_hat_pith~ Pith Helmet |
| ~sprites_hat_pumpkin~ Pumpkin Head |
| ~sprites_hat_sailor~ Sailor Cap |
| ~sprites_hat_santa~ Santa Hat |
| ~sprites_hat_pot~ Saucepan |
| ~sprites_hat_tiara~ Scrap Tiara |
| ~sprites_hat_shark~ Shark Hood |
| ~sprites_hat_sombrero~ Sombrero |
| ~sprites_hat_bubble~ Space Bubble |
| ~sprites_hat_straw~ Straw Hat |
| ~sprites_hat_sun_visor~ Sun Visor |
| ~sprites_hat_foil~ Tinfoil Hat |
| ~sprites_hat_tire~ Tire Hat |
| ~sprites_hat_toadstool~ Toadstool Cap |
| ~sprites_hat_cone~ Traffic Cone |
| ~sprites_hat_ushanka~ Trapper Hat |
| ~sprites_hat_wizard~ Wizard Hat |
| ~sprites_hat_wyrm_fins~ Wyrm Fin Band |
## Outfits
Outfits go over your armor, and the armor still counts. Most come from **Velvet Vi** at the [[traders|Trading Post]]. She brings four you don't own.
Eight are hidden instead, one in each biome. Any kill or chest there has a 1 in 10,000 chance.
| Outfit | How to get it |
| ~of_of_astronaut~ Astronaut Suit | Velvet Vi, 83 batteries |
| ~of_of_banana~ Banana Costume | Velvet Vi, 60 batteries |
| ~of_of_bear~ Bear Costume | Hidden in the Forest |
| ~of_of_ghost~ Bedsheet Ghost | Velvet Vi, 53 batteries |
| ~of_of_beekeeper~ Beekeeper Suit | Velvet Vi, 60 batteries |
| ~of_of_bunny~ Bunny Costume | Hidden in the Arctic |
| ~of_of_cat~ Cat Costume | Velvet Vi, 75 batteries |
| ~of_of_chef~ Chef Whites | Velvet Vi, 53 batteries |
| ~of_of_clown~ Clown Suit | Velvet Vi, 68 batteries |
| ~of_of_pajamas~ Comfy Pajamas | Hidden in the Suburbs |
| ~of_of_cowboy~ Cowboy Duds | Velvet Vi, 68 batteries |
| ~of_of_dino~ Dino Costume | Velvet Vi, 75 batteries |
| ~of_of_tux~ Fancy Tux | Velvet Vi, 83 batteries |
| ~of_of_overalls~ Farmer Overalls | Velvet Vi, 53 batteries |
| ~of_of_firefighter~ Firefighter Gear | Velvet Vi, 68 batteries |
| ~of_of_frog~ Frog Costume | Hidden in the Swamp |
| ~of_of_hawaiian~ Hawaiian Shirt | Velvet Vi, 53 batteries |
| ~of_of_scrubs~ Hospital Scrubs | Velvet Vi, 53 batteries |
| ~of_of_hula~ Hula Outfit | Hidden in the Drowned Sea |
| ~of_of_gown_blue~ Midnight Gown | Velvet Vi, 90 batteries |
| ~of_of_mummy~ Mummy Wraps | Hidden in the Desert |
| ~of_of_ninja~ Ninja Garb | Velvet Vi, 68 batteries |
| ~of_of_princess~ Pink Princess Dress | Velvet Vi, 90 batteries |
| ~of_of_pirate~ Pirate Outfit | Hidden on the Coast |
| ~of_of_robot~ Robot Costume | Velvet Vi, 75 batteries |
| ~of_of_scarecrow~ Scarecrow Getup | Velvet Vi, 53 batteries |
| ~of_of_skeleton~ Skeleton Suit | Velvet Vi, 60 batteries |
| ~of_of_hero~ Super Hero | Hidden in the City |
| ~of_of_tracksuit~ Tracksuit | Velvet Vi, 53 batteries |
| ~of_of_vampire~ Vampire Cloak | Velvet Vi, 83 batteries |
| ~of_of_wizard~ Wizard Robe | Velvet Vi, 75 batteries |
| ~of_of_raincoat~ Yellow Raincoat | Velvet Vi, 60 batteries |

=== collectibles | Relics and finds | Collecting | 36 relics for the museum and decor you can't buy.
## Relics
Donate all 36 at the Museum. They turn up in dungeon chests, junk piles and points of interest.
| Donated | Reward |
| 3 | 2 Rare Dye |
| 6 | 2 Stabilizer |
| 9 | Junk Crown hat |
| 12 | 40 Battery, 4 Rare Dye |
| 18 | 50 Battery, 3 Stabilizer |
| 24 | 5 Rare Dye |
| 30 | 80 Battery, 4 Stabilizer |
| 36 | 120 Battery, 6 Rare Dye |
### All 36
| Relic |
| ~icons_i_relic_alarm_clock~ Alarm Clock (always 7:15) |
| ~icons_i_relic_headphones~ Big Red Headphones |
| ~icons_i_relic_trophy~ Bowling Trophy |
| ~icons_i_relic_comic~ Comic Book #1 |
| ~icons_i_relic_ticket~ Concert Ticket (never used) |
| ~icons_i_relic_phone~ Cracked Smartphone |
| ~icons_i_relic_disco_ball~ Disco Ball |
| ~icons_i_relic_badge~ Employee Badge: D.E.B.R.A. Inc. |
| ~icons_i_relic_floppy~ Floppy Disk: 'TOTALLY NOT VIRUS' |
| ~icons_i_relic_duckie~ Golden Rubber Duck |
| ~icons_i_relic_teapot~ Grandma's Teapot |
| ~icons_i_relic_handheld~ Handheld Game (still has the save file) |
| ~icons_i_relic_harmonica~ Harmonica |
| ~icons_i_relic_yearbook~ High School Yearbook |
| ~icons_i_relic_lava_lamp~ Lava Lamp |
| ~icons_i_relic_license_plate~ License Plate: 'BYE BYE' |
| ~icons_i_relic_cassette~ Mixtape: 'Songs for Robots' |
| ~icons_i_relic_gnome~ Original Lawn Gnome (not a robot) |
| ~icons_i_relic_pager~ Pager (1 new message) |
| ~icons_i_relic_map~ Paper Road Map |
| ~icons_i_relic_medal~ Participation Medal |
| ~icons_i_relic_piggy_bank~ Piggy Bank (full of buttons) |
| ~icons_i_relic_polaroid~ Polaroid of a Beach Day |
| ~icons_i_relic_postcard~ Postcard: 'Wish You Were Here' |
| ~icons_i_relic_puzzle_cube~ Puzzle Cube (unsolved) |
| ~icons_i_relic_baseball~ Signed Baseball |
| ~icons_i_relic_globe~ Snow Globe of a City That's Gone |
| ~icons_i_relic_lunchbox~ Superhero Lunchbox |
| ~icons_i_relic_crt_tv~ Tiny TV |
| ~icons_i_relic_toaster~ Toaster (Pre-Uprising) |
| ~icons_i_relic_remote~ TV Remote (no batteries) |
| ~icons_i_relic_typewriter~ Typewriter |
| ~icons_i_relic_vhs~ VHS Tape: 'Aerobics 1988' |
| ~icons_i_relic_vinyl~ Vinyl Record: 'Disco Robots' |
| ~icons_i_relic_robot_toy~ Wind-Up Robot Toy |
| ~icons_i_relic_mug~ 'World's Best Boss' Mug |
## Finds
One-of-a-kind decorations you place from Build > Finds. Each [[places|point of interest]] has one. These turn up at random in junk piles, big dungeon chests and Two-Bag Tina's stock:
Barber Pole, Beach Umbrella, Bird Bath, Fire Hydrant, Lawn Chair, Mailbox, Park Bench, Phone Booth, Pinball Machine, Scarecrow, Shopping Cart, Soda Machine, Stack of TVs, Street Lamp and Tiki Torch.
## Statues
- 200 kills of any regular creature gives you a stone statue of it.
- Winning a [[bosses|Grudge match]] gives you the boss's statue.
## Dungeon blueprints
Rare chest finds, each from its own kinds of dungeon.
| Blueprint | Dungeons |
| ~sprites_apiary~ Apiary | Hives, Glowshroom Caves |
| ~icons_i_decoy_kit~ Decoy Mannequin | Bunkers, hives |
| ~icons_i_grapple~ Grapple Hook | Mines, ice caves, canneries |
| ~sprites_hottub~ Hot Tub | Ice caves, whirlpools |
| ~sprites_lightning_rod~ Lightning Rod | Skyscrapers, tech bunkers |
| ~sprites_searchlight~ Searchlight | Bunkers, silos, bog crypts |
| ~sprites_trebuchet~ Trash Trebuchet | Bunkers, bog crypts |
| ~sprites_zipline~ Zipline Post | Skyscrapers, ice caves |
| ~sprites_pt_doghouse~ Doghouse | Any |
| ~sprites_pt_tirejump~ Tire Jump | Any |
| ~sprites_pt_laserbot~ Laser Pointer Bot | Any |
| ~sprites_fountain~ Fancy Fountain | Any |
| ~icons_i_hiker_pack~ Hiker Pack | Any |
| ~icons_i_mega_grenade~ Mega Grenade | Any |
## Audio logs
There are 47 to find, mostly in points of interest and dungeon chests.
=== trophies | Trophies | Collecting | All 34, and what each one asks for.
Trophies also unlock as achievements on Google Play Games. Sign-in is optional.
| Trophy | How to get it |
| ~icons_tr_first_weapon~ Armed and Dangerous | Craft your first weapon |
| ~icons_tr_beacon~ Home Sweet Home | Build the village computer |
| ~icons_tr_settlers5~ Neighborhood | Have 5 settlers |
| ~icons_tr_settlers15~ Full House | Have 15 settlers |
| ~icons_tr_raid1~ Hold the Line | Survive a raid |
| ~icons_tr_raid10~ Siege Veteran | Survive 10 raids |
| ~icons_tr_regions~ Tourist | Visit all 7 regions |
| ~icons_tr_bosses~ Monster Hunter | Defeat every regional boss |
| ~icons_tr_robot1~ Bot Buddy | Build a robot helper |
| ~icons_tr_robots4~ Robot Army | Run 4 robots at once |
| ~icons_tr_plus10~ Tinkerer | Upgrade gear to +10 |
| ~icons_tr_plus15~ Perfection | Upgrade gear to +15 |
| ~icons_tr_legendary~ Shiny! | Own a Legendary item |
| ~icons_tr_fullset~ Dressed to Kill | Wear a full 4-piece set |
| ~icons_tr_animals~ Old MacDonald | Keep all 4 kinds of livestock |
| ~icons_tr_museum~ Curator | Complete the museum |
| ~icons_tr_logs~ Archivist | Find every audio log |
| ~icons_tr_skill20~ Master | Get any skill to level 20 |
| ~icons_tr_towers~ Network | Repair every radio tower |
| ~icons_tr_bounty5~ Bounty Hunter | Finish 5 bounties |
| ~icons_tr_pocket_chest~ Bottomless | Build your first Pocket Chest |
| ~icons_tr_cook25~ Line Cook | Cook 25 different meals |
| ~icons_tr_cookall~ Cookbook | Cook every meal in the game |
| ~icons_tr_fest_all~ Year in the Life | Go to all four season festivals |
| ~icons_tr_set_strawberry~ Berry Sweet | Learn every Strawberry Cottage blueprint |
| ~icons_tr_set_princess~ Royal Treatment | Learn every Pastel Princess blueprint |
| ~icons_tr_set_gothic~ Night Owl | Learn every Gothic blueprint |
| ~icons_tr_set_creepy~ Spooky Season | Learn every Creepy blueprint |
| ~icons_tr_set_western~ Home on the Range | Learn every Western blueprint |
| ~icons_tr_set_haulers~ Heavy Lifting | Learn every Hauler's blueprint |
| ~icons_tr_endless10~ Deep Diver | Reach floor 10 of the Endless Factory |
<details><summary>Show 3 trophies that spoil the ending</summary><p><strong>Lights Out:</strong> destroy D.E.B.R.A.</p><p><strong>Second Chance:</strong> reprogram D.E.B.R.A.</p><p><strong>Again!:</strong> start New Game+.</p></details>

=== about | About the game | Basics | Price, platform, languages and support.
@ Studio: Goblin Stew
@ Released: December 3, 2026
@ Platform: Android, on Google Play
@ Price: $3.99, once
@ Plays: Offline, single player
@ Wiki covers: Version 3.01
Junkhaven is an offline post-apocalyptic crafting game with a top-down view. Scavenge ruins, build a settlement from scrap, recruit settlers, and fight mutants and rogue machines across eight biomes. No ads, no accounts, no microtransactions.
## Languages
11: English, Spanish, Portuguese, German, French, Russian, Turkish, Indonesian, Japanese, Korean and Traditional Chinese. There's also "Canadian, eh".
## Cloud saves
Optional, through Google Play Games. Without it, saves stay on your phone.
- On a new phone, open **Load game**, tap **Restore a cloud save** and sign in. You'll see everything you have in the cloud. Tap **Restore** on the one you want.
- If that slot already has a game in it, you're asked before it's replaced. Restoring wipes the one on your phone.
- When a different game replaces a backup, the old one stays in the list as "older backup".
- The Menu shows when you were last backed up.
## This wiki
The **Wiki** button on the title screen opens this site.
## Support
Email support@goblinstewgames.com.
`);
