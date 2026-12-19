submitted 2026-12-16 @ 6:51PM
HANDOFF: Droid Tycoon – continue from set 7

Project: GitHub Pages helper site for the Fortnite game Star Wars Droid Tycoon.
Repo: https://github.com/D4rkSl4ve/DroidTycoon (main). Public, so Claude can git clone it to read the current code.
Devices: Galaxy Tab A8 (Android browser), phone, PC (about 1917x960, often "Open standalone").

WORKFLOW RULES
- UI changes: show an on-screen preview first. No files until I say "let's commit" or "implement".
- Then give me the changed files only, full files, in the same folder layout, and I upload them to GitHub myself.
- Small patches, don't reprint unchanged files. Previews with real data when possible.
- Claude can read the repo but cannot push. Always re-clone first: the repo should match the last set I uploaded.
- Test before handing over: patch with Python, node --check the scripts, smoke test with jsdom and a local http.server (start the server in the same command as the test).

FILE MAP
- index.html: hub. Sticky header: logo, centered Path dropdown + Rebirth - + + Reset game, Awake + stamp, tabs + Find a Droid (mic, trash).
  Notices (each with a collapse tick): Safe to Sell, Waiting to place (Jawa icon), one combined box Fusion/Chips/Kyber, Find results (Base Map and Path Guide rows, tap to open the tab).
  Tabs: Cantina Trader, Droidex, Mission Alert, Path Guide, Base Map, Sandcrawler (Focus button).
  Placement overlay #place (area buttons, variant row), Reset game logic, update stamps from data/versions.js.
- pages/path.html: Path Guide. Cost engine, derived data for the other pages, needs badges, crafting icon for bought droids, fused-droid hint, tracked-droid variant buttons.
- pages/base_map.html: Base Map. Tiles, hover cards, place mode (?place=1&group=&d=&v=).
- pages/sandcrawler.html: Sandcrawler buying list (fit-to-screen window, 2 columns, ruler, multi-select rarity, cart/siren/loop/flask icons, fusion ingredient chips, Iconic strip).
- Unchanged: pages/droidex.html, trader.html, mission_alert.html.
- data/: droids.js, paths_data.js, credits_data.js, fusion_data.js, chips_data.js, versions.js (generated).
- scripts/ + .github/workflows/: build_credits, build_data, build_fusion, build_chips, build_versions (.py + build-*.yml). Source CSVs are in csv-imports/.
- images/: chips-128.png, kyber_crystal-128.png (tight 71x128), star_wars_droid_tycoon-logo-360.png, crafting-128.png, sandcrawler_blueprint-128.png (+ originals).

STATE (localStorage keys)
tycoon.game.v1 {path, rb}; baseMap.v2 {slots}; pathGuide.v1 {owned}; cantinaTraders.v1;
sandcrawler.v1 {bought:{path:{droid:[variant indexes]}}, seen, f:{filters, window}}; tycoon.derived.v1 {sell, fus, need, costs}; droidHub.v1 (open tabs, collapsed notices).

GAME RULES
- 6 Paths, rebirth 1-50, Super Rebirth moves to the next Path (6 wraps to 1). Reset game = SRB: clears every tab, starts the next Path.
- Variants: Default, Gold, Diamond, Rainbow, Beskar, Galactic, Stellar, Kyber. Iconic droids use Default, badge "Iconic" in #ffdf82, cost nothing, are bought at Nova Shop for 1M credits.
- Chip cost = from the variant held to the target (chips_data.js). Kyber crystals by rarity: Common 1, Rare 2, Epic 4, Legendary 7, Mythic 10. Format: (rebirth) Variant [chip icon](cost) [crystal icon][n], numbers like 2.6k.
- A droid bought at the Sandcrawler counts as held for costs. When it is placed in the base it is removed from "waiting" automatically.
- Fusion: one copy of a droid covers its own need and its recipe uses; a copy count (1/2) shows only when the recipes truly need 2+. A fused droid placed in the base covers its ingredients' needs up to its own variant.
- Kyber droids start inactive, then a random color is rolled (Green, Blue, Purple, Yellow; higher covers lower); re-rolls cost the same; 15 rolls guarantee the top color. NOT built yet.

DONE (sets 1-7): everything above, plus Hide bought, Waiting to place flow (tap, pick variant, area, station), flask hover cards, Focus mode.

OPEN / NEXT
1. I am testing set 7 on the tablet and PC; I will report issues.
2. Kyber colors and re-rolls: need the colors in my droid_data CSV; I have not worked out how to supply them yet.
3. Header chip and Kyber totals use each droid's own requirement, not the cheaper fusion-cover upgrade (approximation).
4. Data starts at rebirth 1 (no rebirth 0 data).
