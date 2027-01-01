import csv
import glob
import json
import os
import re

# Reads the newest csv-imports/nova_crystals_srb-*.csv and nova_crystals_rebirth-*.csv
# and writes data/nova_earnings.js (used by the Nova Crystal Earnings card in the Tools tab).
#   nova_crystals_srb:     RB Level | Crystal Quantity | Credit Mult % | XP Mult %   (paid once, at the RB you Super Rebirth at)
#   nova_crystals_rebirth: RB Level (like 19->20) | Crystal Quantity                 (paid by every rebirth, adds up)


def pick_latest(pattern, import_dir="csv-imports"):
    matches = sorted(glob.glob(os.path.join(import_dir, pattern)))
    if matches:
        return matches[-1]
    raise FileNotFoundError(f"No {pattern} found in {import_dir}/")


def nums(text):
    return [int(x) for x in re.findall(r"\d+", str(text).replace(",", ""))]


def main():
    srb, reb = [], []
    with open(pick_latest("nova_crystals_srb-*.csv"), newline="", encoding="utf-8-sig") as f:
        for row in list(csv.reader(f))[1:]:
            n = nums(row[0]) + nums(row[1]) + nums(row[2]) + nums(row[3]) if len(row) > 3 else []
            if len(n) >= 4:
                srb.append(n[:4])
    with open(pick_latest("nova_crystals_rebirth-*.csv"), newline="", encoding="utf-8-sig") as f:
        for row in list(csv.reader(f))[1:]:
            a, b = nums(row[0]), nums(row[1]) if len(row) > 1 else []
            if len(a) >= 2 and b:
                reb.append([a[0], a[1], b[0]])
    os.makedirs("data", exist_ok=True)
    with open(os.path.join("data", "nova_earnings.js"), "w", encoding="utf-8") as out:
        out.write("/* Nova Crystal Earnings: built from csv-imports/nova_crystals_srb-*.csv and nova_crystals_rebirth-*.csv (scripts/build_nova_earnings.py). srb = [RB, crystals, credit mult %, xp mult %]; reb = [from RB, to RB, crystals]. */\n")
        out.write("window.NOVA_EARN=" + json.dumps({"srb": srb, "reb": reb}, separators=(",", ":")) + ";\n")
    print(f"srb rows: {len(srb)}, rebirth rows: {len(reb)}")


if __name__ == "__main__":
    main()
