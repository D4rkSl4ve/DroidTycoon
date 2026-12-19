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
| `droidex.html` | Droidex. |
| `trader.html` | Cantina Traders. |
| `mission_alert.html` | Mission Alert. |

## Game rules the site follows

- 6 Paths, rebirths 1 to 50. A Super Rebirth moves to the next Path (6 wraps to 1).
- Variants in order: Default, Gold, Diamond, Rainbow, Beskar, Galactic, Stellar, Kyber.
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
| `sandcrawler.v1` | `{bought, seen, f}`: bought droids per Path, filters and window |
| `cantinaTraders.v1` | Cantina Trader state |
| `tycoon.derived.v1` | Totals shared between pages (sell, fusion, needs, costs) |
| `droidHub.v1` | Open tabs, tab order and collapsed notices |

Layout and view settings are per device and per browser, so the tablet and the PC can differ.

## Data pipeline

The game data starts as CSV files in `csv-imports/`. GitHub Actions run the matching script in `scripts/` and write the generated files in `data/`. **Do not edit the generated files by hand.**

| Source CSV | Script | Workflow | Output |
| --- | --- | --- | --- |
| `droid-data-*.csv` | `scripts/build_data.py` | `build-droid-data.yml` | `data/droids.js`, `data/paths_data.js` |
| `credits-*.csv` | `scripts/build_credits.py` | `build-credits.yml` | `data/credits_data.js` |
| `fusion_recipe-*.csv` | `scripts/build_fusion.py` | `build-fusion.yml` | `data/fusion_data.js` |
| `chip_upgrades-*.csv`, `kyber_activation-*.csv` | `scripts/build_chips.py` | `build-chips.yml` | `data/chips_data.js` |
| (all of the above) | `scripts/build_versions.py` | `build-versions.yml` | `data/versions.js` (the update stamps in the hub) |

To update the data, upload a new dated CSV to `csv-imports/` and let the workflow rebuild the matching file.

## Folder layout

```
index.html            hub
pages/                the six tool pages
data/                 generated data (do not edit by hand)
csv-imports/          source CSVs, one dated file per update
scripts/              build_*.py
.github/workflows/    build-*.yml
images/               icons and logo (-128 files are the ones the site uses)
updates                a notes file
```

## Updating the site

1. Edit or replace the changed files, keeping the same folder layout.
2. Upload them to the `main` branch.
3. GitHub Pages rebuilds in a minute or two. Refresh the page (a hard refresh if an old version sticks).

## What is not built yet

- **Kyber colors and re-rolls.** Kyber droids start inactive, then a random color is rolled (Green, Blue, Purple, Yellow; a higher color covers a lower one). Re-rolls cost the same, and 15 rolls guarantee the top color. This needs the colors added to the droid data CSV.
- **Header chip and Kyber totals** use each droid's own requirement, not the cheaper fusion-cover upgrade (an approximation).
- **Data starts at rebirth 1.** There is no rebirth 0 data.

## Version notes

- **Set 7:** Hide bought, Waiting to place flow, flask hover cards, Sandcrawler Focus.
- **Set 8:** Base Map Free layout, Path Guide Columns and Rows, Sandcrawler All toggle, Iconic strips on Path Guide and Base Map, Focus on every tab with the new focus bar.
- **Set 9:** Base Map areas snap to the nearest free spot, and the Path Guide uses a fit-to-screen rebirth window with a ruler (replacing the long list).
