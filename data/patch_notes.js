/* Patch notes, copied as written in the game's update log (star-wars-droid-tycoon.fandom.com, "Droid Tycoon Update Log - 2026"), newest first.
   Each entry: v = version, n = name, d = date, c = optional color for the name, i = list of lines, f = bug fixes.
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
 "Players doing the the tutorial should no longer deal damage to other players."]}
];
