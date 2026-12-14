import csv
import glob
import json
import os

VARIANTS = ["Default", "Gold", "Diamond", "Rainbow", "Beskar", "Galactic", "Stellar", "Kyber"]
RARITIES = ["Common", "Rare", "Epic", "Legendary", "Mythic"]  # Iconic droids can't be upgraded


def pick_latest(pattern, import_dir="csv-imports"):
    matches = sorted(glob.glob(os.path.join(import_dir, pattern)))
    if matches:
        return matches[-1]
    raise FileNotFoundError(f"No {pattern} found in {import_dir}/")


def to_int(raw):
    cleaned = str(raw).strip().strip('"').replace(",", "").replace(" ", "")
    if not cleaned.isdigit():
        raise ValueError(f"Not a whole number: {raw!r}")
    return int(cleaned)


def parse_chip_csv(csv_path):
    """Columns: Rarity, then 7 steps (> Gold ... > Kyber).
    Each step is the cost from the variant before it. The columns are read by position,
    so a typo in a header (like "> Rrainbow") can't break anything."""
    steps = {}
    with open(csv_path, "r", encoding="utf-8-sig", newline="") as f:
        rows = [r for r in csv.reader(f) if r and any(c.strip() for c in r)]
    for row in rows[1:]:
        rarity = row[0].strip()
        if rarity not in RARITIES:
            continue
        values = [to_int(v) for v in row[1:8]]
        if len(values) != 7:
            raise ValueError(f"{rarity}: expected 7 upgrade steps, found {len(values)}")
        steps[rarity] = values
    missing = [r for r in RARITIES if r not in steps]
    if missing:
        raise ValueError("Missing rarities in " + csv_path + ": " + ", ".join(missing))
    return steps


def parse_kyber_csv(csv_path):
    crystals = {}
    with open(csv_path, "r", encoding="utf-8-sig", newline="") as f:
        rows = [r for r in csv.reader(f) if r and any(c.strip() for c in r)]
    for row in rows[1:]:
        rarity = row[0].strip()
        if rarity in RARITIES and len(row) > 1:
            crystals[rarity] = to_int(row[1])
    missing = [r for r in RARITIES if r not in crystals]
    if missing:
        raise ValueError("Missing rarities in " + csv_path + ": " + ", ".join(missing))
    return crystals


def build_totals(steps):
    """totals[rarity][from][to] = chips to go from variant index 'from' up to 'to'
    (the steps in between add up). null where there is no upgrade (to <= from)."""
    totals = {}
    for rarity, s in steps.items():
        grid = []
        for frm in range(len(VARIANTS)):
            row = []
            for to in range(len(VARIANTS)):
                row.append(sum(s[frm:to]) if to > frm else None)
            grid.append(row)
        totals[rarity] = grid
    return totals


def main():
    os.makedirs("data", exist_ok=True)
    chip_csv = pick_latest("chip_upgrades-*.csv")
    kyber_csv = pick_latest("kyber_activation-*.csv")
    steps = parse_chip_csv(chip_csv)
    crystals = parse_kyber_csv(kyber_csv)
    data = {
        "sourceFile": os.path.basename(chip_csv),
        "kyberSourceFile": os.path.basename(kyber_csv),
        "variants": VARIANTS,
        "steps": steps,
        "totals": build_totals(steps),
        "kyberCrystals": crystals,
    }
    out_js = os.path.join("data", "chips_data.js")
    with open(out_js, "w", encoding="utf-8") as f:
        f.write("// Auto-generated from " + chip_csv + " and " + kyber_csv + "\n")
        f.write("window.CHIPS_DATA = " + json.dumps(data, indent=2) + ";\n")
    print(f"Wrote {out_js} from {chip_csv} and {kyber_csv} ({len(steps)} rarities)")


if __name__ == "__main__":
    main()
