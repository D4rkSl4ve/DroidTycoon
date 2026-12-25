// Auto-generated from csv-imports/chip_rates-20261224.csv (chips per minute made by a Chip Station, by droid rarity and level).
// Level notes are the player's own reading of the game, not confirmed yet.
// Level 9 for Common, Rare, Epic and Legendary (18, 36, 54, 72) follows the pattern of the other levels: the source chart repeated its Level 7 numbers there, which looks like a typo. Mythic Level 9 = 90 was corrected the same way, and the player confirmed it in the game (Dec 25, 2026); the other Level 9 numbers are still not confirmed.
window.CHIP_RATES = {
  "sourceFile": "chip_rates-20261224.csv",
  "levels": [1, 2, 3, 4, 5, 6, 7, 8, 9],
  "rates": {
    "Common": [2, 4, 6, 8, 10, 12, 14, 16, 18],
    "Rare": [4, 8, 12, 16, 20, 24, 28, 32, 36],
    "Epic": [6, 12, 18, 24, 30, 36, 42, 48, 54],
    "Legendary": [8, 16, 24, 32, 40, 48, 56, 64, 72],
    "Mythic": [10, 20, 30, 40, 50, 60, 70, 80, 90]
  },
  "notes": {
    "9x": "Not confirmed: Level 9 for Common, Rare, Epic and Legendary comes from the pattern, not from the game.",
    "8": "Mythic Kyber Green to Purple earn 80, so they are probably Level 8 (not confirmed).",
    "9": "Mythic Kyber Yellow earns 90 chips per minute (confirmed in game, Dec 25, 2026, on two Chip Stations)."
  }
};
