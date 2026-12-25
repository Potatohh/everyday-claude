"""Build the skill ZIPs reproducibly, and compare released ZIPs with the tagged source.

No packages needed (Python 3.9+ and git). Run from the repo root:

    python scripts/package.py versions --ref HEAD
    python scripts/package.py build    --ref v0.13.0 --out dist
    python scripts/package.py compare  --ref v0.13.0 --zips path/to/downloaded/zips
    python scripts/package.py verify   --zips dist

versions: checks that plugin.json, marketplace.json and the newest CHANGELOG
         heading at <ref> name the same version, and, if <ref> is a tag like
         v0.13.0, that the tag matches too. build runs this first.
build:   one ZIP per skill folder at <ref>, made from the committed files (git
         blobs, so line endings are the repository's LF, whatever your
         computer uses), with fixed timestamps and file order. The same <ref>
         gives byte-identical ZIPs (checked with the same Python and zlib;
         another zlib version may compress differently, so compare's text
         check is the one to trust across computers). Also writes
         SHA256SUMS.txt. Files in STANDALONE (the offline petition form) are
         also copied next to the ZIPs, byte for byte from <ref>, and listed in
         SHA256SUMS.txt, if they exist at <ref>.
compare: for each ZIP, checks the file list against the skill folder at
         <ref>, then each file twice: raw bytes (identical?) and text with
         line endings normalised (same words?). A ZIP that differs only in
         CRLF/LF is reported as "text equal, bytes differ", not as equal.
         Files in STANDALONE must be there and byte-identical.
verify:  checks every ZIP (and STANDALONE file) in a folder against the
         SHA256SUMS.txt in it
         (listed but missing, changed, not listed, or listed twice).
         Stricter than `sha256sum -c`, which only checks the listed files.
"""

import argparse
import hashlib
import io
import json
import re
import subprocess
import sys
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")  # Windows consoles
FIXED_TIME = (2026, 1, 1, 0, 0, 0)
# Release files that are not ZIPs: {file name in the release: path in the repository}.
STANDALONE = {
    "dilekce-formu.html": "skills/turkey-official-petition/assets/dilekce-formu.html",
    "us-letter-form.html": "skills/us-debt-credit-letter/assets/us-letter-form.html",
}


def git(*args, binary=False):
    out = subprocess.run(["git", *args], cwd=ROOT, capture_output=True, check=True)
    return out.stdout if binary else out.stdout.decode("utf-8")


def skill_files(ref):
    """{skill: {relative path inside the skill folder: bytes}} at ref."""
    listing = git("ls-tree", "-r", "-z", "--name-only", ref, "--", "skills/")
    skills = {}
    for path in filter(None, listing.split("\0")):
        parts = path.split("/")
        if len(parts) < 3:
            continue
        skills.setdefault(parts[1], {})["/".join(parts[2:])] = git("show", f"{ref}:{path}", binary=True)
    return skills


def versions_at(ref):
    plugin = json.loads(git("show", f"{ref}:.claude-plugin/plugin.json"))
    market = json.loads(git("show", f"{ref}:.claude-plugin/marketplace.json"))
    found = {"plugin.json": plugin.get("version")}
    if market.get("metadata", {}).get("version"):
        found["marketplace.json metadata"] = market["metadata"]["version"]
    for p in market.get("plugins", []):
        if p.get("version"):
            found[f"marketplace.json plugin {p.get('name')}"] = p["version"]
    changelog = git("show", f"{ref}:CHANGELOG.md")
    heading = re.search(r"^## (\d+\.\d+\.\d+(?:-[0-9A-Za-z.]+)?)", changelog, re.M)
    found["CHANGELOG.md newest heading"] = heading.group(1) if heading else None
    tag = re.fullmatch(r"v(\d+\.\d+\.\d+(?:-[0-9A-Za-z.]+)?)", ref)
    if tag:
        found["tag"] = tag.group(1)
    return found


def check_versions(ref):
    found = versions_at(ref)
    if len(set(found.values())) != 1:
        lines = "\n".join(f"  {k}: {v}" for k, v in found.items())
        sys.exit(f"Versions don't match at {ref}:\n{lines}")
    return next(iter(found.values()))


def build(ref, out):
    version = check_versions(ref)
    out = Path(out)
    out.mkdir(parents=True, exist_ok=True)
    sums = []
    for skill, files in sorted(skill_files(ref).items()):
        buf = io.BytesIO()
        with zipfile.ZipFile(buf, "w", zipfile.ZIP_DEFLATED) as z:
            for rel in sorted(files):
                info = zipfile.ZipInfo(f"{skill}/{rel}", FIXED_TIME)
                info.compress_type = zipfile.ZIP_DEFLATED
                info.external_attr = 0o100644 << 16
                info.create_system = 3  # same bytes on Windows, Mac and Linux
                z.writestr(info, files[rel])
        data = buf.getvalue()
        (out / f"{skill}.zip").write_bytes(data)
        sums.append(f"{hashlib.sha256(data).hexdigest()}  {skill}.zip")
    for name, path in sorted(STANDALONE.items()):
        if not git("ls-tree", "--name-only", ref, "--", path).strip():
            continue  # older tags don't have it
        data = git("show", f"{ref}:{path}", binary=True)
        (out / name).write_bytes(data)
        sums.append(f"{hashlib.sha256(data).hexdigest()}  {name}")
    # write_bytes, not write_text: text mode would turn \n into \r\n on Windows,
    # and the file would no longer be the same on every computer.
    (out / "SHA256SUMS.txt").write_bytes(("\n".join(sums) + "\n").encode("utf-8"))
    print(f"Built {len(sums)} files for version {version} from {ref} in {out}")
    print("\n".join(sums))


def verify(zips_dir):
    """Check every ZIP in zips_dir against zips_dir/SHA256SUMS.txt: changed,
    missing, unlisted or twice-listed ZIPs are problems (stricter than
    `sha256sum -c`, which ignores unlisted files). Returns the exit code."""
    zips_dir = Path(zips_dir)
    sums_file = zips_dir / "SHA256SUMS.txt"
    if not sums_file.is_file():
        print(f"{sums_file}: not found")
        return 1
    expected, problems = {}, []
    for n, line in enumerate(sums_file.read_text(encoding="utf-8").splitlines(), 1):
        if not line.strip():
            continue
        match = re.fullmatch(r"([0-9a-fA-F]{64}) [ *]([^/\\]+\.zip|[^/\\]+\.html)", line.strip())
        if not match:
            problems.append(f"SHA256SUMS.txt line {n}: not '<64 hex digits>  <name>.zip' (or .html)")
            continue
        name, digest = match.group(2), match.group(1).lower()
        if name in expected:
            problems.append(f"{name}: listed more than once in SHA256SUMS.txt")
            continue
        expected[name] = digest
    for name, digest in sorted(expected.items()):
        path = zips_dir / name
        if not path.is_file():
            problems.append(f"{name}: listed but missing")
        elif hashlib.sha256(path.read_bytes()).hexdigest() != digest:
            problems.append(f"{name}: CHECKSUM DIFFERS (the file was changed or damaged)")
        else:
            print(f"{name}: OK")
    for path in sorted([*zips_dir.glob("*.zip"), *zips_dir.glob("*.html")]):
        if path.name not in expected:
            problems.append(f"{path.name}: not listed in SHA256SUMS.txt")
    for p in problems:
        print(p)
    print(f"\n{len(expected)} listed, {len(problems)} problem(s).")
    return 1 if problems or not expected else 0


def normalise(data):
    return data.replace(b"\r\n", b"\n")


def compare(ref, zips_dir):
    source = skill_files(ref)
    zips = sorted(Path(zips_dir).glob("*.zip"))
    problems = 0
    counts = {"bytes identical": 0, "text equal, bytes differ (line endings)": 0, "TEXT DIFFERS": 0}
    names = {z.stem for z in zips}
    for missing in sorted(set(source) - names):
        print(f"MISSING ZIP  {missing}.zip (skill exists at {ref})")
        problems += 1
    for zpath in zips:
        skill = zpath.stem
        if skill not in source:
            print(f"EXTRA ZIP    {zpath.name} (no skills/{skill} at {ref})")
            problems += 1
            continue
        with zipfile.ZipFile(zpath) as z:
            entries = [i for i in z.infolist() if not i.is_dir()]
            inside = {i.filename: z.read(i) for i in entries}
        names_seen = [i.filename for i in entries]
        odd = sorted({n for n in names_seen if names_seen.count(n) > 1}
                     | {n for n in names_seen if n.startswith(("/", "\\")) or ".." in n.split("/")}
                     | {i.filename for i in entries if (i.external_attr >> 16) & 0o170000 == 0o120000})
        for name in odd:
            print(f"UNSAFE ENTRY {zpath.name}: {name} (duplicate, outside the folder, or a symlink)")
            problems += 1
        expected = {f"{skill}/{rel}": data for rel, data in source[skill].items()}
        extra = sorted(set(inside) - set(expected))
        missing = sorted(set(expected) - set(inside))
        verdicts = []
        for name in sorted(set(inside) & set(expected)):
            if inside[name] == expected[name]:
                verdict = "bytes identical"
            elif normalise(inside[name]) == normalise(expected[name]):
                verdict = "text equal, bytes differ (line endings)"
            else:
                verdict = "TEXT DIFFERS"
                problems += 1
            counts[verdict] += 1
            verdicts.append(f"{name}: {verdict}")
        if extra or missing:
            problems += 1
        print(f"{zpath.name}: {'; '.join(verdicts)}"
              + (f"; extra files {extra}" if extra else "")
              + (f"; missing files {missing}" if missing else ""))
    for name, path in sorted(STANDALONE.items()):
        if not git("ls-tree", "--name-only", ref, "--", path).strip():
            continue
        copy = Path(zips_dir) / name
        same = copy.is_file() and copy.read_bytes() == git("show", f"{ref}:{path}", binary=True)
        print(f"{name}: {'bytes identical' if same else 'MISSING OR DIFFERENT'}")
        problems += not same
    print(f"\n{len(zips)} ZIPs compared with {ref}: "
          + ", ".join(f"{n} {k}" for k, n in counts.items())
          + f"; {problems} problem(s).")
    return 1 if problems else 0


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = parser.add_subparsers(dest="command", required=True)
    b = sub.add_parser("build")
    b.add_argument("--ref", required=True)
    b.add_argument("--out", required=True)
    c = sub.add_parser("compare")
    c.add_argument("--ref", required=True)
    c.add_argument("--zips", required=True)
    v = sub.add_parser("versions")
    v.add_argument("--ref", default="HEAD")
    s = sub.add_parser("verify")
    s.add_argument("--zips", required=True)
    args = parser.parse_args()
    if args.command == "build":
        build(args.ref, args.out)
    elif args.command == "compare":
        sys.exit(compare(args.ref, args.zips))
    elif args.command == "verify":
        sys.exit(verify(args.zips))
    else:
        print(f"All versions match: {check_versions(args.ref)}")


if __name__ == "__main__":
    main()
