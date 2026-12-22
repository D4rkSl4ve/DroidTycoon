# Change History

Every set of updates, newest first. A "set" is one batch of files uploaded to GitHub.

## Set 12 · Dec 21, 2026
**Map pop-up window (opens when you tap a location icon like AS9 or CS1)**
- Every location icon in the **Path Guide** (Next card, future rebirth rows, My Droids) and the **Sandcrawler** now opens the Base Map for that area, right where you tapped. It shows the droid's station with a glow in your pop-up color and dims the other droids. Empty stations stay bright so you can move the droid there.
- **Move or swap** a droid by tapping another station. **Tap the droid's own station** to change its variant: a bar of variant buttons (it only goes up, lower ones are grayed out, Kyber has its color row). The bar closes when you pick.
- **🗑️ Remove** (by the ✕ at the top right): asks first, then offers **↩ Undo**. This is separate from *Safe to Sell*.
- The window flips above or slides up so it is never cut off at the bottom, and **Esc** closes it step by step.
- **Map window size:** 100%, **125% (default)** or 150%.
- **Droid names are larger** on the Base Map and shrink only as much as needed to fit. The hover shows the full name.

**Path Guide**
- **Pill instead of the green check.** A droid you already cover shows the variant you hold, then every rebirth that variant covers (rebirth icon with its number). Needs it does not cover stay as badges, and an inactive Kyber shows the red power icon before its Kyber need.
- **My Droids:** sort is now `#, A–Z`, plus a **View** filter (All, Class, Rarity, Variant) to find, for example, only your Commons. Two-line cards, one location chip per copy, and a dashed pin for droids not placed yet.
- Tapping a **needed variant badge** records that blueprint as bought (Kyber comes in inactive). Droids you bought but have not crafted show as cards in My Droids.
- The rebirth number is editable, and the − / + buttons repeat while you hold them.

**Sandcrawler**
- New row order (rebirth, name colored by rarity, variant, buy / alarm / re-roll icons, locations, needs) so it matches the Path Guide.
- The cart is now the **Jawa blueprint** icon. The variant picker opens right under the icon you tapped and looks like the Path Guide one. Tap the needed variant to add another purchase (1/3, 2/3), and the 💰 in the pop-up window sells one by mistake.
- **Nova Shop strip:** A–Z or **My order** (drag to rearrange).
- Placing a droid clears the **matching** blueprint you bought, not just the lowest one.

**Hub**
- **Pop-ups** menu: frame color (Sky blue, Silver, Teal, Lime, Magenta, Sand, or **your own color code** like `a8a83a`) and map window size. The empty "Pick a tool above" screen shows a live example window. Only the frame color changes: variant, rarity, class and Kyber colors never do.
- **Waiting to place** is sorted `#, A–Z` and uses the blueprint icon. When you place one, the window asks which blueprint you have in hand.
- New rebirth icon (`images/rebirth.svg`) used across the pages.

**Other**
- Droidex can show 5 columns and keeps its own saved view. Mission Alert and the Cantina Trader were updated to the shared look.
- Droid data and the Kyber colors were refreshed (`paths_data.js`, `droids.js`), and the build scripts were updated.
- New files: `images/rebirth.svg`, `images/rebirth-128.png`, `images/jawa_blueprint_offer-128.png`.

## Set 11 · Dec 21, 2026
- **Kyber activation colors.** The droid data now has Kyber (Green, Blue, Purple, Yellow). A Kyber droid is inactive until activated, a higher color covers a lower one, and re-rolls are shown with their crystal cost. Path Guide, Base Map and Sandcrawler all follow it. A new color column (Kyber Red) is picked up automatically.
- **Flasks.** A **red flask** marks any droid made by a Fusion Recipe (Default or Kyber), a **green flask** marks an ingredient. Hover or tap for the recipe. The tip is drawn in the hub so a small tab can't clip it.
- **Droidex:** Show All / By Rarity / By Class / Fusion Recipe, plus Columns, Rows, Per column and Fit.
- **One Layout selector** (Auto / Phone / Tablet / PC) in the hub header for every page. The copies on Droidex, Cantina Traders and Mission Alert are gone.
- **Duplicate page titles** under the hub tabs are hidden.
- **Mission Alert:** the buttons work again (they weren't connected to the script), the logo and subtitle are gone, it matches the other pages and is tighter. *Now + Xm* follows the cycle. How it works is unchanged.
- **Data:** the droid CSV is now `droid_data-YYYYMMDD.csv`. Scripts and workflow updated. New `js/ty_shared.js` holds the code shared by the pages.

## Set 10 · Dec 19, 2026
- **Path Guide:** the long list of later rebirths is replaced by a **window that fits your screen**, like the Sandcrawler. Move it with − / +, **Prev** and **Next**, or the **0 to 50 ruler**. **Follow my rebirth** keeps it at your next rebirth. Phones keep the single scrolling list.
- Added `README.md`, `HOW-TO-USE.md`, `TECHNICAL-NOTES.md` and this file.

## Set 9 · Dec 19, 2026
- **Path Guide:** a **Rebirths per column** slider and a **Fit** button. Columns now hold exact blocks of rebirths instead of the browser's uneven balancing.
- **Base Map:** an area dropped onto another one moves to the nearest free spot, and areas can sit right next to each other. This fixed Lounge 2 feeling stuck.

## Set 8 · Dec 18, 2026
- **Base Map Free layout:** drag each area by its ⠿ grip anywhere on the screen. Positions are saved per device, and there is a Reset layout button.
- **Path Guide:** Columns (Auto, 1, 2, 3) and Rows (Comfortable, Compact).
- **Sandcrawler:** the **All** rarity button now clears everything when everything is selected.
- **Nova Shop Iconic strip** added to the bottom of the Path Guide and the Base Map.
- **Focus on every tab.** The focus bar holds Exit focus, all the tabs in the middle, and Path, Rebirth and Awake on the right.

## Set 7 · Dec 16, 2026
- **Reset game** (after the confirmation) clears every tab and starts the next Path.
- **Fusion-aware counts at the Sandcrawler:** a droid you bought that a later fusion recipe needs counts toward it, so a "1/2" only shows when two copies are truly needed. Hovering the flask icon shows the droid it will make, its rebirth and its variant.
- **Path Guide crafting icon** for droids bought at the Sandcrawler but not yet crafted or placed, with a hover that shows the rebirths, variants and costs.
- **Waiting to place notice** in the hub: tap a bought droid, pick its variant, area and station.
- **Focus button** on the Sandcrawler (extended to every tab in set 8).

## Set 6 · Dec 15, 2026
- **Sandcrawler icons:** 🛒 cart (hover "Acquired"), 🚨 siren (hover "Missing Droid"), 🔁 loop when a bought blueprint is below the variant a coming rebirth needs. Only needs that are already covered go gray.
- **Multi-select rarity** buttons.
- **Iconic strip** at the bottom with the text "Iconic droids can be purchased at Nova Shop for 1M Credits."
- **Fusion recipe rows** with ingredient chips, grayed when acquired, and a count when several recipes need the same droid.
- **Fit-to-screen window:** a start stepper, Prev and Next, Follow my rebirth, a 0 to 50 ruler, Columns 1 / 2 / 3 and row density.

## Set 5 · Dec 15, 2026
- **New Sandcrawler tab:** dense one-line rows, This Path / Next Path, rarity buttons, a rebirth range, Hide bought and a variant picker.
- Hub notices combined: **Fusion, Chips and Kyber** in one box, with Safe to Sell on its own.
- Bought droids count as held in the chip and Kyber totals.
- Reset game keeps droids pre-bought for the new Path.
- The "Path" label in front of the Path drop-down was removed.

## Set 4 · Dec 14, 2026
- **Chip and Kyber crystal icons** (`chips-128.png`, `kyber_crystal-128.png`) replace the emoji.
- The Star Wars Droid Tycoon **logo** in the top left.
- **Per-page update stamps** from each page's last change (new `build_versions` script and workflow).

## Set 3 · Dec 14, 2026
- **Chip and Kyber costs:** shown in the Base Map hover steps, the Path Guide upgrade lines and two new hub notices (Chips Upgrade and Kyber Activation). New `build_chips` script and workflow.
- **Tap-a-variant buttons** in the Path Guide for droids already on the Base Map.
- Path, Rebirth and Reset game **centered** in the hub header.

## Set 2 · Dec 13, 2026
- The **Iconic badge** ("Iconic" in a gold color) wherever variant badges appear.
- **Always-on hub notices** (Safe to Sell, Fusion Recipe, Find a Droid results), each with a collapse tick.
- A **mic button** on Find a Droid.
- Base Map tiles show the rebirth number and the up-arrow for droids that need a higher variant.

## Set 1 · Dec 13, 2026
- A **sticky hub header** with a global **Find a Droid** search.
- **Base Map tiles** show the droid name and variant, with hover cards (location, droid, variant, and corner icons for upgrade, sell and fusion). Holder tiles show the rebirth number, and a spare blueprint shows a ↔ icon.
- Path Guide **"Where is your droid?"** now uses area buttons that show the Base Map area as an overlay.
- The Base Map's own search box was removed (the hub handles it), and Enter jumps to the Variant box.

## Before set 1 · Dec 10 to 12, 2026
- Fresh start with Claude after the earlier version broke.
- The hub, **Path Guide**, **Droidex**, **Cantina Traders**, **Mission Alert**, and the first **Base Map** with its areas and stations.
- The data pipeline: droid and Path data, credits and fusion recipes, built from CSVs by GitHub workflows.

---

Sets 1 to 5 follow your dated notes, and sets 6 and 7 follow your `updates` requests. The split between sets 6 and 7 is my best reading of those notes and the dates, so tell me if something sits in the wrong set. Sets 8 to 10 are from this chat.
