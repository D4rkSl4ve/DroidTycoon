/* Droid traits for the Guides tab (Droids > Droid Traits).
   What each trait does is worded as the game's Trait Scanner shows it; the level values (Default / Gold / Diamond / Rainbow), the slot each one works in and the Iconic droid that owns each Iconic trait are common game knowledge, cross-checked with community guides.
   n = name, f = icon path (../images/..., as the pages use it), slot = where it works, lv = value at Default/Gold/Diamond/Rainbow, d = description (Rainbow-only and Iconic traits), droid = the Iconic droid, best = player-confirmed best use, note = extra */
window.TRAITS = {
 "reg": [
  {
   "n": "Credit Per Second Multiplier",
   "f": "../images/credit-per-second-multiplier_trait.png",
   "slot": "Worker or Astromech",
   "d": "Credits Per Second",
   "lv": [
    "+10%",
    "+20%",
    "+35%",
    "+50%"
   ]
  },
  {
   "n": "Pickaxe Level",
   "f": "../images/pickaxe-level_trait.png",
   "slot": "Companion",
   "d": "Pickaxe Level",
   "lv": [
    "+2",
    "+4",
    "+6",
    "+10"
   ]
  },
  {
   "n": "Health",
   "f": "../images/health_trait.png",
   "slot": "Companion",
   "d": "Max Health",
   "lv": [
    "+50",
    "+100",
    "+150",
    "+250"
   ]
  },
  {
   "n": "Crafting Speed",
   "f": "../images/crafting-speed_trait.png",
   "slot": "Companion",
   "d": "Crafting Speed",
   "lv": [
    "+5%",
    "+10%",
    "+15%",
    "+25%"
   ]
  },
  {
   "n": "Crit Rate",
   "f": "../images/critical-chance_trait.png",
   "slot": "Companion",
   "d": "Crit Rate",
   "lv": [
    "+5%",
    "+10%",
    "+15%",
    "+25%"
   ]
  },
  {
   "n": "Critical Amount",
   "f": "../images/critical-amount_trait.png",
   "slot": "Companion",
   "d": "Critical Amount",
   "lv": [
    "+10%",
    "+20%",
    "+30%",
    "+50%"
   ]
  },
  {
   "n": "Upgrade Chip Bonus",
   "f": "../images/upgrade-chip-bonus_trait.png",
   "slot": "Companion",
   "d": "Upgrade Chips",
   "lv": [
    "+20%",
    "+40%",
    "+60%",
    "+100%"
   ],
   "best": "Cheap Common droids off the belt (Gonk, Mouse), re-rolled until Rainbow (+100%), as companions. Each one adds its percentage at the Chip Stations."
  },
  {
   "n": "Scrap Specialist",
   "f": "../images/scrap-specialist_trait.png",
   "slot": "Companion",
   "d": "Credits from Scrap Stations",
   "lv": [
    "+10%",
    "+20%",
    "+30%",
    "+50%"
   ]
  },
  {
   "n": "Fusion Expert",
   "f": "../images/fusion-expert_trait.png",
   "slot": "Companion",
   "d": "Pickaxe Amount on Fusions",
   "lv": [
    "+20%",
    "+40%",
    "+70%",
    "+100%"
   ]
  },
  {
   "n": "Mission Efficiency",
   "f": "../images/mission-efficiency_trait.png",
   "slot": "Astromech",
   "d": "Astromech Mission Speed",
   "lv": [
    "+5%",
    "+10%",
    "+15%",
    "+25%"
   ],
   "note": "Only rolls on Astromech droids; it does nothing in a worker slot (game version 1.38.0 and later)."
  },
  {
   "n": "Offline Earnings",
   "f": "../images/offline-earnings_trait.png",
   "slot": "Worker or Astromech",
   "d": "Total Offline Earnings",
   "lv": [
    "+2%",
    "+4%",
    "+6%",
    "+10%"
   ]
  }
 ],
 "rb": [
  {
   "n": "Passive Credits",
   "f": "../images/passive-credits_trait.png",
   "slot": "Companion",
   "d": "25% Credits/5sec as Companion"
  },
  {
   "n": "Overclocked",
   "f": "../images/overclocked_trait.png",
   "slot": "Companion",
   "d": "Doubles Companion Bonus"
  },
  {
   "n": "Chip Finder",
   "f": "../images/chip-finder_trait.png",
   "slot": "Companion",
   "d": "100% Upgrade Chips when Building Droids"
  },
  {
   "n": "Fusion Preservation",
   "f": "../images/fusion-preservation_trait.png",
   "slot": "Fusion",
   "d": "Droid kept if used in fusion, then trait locks"
  },
  {
   "n": "Golden Splash Refill",
   "f": "../images/golden-splash-refill_trait.png",
   "slot": "Companion",
   "d": "Gives Gold Splash / 45s While Hitting Depot"
  }
 ],
 "ic": [
  {
   "n": "Upgrade Chip Master",
   "f": "../images/upgrade-chip-master-iconic_trait.png",
   "iconic": 1,
   "droid": "BB-8",
   "slot": "Worker or Astromech",
   "d": "Companion bonus stays active while working (BB-8's perk is 2x Upgrade Chips, and with the trait he doesn't use a companion slot)",
   "best": "BB-8. Working at a Chip Station he doubles the chips collected."
  },
  {
   "n": "Lifesteal",
   "f": "../images/lifesteal-iconic_trait.png",
   "iconic": 1,
   "droid": "Mister Bones",
   "slot": "Companion",
   "d": "Heal 20% HP when defeating enemies"
  },
  {
   "n": "Blueprint Protector",
   "f": "../images/blueprint-protector-iconic_trait.png",
   "iconic": 1,
   "droid": "IG-11 Marshal",
   "slot": "Companion",
   "d": "No one can pick up your blueprints"
  },
  {
   "n": "Fusion Master",
   "f": "../images/fusion-master-iconic_trait.png",
   "iconic": 1,
   "droid": "D-O",
   "slot": "Worker or Astromech",
   "d": "Companion bonus stays active while working"
  },
  {
   "n": "Crit Expert",
   "f": "../images/crit-expert-iconic_trait.png",
   "iconic": 1,
   "droid": "Chopper",
   "slot": "Companion",
   "d": "Guarantees first Multi Crit"
  },
  {
   "n": "Double Crate Chance",
   "f": "../images/double-crate-chance-iconic_trait.png",
   "iconic": 1,
   "droid": "R2-D2",
   "slot": "Astromech",
   "d": "50% two crates from Astromech. While R2-D2 is in a mission slot, every other mission slot also gets the chance at 2 crates per mission."
  },
  {
   "n": "Droid Sell Master",
   "f": "../images/droid-sell-master-iconic_trait.png",
   "iconic": 1,
   "droid": "C-3PO",
   "slot": "Worker or Astromech",
   "d": "Companion bonus stays active while working"
  },
  {
   "n": "World Mission Master",
   "f": "../images/world-mission-master-iconic_trait.png",
   "iconic": 1,
   "droid": "DJ R-3X",
   "slot": "Worker or Astromech",
   "d": "Companion bonus stays active while working"
  },
  {
   "n": "Flawless Duplicator",
   "f": "../images/flawless-duplicator-iconic_trait.png",
   "iconic": 1,
   "droid": "WG-22",
   "slot": "Companion",
   "d": "Flawless Build Provides Blueprint"
  },
  {
   "n": "Hyperdrive",
   "f": "../images/hyperdrive-iconic_trait.png",
   "iconic": 1,
   "droid": "CB-23",
   "slot": "Astromech",
   "d": "3x CB-23 Mission Rewards"
  },
  {
   "n": "Hive Mind Master",
   "f": "../images/hive-mind-master-iconic_trait.png",
   "iconic": 1,
   "droid": "Scourge Prime",
   "slot": "Worker or Astromech",
   "d": "+5 Hive Mind count for Scourge droids. Unconfirmed whether a Protocol slot counts as working."
  },
  {
   "n": "Salvage Burst",
   "f": "../images/salvage-burst-iconic_trait.png",
   "iconic": 1,
   "droid": "B2EMO",
   "slot": "Companion",
   "d": "Full Scrap Repairs give bonus Upgrade Chips"
  },
  {
   "n": "On Retainer",
   "f": "../images/on-retainer-iconic_trait.png",
   "iconic": 1,
   "droid": "B1 Mercenary",
   "slot": "Worker or Astromech",
   "d": "Companion bonus stays active while working"
  },
  {
   "n": "Family Business",
   "f": "../images/family-business-iconic_trait.png",
   "iconic": 1,
   "droid": "Boss B9",
   "slot": "Worker or Astromech",
   "d": "Companion bonus stays active while working"
  }
 ]
};
