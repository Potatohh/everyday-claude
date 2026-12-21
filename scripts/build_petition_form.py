"""Build the offline petition form: one HTML file with the JavaScript core embedded.

    python scripts/build_petition_form.py           write skills/turkey-official-petition/assets/dilekce-formu.html
    python scripts/build_petition_form.py --check   fail if that file is not what the build would write

The form must work when opened straight from disk (file://), so it can't load petition.js or any
JSON file at run time; the core is copied in at the marker instead. Edit the source files, not the
built HTML. No dependencies.
"""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "scripts" / "petition_form" / "form.src.html"
CORE = ROOT / "skills" / "turkey-official-petition" / "scripts" / "petition.js"
OUTPUT = ROOT / "skills" / "turkey-official-petition" / "assets" / "dilekce-formu.html"
MARKER = "/*@@PETITION_CORE@@*/"


def build():
    source = SOURCE.read_text(encoding="utf-8").replace("\r\n", "\n")
    core = CORE.read_text(encoding="utf-8").replace("\r\n", "\n").rstrip("\n")
    if source.count(MARKER) != 1:
        raise SystemExit(f"{SOURCE.name}: the marker {MARKER} must appear exactly once")
    if "</script" in core.lower() or "<!--" in core:
        raise SystemExit("petition.js contains '</script' or '<!--', which would break the embedded copy")
    return source.replace(MARKER, core)


def main():
    html = build()
    if "--check" in sys.argv[1:]:
        current = OUTPUT.read_text(encoding="utf-8") if OUTPUT.exists() else None
        if current != html:
            print(f"{OUTPUT.relative_to(ROOT).as_posix()} is out of date: run python scripts/build_petition_form.py")
            sys.exit(1)
        print("dilekce-formu.html is up to date")
        return
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    with open(OUTPUT, "w", encoding="utf-8", newline="\n") as f:
        f.write(html)
    print(f"wrote {OUTPUT.relative_to(ROOT).as_posix()} ({len(html.encode('utf-8'))} bytes)")


if __name__ == "__main__":
    main()
