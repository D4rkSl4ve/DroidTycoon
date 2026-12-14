import glob
import json
import os
import subprocess


def last_commit_iso(path):
    """Time of the last commit that changed this file (ISO 8601 with time zone)."""
    result = subprocess.run(
        ["git", "log", "-1", "--format=%cI", "--", path],
        capture_output=True, text=True, check=True,
    )
    return result.stdout.strip()


def main():
    files = ["index.html"] + sorted(glob.glob("pages/*.html"))
    versions = {}
    for path in files:
        iso = last_commit_iso(path)
        if iso:
            versions[path] = iso
    os.makedirs("data", exist_ok=True)
    out_js = os.path.join("data", "versions.js")
    with open(out_js, "w", encoding="utf-8") as f:
        f.write("// Auto-generated: when each page file was last changed in GitHub\n")
        f.write("window.PAGE_VERSIONS = " + json.dumps(versions, indent=2) + ";\n")
    print(f"Wrote {out_js} for {len(versions)} pages")


if __name__ == "__main__":
    main()
