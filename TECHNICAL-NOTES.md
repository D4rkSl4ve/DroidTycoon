# Technical Notes: Star Wars Droid Tycoon Helper

Developer reference for the site: how the pages fit together, what is saved, and how the data is built. For using the site, see `HOW-TO-USE.md`.

Everything runs in the browser. There is no server and no account: your progress lives in `localStorage` on each device.

- Live site: GitHub Pages for this repo (`main` branch, root folder)
- Built for: Galaxy Tab A8 (Android browser), phone, and a PC second screen (often "Open standalone")

---

## The hub (`index.html`)

One page that holds every tool as a tab.

- **Header:** logo, **Path** selector, **Rebirth − / +**, **Reset game** (a Super Rebirth: clears every tab and starts the next Path), the **Awake** button and the data version stamp.
- **Tabs:** Cantina Trader, Droidex, Mission Alert, Path Guide, Base Map, Sandcrawler. Tabs can be opened, closed and reordered.
- **Find a Droid:** search box with voice input; results link to the Base Map and Path Guide.
- **Notices** (each can be collapsed): Safe to Sell, Waiting to place, Fusion / Chips / Kyber totals, Find results.
- **Focus mode (every tab):** the ⛶ button gives one tab the whole screen. The focus bar shows Exit focus on the left, all tabs in the middle, and Path, Rebirth and Awake on the right. Tap a tab to switch which one is shown. Esc also leaves focus.
- **Waiting to place:** droids bought (for example at the Sandcrawler) but not yet in your base. Tap one, pick the variant, area and station.

## Pages (`pages/`)

| File | What it does |
| --- | --- |
| `path.html` | **Path Guide.** The cost engine and source of the data shared with the other pages. Shows the next rebirth, then a **window of later rebirths** that fits your screen. Controls: *Window from rebirth* (− / +, Prev / Next, Follow my rebirth), a 0 to 50 ruler, **Columns** (Auto, 1, 2, 3), **Rows** (Comfortable, Compact), and *Per column* with **Fit**. Phones get a single scrolling list. Also has needs badges, fusion hints and the Nova Shop Iconic strip. |
| `base_map.html` | **Base Map.** Tiles for every area (Worker, Fusion, Companion, Astromech, Battle, Lounges 1 to 3). **Layout: Rows / Free.** In Free, drag each area by its ⠿ grip anywhere on the screen. Cards snap to an 8px grid and never overlap (a drop on top of another card moves to the nearest free spot). Turned-off areas leave their space free. *Reset layout* restores the default. Also has the Nova Shop Iconic strip and place mode (`?place=1&group=&d=&v=`). |
| `sandcrawler.html` | **Sandcrawler.** Buying list in a fit-to-screen window with a ruler. Multi-select rarity buttons (**All** selects everything, and pressing it again clears everything), Columns, Rows, Hide bought, fusion ingredient chips and the Iconic strip. |
| `fusion_plan.html` | **Fusion Plan.** One card per Fusion Recipe droid, the Best Route, the Fusing dialog, the Fusion Recipes list and the Track switch (see *Set 13 additions*). |
| `droidex.html` | Droidex. Show All / By Rarity / By Class / Fusion Recipe, Columns, Rows, Per column and Fit (key `droidex.v2`). Informational only: no Follow, no ruler. Red flask with recipe hover. |
| `trader.html` | Cantina Traders. Follows the hub Layout setting. |
| `mission_alert.html` | Mission Alert (Tailwind pinned to 3.4.17). Buttons are bound by class (`cycle-btn`, `lead-btn`, `duration-btn`). *Now + Xm* follows the cycle (Normal 30, Event 15, Custom = typed minutes). Layout follows the hub setting. |
| `tools.html` | **Tools.** Upgrade Variant Calculator (reads `CHIPS_DATA`) and Chip Station Calculator (reads `CHIP_RATES`, `DROIDS`). Free layout with Move, Lock and Reset (see *Set 15 additions*). |
| `../js/ty_shared.js` | `window.TY`, shared by the pages: flasks and recipe tips (drawn in the hub page), Kyber color helpers and the shared layout. |

## Game rules the site follows

- 6 Paths, rebirths 1 to 50. A Super Rebirth moves to the next Path (6 wraps to 1).
- Variants in order: Default, Gold, Diamond, Rainbow, Beskar, Galactic, Stellar, Kyber. **Kyber activation:** a Kyber droid is bought inactive and counts only up to Stellar. Paying crystals at the activation location rolls a color (columns `Kyber (Green)`, `Kyber (Blue)`... in the droid CSV, ranked by column order); a higher color covers a lower one and a too-low roll is re-rolled at the same cost. **Flasks:** red = made by a Fusion Recipe (any variant), green = an ingredient.
- **Iconic** droids use Default, show an "Iconic" badge, cost nothing in chips and are bought at the Nova Shop for 1M credits.
- **Chip cost** is from the variant you hold to the target (`data/chips_data.js`). Kyber crystals by rarity: Common 1, Rare 2, Epic 4, Legendary 7, Mythic 10. Costs read like `(5) Gold [chips](30) [crystal]2`, with numbers such as 2.6k.
- A droid **bought at the Sandcrawler counts as held** for costs. Once it is placed in the base it leaves "Waiting to place" automatically.
- **Fusion:** one copy of a droid covers its own need and its recipe uses. A copy count shows only when the recipes truly need 2 or more. A fused droid placed in the base covers its ingredients' needs up to its own variant.

## Saved data (`localStorage` keys)

| Key | Holds |
| --- | --- |
| `tycoon.game.v1` | `{path, rb}`: current Path and rebirth |
| `tycoon.droidtraits.v1` | `{droidName: {t: "Trait", lk?: 1}}`: the trait picked for each droid name and whether it is locked. Syncs with Sign-In (it starts with `tycoon.`). Cleared by Reset game; Super Rebirth clears it except for Iconic droids |
| `baseMap.v2` | `{slots}`: what is placed where |
| `baseMap.layout.v1` | Base Map layout mode and free-placement positions |
| `pathGuide.v1` | `{owned}`: droids you own |
| `pathGuide.view.v1` | Path Guide columns, rows, fit, per-column count, window start and Follow |
| `sandcrawler.v1` | `{bought, seen, seenV, f}`: bought droids per Path (`bought[path][droid] = [variants]`), how many copies and which variants were already placed, filters, window and the Nova order (`f.nm`, `f.no`) |
| `cantinaTraders.v1` | Cantina Trader state |
| `tycoon.kyber.v1` | `{droidName: colorIndex}` of **active** Kyber droids (no entry = inactive). Colors come from `PATHS_DATA.kyberColors` |
| `tycoon.layout.v1` | Shared layout: auto, phone, tablet or pc (set by the hub header) |
| `droidex.v2` | Droidex view, columns, rows, fit and per-column (5 columns) |
| `pathGuide.osort.v1` / `pathGuide.ofilt.v1` | My Droids sort, and the View filter `{cls, rar, var}` |
| `tycoon.theme.v1` | `{pop, custom, size}`: pop-up frame color, your own color code and map window size |
| `tycoon.fusionplan.v1` / `tycoon.fusionready.v1` / `tycoon.fusiontrack.v1` | Fusion Plan view, the ready recipes shared with the hub, and the recipes you track |
| `tycoon.derived.v1` | Totals shared between pages (sell, fusion, needs, costs) |
| `droidHub.v1` | Open tabs, tab order, collapsed notices and the Path Guide notification view (`nws`, `nr`, `rbv`, `rbl`, `fx`, `ns`, `nw`) |
| `tycoon.history.v1` | The last 30 changes behind the Undo button |
| `tycoon.tools.v1` / `tycoon.tools.layout.v1` / `tycoon.tools.chips.v1` | Upgrade Variant Calculator rows, Tools layout (positions, Lock), Chip Station Calculator state |
| `tycoon.tools.nova.v1` / `tycoon.tools.rep.v1` / `tycoon.tools.nce.v1` | Nova Shop card, Reputation Reward Shop card and Nova Crystal Earnings card state (see v1.024 additions) |
| `tycoon.scourgedex.v1` | Scourgedex: submitted droids, Prestige number and marked ingredients |
| `tycoon.tabguide.v1` | The hub tab guide collapsed (1) or open |
| `tycoon.sync.v1` | Account (sync) state: sign-in tokens, user, provider, per-item change stamps (`seen`), last sync time. Never synced |

Layout and view settings are per device and per browser, so the tablet and the PC can differ.

## v1.012 additions

- **Pop-up color and size:** `TY.POPS`, `TY.popGet/popSet/popApply`, `TY.hexParse/popFix/popNear/RESERVED` (custom color code, lightened if too dark, never a variant/rarity/class/Kyber color) set `--pop` and `--popg` on the document. `TY.popSize/popSizeSet` hold the map window size (1, 1.25 default, 1.5). Stored in `tycoon.theme.v1`, reapplied on the `storage` event.
- **Place window (`#place` in `index.html`):** an iframe of `pages/base_map.html?place=1&group=&d=&v=[&from=]`. The hub zooms the iframe (`PZ()`, `pzApply()`) and sizes it from the `place-h` message. Messages: pages post `place-open`, the map posts `place-h`, `placed`, `place-group-set`, `place-esc`, the hub posts `place-group`, `place-variant`, `place-trash`, `place-size`. `PL.srcWin` is the page that opened it. `#pdim` dims the page behind it.
- **Move mode (`from`):** the droid's station glows (`.tile.from`), other droids get `.dimo`. In the map, `pvar` is the variant bar (`TY.varRow` with `min` so lower variants are disabled), `ptr` the remove confirmation and `gone` the undo state (`trashDo`, `trashUndo`, which also bumps `sandcrawler.v1` `seen/seenV` so an undo never clears a purchase).
- **`sandReconcile`** (same code in `index.html`, `pages/path.html`, `pages/sandcrawler.html`) is variant-aware: `seen` counts copies, `seenV` keeps their variants, and a new placement removes the matching bought variant, else the lowest.
- **Path Guide:** `coverPill`/`coverList` draw the pill and `later(..., hideCov)` hides covered needs; `twoLine` is the shared card layout, `placePin`, `tapMove`, `buyTap`, `OFILT` (My Droids View filter).
- **Sandcrawler:** row grid with computed location column (`locW`), `moveChip`/`placePin`, floating variant picker (`sheetAt`), Nova Shop order (`novaOrder`, `S.f.nm`, `S.f.no`).
- **Base Map:** names use `fitNames()` (starts large, steps down to fit, hover shows the full name).
- **Shared (`js/ty_shared.js`):** `TY.varRow`, `kyNeedTag`, `kyPlus`, `kyIcon`, `classColor`, `upNeed`, `badgeIc`, `iconNum`, `noLoc`, `notOwned`, `loc/locName/locIn`.

## v1.013 additions

- **`pages/fusion_plan.html`:** `buildPlans(LK, REF)` makes a plan per recipe (REF adds a synthetic Default need for recipes the path does not touch), `mkCard(p, idx, ref)` draws a card, `calcRoute`/`routeDiv`/`routeTip` are the Best Route (cheapest variant to fuse at: raise cheaper-rarity ingredients first), `publishReady` writes `tycoon.fusionready.v1`, `openFuse`/`doFuse` are the Fusing dialog (`FUSEOPEN` reopens it when a `placed` message arrives; Esc and Cancel share one handler). The ingredient lock (`CLAIM`, `HOLD[..].by`) keeps a copy in one recipe. `refSection`/`trackSection` draw the bottom list and the Tracking group.
- **Tracking:** `TY.trackAll()/trackSet(name, on)` keep `tycoon.fusiontrack.v1 = {recipeName: 1}`. `computeFusion` in `pages/path.html` handles tracked recipes last (they never take a copy another recipe holds), with no rebirth numbers and T = Default, and marks list/near entries `track:true`. The hub (`renderMix`) shows an entry only if the path needs it (`fus.own`) or `track` is set; the Path Guide's own lists hide tracked entries.
- **Keys:** `tycoon.fusionplan.v1` `{opt, cols, dens, open, allOpen, sel}`; `tycoon.fusionready.v1` (written only when it changes, so other pages are not woken); `tycoon.fusiontrack.v1`; `tycoon.derived.v1` `fus: {list, near, reserved, own}`.
- **Shared (`js/ty_shared.js`):** `TY.flask(d, kind, extra)` ("r" red, "g" yellow), `ownRecipe`, `pathUsed`, `notOwned(d, o)` (Jawa icon), `acquirePick`/`addBought` (the one *Acquired X; select variant* pop-up, overlay `#ty-acq`), `upBubble`, `needTip/needCard`, `kyGet/kySet/kyStyle`. `TY.attachTip` adds the class `on` to its anchor while the hover card is open, so a control must not use `on` for its own state (the Track slider uses `tk`). A hover card can be wider with a `.tip-wide` child.
- **Perks:** `scripts/build_perks.py` and `.github/workflows/build-perks.yml` build `data/perks_data.js` (`window.PERKS_DATA`) from `csv-imports/droid_perks-*.csv`.
- **Preview inliner:** the preview build inlines each page and script as a literal; keep the `<script src>` lines in that exact form.

## v1.014 additions

- **Global Undo (`TY.hist` in `js/ty_shared.js`):** wraps `Storage.prototype.setItem/removeItem` for `pathGuide.v1`, `baseMap.v2`, `sandcrawler.v1`, `tycoon.game.v1`, `tycoon.kyber.v1` (and `cantinaTraders.v1` only while a label is active). Each write is diffed into events (`rm`, `pl`, `mv`, `own+/-`, `ownv`, `buy+/-`, `rb`, `path`, `cr`, `ky`) with ops `{k, p, b, a}`; entries `{id, t, ev, ops, l?}` go to `tycoon.history.v1` (cap 30; writes within 700 ms with the same label merge). `TY.hist.label(text)` names the next 1.5 s of writes (Reset game, resets, Super Rebirth, "Fused X"). API: `list/label/on/status/conflicts/apply(entry, force)/clear`. `apply` restores only that entry's ops, and bumps `sandcrawler.v1` `seen/seenV` first so a restored droid does not use up a purchase. The hub panel is `#hpanel`; the old per-page undo code was removed.
- **`TY.missCard(o)`:** the shared Missing Requirements hover card (Path Guide Next card and the hub pill).
- **Hub Path Guide notification:** `rbBuild`, `rbDroid` (mini cards), `heldPill`/`hubCap`/`nameB` (shared with Safe to Sell and Assign to Station), `rbTail` (chips and Kyber at the end of the line, sized to the cards), `RBV_PARTS` / `RBL_DEF` (parts and layout; `rbOn`), `pgDialog` (options with demo samples). `pages/path.html` publishes `nextreq` in `tycoon.derived.v1`: `{d,v,kc,ok,h,hp,ke,own,fv,locs,c,k,lt,cv}`.
- **Rules:** a droid bought at the Sandcrawler is not "covered" until crafted and placed (`covered()`/`have()` use placed and owned; `heldIdx()` also counts bought).
- **Path Guide My Droids:** `oneLine(r, r1, r2, rmx)` moves line 2 into line 1 (`.or.one`); the card carries the rarity class for the `--rc` left edge.
- **Notification look:** the first icon of each `.nb .tx` is boxed to 26 px (`.i22`, `.i22img`, `.fl22`, `.ty-loc`), labels share one size; `#ty-tip` z-index 9100.

## v1.015 additions

- **Tools (`pages/tools.html`):** two calculators in a free layout (`LK = tycoon.tools.layout.v1`). Chip Station Calculator state `Q` (`tycoon.tools.chips.v1`): `st` stations, `base`/`sel` per station, `two` Companion Slot, `slots` (`none`, `uc` with `p` percent, or `bb8`), `iconic`, `event` (0, 1.5, 2, 2.5 or 3; a saved `true` means 2), `off`, `capOn`/`cap`, `every`, `seeS`/`hv` (Collect check).
- **Chip formula (`mult()`):** per station `base x (1 + sum of uc percentages) x (2 if BB-8) x event`. BB-8 counts when `Q.iconic` or a slot holds him. Verified against in-game payouts: BB-8 pays a second popup equal to the first; percentages add.
- **`idealBlock(c)`:** the play-order list and Nova Crystal totals (Chip Station 120 / 1,200 NC, Capacity level n costs 200 x n, Offline 5,000, Companion Slot 250, BB-8 100, Iconic trait scan 200 per roll, guaranteed by roll 60). **Collect check** uses `parseSee` (accepts 29.70K, 1.97M, commas).
- **`data/chip_rates.js`** (`window.CHIP_RATES`): chips per minute by rarity and level, from `csv-imports/chip_rates-20261224.csv`. Chips per minute = 2 x rarity (1 to 5) x finish level. Mythic Kyber Yellow 90 is confirmed in game; the Kyber Green to Purple level is not.
- **`data/colors.js`** (`window.TY_COLORS_CSV`): the pop-up color list (Name, Code, Group, Default, Tags). Every page loads it before `ty_shared.js`; `TY.popLoad` builds `TY.POPS`, with a small built-in backup list. `TY.POP_OLD` maps old saved ids. `TY.hexParse` and the CSV reader are in `ty_shared.js`.
- **`TY.optSlider`** (named-stop slider for option windows). **`TY.tipShow`** skips the `on` class for anchors with `data-noon`.
- **Hub:** `TABINFO` / `TABFLOW` / `tabGuideDraw()` (the tab guide; add a line to `TABINFO` when a tab changes). New Tools tab entry in `TOOLS`.
- **Base Map:** `pushSolve(id, nx, ny)` (push-aside) and `LAY.locked`. **Sandcrawler:** `vfiltDraw()` (View Filtered) and `nbvDraw()`.

## v1.016 additions

- **Droidex (`pages/droidex.html`):** `tileIcons(name, cls, demo)` draws the station pins (`TY.loc`), blueprint-holder pins, `TY.craftIco`, the not-placed pin and 💰 on the tile; `holdNow()` refreshes `HL = TY.holdings()` on every `draw()`. `placeFor(name, cls, v, mode, loc, code)` posts `{type:"place-open", ...}` to the hub (opens the Base Map pop-up) or opens `base_map.html?place=1` standalone. `doSold(name, code)` removes the slot from `baseMap.v2` or the owned flag from `pathGuide.v1`. A `storage` listener redraws on `baseMap.v2`, `sandcrawler.v1`, `pathGuide.v1`, `tycoon.derived.v1`. View Options (`openOpts`) use `TY.optionsDialog` and `TY.optSwitch`; hidden icons are saved in `droidex.v2` as `hide:{loc,bp,craft,nl,sell}`. Sort `V.sort` is `"n"` (game order) or `"az"` (digits first, then `localeCompare` numeric). Per column uses `TY.optStepper` (3 to 60); **In-Game** sets `cols 5, p 4, fit false`.
- **Iconic order:** `ICON_FIRST` was removed from `droidex`, `path`, `base_map`, `sandcrawler`. The order is `data/droids.js` row order (= the CSV, = the in-game order).
- **`TY.imgBase`:** now `new URL("../images/", document.currentScript.src).href` (absolute), so hover cards that the hub draws from a tab resolve images on GitHub Pages under `/DroidTycoon/`. The hub still sets its own `"images/"`.
- **`TY.missCard({r, items, cr, crOn, openTimer})`:** with `openTimer` the Credits block goes first and the credits pill is a button. The Missing Requirements `TY.attachTip(..., "#7a2f36", false, true)` is sticky (5th argument keeps the card open while the pointer moves into it). Hub `openTimer(cr)` writes `g` and `gr = "1"` into `tycoon.tools.timer.v1`, opens the Tools tab and posts `{type:"timer-goal"}` to the tools frame. The Path Guide posts `{type:"open-timer", cr}` to the hub (or opens `tools.html`).
- **Tools (`pages/tools.html`):** Rebirth Credit Timer (`tycoon.tools.timer.v1` = `{rd:[{t,c,r}], rb, g, mu, of, lv, ht, np, hs, cps, sl, gr, fold}`; `gr` = the goal was set with the Rebirth button). `pgBtn(out, D, rb, guess)` shows the check button when `gr` is set, the goal equals `CRD[rb+1]` and `pathGuide.v1.rb` equals the derived rebirth; it toggles `pathGuide.v1.cred["path:rb+1"]`. Shown when the typed credits reach the goal or when the estimate is already past (`m <= 0`). A `message` listener handles `timer-goal` (reload state, expand, scroll, focus Credits now). Play-Time Tracker uses `tycoon.tools.playtime.v1` (`{ss:[{a,b}], lp:[{ms}]}`).
- **Guides (`pages/guides.html`, hub id `guides`):** reads `window.TRAITS` from `data/traits_data.js` (written by hand from the in-game Trait Scanner; not built from a CSV). `TY.traitBadge(src, level, tip, size)` is the shared badge.
- **Workflows:** see the Data pipeline section.

## v1.017 additions

- **Rebirth cap:** `scripts/build_data.py` derives `REBIRTHS` from the highest `N-SRBx` token in the sheet (`MIN_REBIRTHS` 50 to `MAX_REBIRTHS` 99), writes `"maxRebirth"` into `paths_data.js` and `window.TY_META = {maxRebirth, kyberColors}` into `droids.js`. `TY.maxRb()` (PATHS_DATA.maxRebirth, then TY_META, then the highest rebirth key, then derived `maxrb`, never below 50) replaces every hard-coded 50 (hub stepper, `path.html`, `sandcrawler.html`, rulers `t / M * 100 %`, `f.to` default with migration via `f.tmx`). `TY.colors()` reads the Kyber color list from PATHS_DATA, then TY_META. Red is Kyber index 4; Yellow shows as "Yellow+".
- **Tools:** Chip Station level 9 pill (`VL` last entry) is half yellow / half red (`TY.kyStyle` of both); `bmPrefill` selects it for Yellow or Red.
- **Lock:** `lk:1` on the `baseMap.v2` slot (`slots {CODE:{k,d,v,lk}}`). `TY.setLock(code, on)`, `TY.lockBtn(on, fn, name)` (shared button with hover), `TY.holdings().lk {code:1}` (Iconic droids are always in it: `TY.isIconic(d)`; `TY.lockBtn(on, fn, name, auto)` with `auto` draws the fixed lock). `TY.status()` skips locked placed copies (a locked copy never fills a fusion ingredient). `path.html`: `loadBase` copies `lk` into `INV`/`BP`; `sell` filters `x.cp.lk`; `computeFusion` filters locked copies. `base_map.html`: `placeDo` carries `lk` on move and swap (save after `fill`), `SELL` skips locked slots, the tile and `infoCard` show 🔒, `trashDo` and the editor's Empty button ask first. The 💰 and 🔒 never show together.
- **Droidex:** Buy block (`TY.notOwned`) on every non-fusion card; fusion cards use `TY.madeBy(name)` and draw the Fuse it block (`.fz`, `.fz-n`, `.fz-ok`, `.fz-b`; `haveOf = max(placed, bought, owned)`); `TY.acquirePick(d, anchor, {title})`. The card opens at the last click (`LASTX`/`LASTY`, kept with a capture listener) inside the visible part of the frame (`frameElement.getBoundingClientRect()` and `parent.innerHeight`). In-Game bands use `.bwrap` (flex wrap) with `.bnd` labels "Page N of M".
- **`TY.optionsDialog`:** the title bar is a drag handle (pointer events); after the first drag the overlay stops blocking the page behind.
- **Icons legend (`index.html`):** rows are `["name", drawFn, text, "drawn in ..."]` with an area filter and a "Real size by area" table; add every new icon or pill to both.
- **Guides:** `pages/guides.html` has a second top button, Patch Notes, drawn by `drawPatch()` from `window.PATCH_NOTES` (`data/patch_notes.js`; entry format in Set 18 additions; a line is text or `{t, s:[sub lines]}`). Open state is kept only while the page is open.
- **Data:** rebuilt from `droid_data-20261227.csv` and `credits-20261227.csv` (990 path entries, 55 rebirths). The workflow list of committed files is unchanged.

## v1.018 additions

- **Patch Notes:** `data/patch_notes.js` now holds 81 entries (v1.03 to v1.43.3). An entry is `{v, n, d, c?, h?:[bold lines], secs?:[{h, l:[lines]}], i:[lines], fh?, f:[fixes]}`; `secs` draws several headed sections in order. A second global, `window.PATCH_DROIDS = {version: [droid names]}`, lists the droids shown on that update (names exactly as in the Droidex / `droids.js`, so `images/<name>.png` exists). `pages/guides.html`: `pcls()` colors a line `nw` (starts with Added / New / Start of / Introduced / Unlocked / Enabled) or `im` (everything else); sub-lines inherit; fixes are `fx`. The card border is `var(--pop)` with `var(--popg)` glow (set by `TY.popApply`). `droidRow()` draws the pictures (`window.DROID_IMG` in the single-file preview, `../images/<name>.png` otherwise) with `TY.attachTip`.
- **Double-tap to lower:** `TY.varRow(cur, onPick, {min})` (`js/ty_shared.js`): buttons below `min` get class `lower`; the first tap arms (`.arm`, text "Tap again", disarms after 4 s or when another button is tapped), the second fires. Used by the Base Map station picker and move window and the Path Guide owned-variant row.
- **Unassigned Location bar:** `waitingList()` in `index.html` also lists droids in `pathGuide.v1.owned` (through `TY.holdings().owned`) that have no placed copy and are not already in `sandcrawler.v1.bought` (`manual:1`).

## v1.019 additions

- **Site Updates:** `data/site_updates.js` holds `window.SITE_UPDATES = [{v, n, d, t?, secs:[{h, l:[lines]}]}]`, newest first (`v` like `v1.019`, `t` = time in US Eastern). A line is text or `{t, s:[sub lines]}`; `**bold**`, `*italic*` and `` `code` `` work. It is the `CHANGELOG.md` text turned into data (one entry per `## v1.0NN` heading; the first bold line is the short name `n`). To add a version, put a new entry at the top. Write picture paths as `images\/name.png` inside text so nothing treats them as pictures.
- **Guides (`pages/guides.html`):** `PAGES` lists the pages under each top button; `pageCount()` counts items for the ☰ All list; the search (two letters or more) walks `window.TRAITS`, `window.PATCH_NOTES` and `window.SITE_UPDATES` (`plain()` strips markup, `siteNote()` draws a Site Updates entry; `ulm`/`upd` keep the open state). Patch Notes lines open on a tap of the line with a ▸ / ▾ tick.
- **Notification bars (`index.html`):** boxes `#nrb #nsell #nwait #nsand #nsug #nmix #nupg #nfind` in `#alerts` (flex-wrap, `.nbbr` breaks, `.nb{flex:1 1 300px}`). `NB_DEF`, `NB_NAMES`, `st.nbl` (layout: array of lines, each an array of bar ids), `st.nbh` (hidden bars), `st.nbk` (lock); `nbLines()` and `nbApply()` place the bars. `nbDialog()` is the View Options dialog (lanes, the `.nbgap` "New line here" strips, keyboard moves). The ⚙ (`.sdg.nbvo`) is last in `#tools` through `style.order = 999`. `sugBox(L,P,ST,D)` draws Suggestions into `#nsug` (`COLL.sug = "ng"`, still switched by `st.sdsg`).
- **Upgrades bar:** `renderUpg()`; `upgDialog()`; `st.upl` (0 Auto, 1, 2 lines) and `st.upv` (`UPG_PARTS`, read with `upOn(k)`). In 1/2-line mode a flow container `.ugw` holds the header `.ugh` and the droid items `.ugi`; rows are found from each item's centre y (tolerance 6 px) and the rest becomes a `+N more` pill. `.nb .bub` is the shared bubble class.
- **Lock buttons:** `lockBtnOpt(key, dlg)` and `lockDim(c, key)` for the notification-bar dialog (`st.nbk`) and the Path Guide one (`st.rbk`).
- **Tools (`pages/tools.html`):** a collapsed calculator opens on a tap on the card; an open one collapses on a tap on its `.th` title line (not the grip, tick or any input). Rebirth Credit Timer state gains `ev` (0, 1.5, 2, 2.5, 3) and `b2` (B2EMO); `mult() = (ev||1) * (b2?2:1)` multiplies the worked-out hit only (`hitVal()`), never a typed *One hit pays*; `scrapBonus(bx)` draws the Active Bonus slider and the B2EMO line. With B2EMO the check line shows two pops (`one = sec*c*(ev||1)`, then `+one`, the B2EMO icon, `+one`). `fld()` puts the hover on the label and the box only. The Credits Per Second and Scrap Value Level hovers are function builders (the timer's `tip()` accepts a function): Offline Earning Stats (three step cards, the final tip with the credits icon and the Mando "This is the way..." icon).
- **Images:** new `offline_earning-128.png`, `offline_earning-420.png`, `scrap_value-128.png`, `workshop-128.png`, `nova_shop-128.png`, `this_is_the_way-128.png` (icons) and `nova_shop_location-420.png`, `nova_shop_workshop-420.png`, `nova_shop_scrap_value-420.png` (hover pictures). All are in the Icons legend in `index.html`.
- **Droidex / Fusion Plan:** `TY.lockBtn(..., TY.isIconic(name))` on the Droidex lock buttons (Iconic droids show the fixed lock); the Fusion Plan Fusing dialog cancels on a tap on blank space.

## v1.020 additions

- **Phone layout (`index.html`):** `body.ph` (phone) and `body.phw` (wide phone); `layout()` sets them from `tycoon.layout.v1` (auto picks by width). The header is one row (`#hrt`) with a `#hmore` (⋯) button that toggles the `more` class on `#hrt`; `body.ph #hrt:not(.more)` hides Icons, Pop-ups, Layout, Account and the version stamp. Path, Rebirth, Reset game and Undo share one row. The notification bars (`#alerts`) are moved out of the sticky `#top` into the page flow on phone, so only the header and tabs stay pinned. Tabs wrap (the one-row swipe design was dropped because it pushed the ⚙ off screen). `phGo()` scrolls a newly opened tab so the tool starts under the tabs.
- **Account (sync), `js/ty_sync.js` (hub only):** plain `fetch`, no library. `window.TYSync = {configured, on(fn), state(), signIn(provider), signOut(), syncNow(), resolve("cloud"|"device"), deleteAll(), init()}`. Sign-in is the implicit OAuth flow: `signIn` goes to `<url>/auth/v1/authorize?provider=google|discord&redirect_to=<this page>`; Supabase returns the tokens in the URL hash, which `init()` reads, stores in `tycoon.sync.v1` and clears from the address bar. Tokens refresh through `/auth/v1/token?grant_type=refresh_token`. Data goes through PostgREST (`/rest/v1/saves`).
- **What is synced:** every `localStorage` key matching `^(tycoon\.|pathGuide\.|baseMap\.|sandcrawler\.|cantinaTraders\.)` except `SKIP` (`droidHub.v1`, `tycoon.layout.v1`, `tycoon.tools.layout.v1`, `tycoon.tips.v1`, `tycoon.theme.v1`, `tycoon.derived.v1` and `tycoon.sync.v1`). Saved copy format `{v:1, keys:{<key>:{v:"<string>", t:<ms changed>}}}`, one row per user, at most about 3 MB. Per key the newer `t` wins. A change is found by a 3 s scan comparing a hash of each value; it is pushed 5 s later. A pull happens at page load and when the tab is shown again after 2 minutes or more. When cloud data was applied the page reloads once (guard: `sessionStorage` `tycoon.sync.rl`, 15 s). First sign-in on a device whose data differs from the cloud raises a conflict window (**Use the cloud copy** / **Use this device**; Esc cancels). Signed out, the module does nothing and makes no network calls.
- **Account dialog (`index.html`):** `TY.optionsDialog` (width 460) with rows Sign in, Sync, What syncs and Your data (two-tap **Delete my account and cloud data**, which calls the `delete_my_account` function and, if that is missing, deletes the `saves` row instead and says so). The dialog opens by itself on a conflict. `#haccb` carries a green or amber dot (`.ok` / `.warn`). **☁ Account (sync)** is in both Icons legend tables.
- **Config and flags:** `CFG` at the top of `ty_sync.js` holds the Supabase Project URL and the publishable key (both public by design; what a player can read or change is limited by the row-level rules below). `window.TY_SYNC_CFG` overrides it (used by tests). `window.TY_SYNC_PREVIEW = true` turns sign-in off with a message (the single-file preview sets it). The secret / service_role key and the Google and Discord client secrets are never in the site; the client secrets live only in Supabase (Authentication, Sign In / Providers).
- **Supabase setup (one time, already done):** Authentication URL Configuration: Site URL `https://d4rksl4ve.github.io/DroidTycoon/`, Redirect URL `https://d4rksl4ve.github.io/DroidTycoon/**`. Providers Google and Discord enabled, each with the callback `https://<project>.supabase.co/auth/v1/callback` set in the provider's own console (Google: app published to "In production", authorized domains `d4rksl4ve.github.io` and the project's `supabase.co` address). SQL:

```sql
create table public.saves (
  user_id uuid primary key references auth.users on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.saves enable row level security;
grant select, insert, update, delete on public.saves to authenticated;
create policy "own row read"   on public.saves for select to authenticated using (auth.uid() = user_id);
create policy "own row insert" on public.saves for insert to authenticated with check (auth.uid() = user_id);
create policy "own row update" on public.saves for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own row delete" on public.saves for delete to authenticated using (auth.uid() = user_id);

create function public.delete_my_account() returns void
language sql security definer set search_path = '' as $$
  delete from auth.users where id = auth.uid();
$$;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
```
- **Tools (`pages/tools.html`):** after the saved layout loads, every card (`up, chip, rbt, ptt`) is set collapsed (`L.col[k] = true`), so the saved collapsed state is ignored on load; **Reset** collapses all. The hub's `timer-goal` message still opens the Rebirth Credit Timer card when it is collapsed.
- **Lock buttons:** `lockBtnOpt(key, getDlg)` now repaints its own icon, tip and `aria` on every tap and takes a function that returns the dialog (the dialog did not exist yet when the button was built, so the old `dlg` argument was `undefined` and the tap threw before it repainted). Both the notification-bar dialog and the Path Guide dialog pass `function(){ return dlg; }`.
- **Site Updates text:** `data/site_updates.js` is built from the change history with `\uXXXX` codes already turned into the real characters (before, a few lines showed the code).

## v1.020.1 additions

- **Sign-In button (`index.html`):** `#haccb` reads ☁ Sign-In. `paint()` in the Account block toggles `out` (not signed in: yellow, `#hrt #haccb.out`), `ok` (signed in: plain with a green `::after` dot) and `warn` (amber dot). The dialog title stays "Account". The Icons legend entry is **Sign-In (sync)** (top table shows both looks; the "Real size by area" table has one row per look).
- **Voice search (`index.html`, `voiceSet(alts)`):** the hub's Find a Droid mic. Order: exact normalised name (`nrm`), a single prefix match, then scoring. Scoring builds keys from each heard alternative: `nrm(heard)` and `sndKey(heard, false|true)` (the second turns "oh" into 0). `sndKey` turns spoken letters and numbers back into characters using `SND` (letter and digit words, "okay" is k), `UNITW`, `TEENW` and `TENW` (so "fifty eight" is 58), and drops "dash", "hyphen", "minus" and "and". Each droid is compared by Levenshtein distance (`lev`) with its own normalised name and every entry in `SAID` (spoken forms, for example `"Gonk": ["gunk", ...]`, `"Proto-Roller": ["motorola", ...]`); allowed distance is 1 for forms up to 5 characters and 2 for longer ones. Distance 0, or a clearly best single candidate, is picked; otherwise the heard text stays in the box and `dymShow(heard, names)` draws the **Did you mean…** panel (fixed-position, closes on Esc, a pointerdown outside, window blur, scroll or resize). To teach it a name, add the spoken form to `SAID`.
- **Not changed:** the Cantina Trader (`pages/trader.html`) and Base Map (`pages/base_map.html`) pages have their own mic code and error text; the voice matching above is the hub's Find a Droid only. Speech recognition does not work inside the preview sandbox (no microphone permission), so test it on the live site.

## v1.021 additions

- **Trait helpers (`js/ty_shared.js`):** `TY.traitsFor(name, cls)` builds a droid's drop-down list in the game's order: its own Iconic trait first (matched by `tnrm`, which lowercases and maps `0` to `o`, so D-0 and D-O match), then regular traits, then Rainbow-only ones. `NOICON` lists the six traits an Iconic droid cannot roll; Mission Efficiency only for the Astromech class. `TY.traitOf`, `TY.setTrait`, `TY.traitFind`, `TY.traitsSuperRebirth()` (called from the Super Rebirth handler in `pages/path.html`) and `TY.TL_KEY` (the storage key). `TY.traitOf` maps the old name Critical Chance to Crit Rate.
- **Drop-down (`TY.traitPicker`)** with `TY.traitLockBtn` (built on `TY.lockBtn`, new 5th parameter `txt`). The list is a fixed panel on `document.body` (z-index 9050, hover cards are 9100). Esc, a tap outside, blur, resize and an outside scroll close it. Rows set `data-noon` because `TY.tipShow` adds the class `on` to its anchor and the list uses `on` for the picked row.
- **Cards:** `TY.traitCard(t, extra)` is the short card (list rows). `TY.traitCardRich(t, {droid, cls, lk})` is the full card (picture, text, the four levels, suggestion) used by the Base Map tile badge and the Iconic strip. `TY.traitBadge` hides a missing picture.
- **Data (`data/traits_data.js`):** `window.TRAITS = {reg, rb, ic}`; 14 Iconic entries now (added Salvage Burst, On Retainer, Family Business; pictures `images/*-iconic_trait.png`), Critical Chance renamed Crit Rate, Golden Splash Refill 45s. The optional `best` and `note` fields feed the card's Suggestion.
- **Base Map (`pages/base_map.html`):** loads `traits_data.js`. A tile with a trait gets `.has-tr` (name shifted 8px) and an absolutely positioned `.trw` badge on the left border (`top: calc(50% - 15px)`, `.np` when there is no pill) with its own `TY.attachTip`; `.trl` is the 10px lock. The Kyber icon and Yellow+ tag are gone from tiles: one `⬆️` covers an upgrade or an inactive Kyber, and `infoCard` adds the Kyber line. Pop-up trait row `.ptrow`, place bar `#ptrait`.
- **Droidex (`pages/droidex.html`):** Trait section, badges on the card and tiles (`trTile`), the **Iconics** view, and for Iconic droids the buy line/hover now point to the Nova Shop (and no buy button once you have one). `TY.notOwned` changes its hover text for Iconic droids.
- **Iconic strip (`TY.novaBar`):** each button shows the droid picture (`window.DROID_IMG` map in the preview, else `../images/<name>.png`, with the old icon as a fallback), the name and, if set, the trait badge. `path.html` and `sandcrawler.html` now load `traits_data.js`.
- **Icons legend (`index.html`):** Trait badges rows updated, new Trait lock rows; `RESET_KEYS` gains `tycoon.droidtraits.v1`.

## v1.022 additions

- **Craft tables:** in `pages/base_map.html`, `placeOk(code)` is `k !== "protocol" || CLS[PLACE.d] === "Protocol"`, so `craft` stations take any droid; `swapOk` no longer excludes them and the picker no longer returns early for `craft`. `.tile.craft:not(.filled)` is dotted. `pages/path.html` `emptyFor(d)` offers craft stations.
- **Hub top bar (`index.html`):** new `st` keys `nlg` (hide logo, `logoApply()` toggles `body.nologo`), `lyi` (layout buttons as icons, `layApply`), `awi` (Awake as icon, `awakeUI()`). Rows are in the View Options dialog.
- **Phone tabs menu:** `#hmenu` + `#hmpanel` (IIFE before `nq`), `window.menuLabel()`, closes on outside click, Esc and window blur; a pick sets `st.open[id]` for all tools.
- **Find a Droid (`renderFind`):** helpers `fbub(d)`, `fusionOf(d)` (reads `tycoon.derived.v1`, `tycoon.fusionready.v1`, `TY.trackAll()`), `waitBtn(x)` (shared with `renderWait`), `findCard`/`findTab` (styled `TY.attachTip` cards; leftover `title` attributes are converted at the end), `openDroidex(d)`, which opens the tab and posts `{type:"open-droid", d}`; `pages/droidex.html` listens for it and calls `openCard`.
- **Bar alignment:** CSS only: `.nb>.tx{align-self:center}`, `.nb .tx>*{vertical-align:middle}`, Upgrades bubble margins, `.nb .sdg{top:-2px}`. Rarity-colored names: Sandcrawler pills (`.sdn`) and Droidex tiles (`rarName`).

## v1.023 additions

- **Naming:** the main page (`index.html`) is called the **Outpost** in everything the player sees (title, View Options window, Icons list, hover texts). Code, comments, the `droidHub.v1` key and older notes still say "hub".
- **Tab versions:** `TABVER` in `index.html` maps a page file to the version it last changed in; `verChip(el, file, name, extra)` writes the stamp, adds the hover card and a tap that calls `openGuideVer(v)`, which posts `{type:"guides-go", v}` to `pages/guides.html` (it calls `goTo("patch","site","s"+v)` and answers `{type:"guides-at", y}` so the Outpost scrolls to the entry). Dates come from `window.SITE_UPDATES` (`data/site_updates.js`, now also loaded by the Outpost). Add a line to `TABVER` whenever a page file ships. A page not listed still shows the old date stamp.
- **Traits per copy:** a trait is saved on the station slot (`slots[code].tr = {t, lk}` in `baseMap.v2`), not by droid name. `ty_shared.js`: `TY.slotTrait`, `TY.copies(name)`, `TY.setSlotTrait`, `TY.traitShown(name)`, `TY.trNorm`, `TY.traitMigrate()` (runs once from the Outpost; flag `tycoon.trslot.v1`; copies each old per-name trait onto every copy of that droid and keeps only Iconic names in `tycoon.droidtraits.v1`), and `TY.traitPicker(name, cls, onChange, src)` with `src = {get, set}`. Iconic droids (one copy) still use the name store. `TY.traitsSuperRebirth` also clears non-Iconic slot traits. Base Map: `slTr(sl)`, `slSrc(code)`, `placeDo` and `mvClick` carry `tr`; the buy/place bar keeps a pending `PLACE.tr`.
- **Move / swap (`pages/base_map.html`):** `MV` is the station being moved; `mvOk(code)`, `mvClick(code)`, `mvBar()`; tiles get `.mvsrc` / `.mvx`; the pop-up has a **⇄ Move** button (not in the place pop-up).
- **Find a Droid picture:** `.fg` / `.fl` / `.fpic` in `renderFind`. The preview build injects `window.HUB_DROID_IMG` (thumbnails); the real site reads `images/<name>.png`.
- **Guides:** `pages/guides.html` listens for `guides-go`.

## v1.024 additions

- **Tools cards:** `DEF` in `pages/tools.html` lists every card id (`up, chip, rbt, ptt, nova, nce, sgc, rep`); a card not in `DEF` cannot collapse or move. A `ResizeObserver` on `#nce` re-settles the layout when its height changes.
- **Nova Shop (`data/nova_shop.js` = `window.NOVA_SHOP`):** `cats` and `items`; an item has `id, n, c, t` (`lim` or `one` or unlimited), `cost[]`, `q` (required perks). State `tycoon.tools.nova.v1` = `{lv, cat, sel, rc, un, eg}` (levels bought, current tab, selected perk, recent purchases for the undo, **un** = Iconic droid name to 1 when Unlocked (derived from the Iconic items' levels), **eg** = Event Earned). Pictures are `images/nv_<perk>.png`. The banner uses `images/nova_shop_droid.png` and `nova_shop_logo.png` (`nova_shop_droid-2048.png` is the big original).
- **Reputation (`data/reputation_shop.js` = `window.REP_SHOP`):** `ranks`, `cats`, `items` (`cost[]`, `lvl[]` Reputation Level needed). State `tycoon.tools.rep.v1` = `{lv, cat, sel, rl, tk, b9, un}`. Pictures `images/nv_rp_*.png`, `b9_panel.png`, `contract_board.png`, `rep_token-64.png`, `nova_crystal-64.png`.
- **Iconic bar (`ty_shared.js`, `TY.novaBar`):** reads the `un` maps of both keys above (`UNL`, with `USRC` = which card), puts Unlocked droids first with the yellow check, and the hover names the source (Loadlifter or Boss B9). `base_map.html`, `path.html` and `sandcrawler.html` re-draw when either key changes in another tab.
- **Nova Crystal Earnings (`data/nova_earnings.js` = `window.NOVA_EARN`):** `srb:[[RB, crystals, creditMult%, xpMult%]]` and `reb:[[from, to, crystals]]`, **generated by `scripts/build_nova_earnings.py` from the newest `csv-imports/nova_crystals_srb-*.csv` and `nova_crystals_rebirth-*.csv`.** Every level the card uses (first and last Super Rebirth, first rebirth row) is read from that data, so new CSV rows need no code change. **Run the script (or its workflow, if you add one) after uploading new CSVs.** State `tycoon.tools.nce.v1` = `{rb, nc, go}`. Total = NC balance + Super Rebirth payout at the goal + the rebirth rows from the current RB to the goal.
- **Scourgedex:** `js/ty_scourgedex.js` (shared by `pages/droidex.html` and `pages/tools.html`, needs `data/scourgedex.js`, `data/droids.js`, `data/fusion_data.js` and `ty_shared.js`) exposes `window.TYScourgedex = {open(cb), info(), tip}` and injects its own CSS. `data/scourgedex.js` = `window.SCOURGEDEX = {pages, nc, hive}` (the 101 names in the game's page order, with the site's spellings: L0 and JO9-4MN). State `tycoon.scourgedex.v1` = `{sub: {name: 1}, pr, ing: {"Droid|slot": 1 (Scourge) or 2 (Stellar/Kyber)}}` (syncs, it starts with `tycoon.`). Prestige needs 101 of 101 and `new Date().getDay() === 5`. Ready to fuse = all 3 ingredients marked and at least one is 1. The preview build injects `window.NV_IMG` (logo, tendrils, crystal) and `DROID_IMG` for Tools; the real site reads `images/`.
- **Scourgedex search:** module state `SQ`; `draw()` builds the header, the search bar and a body container; typing only rebuilds the body (`fillBody`, or `drawSearch` when `SQ` is set) so the input keeps focus. `drawSearch` matches `nrm()` (uppercase, 0 to O, letters and digits only) against the 101 droids and every recipe ingredient name, up to 6 groups; each group shows `mkTile` for the droid and a tile for each Scourgedex droid whose recipe holds it. `mkTile` is shared with the Still-missing list. The search input's hover tip is attached hover-only (`TY.attachTip(..., true)`); a full tip handler swallows Space and Enter. Esc: dialog, then search, then close.
- **Images:** `scourgedex_logo.png`, `scourgedex_tend_l.png`, `scourgedex_tend_r.png` (cut from the game's screen).
- **Fusion data in Tools:** `pages/tools.html` now loads `data/fusion_data.js` (the Scourgedex needs `TY.madeBy`).

## v1.026 additions

- **Scourgedex Ready to submit (`js/ty_scourgedex.js`):** module flag `RM` (page shown), search `SQ`. State `tycoon.scourgedex.v1` gains **`ro`** = an ordered array `[{n: "Droid", k: "Recipe|slot" or ""}]`, one entry per physical copy in the order entered; **`rs`** (count per droid) and **`kp`** (kept recipe keys per droid) are now **derived from `ro` by `derive()`** (kept for compatibility). `load()` builds `ro` from an old save's `rs`/`kp`. `ing` = `{"Recipe|slot": 1 (Scourge) or 2 (Stellar/Kyber)}` as before. Copies per droid are capped at 9.
- **Advice:** `needs(d)` lists the recipes a droid is an ingredient of; `advice(e)` returns `{lines, act, chips, kept}` for one copy (`act` = `sub` SUBMIT ribbon, `turn` Spare, `""` hold or kept). `chips` are every recipe where the droid is the lower rarity (plus all its ingredient recipes once submitted), **including recipes that already have a Scourge mark**. `cycleChip(e, rc, slot)` cycles a mark 0, 1, 2, 0; a mark 1 on the droid's own slot sets `e.k`. `prune()` clears a kept key when the mark is not 1, the recipe is submitted, or the key is a duplicate, then **auto-keeps** any unkept copy whose own slot in an unsubmitted recipe is marked 1 (this fixed MPH showing SUBMIT while STRD-3 had its MPH marked).
- **Tiles (`rtile`):** SUBMIT ribbon `images/scourge_submit_btn.png`; hold ribbon `images/scourge_ingredient_btn.png` (the text is baked into the picture); a pill at `bottom:-14px` (`Scourgedex` logo over **Fusion Ingredient** for a held droid); recipe rows `.sgkc` with the empty silhouette (`brightness(0)`), `.sgkr` chips, and the green `.sgfr` **Fusion Ready** bubble when `ready(recipe)`. The empty silhouette submits the recipe droid only when `ready()` is true (`snap`, `S.sub[r] = 1`, `clearIng`). The note (`.sgnote`, hover text **See Fusion Note.** for hold/kept lines) opens `showNotes()`, the same dialog as the **Notes** button (`.sgnb`, under Close). Dialogs use `#sgdlg`; Esc or a tap on blank space closes it.
- **Header:** `[book .sgbk] [search .sgqw (input + 🗑️ .sgtr)] [ADD TO SCOURGEDEX label over SUBMIT ribbon .sgrw]`; the main-view **↶ Undo** is absolutely positioned under the search box (`.sgcol`), so the bar is the same size and place on every page. Images: `scourgedex_book.png`, `scourgedex_add_label.png`, `scourge_crate.png`.
- **Undo:** `snap(label)` pushes a copy of `sub, pr, ing, ro` onto `UM` (main view) or `UN` (Ready page), max 40 each; both reset in `open()`. Esc order: dialog, clear search, leave Ready to submit, close.
- **Scourgedex buttons:** at load the module swaps the text of `#sgx` (Droidex) for the `scourgedex_logo.png` crop (class `lg`, same look as the `.sgpill.sd` pill); `pages/tools.html` builds its **Open Scourgedex** button the same way (inline style; the image path is joined from two strings so the preview bundler does not embed the full-size picture).
- **Icons legend (`index.html`, `ROWS`):** new rows Scourge Crate, Scourgedex SUBMIT, Undo (Ready to submit), Fusion Ingredient pill, Fusion Ready (Ready to submit), Note (Ready to submit), Recipe chips (Ready to submit), Scourgedex book.

## v1.027 additions

- **Scourgedex art switch:** `artOn()` in `js/ty_scourgedex.js` reads `localStorage["tycoon.scourgedex.art"]` (`"on"` or `"off"`); with nothing saved it is on when `window.innerWidth > 640`. `draw()` only adds the two tendril pictures (`.tl`, `.tr`) when it is on. The **Art: On/Off** button (`.sgab`) sits with **Notes** in the `.sgnw` wrapper (`.sgnw` holds the position, `.sgnb` the pill look). The key starts with `tycoon.`, so it syncs with the other saved data.

## Data pipeline

The game data starts as CSV files in `csv-imports/`. GitHub Actions run the matching script in `scripts/` and write the generated files in `data/`. **Do not edit the generated files by hand.**

| Source CSV | Script | Output |
| --- | --- | --- |
| `droid_data-*.csv` | `scripts/build_data.py` | `data/droids.js`, `data/droids.json`, `data/paths_data.js` |
| `droid_perks-*.csv` | `scripts/build_perks.py` | `data/perks_data.js` |
| `chip_upgrades-*.csv`, `kyber_activation-*.csv` | `scripts/build_chips.py` | `data/chips_data.js` |
| `chip_rates-*.csv` | `scripts/build_chip_rates.py` | `data/chip_rates.js` |
| `credits-*.csv` | `scripts/build_credits.py` | `data/credits_data.js` |
| `fusion_recipe-*.csv` | `scripts/build_fusion.py` | `data/fusion_data.js` |

One workflow, `.github/workflows/build-data.yml` ("Build Site Data from CSV"), runs when a `csv-imports/*.csv`, a `scripts/build_*.py` or the workflow itself changes (or by hand). The steps run in the order above with `continue-on-error`, the commit step runs `if: always()` and retries `git pull --rebase` then `git push` up to 5 times, and a last step fails and names any CSV that did not build. `.github/workflows/build-versions.yml` (`scripts/build_versions.py` writes `data/versions.js`, the update stamps in the hub) has the same retry loop. CSV names are `name_with_underscores-YYYYMMDD.csv`. `/data` holds generated information; `/js` holds shared program code.

To update the data, upload a new dated CSV to `csv-imports/` (or edit one there) and let the workflow rebuild the matching files.

## Folder layout

```
index.html            hub
pages/                the tool pages
js/                   ty_shared.js (shared by the pages), ty_sync.js (Account sync, hub only)
data/                 generated data (do not edit by hand)
csv-imports/          source CSVs, one dated file per update
scripts/              build_*.py
.github/workflows/    build-data.yml, build-versions.yml
images/               icons and logo (-128 files are the ones the site uses)
notes/                your own working notes and handoffs (nothing on the site reads them)
```

## Updating the site

1. Edit or replace the changed files, keeping the same folder layout.
2. Upload them to the `main` branch.
3. GitHub Pages rebuilds in a minute or two. Refresh the page (a hard refresh if an old version sticks).

## What is not built yet

- **Hub welcome panel** for when every tab is closed.
- **Backup / Export** of the saved progress as a file (Account sync covers moving between devices, not a downloadable backup).
- **Header chip and Kyber totals** use each droid's own requirement, not the cheaper fusion-cover upgrade (an approximation).
- **Data starts at rebirth 1.** There is no rebirth 0 data.

## Version notes

See `CHANGELOG.md` for every version.
