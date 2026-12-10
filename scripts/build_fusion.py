"""Builds data/fusion_data.js from the newest csv-imports/fusion_recipe-YYYYMMDD.csv

CSV columns (read by header name): Droid Name (the fused droid), Droid 1, Droid 2, Droid 3
(the three droids it is made from, a droid may appear twice), Class, Rarity (of the fused droid).
Droid names are matched to your droid list (the newest csv-imports/droid-data-*.csv) ignoring
capital letters, so "BI-BIT" and "BI-Bit" are treated as the same droid. Problems are printed as
warnings (yellow notes in the GitHub Actions summary); the data is still built.
"""
import csv
import glob
import json
import os
import re

warnings = []


def warn(msg):
    warnings.append(msg)
    print(("::warning::" if os.environ.get("GITHUB_ACTIONS") else "WARNING: ") + msg)


def norm(s):
    return re.sub(r"[^a-z0-9]", "", s.lower().replace("0", "o"))


def newest(pattern):
    matches = sorted(glob.glob(pattern))
    return matches[-1] if matches else None


def load_droid_list():
    path = newest(os.path.join("csv-imports", "droid-data-*.csv"))
    if not path:
        warn("No droid-data-*.csv found, so droid names in the recipes can't be checked.")
        return {}
    droids = {}
    with open(path, "r", encoding="utf-8-sig", newline="") as f:
        for row in csv.DictReader(f):
            name = (row.get("Droid Name") or row.get("Droid Blueprint Name") or "").strip()
            if name:
                droids[norm(name)] = {"name": name, "class": (row.get("Class") or "").strip(), "rarity": (row.get("Rarity") or "").strip()}
    return droids


def build(csv_path, droids):
    recipes, seen = [], {}
    with open(csv_path, "r", encoding="utf-8-sig", newline="") as f:
        reader = csv.DictReader(f)
        reader.fieldnames = [c.strip() for c in (reader.fieldnames or [])]
        missing = [c for c in ("Droid Name", "Droid 1", "Droid 2", "Droid 3", "Class", "Rarity") if c not in reader.fieldnames]
        if missing:
            raise ValueError("The recipe CSV is missing column(s): " + ", ".join(missing))
        for i, row in enumerate(reader, start=2):
            cells = {k: (row.get(k) or "").strip() for k in reader.fieldnames}
            if not any(cells.values()):
                continue
            if not cells["Droid Name"] or not all(cells["Droid %d" % n] for n in (1, 2, 3)):
                warn("Row %d has a blank droid name, so it was skipped." % i)
                continue

            def canon(name):
                hit = droids.get(norm(name))
                if droids and not hit:
                    warn("Row %d: '%s' isn't in your droid list (check the spelling)." % (i, name))
                return hit["name"] if hit else name

            product = canon(cells["Droid Name"])
            parts = [canon(cells["Droid %d" % n]) for n in (1, 2, 3)]
            if product in seen:
                warn("Row %d: '%s' is a repeat of row %d, so it was skipped." % (i, product, seen[product]))
                continue
            if product in parts:
                warn("Row %d: '%s' is listed as one of its own ingredients." % (i, product))
            hit = droids.get(norm(product))
            if hit and ((hit["class"] and hit["class"] != cells["Class"]) or (hit["rarity"] and hit["rarity"] != cells["Rarity"])):
                warn("Row %d: '%s' is %s %s here but %s %s in your droid list." % (i, product, cells["Class"], cells["Rarity"], hit["class"], hit["rarity"]))
            seen[product] = i
            recipes.append({"name": product, "parts": parts, "class": cells["Class"], "rarity": cells["Rarity"]})
    return {"sourceFile": os.path.basename(csv_path), "totalRecipes": len(recipes), "recipes": recipes}


def main():
    csv_path = newest(os.path.join("csv-imports", "fusion_recipe-*.csv"))
    if not csv_path:
        raise FileNotFoundError("No fusion_recipe-*.csv found in csv-imports/")
    data = build(csv_path, load_droid_list())
    os.makedirs("data", exist_ok=True)
    with open(os.path.join("data", "fusion_data.js"), "w", encoding="utf-8") as f:
        f.write("// Auto-generated from " + csv_path + "\n")
        f.write("window.FUSION_DATA = " + json.dumps(data, indent=2) + ";\n")
    print("Wrote data/fusion_data.js (%d recipes) from %s" % (data["totalRecipes"], csv_path))
    if warnings:
        print("%d warning(s) above. The data was still built." % len(warnings))


if __name__ == "__main__":
    main()
