/* Patch notes, copied as written in the game's update log (star-wars-droid-tycoon.fandom.com, "Droid Tycoon Update Log - 2026"), newest first.
   Each entry: v = version, n = name, d = date, c = optional color for the name, h = optional bold heading lines, i = list of lines, fh = optional heading for the fixes (default Bug Fixes), f = bug fixes.
   A line is a text, or {t:"text", s:[sub lines]} (sub lines can nest again). To add a patch: add one block at the top. */
window.PATCH_NOTES = [
{v:"v1.43.3", n:"Reputation System", d:"23 December 2026", f:[
 "Fixed an issue causing Syndicate levels to be lost.",
 "Fixed an issue where Iconic droids could be turned in for Syndicate contracts."]},
{v:"v1.43.2", n:"Reputation System", d:"23 December 2026", i:[
 {t:"Added 2 new Syndicate Upgrades purchasable in Boss B9 shop.", s:["Contract Cancel", "More Nova Crates"]},
 "Added 4 new Syndicate Contracts.",
 {t:"Updated the Ring Challenge", s:["Added a tutorial board.", "Added a win / loss screen", "Added an arrow to indicate the next ring.", "Added an tracking HUD that indicates how many rings are left and time remaining to get to the next ring."]},
 "Rebalanced the Syndicate Shop Prices.",
 "Crits and Echo Strikes now count as additional hits for the Syndciate Associate contract.",
 "Super Crates now spawn more logic to be more consistent for compleating contracts.",
 "Super Rebirth now shows more clearly what you keep and what you lose.",
 "You can now open Boss B9's shop when handing in droids for Boss B9."], f:[
 "Fixed a bug causing Kyber fusion droids not to count towards \"Diamond or beter with fusion\" contracts.",
 "Fixed rerolling a Kyber droid or Rebirth blueprint not updating the Rebirth readiness.",
 "Fixed the Contract Board not being translated.",
 "Fixed the Syndicate Shop jumping back to the top catergory when you select a catergory tab on controller."]},
{v:"v1.43.1", n:"Reputation System", d:"19 December 2026", f:[
 "Fixed an issue where a new contract would auto accept when handing in a completed one.",
 "Updated the description for The Supplier and The Collector jobs to better describe how to make the delivery."]},
{v:"v1.43", n:"Reputation System", d:"19 December 2026", i:[
 "Added the Reputation System.",
 {t:"The player can now take jobs from Boss B9 in the cantina to earn Reputation EXP and Syndicate Tokens.", s:[
  "Each job has it's own difficulty with the hardest contract rewarding the most amount of EXP and tokens.",
  "EXP can be used to level up ranks, with at level 20 unlocking special contract missions and at 40, Boss B9 himself.",
  "Syndicate Tokens can be used to purchase permanent upgrades such as pickaxe levels, increased cantina rewards, lower upgrade chip costs, and higher chances at the Lucky Pit. The tokens can also be used to purchase consumables and cosmetics."]},
 "Added Boss B9 as a new Iconic droid.",
 {t:"Added two new cosmetics:", s:["Syndicate Base Paint", "Syndicate Crit FFX"]},
 "Changed the companion perk of B1 Mercenary from 2x Cantina Rewards to 2x Kyber Crystals.",
 "Updated the crate opening animation.",
 "Removed the generators from the B2EMO Winter Event.",
 "The Mega Crate Mini Event now contains Scourge scrap instead of Galactic."], f:[
 "Fixed an issue causing Scourge blueprints in Blueprint Holders blocking Kyber Rebirth blueprints.",
 "Fixed an issue causing fusion droids and unactivated Kyber droids to not count for Rebirth Rewards.",
 "Fixed the Rebirth Reward icon not updating when a droid finishes building or fusing.",
 "Fixed the Rainbow and Beskar base paints showing the incorrect color.",
 "Fixed an issue causing droid saved by the Fusion Preservatin Trait not to return to the Fusion slots after a fusion.",
 "Fixed the variant spinner during the Dance Party Mini-Event to not match the variant that the Sandcrawler spawns.",
 "Fixed menu buttons that sometimes couldn't be selected for controller players."]},
{v:"v1.42.2", n:"Winter Event", d:"7 December 2026", i:[
 "The Daily Quest Rebirth Blueprint will no longer give fusion droid blueprints but instead missing ingredients.",
 "The bad luck protection at the Sandcrawler will no longer give fusion droid blueprints.",
 "The ingredients for a Fusion droid can now be seen in the droidex even before you have collected them.",
 "Opening a winter gift that grants a Lobby Boost now announces the player's name and the specific boost in the server feed."]},
{v:"v1.42", n:"Winter Event", d:"4 December 2026", i:[
 "Added B2EMO and B1 Mercenary to the game.",
 "Added 11 new holiday costumes.",
 {t:"Added rebirth 41-50 to all 6 rebirth paths.", s:["These rebirth's require Fusion, Protocol and specific Kyber variants."]},
 "Added a new base paint for reaching Rebirth 50 for the first time.",
 "Added a new Nova Shop perk: Kyber & Droid Trait Auto Roll.",
 "Fusion droids can now be obtained from any fusion that results in a random (?) droid.",
 "Event Passes now give their 2x rewards retroactively. Any event progress you made before buying is added instantly when you buy.",
 "Added a bad luck prevention to the Sandcrawler. This bad luck prevention grants a required rebirth droid blueprint on the conveyor.",
 "Improved performance on lower end devices."]},
{v:"v1.41", n:"Kyber Yellow", c:"#ffd84a", d:"26 November 2026", i:[
 "Added a new Kyber color: Yellow.",
 {t:"Kyber colors can now be rerolled at Huyang's Kyber Activation.", s:["Requires Kyber Crystals.", "Includes bad luck protection that guarenteeds a Yellow Kyber."]},
 "Added Echo Strike Charge to the Nova Shop.",
 "All Fusion droids can now be upgraded with upgrade chips at the upgrade chip station and Lucky Pit.",
 "Iconic Protocol Droids now increase their Protocol Bonuses if another Protocol droid has a higher stat.",
 "The Trading Area now reminds the player that each droid can only be traded once."], f:[
 "Fixed a bug casuing rewards from the Scourgedex not to be granted.",
 "Fixed the Scourgedex preview showing no rewards for the new Fusion droids.",
 "Fixed Iconic trait locks resetting after a SRB.",
 "Fixed the rebirth droid reward not showing on Daily Qyests until you picked up a droid or pulled the mission.",
 "Fixed KL-NK dropping from World Mission Crates.",
 "Fixed several gamepad controls, lighting, UI and visual issues across Switch, Mobile and splitscreen."]},
{v:"v1.40", n:"Life Day", d:"20 November 2026", i:[
 {t:"Added 11 new fusion droids:", s:["ION Probe", "Quad Sentry", "LFT-3R", "STRD-3", "BI-Bit", "HV-EE", "Tor-Q", "AX-L", "MO-TRO", "SKM-MR", "KL-NK"]},
 {t:"Daily Quest Changes:", s:[
  {t:"Daily Quest now show which quest rewards a Rebirth Droid Blueprint.", s:["Rebirth Droid Blueprint rewards can now be any variant or rarity."]},
  "Daily Quest Nova Crystal rewards now scale with your Rebirth Level.",
  "Removed the \"Eliminate 3 Players\" & \"Get Eliminated\" Daily Quest."]},
 "The movement speed Nova Shop upgrade can now be toggled off in the customize player crate.",
 "The Hat Vendor has been removed and has been replaced with an update board.",
 "Changed the description for Rebirths.",
 "Updated some Tutorial text."], f:[
 "Fixed chip stations losing stored chips when you swap in a lower-efficiency droid.",
 "Fixed locked traits on Iconic Droids unlocking after returning the droid to the vendor.",
 "Fixed droid textures not rendering on some Android devices.",
 "Fixed the UI that could be seen in the changing booth.",
 "Fixed BB9's Chopper hat floating behind it's head."]},
{v:"v1.39.3", n:"Echoes", d:"14 November 2026", f:[
 "Luck Boost console shows \"Purchase Unavailbe in Your Region\", for players in regions where Epic restricts random items.",
 "Updated the crafting boost description."]},
{v:"v1.39.1", n:"Echoes", d:"14 November 2026", f:["Fixed an issue affecting players on Android devices."]},
{v:"v1.39", n:"Echoes", d:"13 November 2026", i:[
 "Added Echo Strikes",
 {t:"Added 3 new Nova Shop Perks:", s:["Echoe Chance", "Echoe Amount", "Echoe Cap"]},
 "Added a new Cantina Shop pack.",
 "Hats are now visible on the Scourgedex."]},
{v:"v1.38.4 & v1.38.5", n:"Droid Trading", d:"11 November 2026", f:[
 "Fixed an issue where new players could not claim BB-8 after compleating the tutorial.",
 "Fixed an issue casuing controller players to get stuck on the Nova Shop screen.",
 "Fixed the event timer to show the correct upcoming event."]},
{v:"v1.38.3", n:"Droid Trading", d:"10 November 2026", i:[
 "Added Trait Locks. The player can now lock their trait on a droid. The lock protects players from accidental re-rolls.",
 "Added new visual changes to the Nova Shop."], f:[
 "Fixed BB-8's perk not working properly.",
 "Fixed a UI issue on the Scourgedex screen if there are too many droids to be submitted."]},
{v:"v1.38.1 & v1.38.2", n:"Droid Trading", d:"10 November 2026", f:[
 "Fixed some issues causing buttons on mobile devices not to work.",
 "Fixed an issue where some droids would not have the correct issue.",
 "FIxed an issue causing players to be stuck in the Scourgedex screen.",
 "Fixed the 'Dance with your Companion' daily quest.",
 "Gold Splash Trait will now properly give gold splashes.",
 "Players doing the the tutorial should no longer deal damage to other players."]},
{v:"v1.38", n:"Droid Trading", d:"7 November 2026", i:[
 "Added Droid Trading. You can trade with other players above the pickaxe vendor. Each droid can only be traded once",
 {t:"Added 5 new Nova Shop perks:", s:["Crit Complete","Upgrade Chip Station 2","Upgrade Chip Station Capacity","Upgrade Chip Station Offline Gains","Fusion Combine Classes"]},
 {t:"Tutorial Chnages", s:["Improved the tutorial flow and in-game progression.","Added BB-8 as a reward after compleating the tutorial.","New players are invincible until their first rebirth."]},
 "Added active play rewards. Play for 15 minutes and a Nova Crate will spawn. The amount of Nova Crystals is determined by the rebirth level.",
 "Fusion droids now count towards droid rebirth requirements. For example: WHL-EX can be used to complete ARG's rebirth requirements.",
 "Fusion recipes are now displayed on the droidex.",
 "Improved the collision on Blueprint Storage.",
 "Removed the Gonk-O-Ween event shop and treats (went live at the start of the Boosted Weekend event)."], f:["Fixed an issue causing lag spikes under certain circumstances."]},
{v:"v1.37.3", n:"Scourge Boss Fight", d:"", i:[
 {t:"Added Scourge Fridays as a third mini event.", s:["Scourge Blueprints will spawn on the conveyor.","Scourge World Missions will spawn.","Scourge Prime will be in the world. Players can speak to him to reset their Scourgedex in exchange for 500 Nova Crystals."]},
 "Changed the start times for the DJ R-3X Dance Party and Mega Crate Mini Event to their original time due to Day Light Savings."]},
{v:"v1.37.2", n:"Scourge Boss Fight", d:"2 November 2026", i:["Scourge droids can now be submitted at the Scourgedex at any possible time.","The Huyang Hologram perk now skips the initial option dialog and goes straight to Kyber Activation."]},
{v:"v1.37.1", n:"Scourge Boss Fight", d:"31 October 2026", i:["Improved the UI for the boss fight rewards during the Scourge Boss Fight Event."], f:["Fixed an issue where some players were not able to purchase the Iconic Trait of Scourge Prime."]},
{v:"v1.37", n:"Scourge Boss Fight", d:"30 October 2026", secs:[
 {h:"31 October 2026"},
 {h:"After Scourge Boss Fight", l:["Removed all Gonk-O-Ween decorations around the map.","Added a Gonk-O-Ween banner to the Sandcrawler.","Removed all Gonk-O-Ween vendors.","Removed all scourged areas.","Removed Scourge Prime's building area.","Removed all Scourge Prime World Missions.","Removed the Scourge One from the sky.","Removed the 60 treats reward from the Scourgedex."]},
 {h:"Scourge Boss Fight Event", l:["Added Scourge Prime as a new Iconic Droid.","Crafted Scourge droids will now have a chance of becoming Flawless (same chances as Beskar).","Luck Boost now heavily increases Epic droids from spawning.","Iconic Traits can now be purchased with V-Bucks.","Treats will be converted into Nova Crystals at the end of the Gonk-O-Ween Event."]}]},
{v:"v1.36.1 & v1.36.2", n:"Scourge", c:"#9b5de5", d:"25 October 2026", f:["Fixed an issue preventing players from selling Scourge droids to Scourge Prime.","Fixed an issue preventing players from purchasing items from the Gonk-O-Ween Shop."]},
{v:"v1.36", n:"Scourge", c:"#9b5de5", d:"24 October 2026", h:["Scourge Event"], i:[
 "Added Scourge blueprints.",
 "Added Scourge crates.",
 {t:"Added two new base paints:", s:["Scourge Paint","Scourge Prime Paint"]},
 "Added the Scourge Dex.",
 "Added Scourge Surges and Scourge Surge Tokens to the Nova Shop and Cantina Shop.",
 "Removed Beskar Surges from the Nova Shop and Cantina Shop.",
 "Added Scourge Prime to the world.",
 {t:"Added a new variant: Scourge.", s:["Scourge Droids are only availabe if Scourge Prime is in the map (every Friday and every day during Gonk-O-Ween).","Scourge Droids counts for all variants for the rebirth requirements.","Scourge Droids are available at the conveyor and through Scourge Crates.","Scourge Crates can be unlocked after compleating a World Mission.","The more Scourge Droids inside the players base, the more credits incone."]},
 "CB-23 Missions now work on splitscreen.",
 "The Iconic Trait is now guaranteed after 60 rolls.",
 "Iconic Traits now have a confirmation before rolling them.",
 {t:"Gonk-O-Ween Shop Updates:", s:["Chopper's Costume and the Pumpkin Paint from the Punpkin Smash Event have been added.","Added the Cosumables Tab that unlocks at the start of the Scourge Event."]}]},
{v:"v1.35.1", n:"Droid Traits", d:"20 October 2026", i:[
 "Event Timer is set back to 24 hours instead of 2x 12 hours.",
 "Non-Iconic Traits now cost Credits instead of Nova Crystals.",
 {t:"Fishing for Scrap World Mission Updates:", s:["The timer to complete the quicktime minigame has been increased for all stages.","Decreased the amount of World Mission Points needed to 4 star the Fishing World Mission.","Scourge Scrap is now worth the most amount of points."]}], f:["Fixed hotkeys breaking in cosmetic menu after playing the Fishing for Scrap World Mission."]},
{v:"v1.35", n:"Droid Traits", d:"18 October 2026", h:["After the Iconic Gonk Event:"], i:[
 "Added Scourge enemies to World Missions.",
 "Added Scourge Scrap tot he Fishing World Mission.",
 {t:"Added droid traits:", s:["This is a second companion perk that can be purchased with Nova Crystals. Iconic Droids have exclusive traits. There are several different traits."]},
 "Added a upper lounge area.",
 "Added 8 new lounge slots that can be purchased at the Nova Shop.",
 {t:"World Mission Updates:", s:["Added a leaderbord after a World Mission that shows the top contributor.","Changed the gameplay of Sarlacc Fishing.","Added Kyber Surge as reward after compleating a World Mission."]},
 "Added a list in the Workshop Paint Menu to make searching for a specific paint easier.",
 "Reworked Rebirth Path 6 to fit the structure of the other rebirth paths.",
 {t:"CB-23 Mission Updates:", s:["Increased the Nova Crystals amount obtained from CB-23 mission from 4 > 40.","Increased the Upgrade Chips amount obtained from CB-23 mission."]},
 "Added new flags near the arena.",
 "The purple ship in the sky is a bit closer.",
 {t:"Iconic Gonk Event changes:", s:["The sandcrawler conveyor now has the regular spawn rate during the Gonk Army Conveyor Boost.","Gonk and Power Droids placed in the lounge can be all turned in after speaking to WG-22."]}]},
{v:"v1.34.1", n:"New Gonks", d:"16 October 2026", i:["Added new touch icons for mobile."], f:["Fixed a bug that prevented players from collecting certain blueprints from the Mega Crate."]},
{v:"v1.34", n:"New Gonks", d:"10 October 2026", h:["Iconic Gonk Event"], i:[
 {t:"Added 8 new droids tot the game:", s:["EG-58","EGL","KT","MPH","J09-4MN","PLNK","ECG","WG-22"]},
 "Added Rebirth Path 6.",
 "Added 6 new blueprint storage slots to the Nova Shop.",
 "Music can now be toggled, including Event Music in the cantina.",
 "Added distinct icons for Player and Worker Trick or Treats stations.",
 "Event cutscene will no longer replay for players who have already seen it.",
 "R2's income has been increased from 380 --> 480.",
 "B2 Heavy' income has been decreased from 480 --> 360"], f:["Fixed a bug with blueprints not being thrown correctly after pick up from storage."]},
{v:"v1.33.1", n:"Gonk-O-Ween", d:"7 October 2026", i:["Added treats to the Mega Crate Mini Event."]},
{v:"v1.33", n:"Gonk-O-Ween", d:"3 October 2026", h:["Gonk-O-Ween Event"], i:[
 "Start of the Gonk-O-Ween Event.",
 "Added several costumes to Iconic Droids.",
 "Added several event base paints, VFX's and hats.",
 "Added several halloween decorations to the world. Including green mist.",
 "Added trick-o-treet vendors to the world and player bases.",
 {t:"Added two new Nova Shop Upgrades:", s:[{t:"Kyber Droid Sale", s:["Earn Kyber Crystals after selling a Kyber Droid."]},{t:"Huyang Hologram", s:["Adds a small Kyber Crystal vendor to the player's base."]}]},
 "Protocol Droids have been removed from Cantina Quests.",
 {t:"Added Party Bonuses. These are bonuses while in a party with friends.", s:["20% Upgrade Chips per other party member (max 100%)","+50% Credits from hitting a other party member Scrap Station.","+20% Pickaxe Bonus per other party member actively hinting the same Droid Depot."]},
 {t:"Added the Huyang Bundle to the Cantina Shop.", s:["Added 1 new base paint (only obtainable after purchasing Huyang Bundle)."]}]},
{v:"v1.32.3", n:"Kyber", c:"#6fdc4a", d:"27 September 2026", i:["Increased the event reward limit significantly."]},
{v:"v1.32.2", n:"Kyber", c:"#6fdc4a", d:"26 September 2026", f:["Fixed the Droidex count to 673.","Fixed an issue with Rebirth Requirements for Kyber Droids."]},
{v:"v1.32.1", n:"Kyber", c:"#6fdc4a", d:"26 September 2026", i:["Minor bug fixes."]},
{v:"v1.32", n:"Kyber", c:"#6fdc4a", d:"26 September 2026", h:["Kyber Event"], i:[
 "Added a new area to the cantina where you can activate Kyber Droids.",
 "Added inactive Kyber Droids to the Sandcrawler.",
 "Added green, blue, and purple Kyber Droids that are only avalaible at Hu-Yang.",
 "Added a Kyber Timer to the Sandcrawler.",
 "Added new base paints.",
 "Added Kyber Crystals as rewards for Cantina Quest and World Missions.",
 "Added green, blue and purple lightsabers.",
 "Added a new building next to the Pickaxe Upgrade Area of the cantina related with Kyber.",
 {t:"Droidex Updates", s:["Refreshed the layout to better adapt to different screen resolutions","Each Variant now displays it's own tracking progress.","Added a new logo showcasing the amount of times you have crafted a droid."]},
 "Galactic and Stellar Legendaries are now obtainable from Daily Quest.",
 "Added a new stage to Blueprint Scrap that makes Beskar Blueprints available.",
 "Removed the Galactic Blueprint Timer.",
 "Removed Rainbow Surges from the Cantina and Nova Shop.",
 "Reduced the price for Stellar Surges.",
 "Added 5 more minutes to the Stellar Blueprint Timer.",
 "World Missions now spawn every 30 minutes instead of 45.",
 "Removed all the walls at the Upgrade Chip area of the Cantina for easy access.",
 "Removed the back wall at the Pickaxe Upgrade area of the Cantina.",
 "Added more Cantina Quests.",
 "Improved the performance while cycling Workshop Paints."], f:[
 "Fixed an issue causing droids to be tracked with a single press on mobile devices. Now it requires two clicks.",
 "Fixed an issue casuing localised text on the Droidex page to be displayed incorrectly.",
 "Fixed an issue on mobile devices UI causing the credit multiplier to be shown incorrectly.",
 "Fixed LOW-MO's incorrect income.",
 "Fixed an issue where the Workshop Paint would disappear if you walked away."]},
{v:"v1.31.1", n:"Nova Shop Price Changes", d:"20 September 2026", f:["Fixed a bug causing crashes during World Missions on lower end devices."]},
{v:"v1.31", n:"Nova Shop Price Changes", d:"18 September 2026", i:[
 "World Missions now activate Surges or Crafting Boost based on star rating.",
 "Fusion Droids now generate more Credits.",
 {t:"Increased the Nova Crystal price of Iconic Droids and Lobby Boost:", s:["C-3PO & R2-D2 from 60 > 200.","CB-23 from 75 > 250.","All other Iconic Droids from 30 > 100.","Luck Boost Token from 40 > 200.","Crafting Boost Token and Beskar Surge Token from 30 > 150.","Rainbow Surge Token from 20 > 100.","Galactic Surge Token from 60 > 300.","Stellar Surge Token from 90 > 450."]},
 {t:"Added a new bundle called the Droid Tracker Bundle at the Cantina Shop for 1200 V-Bucks.", s:["Added a new base paint called the Tracker Paint available only after purchasing the pack."]},
 "Added a new construction site to the left of the cantina."], f:[
 "Fixed an incorrect UI display issue on Xbox and Switch devices.",
 "Fixed an issue that caused the player's shield to regenerate incorrectly.",
 "Fixed a collision issue on the edge of the Worker Bay.",
 "Fixed an issue causing Protocol Crates to only show one droid.",
 "Fixed an overlay issue causing the 'Protocol Crate Ready' notification to be blocked by the Mini Event Timer."]},
{v:"v1.30.2", n:"Protocol Droids", d:"15 September 2026", i:[
 "Moved back the release of the new Variant event to instead have a re-run of the protocol event.",
 "Higher tier crates from World Missions now give better rewards.",
 "World Mission Stars are more easier to obtain.",
 "Added more levels to Pickaxe Mastery in the Nova Shop."], f:[
 "Fixed a crafting speed bug with protocol droids and companion droids.",
 "Fixed a bug causing the players health to not regain."]},
{v:"v1.30.1", n:"Protocol Droids", d:"13 September 2026", i:["Rebalanced world mission requirements for 4 stars.","Extended the time of the Protocol event with 11 hours."], f:["Fixed a issue causing world missions to be stuck at 00:00.","Fixed a issue preventing players fromr eaching 4 stars."]},
{v:"v1.30", n:"Protocol Droids", d:"12 September 2026", h:["Protocol Event"], i:[
 {t:"Added 4 new droids:", s:["SA-5","LOM","PZ","TDA"]},
 {t:"Added 4 new different World Missions:", s:["Sarlacc Fishing","Destroying Rocks","Eliminating Storm Troopers.","Defending base agaisnt Battle Droids."]},
 "Added a star level system to world missions for better rewards.",
 {t:"New type of droids: Protocol Droids.", s:["Protocol Drodis have Credit Multiplier as Companion Perk."]},
 {t:"Added 4 new droidex entries:", s:["SA-5","LOM","PZ","TDA"]},
 "The Old World Missions have been removed.",
 {t:"Added/Updated/Removed several new locations to the world:", s:["The black/purple structure has been updated with spikes.","The sabacc table with the B1 Battle and two B2 Super's have been removed.","Added a new Imperial Hangar base.","Updated the D-0 Event area with new decorations and banners.","Added the Sarlacc Pit and Sarlacc Fishing area from the C-3PO event to the world.","Added a cave decorated with bones.","Moved several rings for the ringmaster and advanced ringmaster challenge.","Removed several small buildings from the world.","Removed the tipped over Gonk."]},
 "Removed the large XP bar HUD and moved it under the players icon on the bottom left.",
 "Added a D-0 banner to the Sandcrawler and Super Rebirth area of the cantina.",
 "Nova Crystals are now rewards after a regular rebirth starting from rebirth 20+.",
 {t:"Mobile Updates:", s:["Phones and Tablets have a new unique HUD layout.","Enabled backpack button for quickshot management.","Increased the size of several menus."]},
 "C-3PO has been reclassed as Protocol Droid.",
 "Added 2 new base paints: Protocol Paint and World Mission Paint.",
 "Added several new hats at the Wandering Merchant shop for V-Bucks."], f:["Fixed a bug causing menus to repeatedly close on mobile devices."]},
{v:"v1.29.1", n:"UI Updates", d:"4 September 2026", i:[
 {t:"Reworked the Droid crafting UI after feedback:", s:["Displays the old system of crafting time prior to the v1.29 update.","Still shows the % crafting speed underneath the timer."]},
 {t:"Droidex Notification Updates:", s:["Added a new Nova Crystal perk that makes the Droidex Notification perk alert notify you for higher variants of the tracked droid.","Added a sound effect to tracking a Droid in the Droidex.","The Droidex Notification now saves your tracked droid between play sessions."]},
 "Companion droids now move behind the player while crafting.",
 "Fusion recipes that award random droids will now never give you the same droid twice.",
 "You can now have up to 20 blueprints on the ground at once."], f:[
 "Fixed a issue on the rebirth screen showcasing the wrong amount of Nova Crystals you receive after a Super Rebirth.",
 "Fixed a issue in which the camera could get stuck after viewing the droidex."]},
{v:"v1.29", n:"UI Updates", d:"4 September 2026", i:[
 {t:"Updated the UI for Droid Crafting.", s:["The Crafting countdown time now changes based on the pickaxe level and % crafting speed.","Added a new current seconds/total seconds underneath the progress meter."]},
 {t:"Updated the UI at the Nova Shop.", s:["The button sizes have been increased.","Scrolling is added to the Nova Shop.","Upgrades now show their Nova Crystal Cost."]},
 "New Nova Shop Upgrade: Droidex Notification Perk. This perk allows the player to track droids from the droidex that the player has selected. A notification will appear once the selected droid appears on the conveyor",
 "Trading a fusion exclusive droid to a person in the cantina will reward you with 5x more rewards.",
 "Added a new button on the rebirth screen showcasing the amount of Nova Crystals you receive after a Super Rebirth.",
 "The players Super Rebirth Rank is now displayed on the Super Rebirth screen.",
 "Added a new hat called the Gonkonian Crown to the Wandering Merchant shop that cost 250 V-Bucks."], f:[
 "Fixed a bug causing the green light beam of astromech missions not to be displayed.",
 "Fixed some stability issues with the D-0 event.",
 "Fixed some bugs for the Mega Crate Mini-Event."]},
{v:"v1.28", n:"D-0", d:"29 August 2026", h:["D-0 Event"], i:[
 "Added D-0.",
 "Added the D-0 base paint.",
 "New mini event: Mega Crate. Runs every Thursday.",
 "Added a new area to the world, that is related to the D-0 event.",
 "Added D-0 droidex entry.",
 "Added the Fusion Event banner to the Sandcrawler.",
 "Redesigned the droid menu to better fit the double companion nova upgrade.",
 "The Jawa Scatter Blaster has been temporarily replaced with the DC-15 Blaster due to issues while carrying blueprints.",
 "Rush Fusion Tokens have been added to the Rush Menu.",
 "Improved the performance across all devices."], f:["Blueprints would disappear after pickup."]},
{v:"v1.27", n:"Droid Fusion", d:"22 August 2026", h:["Droid Fusion Event"], i:[
 {t:"Added several new fusion droids:", s:["WHL-EX","ZRO-TEC","BTL-R","N-UL","SCRP-R","ARM-CORE","OPT-AR","RO-TOR","FUS-3","QIK-BIT","ORB-XL","RIV-3T","LUG-G","LOW-MO","AXI-POD","SRV-O","X-ONK"]},
 "Added the fusion station to the player's base.",
 "Player stats can now be seen on the Offline Earnings screen.",
 "Surges now more reliably convert blueprints on the Sancrawler conveyor.",
 "The base paint station has been moved inside the the lounge.",
 "Moved the chip station to the old paint station location.",
 "Added the Fusion Paint.",
 "Added several new droid entries to the droidex (only available through fusion).",
 "Slightly increased the player base.",
 "Added a new place for the Fusion Machine.",
 "Updated the unknown structure at the previous AT-AT location.",
 "Small parts of the event area of the D-0 event have been added.",
 "Added a little display at the Nova Shop for upgrades that can also be bought with V-Bucks at the Cantina Shop."]},
{v:"v1.26.1", n:"Stellar", c:"#ffd84a", d:"15 August 2026", f:["All players could hear Multi-Crit sounds.","Finding upgrade chips in World Crates was accidentally nerfed.","Proto Roller Blueprint texture was incorrect."]},
{v:"v1.26", n:"Stellar", c:"#ffd84a", d:"15 August 2026", h:["Stellar Event"], i:[
 "Added Stellar droids to the Sandcrawler.",
 "Added Stellar droids to the droidex.",
 "Added 5 new Rebirth levels.",
 "Added Stellar missions costing 6T.",
 {t:"Added two new base paints:", s:["Stellar Paint","Super Stellar Paint"]},
 "Added a fifth Rebirth path.",
 {t:"New Nova Perks:", s:["Sell Droid Credit Multiplier.","Sell Droid Upgrade Chip Multiplier."]},
 {t:"New Cantina Shop Bundles/Items:", s:["Crit Pack","Stellar Surge"]},
 "Most Legendary & Mythic Upgrade Chip costs have been reduced.",
 {t:"Sandcrawler Timer Updates:", s:["Removed the Beskar timer.","Reduced the time for the Galactic timer."]},
 "Diamond, Rainbow and Beskar variants are more common on the conveyor.",
 "Improved the lighting in the droidex for lower end devices.",
 "Added a photosensitivity option for Crit VFX, located next to the Changing Booth.",
 "Added the Galactic Banner to the Sandcrawler.",
 "Added a +50% Credit Multiplier.",
 {t:"Astromech Mission Updates:", s:["Default Missions are no longer on the selection list.","CB-23 Mission is now at the bottom of the list.","Increased the odds of obtaining Galactic blueprints from Galactic Missions from 5% → 10%.","Reduced the odds of obtaining Credits from Galactic Missions from 80% → 75%."]},
 "Removed the tables in the lounge area.",
 "Reduced the chance of finding upgrade chips in Super Crates (bug)."], f:["Players would spawn across the map instead of near the start of the conveyor.","Multi Crit x5 now correctly shows when it's triggered."]},
{v:"v1.25.2", n:"New Firing Range", d:"8 August 2026", f:["Players were dealing less critical damage than expected."]},
{v:"v1.25.1", n:"New Firing Range", d:"8 August 2026", i:["Critical Strike reward from rebirths are now retroactively added."], f:["A lounge slot was missing."]},
{v:"v1.25", n:"New Firing Range", d:"8 August 2026", i:[
 "Added a new floor above the firing rang along with 6 new Battle Droid slots. These unlock between rebirth 17 and 22.",
 "The player can now cancel astromech missions with their terminal.",
 "The player can now view other player's droidex in their base.",
 "The player now receives a higher crit chance and crit amount as reward after Rebirth 22.",
 "The player now earns a boost to the offline earnings at Rebirth 25 and 28.",
 "Updated the daily quest \"Craft/Sell 40 droids\" to \"Craft/Sell 20 droids\".",
 "Reduced the cost of Luck Boost and Boost Bundle with -100 VBucks.",
 {t:"Nova Shop Upgrade Updates:", s:["Added Multi Crit to the Nova Shop.", "Gold, Diamond and Rainbow crates award more upgrade chips, with Rainbow crates having a higher chance of containing Nova Crystals."]}], fh:"Bug Fixes:", f:[
 "Upgrade Station wouldn't work properly after Super Rebirthing.",
 "Blueprints would randomly despawn.",
 "Rebirth Screen wouldn't work in splitscreen."]},
{v:"v1.24.1", n:"Chopper", d:"2 August 2026", f:["Mega Crates wouldn't spawn during the Chopper Event."]},
{v:"v1.24", n:"Chopper", d:"1 August 2026", h:["Chopper Event"], i:[
 "Added a new Iconic droid: Chopper.",
 {t:"Added two new cosmetics:", s:["Chopper's Hat", "Chopper Paint"]},
 "Daily Quest Rewards now have a higher chance to provide a Rebirth Requirement (except Mythic and Galactic droids).",
 "The Lucky Pit Droid now tells how long the player has to wait for another use.",
 "The player can see their current Rebirth Rank in the top right of the Rebirth screen.",
 "The player can see their current Super Rebirth level in the top right of the Super Rebirth screen.",
 "The player can now return Iconic droids. These Iconic droids can be repurchased at the Loadlifter at the Super Rebirth area.",
 "Surges will now consistently trigger the last wave at 0:00.",
 "Added Chopper to the droidex."], f:[
 "Fixed the temporally visual changes for blueprints from v1.21.2."]},
{v:"v1.23.3", n:"Cantina Shop", d:"29 July 2026", f:["Players who are met with all rebirth requirements couldn't rebirth unless they logged off."]},
{v:"v1.23.2", n:"Cantina Shop", d:"29 July 2026", i:[
 "Lowerd the odds for finding Base variants of droids on the conveyor, making variants of droids more common.",
 "Increased the \"Crafting Boost\" purchase from 1.5x → 2x.",
 {t:"R2-D2 companion perk updates:", s:["2x Astromech Mission speed has been removed.", "R2-D2 now provides 2 crates for compleating a astromech mission instead of 1.", "R2-D2 is not required to be the players companion for this perk."]},
 "CB-23 Astromech Missions have been buffed to now contain double the Upgrade Chips and Nova Crystals.",
 "The player can receive blueprint scrap if someone else hits the scrap station in your base.",
 "The player no longer has to pay for blueprints that are already bought (for example, if another player had picked the blueprint up, you had to repurchase it).",
 "Proximity Chat has been disabled (Normal chat still exist).",
 "Split screen has been re-enabled.",
 "Lowerd the audio for hitting the Scrap Station.",
 {t:"Limited Deal Shop Updates:", s:["Rare Droids have been removed from the offers.", "Base and Gold variants have been removed from the offers."]}], f:[
 "Some players would become invincible when they shouldn't.",
 "Companion crafting speed wasn't working offline."]},
{v:"v1.23.1", n:"Cantina Shop", d:"26 July 2026", i:["Added toggle button for the VIP badge statue."], f:[
 "Droid effect would not appear if the Companion Bundle was purchased.",
 "The Sell Blueprint Vendor in the players astromech area (Nova Shop perk) would not sell blueprints."]},
{v:"v1.23", n:"Cantina Shop", d:"25 July 2026", i:[
 "Added Chopper (C1-10P) NPC in a secret room in the Sandcralwer.",
 "Upgrading higher tier droids with upgrade chips at the upgrade shop is significantly reduced.",
 {t:"Astromech Missions updates:", s:["Added new Galactic Missions that reward the player with credits, Beskar droids and Galactic droids", "Every mission has been rebalanced to better align with the gameplay loop.Changed the time and prices of all missions."]},
 {t:"New Nova Shop Upgrades:", s:["2nd Companion.", "Daily Quest Crystals (adds Nova Crystals for all Daily Quest).", "Upgrade Chip Station.", "Sandcrawler Luck Boost.", "Crafting Boost.", "Rainbow Surge.", "Beskar Surge.", "Galactic Surge."]},
 {t:"Added a new shop: The Cantina Shop. This shop allows players to purchase boost and bundles for V-Bucks. The shop contains the following offers that are purely cosmetics or available through normal gameplay.", s:[
  {t:"Packs:", s:["Starter Pack", "Companion Pack", "VIP Pack (Adds new droid cosmetics)"]},
  {t:"Variant Surges (also available through Nova Shop)", s:["Rainbow Surge", "Beskar Surge", "Galactic Surge"]},
  "Sandcrawler Luck Boost (also available through Nova Shop).",
  "Crafting Boost (also available through Nova Shop)."]}]},
{v:"v1.22.1", n:"Galactic", c:"#9b5de5", d:"18 July 2026", secs:[
 {h:"Pre C-3PO event re-run", l:["Added Galactic variants to the droidex.", "Added Galactic droids to the game (C-3PO re-run event only).", {t:"Added two new base paints:", s:["Galactic Paint", "Super Galactic Paint"]}]},
 {h:"After C-3PO event re-run", l:["Added Galactic variants to the sandcralwer.", "Added a Galactic timer above the sandcrawler."]},
 {h:"Bug Fixes", l:["An astromech droid station was bugged out causing the droid working at that station to disappear.", "The top daily quest couldn't be claimed."]}]},
{v:"v1.22", n:"Galactic", c:"#9b5de5", d:"16 July 2026", i:[
 "Added the chance to receive critical strikes while crafting droids.",
 {t:"New SRB perks:", s:["Increase chance for crictical strikes (60 Nova Crystals).", "Increase the amount of time reduction for a critical strike (30 Nova Crystals)."]},
 {t:"Sandcrawler Timer updates:", s:["The rainbow timer has been removed.", "The beskar timer has been reduced from 20 → 15 minutes."]},
 "The \"double daily quest\" SRB perk now refreshes after Super Rebirthing.",
 {t:"C-3PO event updates:", s:["Selling blueprints to the Jawa Vendor at the event location now rewards you with Scrap Points.", "Higher-tier Scrap now awards additional Scrap Points.", "Sarlacc Tentacles will attack less frequently."]}]},
{v:"v1.21.2", n:"C-3PO", d:"15 July 2026", i:[
 {t:"Droidex updates:", s:["New visual ui.", "New shortcut buttons."]},
 "Added rebirth 28-30 (requires Galactic variants)",
 {t:"Temporarily visual changes for blueprints:", s:["Blueprints no longer \"bob\" with your player as you run around.", "Throwing a blueprint may look \"choppy.\"", "Blueprints held by other players while they are moving will also appear choppy."]}]},
{v:"v1.21.1", n:"C-3PO", d:"11 July 2026", secs:[
 {h:"Bug Fixes", l:["Players could not earn rewards during the C-3PO event."]},
 {h:"C-3PO Event", l:[{t:"Start of the C-3PO event:", s:[{t:"Added C-3PO.", s:["Added C-3PO to the Nova Shop."]}, "Added the C-3PO base paint.", "Added a new area for the sarlacc-pit fishing."]}]}]},
{v:"v1.21", n:"C-3PO", d:"11 July 2026", i:[
 "Base barriers now block all projectiles.",
 {t:"Weapon Wrack updates:", s:["Crash Pads changed to Crash Pads Jr.", "The Amban Sniper Rifle has been re-added."]},
 {t:"Beskar Droids update:", s:["Can now be obtained via Daily Quest.", "Rainbow droids can now be upgraded into Beskar droid via the Lucky Droid."]},
 "Mythic droids can now be upgraded via the Lucky Droid.",
 {t:"Crafting Speed updates:", s:["Worker Droid companion perk: crafting speed has been doubled.", "Crafting Speed SRB perk has been doubled per level.", "Crafting Speed no longer visually impacts the amount of time taken off on screen."]},
 "Hitting a droid at a crafting station now shows how many seconds is being taken off on screen."]},
{v:"v1.20", n:"", d:"2 July 2026", i:[
 {t:"R2-D2 event changes:", s:["Reduced the Nova Crystal requirement from 400 → 150.", "Completing a tower now rewards players with credits."]},
 "Text chat now appears above players' heads as dialogue.",
 "The first player to load into a server now spawns at the base closest to the Sandcrawler.",
 {t:"Conveyor Notification SRB Perk changes:", s:["Notifications are now colored based on blueprint rarity and variant.", "Moved higher on the screen.", "Increased font size."]},
 "Blueprint Scrap SRB perk now provides the best variant the player has unlocked.",
 "CB-23 now provides 2x more upgrade chips (10-40→20-80)",
 "Added a Mythic timer: every hour at XX:55, a guaranteed Mythic droid blueprint spawns at the Sandcrawler per player.",
 {t:"Added a rotating hat shop at the cantina, replacing the limited deal droid stall.", s:["Added 10 new hats purchasable with credits at the hat shop.", "Moved the limited deal droid stall behind the Sandcrawler."]},
 "Added the droidex entry for C-3PO."]},
{v:"v1.19.2", n:"R2-D2 & Mythic Droids", d:"28 June 2026", i:[
 "Added a new rarity called Mythic to the game.",
 {t:"Added 11 new mythic droids to the game with each having their variants. The droids are as followed:", s:["Snow Mouse", "RIC", "Loadlifter", "LEP", "RIC-1200", "DRFT-R", "Cyclens", "MO-Trak", "Tri-Trek", "IG", "KX"]},
 "Added all mythic droids and their variants to the sandcrawler shop.",
 "Updated several rebirth requirements to contain the newly added mythic droids."]},
{v:"v1.19.1", n:"R2-D2 & Mythic Droids", d:"27 June 2026", i:["Storm Troopers throw less smoke bombs in the R2-D2 event area."]},
{v:"v1.19", n:"R2-D2 & Mythic Droids", d:"27 June 2026", h:["R2-D2 Event"], i:[
 "Added a temporally new area to the map (that can be accessed with the X-wing) as part of the R2-D2 event.",
 "Added some new decoration around the map as part of the R2-D2 event.",
 "Added a new R2-D2 banner to the SRB area of the cantina.",
 "Added a speeder hidden away in a building near the start of the second ringmaster challenge.",
 "Added the R2-D2 base paint.",
 "Updated the droid rebirth requirements for cycle 3 and 4."], f:[
 "Menu navigation items such as base paints appeared to be missing.",
 "The hotbar would appear in the middle of the screen.",
 "Iconic droids generate incorrect credit amounts."]},
{v:"v1.18", n:"Daily Quest Changes", d:"23 June 2026", i:[
 {t:"Daily Quest changes:", s:["Craft 75 Droids has been replaced with Craft 40 Droids.", "Sell 50 Droids has been replaced with Sell 40 Droids.", "Eliminate 5 Players has been replaced with Eliminate 3 Players."]},
 "Replaced certain weapons on the weapon wall that could shoot through the base barriers.",
 "World Missions now scale off of the companion's rarity, not it's variant.",
 "Players are now invincible until they click \"Go Collect!\"on the Offline Earnings screen when they first load in.",
 "Base Unlock Cutscenes no longer play after a Super Rebirth.",
 "Added the R2-D2 droid dex entry.",
 "Added R2-D2 to the Nova Shop.",
 "Added a new ringmaster challenge to acquire a new ringmaster base paint."], f:[
 "Double Daily Quest SRB Perk would not properly reset after the daily quest expeirment or after a Super Rebirth.",
 "Blueprint Scrap SRB Perk would not always provide blueprints.",
 "Iconic Droids would generate incorrect offline earnings."]},
{v:"v1.17.2", n:"DJ R-3X", d:"14 June 2026", f:["Xbox players could not interact and open Astromech mission rewards."]},
{v:"v1.17.1", n:"DJ R-3X", d:"14 June 2026", i:[
 "DJ R-3X is added to the Nova Shop and the Reclaim Iconic Droids Shop.",
 "All Iconic droids have been power scaled. They are now stronger than Beskar Legendaries.",
 {t:"DJ R-3X Event Updates:", s:["Companions now teleport to the crates.", "DJ R-3X can now instantly open crates.", "DJ R-3X now award 2x credits when turning in crates.", "Added a new hud showing the stage progression.", "Adjusted the throwable crates collision."]}], f:[
 {t:"Rewards would not be obtained after compleating parts of the events.", s:["Relogging now fixes this issue."]}]},
{v:"v1.17", n:"DJ R-3X", d:"13 June 2026", h:["DJ R-3X Event"], i:[
 "Start of the DJ R-3X Events.",
 "Added DJ R-3X.",
 "Added Groovy Aura as a customization effect for DJ R-3X.",
 "Added the DJ R-3X Base Paint.",
 {t:"Super Rebirth Updates:", s:["The Credits multiplier for Super Rebirths increased to 20% per level instead of 10%.", "Super Rebirth Pickaxe level purchases will no longer reduce your level if you were already above it."]},
 "Changed the rebirth requirements for a few weapons on the weapon wall.",
 "Gold Splashes added to the weapon wall.",
 "Droid Depots and the Scrap Station can now only be pickaxed.",
 "Added improvements for blueprint shipyard selling so they don't bounce around as much."], f:[
 "Localizations issues for Super Rebirth.",
 "Rare Rebirth Droid notifications would not trigger correctly."]},
{v:"v1.16.1", n:"Super Rebirth", d:"9 June 2026", i:[
 "The Rebirth Droid Alert upgrade now tells if the droid is on the belt, regardless of it's rarity.",
 {t:"Iconic Droids update:", s:["Iconic droids now make 15% of your base total value instead of a 5%.", "Iconic droids now show the BASE CPS above their head."]},
 "Credits from Beskar mission has been increased by roughly 30%.",
 "Reduced loading time for late join players."]},
{v:"v1.16", n:"Super Rebirth", d:"9 June 2026", i:[
 {t:"Added Super Rebirth.", s:[
  "Available after reaching rebirth 12 and owning at least 1 Rainbow Legendary.",
  "The player receives Nova Crystals (amount depends on the rebirth level).",
  "Super Rebirth resets all your base progressions, droids, currencies, rebirth rank, pickaxe level and blueprints.",
  "After Super Rebirth you keep your droidex, droidsmith level, cosmetics, flawless cosmetics, Nova Crystals, Nova Upgrades and Iconic droids.",
  {t:"You will also gain permanet upgrades:", s:["+% credits", "+% XP"]}]},
 "Added new currency: Nova Crystals",
 {t:"Added 3 new shops:", s:["Nova Shop", "Reclaim Iconic Droid Shop", "Super Rebirth Shop"]},
 {t:"Added new bonuses after Super Rebirthing, these bonuses are sold at the Nova Shop:", s:[
  {t:"Core Upgrades", s:[
   {t:"Max Health Boost", s:["Gain more health"]},
   {t:"Damage Boost", s:["Deal more damage."]},
   {t:"Credits Multipier", s:["More credits per droid."]},
   {t:"Flawless Char,", s:["More chance for crafting flawless droids."]},
   "Movement Speed Increase",
   {t:"Double Daily Quest", s:["Resets daily quest once per day after compleating the first 3."]},
   {t:"Pickaxe Mastery", s:["Keep 5 pickaxe levels when Super Rebirthing."]},
   {t:"Jawa Bartering", s:["Chance to get double rewards after selling a droid."]},
   {t:"Super Crates", s:["Find better crates around the world."]}]},
  {t:"Workshop Boost", s:[
   {t:"Lounge slots.", s:["Add 4 more lounge spots."]},
   {t:"Rebirth Droid Alert", s:["Receive a notification when a droid you need for rebirth spawns."]},
   {t:"Upgrade Chip Scrap", s:["Receive upgrade chips from the scrap station."]},
   {t:"Scrap Value", s:["Receive more credits from the scrap station."]},
   {t:"Blueprint Scrap", s:["Receive blueprints from the scrap station."]},
   {t:"Crafting speed", s:["+% droid crafting speed."]},
   {t:"Blueprint Storage", s:["Unlock 3 offline blueprint storages in your base."]},
   {t:"Collect All", s:["Unlock a Collect All button for all specific droid classes."]},
   {t:"Blueprint Vendor", s:["Adds a vendor to your shipyard for selling droids"]}]}]},
 "Added 3 new base paints all availabe trough the Nova Shop.",
 "Added the droiddex page for CB-23.",
 "Iconic droids can now be bought in the Nova Shop."]},
{v:"v1.15", n:"More Lounge", d:"6 June 2026", i:[
 "Mantling now works in player bases.",
 "Blueprints no longer have unpredictable physics when thrown around the player base.",
 {t:"Rebirth Updates:", s:["Added 4 new lounge slots for rebirth 17-20.", "Added offline gain speed to the rebirth rewards.", "Increased the credits multiplier received from rebirths."]}], f:[
 "Game would crash after a recent fortntie update.",
 "Blueprints would display the wrong droid and rarity.",
 "Players could gain infinte shields with the changing booth.",
 "Credit multipliers would stack twice if it's applied to multiple sources."]},
{v:"v1.14", n:"", d:"2 June 2026", i:[
 {t:"Upgrade Chips updates:", s:["Removed the mythic mission giving Upgrade Chips.", "BB8's perk now has a 100% Upgrade Chip pickup.", "Upgrade Chips pickup in the world are reduced by 1.", "Selling epic/legendary rarity droids now give 3x more upgrade chips."]},
 {t:"Beskar updates:", s:["Rainbow droids can now be upgraded into Beskar droids with 12000 Upgrade Chips.", "The Beskar timer now spawns 1 Beskar blueprint per player. Meaning if there are 5 players in a server, 5 blueprints will spawn.", "Added a new 6:00 astromech mission called Beskar Missions that rewards the players with Rainbow and Beskar droids."]},
 {t:"Daily Quest Updates:", s:["Daily Quest resets after 22 hours instead of 24.", "Daily Quest now correctly weigh your base's progression when generating a blueprint"]},
 "Added event timer for the Beskar Event re-run.",
 "Losing a droid and relogging the game may recover the lost droid (if the workbench is still open)."], f:[
 "Slots at the weapon wall were missing."]},
{v:"v1.13.1", n:"Beskar", d:"31 May 2026", i:[
 "Reduced the price of legendary Beskar blueprints."]},
{v:"v1.13", n:"Beskar", d:"30 May 2026", h:["Beskar Event"], i:[
 "Introduced a new rarity tier, Beskar, available for all droids.",
 {t:"Sandcrawler additons:", s:["Beskar droids can now spawn in the Sandcrawler Shop.", "Added a new timer next to the Rainbow timer, showing when the next guaranteed Beskar droid will appear."]},
 "Added Rebirths 21, 22 and 23.",
 {t:"Base additions:", s:["The lounge area has been expanded."]},
 {t:"Added two new base paints:", s:["Beskar Paint", "Super Beskar Paint"]},
 "More droids can be obtained via Daily Quest rewards and Astromech Mission rewards.",
 "Astromech Companions are slightly better.",
 {t:"Cantina Quest updates:", s:["Quest now provide more credits.", "Quest no longer give droids.", "Quest no longer have a cooldown."]},
 {t:"Super Rebirth area updates:", s:["Added a changing booth.", "Added blueprint holders.", "Added new NPC droids to the Super Rebirth area replacing the three BB-9.", "Added a new NPC droid to the shop behind the Super Rebirth area replacing the two Jawa's."]},
 "Removed the \"Rebirth 1 Time\" quest from the Daily Quest.",
 "Updated portraits for Variants.",
 "Added new rings around the map.",
 "Added Beskar variants to the Droiddex.",
 "Added dialogue for the Boss BB-9 found in the cantina.",
 "Changed the name of BU-4D to B-U4D to match it's in-universe counter part.",
 "Removed the Imperial hovercrafts and little areas from the Mandalorian Event from the open-world."], fh:"Bug Fixes:", f:[
 "Flawless Droids lose their Flawless status after upgrading it with Upgrade chips."]},
{v:"v1.12", n:"", d:"28 May 2026", i:[
 "Player names are now displayed to the holograms at each player's base.",
 "Added countdown for the Beskar Event.",
 "Crafting a Flawless droid will now be displayed in the message feed.",
 "Updated the look for Diamond and Rainbow droid to reduce the glow and to make them have a more uniform look."], f:[
 "Droidex would still say \"Mythic\" instead of Iconic."]},
{v:"v1.11.2", n:"Mandalorian Event", d:"", f:[
 "Dropping off Beskar at a specific spot at the landing dock could glitch, causing players to receive double the intended amount."]},
{v:"v1.11.1", n:"Mandalorian Event", d:"", f:[
 "Breaking crates from the Imperial bases with a blaster would cause the cargo not to break during the Mandalorian Event.",
 "Dropping off Beskar at the landing dock could glitch, causing the players to receive double the intended amount."]},
{v:"v1.11", n:"Mandalorian Event", d:"23 May 2026", h:["24 May 2026", "Mandalorian Event"], i:[
 "Start of the Mandalorian Event.",
 "Added a new iconic droid: IG-11 Marshal to the game.",
 "Added a new epic droid: Gunrunner to the Sandcrawler Shop.",
 "Added Flawless Droids, which can be very rarely obtained after crafting a droid.",
 {t:"Added four new base paints:", s:["Flawless Paint", "Super Flawless Paint", "Ringmaster Paint", "Mandalorian Workshop Paint (Event Exclusive)"]},
 "Added a new description in the Droid Dex showing the number of unique Flawless droids the player has collected.",
 "Added a new jetpack challenge.",
 "Added three new areas with Imperial hovercrafts related to the Mandalorian Event.",
 "Added the Droid Dex entry for IG-11 Marshal.",
 "Improved optimization in some areas."], f:[
 "Several droid types could cause a localization issue during server callouts."]},
{v:"v1.10", n:"", d:"16 May 2026", i:[
 "Increased the Credits earned from Astromech Missions."], f:[
 "The event icon, 2x Credits, and 2x Upgrade Chips indicators could disappear after leaving and rejoining an event lobby during the Mister Bones Event.",
 "Credits could not be collected from some work stations.",
 "Mono-WLKR's blueprint showed the incorrect cost."]},
{v:"v1.09", n:"", d:"16 May 2026", i:[
 "Scrap Stations now provide credits to both you and the owner when you hit another player's station.",
 "Building a droid at the correct depot now grants a 10% crafting speed bonus.",
 "Increased companion follow distance.",
 "Increased blueprint variety from Astromech Missions.",
 "Added a droid icon to the sell confirmation UI to indicate which droid is being sold.",
 "Replaced Slap Juice with Nitro Splash in the Firing Range.",
 "Removed the 16:9 constraint on cinematics."], f:[
 "Droidex buttons did not work on mobile devices."]},
{v:"v1.08", n:"", d:"12 May 2026", i:[
 {t:"Readjusted the droid requirements for Rebirths 11-18.", s:["Higher rarities rebirths now scale across all variants of Legendary droids, not just Rainbow variants."]},
 "Removed the \"Sell a Rainbow Legendary Droid\" Daily Quest."], f:[
 "UI localization changes caused some interface text to display incorrectly."]},
{v:"v1.07", n:"", d:"9 May 2026", i:[
 "Added a confirmation button when selling droids.",
 "The number of Upgrade Chips is now displayed on the droid sell button.",
 "Controller back buttons can now be used to close most menus.",
 "Missions now provide more relevant rewards."], f:[
 "Daily Mission text would appear incorrectly in some languages."]},
{v:"v1.06", n:"", d:"6 May 2026", i:[
 {t:"Upgrade Chips Updates:", s:["Pickup Upgrade Chips can now grant 1-3 chips instead of always just 1.", "Selling Gold, Diamond, and Rainbow droids now grants more Upgrade Chips."]},
 "The Legendary and Mythic Astromech Missions have had their duration reduced.",
 "Astromech Mission rewards have been improved, increasing the chance of obtaining better variants.",
 "Some Legendary droids have received stat changes.",
 "The start time of the BB-8 event has been changed to 10:00 AM ET on Saturday and Sunday."]},
{v:"v1.04", n:"", d:"5 May 2026", i:[
 "Selling Gold, Diamond, and Rainbow droids now grants Upgrade Chips.",
 "Droid rarity is now displayed in the message feed.",
 "The Weapon Wall has been adjusted.",
 "Workshop invincibility has been reworked: only the workshop owner is invincible, while other players inside can now be damaged and eliminated.",
 "The Lucky Pit Droid now supports Legendary droids.",
 "Increased companion follow distance.",
 "Mission rewards have been rebalanced.",
 "Added a Matchmaking Portal in front of the Cantina."], f:[
 "Droid Collection would be reset."]},
{v:"v1.03", n:"", d:"3 May 2026", i:[
 "Added mutation labels for droids on the Rebirth screen.",
 "Droids now walk away sadly after being sold at a crafting station.",
 "Improved Upgrade Chip drop rates from Daily Tasks and world activities.",
 "Improved base loading performance."], f:[
 "Fixed an issue where credits and materials caused a blur.",
 "Fixed an issue where the tutorial could cause a softlock."]}
];
/* Droids shown on a patch: the ones it introduces or mentions (names as in the Droidex). */
window.PATCH_DROIDS = {
"v1.43.2": [
"Boss B9"
],
"v1.43": [
"B1 Mercenary",
"B2EMO",
"Boss B9"
],
"v1.42": [
"B1 Mercenary",
"B2EMO"
],
"v1.41": [
"KL-NK",
"TDA",
"Cyclo-Grav",
"ECG"
],
"v1.40": [
"AX-L",
"BB9",
"BI-Bit",
"Chopper",
"HV-EE",
"Ion Probe",
"KL-NK",
"LFT-3R",
"MO-TRO",
"Quad Sentry",
"SKM-MR",
"STRD-3",
"Tor-Q"
],
"v1.38.4 & v1.38.5": [
"BB-8"
],
"v1.38.3": [
"BB-8"
],
"v1.38": [
"ARG",
"BB-8",
"WHL-EX"
],
"v1.37.3": [
"Scourge Prime"
],
"v1.37.1": [
"Scourge Prime"
],
"v1.37": [
"Scourge Prime"
],
"v1.36.1 & v1.36.2": [
"Scourge Prime"
],
"v1.36": [
"Scourge Prime"
],
"v1.35": [
"CB-23",
"WG-22"
],
"v1.34": [
"EG-58",
"EGL",
"KT",
"MPH",
"PLNK",
"ECG",
"WG-22",
"R2",
"B2 Heavy"
],
"v1.32": [
"LOW-MO"
],
"v1.31": [
"C-3PO",
"CB-23",
"R2-D2"
],
"v1.30": [
"SA-5",
"LOM",
"PZ",
"TDA",
"C-3PO",
"D-0"
],
"v1.29": [
"D-0"
],
"v1.28": [
"D-0"
],
"v1.27": [
"WHL-EX",
"ZRO-TEC",
"BTL-R",
"N-UL",
"SCRP-R",
"ARM-Core",
"OPT-AR",
"RO-TOR",
"FUS-3",
"QIK-Bit",
"ORB-XL",
"RIV-3T",
"LUG-G",
"LOW-MO",
"AXI-Pod",
"SRV-O",
"X-ONK"
],
"v1.26": [
"CB-23"
],
"v1.24.1": [
"Chopper"
],
"v1.24": [
"Chopper"
],
"v1.23": [
"Chopper"
],
"v1.23.2": [
"CB-23",
"R2-D2"
],
"v1.22.1": [
"C-3PO"
],
"v1.22": [
"C-3PO"
],
"v1.21.1": [
"C-3PO"
],
"v1.20": [
"C-3PO",
"CB-23",
"R2-D2"
],
"v1.19.2": [
"Snow Mouse",
"RIC",
"Loadlifter",
"LEP",
"RIC-1200",
"DRFT-R",
"Cyclens",
"MO-Trak",
"TRI-TEK",
"IG",
"KX"
],
"v1.19.1": [
"R2-D2"
],
"v1.19": [
"R2-D2"
],
"v1.18": [
"R2-D2"
],
"v1.17.2": [
"DJ-R3X"
],
"v1.17.1": [
"DJ-R3X"
],
"v1.17": [
"DJ-R3X"
],
"v1.16": [
"CB-23"
],
"v1.14": [
"BB-8"
],
"v1.13": [
"B-U4D"
],
"v1.11": [
"Gunrunner",
"IG-11 Marshal"
],
"v1.10": [
"Mister Bones",
"Mono-WLKR"
],
"v1.06": [
"BB-8"
]
};
