"""Build data/chip_rates.js from the newest csv-imports/chip_rates-YYYYMMDD.csv.

The CSV has one row per droid rarity ("Chip type") and one column per Chip Station level ("Level 1" ... "Level 9"),
holding the chips per minute. The player's own notes about what is and is not confirmed in the game are kept in NOTES below.
"""
import csv
import glob
import os
import re

NOTES = {
    "9x": "Not confirmed: Level 9 for Common, Rare, Epic and Legendary comes from the pattern, not from the game.",
    "8": "Mythic Kyber Green to Purple earn 80, so they are probably Level 8 (not confirmed).",
    "9": "Mythic Kyber Yellow earns 90 chips per minute (confirmed in game, Dec 25, 2026, on two Chip Stations).",
}
HEADER = [
    "(chips per minute made by a Chip Station, by droid rarity and level).",
    "// Level notes are the player's own reading of the game, not confirmed yet.",
    "// Level 9 for Common, Rare, Epic and Legendary (18, 36, 54, 72) follows the pattern of the other levels: the source chart repeated its Level 7 numbers there, which looks like a typo. Mythic Level 9 = 90 was corrected the same way, and the player confirmed it in the game (Dec 25, 2026); the other Level 9 numbers are still not confirmed.",
]


def pick_latest(import_dir="csv-imports"):
    matches = sorted(glob.glob(os.path.join(import_dir, "chip_rates-*.csv")))
    if not matches:
        raise FileNotFoundError("No chip_rates-*.csv found in " + import_dir + "/")
    return matches[-1].replace("\\", "/")


def jarr(a):
    return "[" + ", ".join(str(x) for x in a) + "]"


def main():
    path = pick_latest()
    with open(path, "r", encoding="utf-8-sig", newline="") as f:
        rows = [r for r in csv.reader(f) if r and any(c.strip() for c in r)]
    head = [h.strip() for h in rows[0]]
    cols = [(i, int(m.group(1))) for i, h in enumerate(head) for m in [re.match(r"(?i)level\s*(\d+)$", h)] if m]
    if not cols:
        raise ValueError("No 'Level N' columns found in " + path)
    levels = [n for _, n in cols]
    rates = {}
    for r in rows[1:]:
        name = r[0].strip()
        if not name:
            continue
        vals = []
        for i, n in cols:
            t = r[i].strip() if i < len(r) else ""
            if not re.fullmatch(r"\d+(\.\d+)?", t):
                raise ValueError("%s, %s, Level %d: '%s' is not a number" % (path, name, n, t))
            vals.append(float(t) if "." in t else int(t))
        rates[name] = vals
    if not rates:
        raise ValueError("No rows found in " + path)
    out = ["// Auto-generated from " + path + " " + HEADER[0], HEADER[1], HEADER[2],
           "window.CHIP_RATES = {",
           '  "sourceFile": "' + os.path.basename(path) + '",',
           '  "levels": ' + jarr(levels) + ",",
           '  "rates": {']
    names = list(rates)
    for k, n in enumerate(names):
        out.append('    "' + n + '": ' + jarr(rates[n]) + ("," if k < len(names) - 1 else ""))
    out.append("  },")
    out.append('  "notes": {')
    items = list(NOTES.items())
    for k, (a, b) in enumerate(items):
        out.append('    "' + a + '": "' + b + '"' + ("," if k < len(items) - 1 else ""))
    out.append("  }")
    out.append("};")
    os.makedirs("data", exist_ok=True)
    with open(os.path.join("data", "chip_rates.js"), "w", encoding="utf-8") as f:
        f.write("\n".join(out) + "\n")
    print("Wrote data/chip_rates.js from %s (%d rarities, levels %s to %s)" % (path, len(rates), levels[0], levels[-1]))


if __name__ == "__main__":
    main()
