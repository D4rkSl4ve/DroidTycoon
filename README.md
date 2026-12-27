# Star Wars Droid Tycoon Helper

A free helper website for **Star Wars Droid Tycoon**, the tycoon game inside Fortnite.

You tell it which Path and rebirth you are on, which droids you own and where they sit in your base. It then shows what to buy next, what you can sell, and what it will cost in chips and Kyber crystals.

It works on a tablet, a phone or a PC, needs no account, and saves your progress in your own browser.

## What is in it

- **Path Guide:** your plan, rebirth by rebirth
- **Base Map:** a picture of your base to place your droids
- **Sandcrawler:** your shopping list
- **Cantina Traders:** what the traders are selling
- **Fusion Plan:** make your Fusion Recipe droids the cheapest way, with a track switch for recipes you want
- **Droidex:** every droid, searchable, with fusion recipes
- **Mission Alert:** a timer and alarm for world missions
- **Tools:** an Upgrade Variant Calculator and a Chip Station Calculator (chips per minute, the ideal setup, and a check against your screen), a Rebirth Credit Timer and a Play-Time Tracker
- **Guides:** reference pages for the game (Droid Traits, Patch Notes)
- **Undo:** one button for the whole site that lists your last 30 changes and brings back just the one you pick
- **Map pop-up window:** tap any location icon to see, move, upgrade or remove that droid

## Using it

Open the site from GitHub Pages for this repo. The step-by-step guide is in **[HOW-TO-USE.md](HOW-TO-USE.md)**.

## For developers

How the pages work, what is saved and how the data is built: **[TECHNICAL-NOTES.md](TECHNICAL-NOTES.md)**. Every set of updates is in **[CHANGELOG.md](CHANGELOG.md)**.

```
index.html            the hub that holds every page
pages/                the pages
js/                   code shared by the pages
data/                 generated game data (do not edit by hand)
csv-imports/          source spreadsheets for the data
notes/                working notes (not used by the site)
```
