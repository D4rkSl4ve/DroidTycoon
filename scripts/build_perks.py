import csv
import glob
import json
import os
import re

# Reads the newest csv-imports/droid_perks-*.csv and writes data/perks_data.js.
# Columns are found by their header words (so extra, blank or reordered columns are fine):
#   Droid Name | Droid Perk | Unique Scanner Trait... | How-To Activate | Trait Type (optional)


def pick_latest(pattern, import_dir="csv-imports"):
    matches = sorted(glob.glob(os.path.join(import_dir, pattern)))
    if matches:
        return matches[-1]
    raise FileNotFoundError(f"No {pattern} found in {import_dir}/")


def norm(name):
    """Compare droid names loosely: 'DJ R-3X' = 'DJ-R3X', 'D-O' = 'D-0', 'C-3PO' = 'C-3P0'."""
    return re.sub(r"[^A-Z0-9]", "", str(name).upper().replace("O", "0"))


def find_col(header, *words):
    for i, h in enumerate(header):
        t = h.strip().lower()
        if t and all(w in t for w in words):
            return i
    return -1


def cell(row, i):
    return row[i].strip() if 0 <= i < len(row) else ""


def parse_perks_csv(csv_path):
    with open(csv_path, "r", encoding="utf-8-sig", newline="") as f:
        rows = [r for r in csv.reader(f) if r and any(c.strip() for c in r)]
    if not rows:
        raise ValueError(f"{csv_path} is empty")
    header = rows[0]
    c_name = find_col(header, "droid", "name")
    c_perk = find_col(header, "perk")
    c_trait = find_col(header, "trait") if find_col(header, "scanner") < 0 else find_col(header, "scanner")
    c_how = find_col(header, "activate")
    c_type = find_col(header, "trait", "type")
    if c_name < 0:
        raise ValueError('No "Droid Name" column found in the header row')

    # the site's own droid names, so the data is filed under the exact name the pages use
    canon = {}
    try:
        with open(os.path.join("data", "droids.json"), encoding="utf-8") as f:
            for d in json.load(f):
                canon[norm(d["Droid Name"])] = d["Droid Name"]
    except OSError:
        pass

    droids, unmatched = {}, []
    for r in rows[1:]:
        raw = cell(r, c_name)
        if not raw:
            continue
        name = canon.get(norm(raw))
        if not name:
            unmatched.append(raw)
            name = raw
        droids[name] = {
            "perk": cell(r, c_perk),
            "trait": cell(r, c_trait),
            "how": cell(r, c_how),
            "type": cell(r, c_type),
        }
    return {"sourceFile": os.path.basename(csv_path), "droids": droids, "notOnSite": unmatched}


def main():
    os.makedirs("data", exist_ok=True)
    csv_path = pick_latest("droid_perks-*.csv")
    data = parse_perks_csv(csv_path)
    out_js = os.path.join("data", "perks_data.js")
    with open(out_js, "w", encoding="utf-8") as f:
        f.write("// Auto-generated from " + csv_path + "\n")
        f.write("window.PERKS_DATA = " + json.dumps(data, indent=2, ensure_ascii=False) + ";\n")
    print(f"Wrote {out_js} from {csv_path} ({len(data['droids'])} droids)")
    if data["notOnSite"]:
        print("Names not found in data/droids.json (kept as typed): " + ", ".join(data["notOnSite"]))


if __name__ == "__main__":
    main()
