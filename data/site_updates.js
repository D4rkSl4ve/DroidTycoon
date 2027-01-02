/* The site's own update history (this helper, not the game), newest first. Version numbers are v1.0NN (the game's are v1.NN).
   Each entry: v, n = short name, d = date, t = optional time (US Eastern), secs = [{h: heading (may be empty), l: [lines]}]. A line is text or {t, s:[sub lines]}; **bold**, *italic* and `code` work. */
window.SITE_UPDATES = [
 {
  "v": "v1.027",
  "n": "Scourgedex: Art on or off",
  "d": "2 January 2027",
  "secs": [
   {
    "h": "",
    "l": [
     "**A new Art: On / Art: Off button** next to **Notes**, in the top-right corner of the Scourgedex. It turns the artwork at the bottom of the screen on or off, for the times it covers droids on a small phone. Your choice is saved.",
     "**On a phone it starts off,** so nothing is covered. On a tablet or PC it starts on."
    ]
   }
  ],
  "t": "12:50 AM"
 },
 {
  "v": "v1.026",
  "n": "Scourgedex: Ready to submit",
  "d": "2 January 2027",
  "secs": [
   {
    "h": "",
    "l": [
     "**A new Ready to submit page.** Tap the purple **SUBMIT** ribbon (under **ADD TO SCOURGEDEX**, next to the search box). Enter the Scourge droids as seen at the Submit screen, each copy on its own and in the same order as the game (up to 9 of one droid). Tap a name, or press Enter when it is an exact name. The 🗑️ in the box clears what you typed. The **book** (with **Back to Scourgedex** under it) takes you back to the Scourgedex.",
     "**Each droid gets its own tile and advice.** The purple **SUBMIT** ribbon means submit it (tap it). **Spare** means nothing needs it, so turn it in for chips and credits. **Fusion Ingredient** (ribbon and pill) means it is an ingredient of a Fusion Recipe you have not made yet, so hold it. A plain SUBMIT tile shows a running count (for example 87/101), and the hover shows the **Scourge Crate** (every 5 droids you submit gives one).",
     "**Fusion Recipe droids shown empty.** Under an ingredient is each recipe droid as an empty picture with its name, and its 3 ingredients as chips: **white** no mark, **purple** Scourge, **yellow** Stellar/Kyber. Tap a chip once for a Scourge, twice for a Stellar/Kyber, a third time to clear it. Marking a droid's own chip as the Scourge keeps that copy for that recipe.",
     "**Fusion Ready.** When all three are marked with a Scourge among them, a green **Fusion Ready** bubble shows under that recipe. Once you have fused it, **tap its empty picture to submit it** (this only works when it is Fusion Ready).",
     "**Notes.** The red note icon on a tile says **See Fusion Note.** (tap it to open the Notes). The **Notes** button under **Close** opens them too: the Scourge droid must be in the left-most pad at the Fusion Table, the middle/right pad must be Stellar or Kyber droids, and Fusion Classes and Random Fusions follow the same rule.",
     "**Undo.** **↶ Undo** under the search box (and on Ready to submit), or **Ctrl+Z**, takes back your last 40 steps, on each page.",
     "**Fixed:** a droid you had already marked as the Scourge for a recipe (for example MPH for STRD-3) could still say SUBMIT. It now shows **Fusion Ingredient** and is held for that recipe."
    ]
   },
   {
    "h": "Scourgedex buttons",
    "l": [
     "**The Scourgedex buttons show the SCOURGEDEX logo** (Droidex button and the Tools card), like the Scourgedex pill in Ready to submit. The Droidex hover says **Scourgedex Tracker • Scourge Fusion Guide • Scrap for Scourge Crates**, and so does the line under Scourgedex in Tools."
    ]
   },
   {
    "h": "Scourgedex: the top of the page",
    "l": [
     "**The search box now says Scourgedex Search,** with a 🗑️ inside it instead of the ✕. It stays the same size and place on every page.",
     "**Smaller Close (✕),** and a **Notes** button below it."
    ]
   }
  ],
  "t": "12:10 AM"
 },
 {
  "v": "v1.025.1",
  "n": "Scourgedex search: spaces",
  "d": "1 January 2027",
  "secs": [
   {
    "h": "",
    "l": [
     "**Fixed:** the Scourgedex search box would not take the space bar, so a name with a space (B1 Battle, Snow Mouse) could not be typed. It types normally now, and the hover tip on the box still shows."
    ]
   }
  ],
  "t": "5:40 PM"
 },
 {
  "v": "v1.025",
  "n": "Scourgedex: search",
  "d": "1 January 2027",
  "secs": [
   {
    "h": "",
    "l": [
     "**A search box under the Scourgedex logo.** Type a droid's name (part of a name works, and L0 or LO both find L0) and it shows the droid with its picture **on** (purple) if you submitted it, **off** (gray) if not. Tap it to mark it.",
     "**Fusion Recipes it is part of:** under the droid, every Scourge droid whose recipe uses it as an ingredient, with the picture off and its 3 ingredients, so you can mark what you have (once for a Scourge, twice for a Stellar/Kyber). A droid that is not in the Scourgedex but is an ingredient shows as a plain picture, and the search says when a droid is not an ingredient of any recipe.",
     "**Getting back:** tap the **✕** next to the search box and you are back in the Scourgedex. **Esc** clears the search first; a second Esc closes the Scourgedex."
    ]
   }
  ],
  "t": "3:55 PM"
 },
 {
  "v": "v1.024",
  "n": "Tools: the Nova Shop card",
  "d": "1 January 2027",
  "secs": [
   {
    "h": "",
    "l": [
     "**A new Nova Shop card in the Tools tab**, made like the game's Nova Shop: the tabs down the left (Featured, Core Upgrades, Workshop, Cosmetic, Lobby Boosts, Iconic Droids), the cyan lines, each perk with its picture from the game (gray until you buy it, green once you have), and a detail card on the right. The price button is yellow with the Nova Crystal in front of the cost, with a **-** and a **+** on either side.",
     "**Perks that need another perk first** say what they need instead of \"Locked\"; tap that button and it takes you to the perk you need. A maxed perk says **Max Rank**, shows a yellow circled check, and has a **Max** button and a **Left to Max** count; the **-** button takes back the last purchase, and shows the Nova Crystals you spent to max that perk.",
     "**Iconic Droids:** a droid you ever got (an event, a gift, the Nova Shop) shows **Unlocked**; one you never got shows its Nova Crystal price. Droids the game gave away at events have an **Event Earned** button (they cost 0, so they do not count as Nova Crystals spent). The card adds up the **Nova Crystals you spent**. Unlocked stays after a Super Rebirth, and the card says you get it back at the **Reclaim Iconic Droids** station with the **Loadlifter** for 1M credits.",
     "**Banner:** the Nova Shop's RIC-1200 and a Nova Crystal inside a cyan frame, with the Nova Shop logo.",
     "**If you are not signed in,** a warning line above the banner tells you the card's data only lives in this browser, with a Sign-In button like the header one. Signed in, the line is gone."
    ]
   },
   {
    "h": "Tools: the Reputation Reward Shop",
    "l": [
     "**A new Reputation Reward Shop card** in the same style, in the game's red: Boss B9's panel and contract board, your **Reputation Level** and **Syndicate Tokens**, and every perk you buy with Syndicate Tokens. Some perks also need a Reputation Level. It tells you how many Syndicate Tokens you are short.",
     "**Boss B9 is claimed at Reputation Level 40** (\"Unlock Boss B9 Iconic Droid at Level 40!\"). A large Syndicate Token picture sits in the banner."
    ]
   },
   {
    "h": "Iconic bar",
    "l": [
     "**Iconic droids you marked Unlocked** (in the Nova Shop or the Reputation card) now show in the **Iconic bar** on the Path Guide and the Base Map, first in the row, each with a **yellow check**. The hover says where to get it back (the Loadlifter, or Boss B9). Tap one and it goes to your **Unassigned Location**, as before."
    ]
   },
   {
    "h": "Tools: Nova Crystal Earnings",
    "l": [
     "**A new Nova Crystal Earnings card.** Type your current Rebirth (RB), your Nova Crystals (NC) and your Rebirth/Super Rebirth (SRB) goal. It shows the Nova Crystals you would have at that goal, what you earned along the Rebirths, the Super Rebirth payout, and the Nova Crystals you left uncollected compared with the last Rebirth, with the Credit and XP multipliers at your goal and at the last Rebirth.",
     "**It follows the game's rules:** a Super Rebirth pays out once, at the Rebirth you do it at; plain Rebirths from 19 to 20 onward add up.",
     "**It is driven by two tables** in the csv-imports folder (`nova_crystals_srb` and `nova_crystals_rebirth`). When the game adds Rebirth levels, add the rows to the CSVs and nothing else changes."
    ]
   },
   {
    "h": "The Scourgedex",
    "l": [
     "**A new Scourgedex tracker,** opened from the new **Scourgedex** button next to the droid count in the Droidex, and from a new **Scourgedex** card in the Tools tab. It looks like the game's screen (the logo, the smoky background, the page bar with Q and E, the Reward bar), with the 101 Scourge droids in the game's order, 21 to a page. **Tap a droid** to mark it submitted; missing ones are gray silhouettes. Your count and your **Prestige** number sit at the top-left.",
     "**Prestige:** once all 101 are in, the **Prestige** button works, **on Fridays only**. It asks first, then clears the droids and adds 1 to your Prestige number. Prestige gives +500 Nova Crystals and +1 Hive Mind (shown as text).",
     "**Still missing:** the droids you have not submitted show below, with a **Filter** (All, Common, Rare, Epic, Legendary, Mythic and **Fusion Recipe**, which works together with a rarity). Fusion Recipe droids show their 3 ingredients.",
     "**Mark the ingredients you have:** tap an ingredient once for a **Scourge** (black with purple text), twice for a **Stellar/Kyber** (bright yellow), a third time to clear it. When all 3 are marked, with at least one Scourge, the droid says **Ready to fuse**. A Scourge fusion needs one Scourge (placed in slot 1 at the Fusion Table); the other two can be Scourge, Stellar or Kyber. The marks are only yours: they do not look at your base.",
     "**Saved with your account:** what you submitted, your marks and your Prestige number sync like the rest of your saved data."
    ]
   },
   {
    "h": "Icons list",
    "l": [
     "New entries: **Nova Crystals**, **Syndicate Tokens**, **Nova Shop perk** and the **Maxed perk badge**."
    ]
   }
  ],
  "t": "1:25 AM"
 },
 {
  "v": "v1.023",
  "n": "Version on each tab",
  "d": "31 December 2026",
  "secs": [
   {
    "h": "",
    "l": [
     "**The small stamp on each tab now shows the version it last changed in** (for example **v1.022**) instead of the date and time. Every tab has one now, including Guides, and the stamp at the top of the outpost shows the outpost's version. A tab shows the version it last changed in. **Hover** a version for its name, number and date (for example *Guides v1.019 - 27 December 2026*); **tap** it and Guides opens on Patch Notes > Site Updates, scrolled to that version.",
     "**The View Options window is now called \"Outpost View Options\"** (the gear after the last tab), since it holds more than the bars now: the logo, the layout buttons and the Awake button too."
    ]
   },
   {
    "h": "Find a Droid, the droid's picture",
    "l": [
     "**The droid's picture:** each result now has the droid's picture right beside its rows (the rows are only as wide as they need, not the whole screen), as tall as the rows are, with a frame in its rarity color. Hover it for its name card; tap it to open its Droidex card."
    ]
   },
   {
    "h": "The Outpost",
    "l": [
     "**The main page is now the Outpost** (it was the hub): the page title, its View Options window, the version stamp card, the Icons list and the hover texts all say Outpost now."
    ]
   },
   {
    "h": "Move or swap on the Base Map",
    "l": [
     "**A new ⇄ Move button in a droid's pop-up** (tap the droid on the Base Map tab). Tap it, then tap an **empty station** and the droid moves there, or tap **another droid** and the two **swap places**. For example, swap your Gonk at WS4 with the droid in CP2, collect the chips, then swap them back. The trait, Kyber color and lock go with each droid. Blueprint holders are not valid targets, and a Protocol station only takes a Protocol droid. The stations that cannot be picked dim down; **Esc**, **Cancel** or a tap on blank space cancels."
    ]
   },
   {
    "h": "Traits belong to each droid",
    "l": [
     "**Every copy of a droid has its own trait.** Two Mice can have different traits, and a new droid you add (on the Base Map, from the Sandcrawler or from the Path Guide) always starts at **None**. The trait is saved on the station, so a move or swap takes it along, removing the droid throws it away, and Undo brings it back. This replaces saving one trait per droid name, which gave a second Mouse the first one's trait.",
     "**Base Map:** the trait row in a droid's pop-up and the badge on its tile are that copy's. The pop-up that opens when you buy or place a droid has a **Trait of (droid)** bar that sets the trait of the copy you are placing.",
     "**Droidex card:** the Trait section shows one trait row for each copy you have, marked with its station pin. A droid you do not have yet says to place it first.",
     "**What happened to your traits:** a droid you have only one of keeps its trait. If you have two copies of the same droid, both start with the old trait, so re-pick the one that differs. Iconic droids (one copy only) are unchanged."
    ]
   }
  ],
  "t": "12:24 AM"
 },
 {
  "v": "v1.022",
  "n": "Craft tables hold a droid",
  "d": "30 December 2026",
  "secs": [
   {
    "h": "",
    "l": [
     "**Base Map, the craft tables (WCT, ACT, BCT) now take a droid:** pick a droid and variant like on any other station, any droid on any table. It counts as crafted, so the Path Guide, the Sandcrawler, Ready for Rebirth and the upgrade, chip and Kyber hovers all see it. It is there so you can enter a droid quickly and get the numbers back without logging every game step. The Path Guide's station list offers the craft tables too. An empty table still looks dotted."
    ]
   },
   {
    "h": "Find a Droid shows more",
    "l": [
     "**Droidex row:** a search result now starts with **Droidex ›**, the droid's name in its rarity color and the class pill and rarity on the right, the same as on every card. Tap it and the Droidex tab opens on that droid's card.",
     "**Bubbles, as in the bars:** every result row (Droidex, Base Map, Path Guide, Fusion Plan) now holds its content in a bubble with a left line in the droid's rarity color; the Droidex bubble has the name, class pill and rarity side by side, and the Base Map location is the pin pill.",
     "**Hover cards, as everywhere else:** hovering a row label (Droidex ›, Unassigned ›, Base Map ›, Path Guide ›, Fusion Plan ›), the droid, the location pin or any pill now shows the same styled card as the other tabs instead of a plain browser tooltip.",
     "**Names in rarity colors:** the droid names in the Path Guide and Fusion Plan rows (the Recipe text) now wear their rarity colors too.",
     "**Unassigned row:** a droid that waits in the Unassigned Location (bought, or marked as owned) now shows an **Unassigned ›** row with the same pill as the bar, one per copy. Tap it to pick its station right there, so a droid you remember buying but cannot find is one tap away.",
     "**Fusion Plan row:** when the droid is in the Fusion Plan (its recipe is ready, one droid away, tracked or has ingredients to get, or it is an ingredient of such a recipe) a **Fusion Plan ›** row says so. Tap it to open the Fusion Plan. Droids that are not in it get no row."
    ]
   },
   {
    "h": "Bars line up",
    "l": [
     "**Bars that share a line** (for example Upgrades, Fusion Plan and Suggestions): each bar's content is now centered in its box, whatever the height of the taller bar next to it, so the icons and titles line up.",
     "**Fusion, Chips and Kyber bar:** the two buttons now read **Fusion Recipes for Path**, then **Fusion Plan**, the same order as the lists below them.",
     "**Upgrades bar (1 or 2 Lines):** its droid bubbles lost their extra margin and a little padding, so the bar is 40px tall instead of 49px, the same as Fusion and a bar that shares its line is no longer taller than the rest.",
     "**Icon, title and pills on one middle line** in every bar (the Suggestions 💡 and title sat about 3px lower than its pills).",
     "**The ⚙ in every bar** (Sandcrawler, Path Guide, Unassigned Location, Upgrades) is lifted 2px so it is centered on the bar title instead of sitting low.",
     "**Path Guide bar:** the title, the droid cards, the credits card and the Kyber card now sit on one middle line."
    ]
   },
   {
    "h": "Droid names in rarity colors",
    "l": [
     "**Sandcrawler bar (top of the hub):** each droid name now wears its rarity color (Common grey, Rare blue, Epic purple, Legendary orange, Mythic pink, Iconic gold), on a small dark capsule inside the pill so it reads on every variant color.",
     "**Droidex tiles:** the droid name on every tile (Compact, Comfortable and In-Game rows) is in its rarity color, as on the Base Map."
    ]
   },
   {
    "h": "Phone: tabs in a menu",
    "l": [
     "**One menu button (☰) replaces the row of tabs:** it shows the name of the open tab. Tap it for the list, pick a tab, and only that tab stays open (the others close, so the phone shows one tool at a time). Tap outside, press Esc or tap inside the tool to close the list. The ⚙ for the notification bars stays beside it. PC and Tablet layouts keep the tab row. Icon in the Icons list under **Tabs menu (phone)**."
    ]
   },
   {
    "h": "Cleaner top bar",
    "l": [
     "**Logo off switch:** the gear at the end of the tabs (View Options) has a new **Logo** row: turn the Star Wars Droid Tycoon logo off and the top bar loses its height. The tabs stay centered. It is remembered.",
     "**Layout buttons as icons:** a new **Layout buttons** row in the same window switches Auto, Phone, Tablet and PC from words to small icons (🔄 📱 📋 🖥️). Hover one for its name. Both icon sets are in the Icons list under **Layout icons**.",
     "**Awake as one icon:** an **Awake button** row in the same window turns \"Awake: On / Off\" into a single small icon: ☀ on green when the screen stays awake, 🌙 on amber when it may turn off. About a third of the width. Hover for the name; both are in the Icons list under **Awake (icon)**."
    ]
   }
  ],
  "t": "5:52 PM"
 },
 {
  "v": "v1.021",
  "n": "Traits on a droid",
  "d": "30 December 2026",
  "secs": [
   {
    "h": "",
    "l": [
     "**Droidex card, new Trait section:** a drop-down with **None** and every trait that droid can roll, shown with the triangle trait badge (Rainbow color for regular traits, orange for an Iconic trait; an Iconic droid's own trait is marked **(Recommended)**). Pick the trait the droid rolled and its badge shows next to the drop-down.",
     "**The drop-down shows pictures and numbers:** each trait has its badge, and under the name its four values in color, Default, Gold, Diamond, Rainbow (Rainbow is the last and strongest). Rainbow-only and Iconic traits show what they do instead. **Hover a trait in the list** to read what it does. **Esc** or a tap on blank space closes the list without changing anything.",
     "**Base Map:** press a droid and its pop-up has a **Trait** row with the same picture list and lock. The pop-up that opens when you buy or move a droid and place it (Buy, Droidex, Path Guide) has a **Trait of (droid)** bar on top, so you can set the trait while you place it.",
     "**Three more Iconic traits** added to the list: **Salvage Burst** (B2EMO), **On Retainer** (B1 Mercenary) and **Family Business** (Boss B9). Their pictures are new files: `images\/salvage-burst-iconic_trait.png`, `images\/on-retainer-iconic_trait.png` and `images\/family-business-iconic_trait.png`. D-0 now finds its Iconic trait (Fusion Master).",
     "**Golden Splash Refill fixed:** it gives Gold Splash every **45s** while hitting the Depot (the list said 2 minutes). Checked against the game's Eligible Traits screens for every Iconic droid: they all offer the same nine traits plus Golden Splash Refill, then their own Iconic trait, in the same order as the drop-down.",
     "**Critical Chance is now Crit Rate**, the name the game uses (Eligible Traits screen). Same trait, same picture; anything you already picked or locked under the old name carries over.",
     "**Base Map tiles: one up arrow for every upgrade.** The Kyber picture and the \"Yellow+\" tag are gone from the tile. A droid that needs a higher variant, Kyber included, or has an inactive Kyber, shows only the up arrow. Hover the tile for what it needs, the cost and the Kyber note.",
     "**Trait badge moved on Base Map tiles.** It no longer sits in the top-left corner. It now rides on the tile's left border, level with the droid name, so every name keeps its full width (the name shifts a few pixels to make room). Hover the badge for the trait's card: its picture, what it does, where it works, the four levels (Default to Rainbow) and a short suggestion (an Iconic droid is pointed to its own Iconic trait; traits with levels say a higher level gives more). A locked trait says it is not re-rolled at the Trait Scanner. A locked trait gets a small lock (about 10 px) at the bottom left of the badge. The droid's own lock stays at the top right. Both are in the Icons legend.",
     "**The Iconic bar (Base Map, Path Guide, Sandcrawler) now shows each Iconic droid's picture** (from /images) at the front of its pill, in place of the generic icon. If the droid has a trait, its badge shows after the name, with the small lock when the trait is locked. Hover the droid for its Iconic card (perk, trait, how to activate); hover the badge for the full trait card.",
     "**Iconic droids on the Droidex card no longer say \"Buy another from the Jawa\".** The Jawa does not sell them. One not in your base says to buy it at the Nova Shop (Loadlifter, Reclaim Iconic Droids station) for 1M credits, and its buy icon says the same on hover. One you already have shows no buy button; it says you can only have one at a time and to Return it at the Loadlifter and re-buy it for 1M credits.",
     "**Droidex lists:** the picked trait also shows at the top left of the droid tile, in the normal and the In-Game list.",
     "**Lock it:** once a trait is picked, a small 🔒 lets you lock it, so you remember not to re-roll that droid at the Trait Scanner (the game says it can't re-roll a locked trait). Hover the badge to see what the trait does and its Default, Gold, Diamond and Rainbow values.",
     "**Which traits are listed:** any droid can roll the regular and Rainbow-only traits. Iconic droids can't roll six of them (Credit Per Second Multiplier, Upgrade Chip Bonus, Mission Efficiency, Passive Credits, Overclocked, Fusion Preservation), and an Iconic trait is only listed on its own droid.",
     "**Super Rebirth** clears every droid's trait except on Iconic droids, which keep theirs (and the lock). **Reset game** clears them too.",
     "**Where the trait shows:** the picked trait is a badge at the **top left of the droid's picture** on the Droidex card, and at the **top left of the droid's tile on the Base Map** (the droid lock stays at the top right). The Base Map hover card shows the badge too, with a \"Trait:\" line and a 🔒 when it is locked.",
     "**Droidex view \"Iconics\":** a new button next to All, By Rarity, By Class and Fusion Recipe that shows only the Iconic droids.",
     "Traits are saved per droid name and travel with **Sign-In** sync. Trait badges are listed in the Icons legend."
    ]
   }
  ],
  "t": "12:59 AM"
 },
 {
  "v": "v1.020.1",
  "n": "Sign-In button",
  "d": "28 December 2026",
  "secs": [
   {
    "h": "",
    "l": [
     "The **☁ Account** button is now **☁ Sign-In**. It is **yellow** while you are not signed in, so it is easy to spot. Once you are signed in it turns plain with a **green dot** (an amber dot means it needs a look). The window itself is unchanged. The Icons list shows both looks under **Sign-In (sync)**."
    ]
   },
   {
    "h": "Find a Droid: voice search understands droid names",
    "l": [
     "**Sound-alike letters and numbers:** the voice engine writes letters and numbers as words, so the search now turns them back (\"are eight\" is R8, \"bee you for dee\" is B-U4D, \"L F T three R\" is LFT-3R, \"eg fifty eight\" is EG-58, \"L oh\" is L0, \"K T\" is KT).",
     "**How players say the names:** a built-in list of spoken names, for example Gonk (\"gunk\"), Mouse (\"house\"), B-U4D (\"beau ford\"), Proto-Roller (\"motorola\"), Trak-R (\"trucker\"), BTL-R (\"butler\"), Sen-Tri (\"century\"), Haul-R (\"hauler\"), BI-Bit (\"be it\"), ZRO-TEC (\"zero tech\") and KT (\"Katie\"). A name that is a letter or two off still finds the droid.",
     "**Did you mean…:** when it cannot be sure, a small panel under the box shows what it heard and the closest droid names. Tap one to find it. **Esc** or a tap on blank space closes it without changing anything.",
     "The microphone only works on the live site, not in the preview."
    ]
   }
  ],
  "t": "8:26 PM"
 },
 {
  "v": "v1.020",
  "n": "Phone layout",
  "d": "28 December 2026",
  "secs": [
   {
    "h": "",
    "l": [
     "**A small top:** on a phone (Layout **Phone**, or **Auto** on a narrow screen) the top of the page is one line with the logo, **Awake** and a **⋯** button. Tap **⋯** to show or hide Icons, Pop-ups, Layout and the version stamp.",
     "**Path and Rebirth on one line:** Path, the rebirth stepper, **↺** (Reset game, tap twice) and **↶** (Undo) share one line. Reset and Undo show just the symbol; the full name is in their hover.",
     "**Tabs stay as you know them** (wrapping rows, the ⚙ right after the last tab) with **Find a Droid** under them. The bar that stays on screen when you scroll is now much shorter, because the notification bars scroll away with the page.",
     "**Notification bars scroll away** with the page instead of riding in the sticky bar, so the tool you opened gets the screen. Their View Options still work the same.",
     "**Tap a tab, land on the tool:** opening a tab scrolls the page so the tool starts right under the tabs.",
     "PC and Tablet layouts are unchanged."
    ]
   },
   {
    "h": "Account (sync), optional",
    "l": [
     "A new **☁ Account** button next to Layout. Sign in with **Google** or **Discord** and your progress, Path Guide, Base Map, Sandcrawler, Cantina Traders, Fusion Plan and Tools follow you to every device. Your newest change to each item wins, and the first time on a new device you choose which copy to keep (\"Use the cloud copy\" or \"Use this device\"; **Esc** closes the window without changing anything). Your tab order, hidden notification bars, Layout and Tools card arrangement stay on each device.",
     "**Sync now** and **Sign out** are in the window, and **Delete my account and cloud data** (tap twice) removes everything saved in the cloud. What is on this device stays.",
     "Not signed in, nothing changes and nothing is sent anywhere.",
     "**☁ Account (sync)** is in the Icons list (both tables)."
    ]
   },
   {
    "h": "Tools tab",
    "l": [
     "**Every calculator starts collapsed** as just its title line. Tap a title to open it; it stays open for that visit. **Reset layout** collapses them all again."
    ]
   },
   {
    "h": "Small fixes",
    "l": [
     "**The lock in View Options:** the 🔒 / 🔓 lock in **Notification Bars View Options** (and in the **Path Guide** window) now changes its icon and tip the moment you tap it. Before, it locked but kept showing the open lock.",
     "**Symbols in Site Updates:** a few lines showed the code (such as u2699) instead of the symbol. They now show ⚙, ⋯ and 🔒 as they should."
    ]
   }
  ],
  "t": "5:40 PM"
 },
 {
  "v": "v1.019",
  "n": "Guides: pages, All and Search; Site Updates",
  "d": "27 December 2026",
  "secs": [
   {
    "h": "",
    "l": [
     "**Pages under each button:** tap **Droids** or **Patch Notes** and its pages show as buttons just below (Droids: Droid Traits; Patch Notes: **Game Updates** and **Site Updates**). Tap a page to open it. Tap the open page or the open button again to fold it.",
     "**☰ All:** a button next to the search box that lists every guide with its pages (and how many items each has). Tap one to go there.",
     "**Search the guides:** type two or more letters. It looks through the traits, the Game Updates and the Site Updates and lists what it finds with a few matching lines. Tap a result to open it (an update opens with its details). **Esc** clears the search.",
     "**Site Updates (new):** this helper's own history, newest first. Update numbers now look like **v1.019** (the game's own versions are v1.19, so the extra 0 tells them apart), with the date and time.",
     "**Patch Notes look:** each update line is only as wide as the longest title plus a little room, and opens when you **tap the line**. A **▸ / ▾** tick replaces the words \"Show details\". *Game Updates* is spelled with capital letters everywhere."
    ]
   },
   {
    "h": "Notification bars: View Options",
    "l": [
     "**⚙ View Options** (new: the small gear after the last tab, like the gear on the other bars): choose **which notification bars show**, drag them **up or down** to change their order, and drop one **next to another** so they share a line (for example Unassigned Location and Upgrades on one line), or on a dashed **New line here** strip to squeeze a bar onto its own line between two lines. Saved on this device. **Reset layout** puts them back. On a phone, two bars on one line stack by themselves when there is no room.",
     "**Suggestions has its own bar** now (it used to sit under the Sandcrawler list), so it can be moved or hidden like the others.",
     "**Upgrades bar options:** a ⚙ on the bar picks **1-Line, 2-Lines or Auto**, and which parts show: droid name, location, chip and Kyber cost, upgrade arrow. Each droid sits in its own **bubble** (edged in its rarity color), so it is clear which pills belong to which droid.",
     "**Same bubble look on more bars:** the droids in **Unassigned Location**, the **Suggestions**, the two **Fusion** buttons (Fusion Plan and Fusion Recipes for Path) and every recipe line inside them now sit in bubbles too. The left edge shows the droid's rarity color (the Fusion Recipes button has the red of its icon).",
     "**Lock:** next to *Reset layout* (here and in the Path Guide notification options) there is a 🔒. When it is on, Reset, moving the parts and the on/off switches wait until you unlock it, so nothing changes by accident."
    ]
   },
   {
    "h": "Tools tab",
    "l": [
     "**Rebirth Credit Timer: Active Bonus and B2EMO.** In the **Telemetry Update** (it used to be called *My account numbers*) there is now an **Active Bonus** slider (None, 1.5x, 2x, 2.5x, 3x, the same as the Chip Station Calculator) and a **B2EMO equipped** switch (2x Scrap Credits). Both multiply what one hit pays, so you no longer have to type a bigger Scrap Value level to make up for them. The line under the boxes shows the sum, for example *13.22B/s x (40 x 0.5) x 2 Active Bonus x 2 B2EMO*. If you type **One hit pays**, the card uses that number as it is (it already has the bonuses in it). With B2EMO equipped, the check line shows the two pops side by side, like the game does: the hit, then the same amount again with a small B2EMO icon (for example +13.87T, then B2EMO +13.87T), instead of one total.",
     "**Credits Per Second, with a picture:** in the Telemetry Update, *Credits Per Second* now has the **Offline Earning station** icon in front of it. Hover it (or tap it on a phone) to see where to read the number, with a picture of the station, for players who do not know what it is. New pictures: `images\/offline_earning-128.png` (icon) and `images\/offline_earning-420.png` (hover picture), made from `offline_earning-original.png`. It is also in the Icons list.",
     "**Scrap Value Level, with its icon:** *Scrap Value Level* has the **Scrap Value** icon in front of it. Hover it to see the way there, **Nova Shop › Workshop › Scrap Value**, with the Workshop and Scrap Value icons, to read your Level or buy more. New pictures: `images\/scrap_value-128.png` and `images\/workshop-128.png` (both in the Icons list).",
     "**Where is the Nova Shop?** The *Scrap Value Level* hover is now **Offline Earning Stats**: three numbered steps, each in its own card with a picture. **1 Go to the Nova Shop** (behind the Cantina and the platform, by the Super Rebirth droid; walk up to the gold droid under the NOVA SHOP sign), **2 Open the Workshop**, **3 Read your Scrap Value Level** (a new player sees Level 0; the price is what the next Level costs in Nova Crystals). It ends with a tip to raise your Scrap Value and your Credits Per Second (both multiply what each hit pays) and Mando's *This is the way...*. New pictures: `images\/this_is_the_way-128.png` (the Mando icon, also in the Icons list), `images\/nova_shop-128.png` (icon, also in the Icons list), `images\/nova_shop_location-420.png`, `images\/nova_shop_workshop-420.png`, `images\/nova_shop_scrap_value-420.png`.",
     "**Tap to open, tap to collapse:** a collapsed calculator opens with a tap **anywhere on it** (not only the ▴ tick), and an open one collapses with a tap on its **title line**. Taps inside the calculator, and the ⠿ move handle, do not open or collapse anything."
    ]
   },
   {
    "h": "Small fixes",
    "l": [
     "**Iconic droids are always shown locked** on the Droidex too (the fixed lock, no unlock), the same as in the Path Guide.",
     "**Fusion Plan:** a tap on blank space cancels the Fusing dialog (nothing is changed yet), like every other dialog.",
     "**Hover areas (Rebirth Credit Timer):** the hover now sits on the label and the box only, not on the whole empty row beside them."
    ]
   }
  ],
  "t": "5:38 PM"
 },
 {
  "v": "v1.018",
  "n": "Patch Notes, caught up",
  "d": "27 December 2026",
  "secs": [
   {
    "h": "",
    "l": [
     "**81 updates, v1.03 to v1.43.3** (May to Dec 2026), copied as written from the game's update log, newest first. Only v1.00 to v1.02 are not copied yet.",
     "**Colors like the official notes:** lines that start with *Added*, *New* or *Start of* are **green** (new), other lines are **orange** (improved), and **Bug Fixes** are **white**. A small legend with hover sits above the list. *The wiki does not mark new versus improved, so this is sorted by the wording.*",
     "**Droid pictures:** a small row at the top of each update shows the droids that update introduces or mentions (hover for the name).",
     "**Border:** each update is outlined in your **lightsaber glow** (the pop-up color you picked), and follows it when you change it.",
     "Some updates have several headings (for example v1.37, v1.22.1, v1.21.1); they are drawn as written."
    ]
   },
   {
    "h": "Changing a variant",
    "l": [
     "**Going lower asks twice.** When you tap a variant that is lower than the current one (Base Map station picker and move window, Path Guide My Droids), the button turns dashed and says **Tap again**; a second tap confirms. Going higher is still one tap. It disarms after 4 seconds or when you tap another button."
    ]
   },
   {
    "h": "Unassigned Location",
    "l": [
     "The hub's *Unassigned Location* bar now also lists droids you marked as **owned in the Path Guide** that have no place in your base yet (before it only showed Sandcrawler purchases). Tap one to place it; it leaves the list once placed."
    ]
   }
  ],
  "t": "2:19 PM"
 },
 {
  "v": "v1.017",
  "n": "Kyber Red, Yellow+ and 55 rebirths",
  "d": "27 December 2026",
  "secs": [
   {
    "h": "",
    "l": [
     "The game added **rebirths 51 to 55** and a new Kyber color, **Red**, above Yellow. Kyber **Yellow** is now written **Yellow+** (Red is the top one). The data builder reads the highest rebirth in the sheet (50 to 99), so the next time the game adds rebirths you only upload the new CSV; no code change. It writes `maxRebirth` into `paths_data.js` and a small `window.TY_META` (max rebirth and the Kyber color list) into `droids.js`.",
     "Every place that stopped at 50 now follows the real last rebirth through the new `TY.maxRb()`: the hub rebirth stepper, the Path Guide and Sandcrawler (loops, rulers, steppers, the rebirth window), and the derived data.",
     "A new red **Kyber Red** tag shows on the droids that need it. In the Chip Station Calculator the top level is now a half-yellow, half-red **Yellow or Red** pill (the game pays the same chips per minute for both), and a droid with either color sets it.",
     "New credit amounts for rebirths 51 to 55 are in the credits data (written like `26Qt`)."
    ]
   },
   {
    "h": "Droidex",
    "l": [
     "**Order:** the list reads left to right, row by row, like the game. **In-Game** (5 by 4) shows a \"Page 1 of 6\" label above each page, and when the screen is wide the pages sit **side by side** before wrapping below.",
     "**Card:** a new baseball-card look. It opens **next to where you tapped**, inside the part of the frame you can see (no more scrolling down to find it).",
     "**Droid pictures** switch in View Options. **In-Game rows** style for the icon lines.",
     "**Buy (Jawa) on every card**, owned or not: tap it when you buy another copy; it saves the blueprint as **Unassigned** and opens the location picker. Fusion droids are not sold by the Jawa, so their card shows a **Fuse it** block instead: each ingredient with its own Jawa (or a check mark when you already have it), \"have X of N\", and an **I fused it** button that saves the droid as Unassigned and opens the picker.",
     "**View Options** now has three switches: **Droid pictures**, **Station pins** (station pins, blueprint holder pins, crafting icon and the Unassigned pin together) and **Safe to sell**. *This corrects the v1.016 notes, which listed Blueprint holder pins and Not placed pin as separate switches.*"
    ]
   },
   {
    "h": "Lock (new)",
    "l": [
     "A small **🔓 / 🔒** on each placed copy of a droid: the Droidex card and tile, Path Guide > My Droids, and the Base Map station editor and the Base Map move window (tap the droid to get \"Which variant is it now?\"; the lock is under it) (the Base Map tile and hover card show the 🔒). Tap to lock or unlock.",
     "The lock goes **with the droid**: moving or swapping it on the Base Map carries the lock; selling or removing it clears the lock (the Base Map asks first: \"This droid is locked. Sell or remove it anyway?\"). Two copies of one droid lock independently. **Iconic droids are always shown locked** (a 🔒 that can't be unlocked: they are never Safe to Sell or used for a Fusion). Unassigned droids can't be locked.",
     "A locked droid **never shows Safe to Sell** (the 🔒 takes the spot of the 💰) and is **never used as a Fusion ingredient** (Path Guide fusion plan, Droidex Fuse it counts). **Ready for Rebirth ignores the lock.**",
     "Hover text explains the lock; it is in the Icons legend."
    ]
   },
   {
    "h": "Buy and Unassigned",
    "l": [
     "One standard **Buy (Jawa)** icon and one **Unassigned location** icon (new art, `buy_jawa-128.png`, `unassigned_blueprint-128.png`) on every tab. Working stations (xS#) count toward Ready for Rebirth; blueprint holders (xH#) don't.",
     "The Missing Requirements hover notes when a droid sits only in a holder."
    ]
   },
   {
    "h": "Base Map fixes",
    "l": [
     "**One rule for every dialog:** **Esc** or a tap on blank space closes it; if you changed something it is taken in, if not it is cancelled. The Base Map station picker takes in a droid name you typed (when it matches a droid); the rebirth boxes (hub and Path Guide) keep the number you typed; the Tools droid box takes in a typed droid name; the Fusion confirm dialog cancels on a blank tap. The option windows, variant pickers and the Droidex card already worked this way.",
     "**Esc** now closes the station picker even while the cursor is in its search box, and a tap on blank space closes the picker (or, in the move window, the variant / replace question). Tapping inside the picker or on another station still works as before."
    ]
   },
   {
    "h": "View Options windows",
    "l": [
     "Every View Options window (Droidex, Sandcrawler and the others) can be **dragged by its title bar** (grip ⠿). After the first drag the page behind stays usable so you can watch the change. Esc, ✕ and Done close it."
    ]
   },
   {
    "h": "Hub",
    "l": [
     "**Icons legend:** every icon and pill in one list with an **area filter** and a \"Real size by area\" table (the new Lock, Kyber Yellow or Red pill and the Buy/Unassigned icons included)."
    ]
   },
   {
    "h": "Guides",
    "l": [
     "**Patch Notes > Game updates:** the game's update log copied as written, newest first, in the wiki's open/close layout, with Show all / Hide all. v1.38.1 to v1.43.3 so far. Source: `data/patch_notes.js` (hand-copied; add a block at the top for each new patch)."
    ]
   },
   {
    "h": "Data",
    "l": [
     "`data/` rebuilt from the Dec 27 CSVs: 115 droids, 990 path entries, rebirths 1 to 55, Kyber colors Green, Blue, Purple, Yellow, Red. No workflow change is needed (it already runs when `scripts/build_data.py` changes)."
    ]
   }
  ],
  "t": "1:38 PM"
 },
 {
  "v": "v1.016",
  "n": "Droidex",
  "d": "25 December 2026",
  "secs": [
   {
    "h": "",
    "l": [
     "**Droid card, \"In your base\":** the location pins now work. Tap a station pin to move that droid (the Base Map pop-up opens), the crafting icon marks it bought, the slashed pin places it by hand, and **💰** sells it (removes it from the Base Map or the Path Guide; the **Undo** button lists it). A Jawa droid you do not own sends you to the acquire choice. The area name (\"Workers - Station 1\") is gone from the card because the pin already says WS1; it stays in the pin's hover.",
     "**Icons on the main list:** the same icons sit on each droid tile, in front of the Fusion flask and the Class/Rarity pills, on one line. They are operational (tap to go to the location). Class and Rarity stay side by side at every density, and a tile name takes one line.",
     "**View Options (⚙ next to the droid count):** a toggle for **Station pins**, **Blueprint holder pins**, **Sandcrawler crafting icon**, **Not placed pin** and **Safe to sell 💰**, with a sample preview of four tiles. The count now reads \"114 Droids\" (\"X of N\" when filtered).",
     "**Order and Reset:** when a filter (By Rarity, By Class, Fusion Recipe) is on, a row appears with **#/A-Z** (numbers first, then letters, so \"2BB\" comes before \"A-LT\") and **Reset**.",
     "**Per column** is now a **- [number] +** stepper (type a number, 3 to 60). A new **In-Game** button sets 5 columns by 4 rows, as the game shows them.",
     "**Boss B9** is in the list (between CB-23 and Mister Bones), and **C-3PO** is spelled with the letter O. All 115 droids load their pictures."
    ]
   },
   {
    "h": "Iconic droids in game order",
    "l": [
     "The Iconic bar and the Iconic lists in the Path Guide, Base Map and Sandcrawler now follow the **Droidex order** (the in-game order). The old fixed \"buy these first\" order that was written into the code was removed, because that was a play plan, not game data."
    ]
   },
   {
    "h": "Tools",
    "l": [
     "**Rebirth Credit Timer:** type your credits now and again a little later; the time between the two gives your credits per second and tells you when you will have enough for the next rebirth. Your account numbers (Active Bonus, Offline, Companion Slot and so on) give a first estimate before any reading. The **Rebirth** button sets the goal to the next rebirth's credits. Once the estimate says the time has passed, or your credits reach the goal, a green button appears: **I have the credits: check them in the Path Guide**. One tap ticks the credits in the Path Guide, the same as tapping its credits pill (tap again to undo).",
     "**Play-Time Tracker:** tap Start when you begin playing and Stop when you quit; it adds up the hours for this loop.",
     "Rebirth Credit Timer and Play-Time Tracker can be moved, locked, reset and collapsed like the other calculators."
    ]
   },
   {
    "h": "Missing Requirements (hub bar and Path Guide)",
    "l": [
     "The card now stays open while you move the pointer into it. The **credits pill** is at the top of the card and is a button: tap it to open the Rebirth Credit Timer in Tools with the goal already set."
    ]
   },
   {
    "h": "Guides (new tab)",
    "l": [
     "**Guides > Droids > Droid Traits:** every trait you can roll at the Trait Scanner, with its badge, what it does, the slot it works in, its four levels (Default, Gold, Diamond, Rainbow) and the Iconic droid that owns each Iconic trait. Source: `data/traits_data.js`. The trait badge is a shared piece (`TY.traitBadge`) so the Tools tab uses the same one."
    ]
   },
   {
    "h": "Fixes",
    "l": [
     "**Missing credits icon on the live site:** hover cards made inside a tab were drawn by the hub with `../images\/...` paths, which pointed outside `/DroidTycoon/` on GitHub Pages (a 404). `TY.imgBase` now builds an absolute path from the script's own address."
    ]
   },
   {
    "h": "Data and workflows (already installed, listed here for the record)",
    "l": [
     "**One workflow, \"Build Site Data from CSV\"** (`.github/workflows/build-data.yml`) replaces the four old ones. It runs for any CSV in `csv-imports/`, for the build scripts, and by hand. It runs the builders in order (droid data, perks, chips, chip rates, credits, fusion), commits what changed, and tells you which CSV is broken if one is.",
     "`build-versions.yml` and the data workflow retry the push (pull, then push, up to 5 times), so two quick commits no longer cause \"non-fast-forward\".",
     "`scripts/build_data.py` also writes `data/droids.json`; `scripts/build_chip_rates.py` builds `data/chip_rates.js`.",
     "CSV names: `name_with_underscores-YYYYMMDD.csv` (for example `droid_data-20261225.csv`).",
     "Files changed: `index.html`, `js/ty_shared.js`, `pages/droidex.html`, `pages/tools.html`, `pages/path.html`, `pages/base_map.html`, `pages/sandcrawler.html`, `pages/guides.html` (new), `data/traits_data.js` (new), `images\/BB-8-128.png` (new), and the four docs.",
     "Delete from the repo: `images\/TOR-Q.png`."
    ]
   }
  ]
 },
 {
  "v": "v1.015",
  "n": "Tools tab and lightsaber colors",
  "d": "25 December 2026",
  "secs": [
   {
    "h": "",
    "l": [
     "**New tab: Tools** (two calculators, more to come)",
     "**Upgrade Variant Calculator:** pick a rarity and the variant a droid is at, and it shows the chips needed to reach each variant above it, added up. Add up to 8 droids to see the total for all of them, including the cost to Kyber.",
     "**Chip Station Calculator:** a **Chip Stations** slider (None / 1 / 2) with the Nova Shop costs on hover. Pick the rarity and variant of the droid on each station and it fills in the chips per minute from the chart (Mythic Kyber Yellow = 90 per minute, confirmed in game). Then set **BB-8**, the **Upgrade Chips droids** in your companion slots (20% to 100%), the **Event**, your **Perks** (Upgrade Chip Capacity level, Upgrade Chip Offline, Companion Slot) and **Collect every**. It shows chips per minute, per collection, per hour and per day for each station.",
     "**The formula was checked against your videos:** collected = station chips x (1 + the Upgrade Chips droid percentages, added together) x 2 if BB-8 is equipped or working x the event. BB-8 pays a **second, separate payout** equal to the first. A trait scan does not change with the droid's variant.",
     "**Event slider:** Off, 1.5x, 2x, 2.5x (an event item bought with real money) and 3x. An old saved \"Event on\" loads as 2x.",
     "**Ideal Setup for Maximizing Chip Stations Collection:** a play-order list (Chip Station 1, your best droid, BB-8, Companion Slot, a second 100% droid, Capacity Level 2, Chip Station 2, Offline, higher Capacity, BB-8 with the Iconic trait) with the Nova Crystals each step costs and a running total. With no station yet, a **sample droid picker** (rarity and variant) shows real numbers.",
     "**Chips left behind** tips per station, plus tips on earning Nova Crystals, rolling the Upgrade Chips trait (sell and take a fresh cheap droid, mark keepers) and the Trait Calibrator warning.",
     "**Collect check:** type the chips you have now (1.97M) and what each station shows (29.70K) and it tells you what you should collect and your running total, so you can compare with your own screen.",
     "Settings that do not apply are hidden until they are needed. The calculators can be moved (**Move**), **Locked**, **Reset** and collapsed. Your numbers are saved in this browser."
    ]
   },
   {
    "h": "Pop-up colors",
    "l": [
     "The pop-up color picker is now a **lightsaber list** of colors in groups, with a **search box** (color, character, location...). The list lives in `data/colors.js` (Name, Code, Group, Default, Tags), so adding a color is adding one line. The same color glows the logo. Old saved colors still work."
    ]
   },
   {
    "h": "Hub",
    "l": [
     "**This is the way... to use every tab:** a guide on the empty hub page with what each tab is for and how the tabs work together. It follows your tab order and can be collapsed.",
     "The Path Guide notification shows a rebirth icon in the chips line; a new **Sandcrawler** sample and **Suggestions** sample in the notification guide.",
     "Titles: **Cantina Traders**, \"These are the tricks you're looking for...\" and \"I've got a good feeling about this bar...\"."
    ]
   },
   {
    "h": "Sandcrawler",
    "l": [
     "**View Filtered** pill appears when some rarities are turned off. Hover explains the filters; tap to turn every rarity back on.",
     "A line shows which list the hub's Sandcrawler notification follows (**Needed** or **Sandcrawler View**)."
    ]
   },
   {
    "h": "Base Map",
    "l": [
     "**Push-aside:** drag an area onto another one and that one takes the spot you left, or the nearest free place, or the areas below shift down.",
     "**Lock** button in Free layout (areas cannot be moved while locked).",
     "The Kyber tag on a tile is compact (the crystal count only)."
    ]
   },
   {
    "h": "Layout and small fixes",
    "l": [
     "**Cantina Traders** and **Mission Alert** keep tight boxes on a big screen (about 1090 px) instead of stretching across it.",
     "The Iconic bar button is **⠿ Move**.",
     "Hover cards no longer stay stuck on after you move away (`data-noon`).",
     "Files changed: `index.html`, `js/ty_shared.js`, `pages/path.html`, `pages/sandcrawler.html`, `pages/base_map.html`, `pages/fusion_plan.html`, `pages/trader.html`, `pages/mission_alert.html`, `pages/droidex.html`. New: `pages/tools.html`, `data/colors.js`, `data/chip_rates.js`. Updated: `data/chip_rates.js` note, the four docs.",
     "Source data for the chart: `csv-imports/chip_rates-20261224.csv` (already in your folder).",
     "Delete from the repo: `images\/jawa_blueprint_shop-128.png`, `images\/jawa_blueprint_shop-original.png`, `images\/sandcrawler_blueprint-128.png`, `images\/sandcrawler_blueprint-original.png` and `data/colors.csv` (the color list is now `data/colors.js`)."
    ]
   }
  ]
 },
 {
  "v": "v1.014",
  "n": "One Undo for the whole site",
  "d": "24 December 2026",
  "secs": [
   {
    "h": "",
    "l": [
     "New **↶ Undo** button in the hub header. Hover (or tap) it to see the **last 30 changes you made**: removed or placed droids, moves, owned/bought droids, variant changes, rebirth and path changes, Kyber changes and resets. Each line shows the droid, its variant and its location with the standard pills.",
     "**Tap a line to bring back just that one change**, not everything after it. If the station now holds something else, it asks *Put it back anyway?* before replacing it. A change that is already back shows as *Already back*.",
     "Resets, **Super Rebirth** and **Fused X** are recorded as one named line each.",
     "The old Undo buttons are gone (Reset game, Rebirth ready, Safe to Sell, Base Map remove and reset, Fusion Plan fuse). Their notes now say *The Undo button at the top lists it.* Mission Alert's *Undo Skip* stays (it is not game data)."
    ]
   },
   {
    "h": "Path Guide notification (hub)",
    "l": [
     "**Missing Requirements** now has the same hover card as the Next card (droids, what you have, credits) and the same red button.",
     "**Next / Future cards** are the same mini cards as the Path Guide: line 1 is the droid and the variant it needs; line 2 groups *what you hold* (one capsule per copy with variant, rebirths and location pin), *Fusion*, *Upgrade needed* and *Later* steps.",
     "**Free layout:** drag the parts into the order you like, switch each part on or off (new part: **Upgrade needed**), and **Reset layout**. Sample notifications in the options window are all demo data.",
     "**Chips and Kyber** moved to the end of the Path Guide line (they are what its upgrades cost). They take the height of the cards beside them, with the same text size.",
     "The sample states in the options window are realistic (for example R4 holding Gold and needing Diamond)."
    ]
   },
   {
    "h": "Notifications, standardized",
    "l": [
     "**Fusion Plan** notification: the name opens the Fusion Plan tab; the count (*1 ready · 1 close*) opens and closes the recipes.",
     "**Fusion Recipes for Path (11 Recipes)** replaces *Get for fusion*.",
     "**Safe to Sell** and **Assign to Station** use the standard droid name (bold, rarity color) and the standard capsule: variant, rebirth numbers, location pin, plus the purchase icon in Assign to Station.",
     "Every notification icon sits in the same box, so **all labels start at the same place and in the same size** (Path Guide, Safe to Sell, Assign to Station, Sandcrawler, Suggestions, Fusion Plan)."
    ]
   },
   {
    "h": "Sandcrawler notification",
    "l": [
     "New **Notification Options** and **View Options** windows (shared look with the Path Guide ones), **Follow Active Rebirth**, suggestions line, and the Assign to Station box."
    ]
   },
   {
    "h": "Path Guide page",
    "l": [
     "**My Droids cards are one line** so many more fit: name, flask, the variant you hold, location pin, lock or upgrade, fusion icon, sell, and last the class and rarity. Long names are cut with … and the hover shows the full name.",
     "Every My Droids card has the **rarity color on its left edge**, like the Next and Future cards.",
     "**Future Rebirths:** heading above the list, the same size as **Next:**; the Next card and the Future cards use the same text sizes.",
     "Droid in the Next card: line 1 never changes with what you hold.",
     "A droid you **bought at the Sandcrawler is not counted as covered** until you craft and place it."
    ]
   },
   {
    "h": "Shared",
    "l": [
     "`TY.hist` (the history behind Undo), `TY.missCard` (the Missing Requirements card), `TY.optionsDialog`/`optSwitch`/`craftIco` (shared option windows and purchase icon). Hover cards sit above everything (z-index 9100).",
     "Files changed: `index.html`, `js/ty_shared.js`, `pages/path.html`, `pages/sandcrawler.html`, `pages/base_map.html`, `pages/fusion_plan.html`.",
     "Delete from `images\/` (unused since v1.013): `jawa_blueprint_shop-128.png`, `jawa_blueprint_shop-original.png`, `sandcrawler_blueprint-128.png`, `sandcrawler_blueprint-original.png`."
    ]
   }
  ]
 },
 {
  "v": "v1.013",
  "n": "Fusion Plan",
  "d": "22 December 2026",
  "secs": [
   {
    "h": "",
    "l": [
     "**New page: Fusion Plan** (a new tab in the hub)",
     "One **card per Fusion Recipe droid your path needs**, the closest to complete first. Each card shows the recipe's rebirths and cost, the ingredients with what you hold (variant, location pin that opens the Base Map), what is **missing**, and the **Upgrade Path for Fusion Recipe** ladder. Missing droids show the **Jawa blueprint icon** (always on the left of the ingredient). Tap it when you have acquired the blueprint: the same *Acquired X; select variant* pop-up as the Sandcrawler.",
     "**Best Route** tells you the cheapest way to get the recipe (which ingredients to raise first, then fuse, then upgrade the fused droid) and what it saves. It works from what you hold and, for droids you still have to get, **\"once you have them\"**. A red **See Notes** pill shows up when upgrading first pays: on the green button when the recipe is ready, and in the same spot **before** the button appears. Hover it for every way to get the droid, the cost of each (the ★ is the cheapest) and why. A green box and amber glow on the upgrade pills point at the droids to raise.",
     "**Fusion Recipe Droid Ready** button opens the **Fusing dialog**: pick which copy of each ingredient goes in, tap a location pin to see it on the Base Map, then **Confirm** (or **Cancel**, or press **Esc**). It takes the ingredients off your base and places the fused droid.",
     "**Already made / Done:** a recipe you hold shows *Already made* (and turns green *Done* when it covers everything), with a ✓ on each ingredient.",
     "**Locks:** a copy belongs to one recipe only. A recipe the path needs keeps its copies first, the next one only sees what is left. A ⚠ warns when another recipe uses the same droid.",
     "**Fusion Recipes (28)** at the bottom lists every recipe in the Droidex order. Tap a name to see its card and its *Needed in: Path n*. **★** marks a spare copy of the recipe droid in your base.",
     "**Track this Fusion Recipe** (on/off slider, off by default) on recipes your path does not need: tracked recipes show in a **Tracking** group and in the hub's Fusion notification, even if you hold none of the ingredients. Copies your path needs are never counted for them."
    ]
   },
   {
    "h": "Hub",
    "l": [
     "**Fusion notification** is now one line per recipe with the green **Fusion Ready** button (opens the Fusing dialog), the merge arrow and the outcome. The header counts *ready*, *close* (one droid away) and *tracking*. Only recipes your **path needs** (and the ones you track) are listed, so you are never sent to get a droid for a recipe the path does not need.",
     "**Upgrades box:** a notification for droids you hold that should be raised first, with the standard pills and Kyber colors.",
     "New **TIPS card** \"The Fusion Plan does the thinking for you\"."
    ]
   },
   {
    "h": "Everywhere",
    "l": [
     "The flasks are now the **yellow fusion icon** (ingredient of a recipe your path needs) and the **red fusion icon** (made by a Fusion Recipe). Same hover cards on every page.",
     "The **Jawa blueprint icon** means *not owned yet* on the Path Guide, Sandcrawler and Fusion Plan, and tapping it does the same thing everywhere (shared `TY.acquirePick`).",
     "**Kyber colors** now follow the color you set in the Path Guide, Fusion Plan cards, ladders and the Upgrades box (an inactive Kyber stays white).",
     "Droid hover cards can show the droid's **perk** (new data: `perks_data.js`, built from `csv-imports/droid_perks-*.csv`).",
     "Sandcrawler: need pills tap to record a purchase, and the *already made* hover is fixed. Trader: droid names in their rarity color. Base Map: new icons.",
     "Fix: the Droid Data workflow now watches `droid_data-*.csv` (the name the build script reads).",
     "New files: `pages/fusion_plan.html`, `scripts/build_perks.py`, `.github/workflows/build-perks.yml`, `data/perks_data.js`."
    ]
   }
  ]
 },
 {
  "v": "v1.012",
  "n": "Map pop-up window",
  "d": "21 December 2026",
  "secs": [
   {
    "h": "",
    "l": [
     "It opens when you tap a location icon, like AS9 or CS1.",
     "Every location icon in the **Path Guide** (Next card, future rebirth rows, My Droids) and the **Sandcrawler** now opens the Base Map for that area, right where you tapped. It shows the droid's station with a glow in your pop-up color and dims the other droids. Empty stations stay bright so you can move the droid there.",
     "**Move or swap** a droid by tapping another station. **Tap the droid's own station** to change its variant: a bar of variant buttons (it only goes up, lower ones are grayed out, Kyber has its color row). The bar closes when you pick.",
     "**🗑️ Remove** (by the ✕ at the top right): asks first, then offers **↩ Undo**. This is separate from *Safe to Sell*.",
     "The window flips above or slides up so it is never cut off at the bottom, and **Esc** closes it step by step.",
     "**Map window size:** 100%, **125% (default)** or 150%.",
     "**Droid names are larger** on the Base Map and shrink only as much as needed to fit. The hover shows the full name."
    ]
   },
   {
    "h": "Path Guide",
    "l": [
     "**Pill instead of the green check.** A droid you already cover shows the variant you hold, then every rebirth that variant covers (rebirth icon with its number). Needs it does not cover stay as badges, and an inactive Kyber shows the red power icon before its Kyber need.",
     "**My Droids:** sort is now `#, A–Z`, plus a **View** filter (All, Class, Rarity, Variant) to find, for example, only your Commons. Two-line cards, one location chip per copy, and a dashed pin for droids not placed yet.",
     "Tapping a **needed variant badge** records that blueprint as bought (Kyber comes in inactive). Droids you bought but have not crafted show as cards in My Droids.",
     "The rebirth number is editable, and the − / + buttons repeat while you hold them."
    ]
   },
   {
    "h": "Sandcrawler",
    "l": [
     "New row order (rebirth, name colored by rarity, variant, buy / alarm / re-roll icons, locations, needs) so it matches the Path Guide.",
     "The cart is now the **Jawa blueprint** icon. The variant picker opens right under the icon you tapped and looks like the Path Guide one. Tap the needed variant to add another purchase (1/3, 2/3), and the 💰 in the pop-up window sells one by mistake.",
     "**Nova Shop strip:** A–Z or **My order** (drag to rearrange).",
     "Placing a droid clears the **matching** blueprint you bought, not just the lowest one."
    ]
   },
   {
    "h": "Hub",
    "l": [
     "**Pop-ups** menu: frame color (Sky blue, Silver, Teal, Lime, Magenta, Sand, or **your own color code** like `a8a83a`) and map window size. The empty \"Pick a tool above\" screen shows a live example window. Only the frame color changes: variant, rarity, class and Kyber colors never do.",
     "**Waiting to place** is sorted `#, A–Z` and uses the blueprint icon. When you place one, the window asks which blueprint you have in hand.",
     "New rebirth icon (`images\/rebirth.svg`) used across the pages."
    ]
   },
   {
    "h": "Other",
    "l": [
     "Droidex can show 5 columns and keeps its own saved view. Mission Alert and the Cantina Trader were updated to the shared look.",
     "Droid data and the Kyber colors were refreshed (`paths_data.js`, `droids.js`), and the build scripts were updated.",
     "New files: `images\/rebirth.svg`, `images\/rebirth-128.png`, `images\/jawa_blueprint_offer-128.png`."
    ]
   }
  ]
 },
 {
  "v": "v1.011",
  "n": "Kyber colors and flasks",
  "d": "21 December 2026",
  "secs": [
   {
    "h": "",
    "l": [
     "**Kyber activation colors.** The droid data now has Kyber (Green, Blue, Purple, Yellow). A Kyber droid is inactive until activated, a higher color covers a lower one, and re-rolls are shown with their crystal cost. Path Guide, Base Map and Sandcrawler all follow it. A new color column (Kyber Red) is picked up automatically.",
     "**Flasks.** A **red flask** marks any droid made by a Fusion Recipe (Default or Kyber), a **green flask** marks an ingredient. Hover or tap for the recipe. The tip is drawn in the hub so a small tab can't clip it.",
     "**Droidex:** Show All / By Rarity / By Class / Fusion Recipe, plus Columns, Rows, Per column and Fit.",
     "**One Layout selector** (Auto / Phone / Tablet / PC) in the hub header for every page. The copies on Droidex, Cantina Traders and Mission Alert are gone.",
     "**Duplicate page titles** under the hub tabs are hidden.",
     "**Mission Alert:** the buttons work again (they weren't connected to the script), the logo and subtitle are gone, it matches the other pages and is tighter. *Now + Xm* follows the cycle. How it works is unchanged.",
     "**Data:** the droid CSV is now `droid_data-YYYYMMDD.csv`. Scripts and workflow updated. New `js/ty_shared.js` holds the code shared by the pages."
    ]
   }
  ]
 },
 {
  "v": "v1.010",
  "n": "Path Guide window and docs",
  "d": "19 December 2026",
  "secs": [
   {
    "h": "",
    "l": [
     "**Path Guide:** the long list of later rebirths is replaced by a **window that fits your screen**, like the Sandcrawler. Move it with − / +, **Prev** and **Next**, or the **0 to 50 ruler**. **Follow my rebirth** keeps it at your next rebirth. Phones keep the single scrolling list.",
     "Added `README.md`, `HOW-TO-USE.md`, `TECHNICAL-NOTES.md` and this file."
    ]
   }
  ]
 },
 {
  "v": "v1.009",
  "n": "Path Guide Fit, Base Map spacing",
  "d": "19 December 2026",
  "secs": [
   {
    "h": "",
    "l": [
     "**Path Guide:** a **Rebirths per column** slider and a **Fit** button. Columns now hold exact blocks of rebirths instead of the browser's uneven balancing.",
     "**Base Map:** an area dropped onto another one moves to the nearest free spot, and areas can sit right next to each other. This fixed Lounge 2 feeling stuck."
    ]
   }
  ]
 },
 {
  "v": "v1.008",
  "n": "Base Map free layout",
  "d": "18 December 2026",
  "secs": [
   {
    "h": "",
    "l": [
     "**Base Map Free layout:** drag each area by its ⠿ grip anywhere on the screen. Positions are saved per device, and there is a Reset layout button.",
     "**Path Guide:** Columns (Auto, 1, 2, 3) and Rows (Comfortable, Compact).",
     "**Sandcrawler:** the **All** rarity button now clears everything when everything is selected.",
     "**Nova Shop Iconic strip** added to the bottom of the Path Guide and the Base Map.",
     "**Focus on every tab.** The focus bar holds Exit focus, all the tabs in the middle, and Path, Rebirth and Awake on the right."
    ]
   }
  ]
 },
 {
  "v": "v1.007",
  "n": "Reset game and fusion counts",
  "d": "16 December 2026",
  "secs": [
   {
    "h": "",
    "l": [
     "**Reset game** (after the confirmation) clears every tab and starts the next Path.",
     "**Fusion-aware counts at the Sandcrawler:** a droid you bought that a later fusion recipe needs counts toward it, so a \"1/2\" only shows when two copies are truly needed. Hovering the flask icon shows the droid it will make, its rebirth and its variant.",
     "**Path Guide crafting icon** for droids bought at the Sandcrawler but not yet crafted or placed, with a hover that shows the rebirths, variants and costs.",
     "**Waiting to place notice** in the hub: tap a bought droid, pick its variant, area and station.",
     "**Focus button** on the Sandcrawler (extended to every tab in set 8)."
    ]
   }
  ]
 },
 {
  "v": "v1.006",
  "n": "Sandcrawler icons",
  "d": "15 December 2026",
  "secs": [
   {
    "h": "",
    "l": [
     "**Sandcrawler icons:** 🛒 cart (hover \"Acquired\"), 🚨 siren (hover \"Missing Droid\"), 🔁 loop when a bought blueprint is below the variant a coming rebirth needs. Only needs that are already covered go gray.",
     "**Multi-select rarity** buttons.",
     "**Iconic strip** at the bottom with the text \"Iconic droids can be purchased at Nova Shop for 1M Credits.\"",
     "**Fusion recipe rows** with ingredient chips, grayed when acquired, and a count when several recipes need the same droid.",
     "**Fit-to-screen window:** a start stepper, Prev and Next, Follow my rebirth, a 0 to 50 ruler, Columns 1 / 2 / 3 and row density."
    ]
   }
  ]
 },
 {
  "v": "v1.005",
  "n": "Sandcrawler tab",
  "d": "15 December 2026",
  "secs": [
   {
    "h": "",
    "l": [
     "**New Sandcrawler tab:** dense one-line rows, This Path / Next Path, rarity buttons, a rebirth range, Hide bought and a variant picker.",
     "Hub notices combined: **Fusion, Chips and Kyber** in one box, with Safe to Sell on its own.",
     "Bought droids count as held in the chip and Kyber totals.",
     "Reset game keeps droids pre-bought for the new Path.",
     "The \"Path\" label in front of the Path drop-down was removed."
    ]
   }
  ]
 },
 {
  "v": "v1.004",
  "n": "Icons, logo, update stamps",
  "d": "14 December 2026",
  "secs": [
   {
    "h": "",
    "l": [
     "**Chip and Kyber crystal icons** (`chips-128.png`, `kyber_crystal-128.png`) replace the emoji.",
     "The Star Wars Droid Tycoon **logo** in the top left.",
     "**Per-page update stamps** from each page's last change (new `build_versions` script and workflow)."
    ]
   }
  ]
 },
 {
  "v": "v1.003",
  "n": "Chip and Kyber costs",
  "d": "14 December 2026",
  "secs": [
   {
    "h": "",
    "l": [
     "**Chip and Kyber costs:** shown in the Base Map hover steps, the Path Guide upgrade lines and two new hub notices (Chips Upgrade and Kyber Activation). New `build_chips` script and workflow.",
     "**Tap-a-variant buttons** in the Path Guide for droids already on the Base Map.",
     "Path, Rebirth and Reset game **centered** in the hub header."
    ]
   }
  ]
 },
 {
  "v": "v1.002",
  "n": "Iconic badge and notices",
  "d": "13 December 2026",
  "secs": [
   {
    "h": "",
    "l": [
     "The **Iconic badge** (\"Iconic\" in a gold color) wherever variant badges appear.",
     "**Always-on hub notices** (Safe to Sell, Fusion Recipe, Find a Droid results), each with a collapse tick.",
     "A **mic button** on Find a Droid.",
     "Base Map tiles show the rebirth number and the up-arrow for droids that need a higher variant."
    ]
   }
  ]
 },
 {
  "v": "v1.001",
  "n": "Sticky header, Base Map tiles",
  "d": "13 December 2026",
  "secs": [
   {
    "h": "",
    "l": [
     "A **sticky hub header** with a global **Find a Droid** search.",
     "**Base Map tiles** show the droid name and variant, with hover cards (location, droid, variant, and corner icons for upgrade, sell and fusion). Holder tiles show the rebirth number, and a spare blueprint shows a ↔ icon.",
     "Path Guide **\"Where is your droid?\"** now uses area buttons that show the Base Map area as an overlay.",
     "The Base Map's own search box was removed (the hub handles it), and Enter jumps to the Variant box."
    ]
   }
  ]
 },
 {
  "v": "v1.000",
  "n": "Fresh start",
  "d": "10 to 12 December 2026",
  "secs": [
   {
    "h": "",
    "l": [
     "Fresh start with Claude after the earlier version broke.",
     "The hub, **Path Guide**, **Droidex**, **Cantina Traders**, **Mission Alert**, and the first **Base Map** with its areas and stations.",
     "The data pipeline: droid and Path data, credits and fusion recipes, built from CSVs by GitHub workflows.",
     "---",
     "Sets 1 to 5 follow your dated notes, and sets 6 and 7 follow your `updates` requests. The split between sets 6 and 7 is my best reading of those notes and the dates, so tell me if something sits in the wrong set. Sets 8 to 10 are from this chat."
    ]
   }
  ]
 }
];
