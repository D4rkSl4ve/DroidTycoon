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
| `droidex.html` | Droidex. Show All / By Rarity / By Class / Fusion Recipe, Columns, Rows, Per column and Fit (key `droidex.v2`). Informational only: no Follow, no ruler. Red flask with recipe hover. |
| `trader.html` | Cantina Traders. Follows the hub Layout setting. |
| `mission_alert.html` | Mission Alert (Tailwind pinned to 3.4.17). Buttons are bound by class (`cycle-btn`, `lead-btn`, `duration-btn`). *Now + Xm* follows the cycle (Normal 30, Event 15, Custom = typed minutes). Layout follows the hub setting. |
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
| `tycoon.derived.v1` | Totals shared between pages (sell, fusion, needs, costs) |
| `droidHub.v1` | Open tabs, tab order and collapsed notices |

Layout and view settings are per device and per browser, so the tablet and the PC can differ.

## Set 12 additions

- **Pop-up color and size:** `TY.POPS`, `TY.popGet/popSet/popApply`, `TY.hexParse/popFix/popNear/RESERVED` (custom color code, lightened if too dark, never a variant/rarity/class/Kyber color) set `--pop` and `--popg` on the document. `TY.popSize/popSizeSet` hold the map window size (1, 1.25 default, 1.5). Stored in `tycoon.theme.v1`, reapplied on the `storage` event.
- **Place window (`#place` in `index.html`):** an iframe of `pages/base_map.html?place=1&group=&d=&v=[&from=]`. The hub zooms the iframe (`PZ()`, `pzApply()`) and sizes it from the `place-h` message. Messages: pages post `place-open`, the map posts `place-h`, `placed`, `place-group-set`, `place-esc`, the hub posts `place-group`, `place-variant`, `place-trash`, `place-size`. `PL.srcWin` is the page that opened it. `#pdim` dims the page behind it.
- **Move mode (`from`):** the droid's station glows (`.tile.from`), other droids get `.dimo`. In the map, `pvar` is the variant bar (`TY.varRow` with `min` so lower variants are disabled), `ptr` the remove confirmation and `gone` the undo state (`trashDo`, `trashUndo`, which also bumps `sandcrawler.v1` `seen/seenV` so an undo never clears a purchase).
- **`sandReconcile`** (same code in `index.html`, `pages/path.html`, `pages/sandcrawler.html`) is variant-aware: `seen` counts copies, `seenV` keeps their variants, and a new placement removes the matching bought variant, else the lowest.
- **Path Guide:** `coverPill`/`coverList` draw the pill and `later(..., hideCov)` hides covered needs; `twoLine` is the shared card layout, `placePin`, `tapMove`, `buyTap`, `OFILT` (My Droids View filter).
- **Sandcrawler:** row grid with computed location column (`locW`), `moveChip`/`placePin`, floating variant picker (`sheetAt`), Nova Shop order (`novaOrder`, `S.f.nm`, `S.f.no`).
- **Base Map:** names use `fitNames()` (starts large, steps down to fit, hover shows the full name).
- **Shared (`js/ty_shared.js`):** `TY.varRow`, `kyNeedTag`, `kyPlus`, `kyIcon`, `classColor`, `upNeed`, `badgeIc`, `iconNum`, `noLoc`, `notOwned`, `loc/locName/locIn`.

## Data pipeline

The game data starts as CSV files in `csv-imports/`. GitHub Actions run the matching script in `scripts/` and write the generated files in `data/`. **Do not edit the generated files by hand.**

| Source CSV | Script | Workflow | Output |
| --- | --- | --- | --- |
| `droid_data-*.csv` | `scripts/build_data.py` | `build-droid-data.yml` | `data/droids.js`, `data/paths_data.js` |
| `credits-*.csv` | `scripts/build_credits.py` | `build-credits.yml` | `data/credits_data.js` |
| `fusion_recipe-*.csv` | `scripts/build_fusion.py` | `build-fusion.yml` | `data/fusion_data.js` |
| `chip_upgrades-*.csv`, `kyber_activation-*.csv` | `scripts/build_chips.py` | `build-chips.yml` | `data/chips_data.js` |
| (all of the above) | `scripts/build_versions.py` | `build-versions.yml` | `data/versions.js` (the update stamps in the hub) |

To update the data, upload a new dated CSV to `csv-imports/` and let the workflow rebuild the matching file.

## Folder layout

```
index.html            hub
pages/                the six tool pages
js/                   ty_shared.js (shared by the pages)
data/                 generated data (do not edit by hand)
csv-imports/          source CSVs, one dated file per update
scripts/              build_*.py
.github/workflows/    build-*.yml
images/               icons and logo (-128 files are the ones the site uses)
notes/                your own working notes and handoffs (nothing on the site reads them)
```

## Updating the site

1. Edit or replace the changed files, keeping the same folder layout.
2. Upload them to the `main` branch.
3. GitHub Pages rebuilds in a minute or two. Refresh the page (a hard refresh if an old version sticks).

## What is not built yet

- **Hub welcome panel** for when every tab is closed.
- **Cross-device sync** (a per-person code plus Export/Import backup).
- **Header chip and Kyber totals** use each droid's own requirement, not the cheaper fusion-cover upgrade (an approximation).
- **Data starts at rebirth 1.** There is no rebirth 0 data.

## Version notes

See `CHANGELOG.md` for every set of updates.
