#!/usr/bin/env python3
"""Build the US dispute letter form: one file to download and one page for the website.

    python scripts/build_us_letter_form.py           # write both copies
    python scripts/build_us_letter_form.py --check   # fail if a copy is out of date

The program is scripts/us_letter_form/letter.js, the page scripts/us_letter_form/form.src.html.
The stylesheet is taken from the Turkish petition form, so both forms look and print the same.
The website page differs only by WEB_EDITS. Edit the sources, not the built files. No dependencies.
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "scripts" / "us_letter_form" / "form.src.html"
CORE = ROOT / "scripts" / "us_letter_form" / "letter.js"
PETITION_FORM = ROOT / "scripts" / "petition_form" / "form.src.html"
OUTPUT = ROOT / "skills" / "us-debt-credit-letter" / "assets" / "us-letter-form.html"
WEB_OUTPUT = ROOT / "docs" / "us" / "letters" / "index.html"

# The day the rules in the form were last compared with the official texts.
CHECKED = "December 25, 2026"
SITE = "https://potatohh.github.io/everyday-claude/"
REPO = "https://github.com/Potatohh/everyday-claude"
NEW_TAB = 'target="_blank" rel="noopener noreferrer"'

# (text in the source, text on the website). Each source text must appear exactly once.
WEB_EDITS = [
    ("<title>US dispute letter form</title>\n",
     "<title>Free US dispute letter: debt collector, credit report, card</title>\n"
     '<meta name="description" content="Fill in the boxes and get a letter to a debt collector, credit bureau or credit card company. Free, no account, and nothing you type is sent or saved.">\n'
     f'<link rel="canonical" href="{SITE}us/letters/">\n'
     '<meta property="og:title" content="Free US dispute letter form">\n'
     '<meta property="og:description" content="Debt collector, credit report mistake or wrong credit card charge: fill in the boxes, print, sign, mail.">\n'
     f'<meta property="og:image" content="{SITE}img/social-preview.png">\n'
     f'<meta property="og:url" content="{SITE}us/letters/">\n'),
    ("<header>\n  <h1>US dispute letter form</h1>",
     f'<header>\n  <p><a href="../../" {NEW_TAB}>Everyday Claude</a></p>\n  <h1>US dispute letter form <small>(new)</small></h1>'),
    ("<p><strong>This page doesn't use the internet.</strong> What you type isn't sent or saved, and is gone when you close the page. Text you copy or save as a PDF stays on your device, unless your device syncs it.</p>",
     "<p><strong>What you type isn't sent or saved.</strong> It's gone when you close the page. This isn't a government site, and it doesn't mail the letter for you.</p>"),
    ("<p>everyday-claude · MIT license. An independent project, not affiliated with Anthropic or any government office. An AI assistant helped write this form; no lawyer has reviewed it. Official copy: potatohh.github.io/everyday-claude/us/letters</p>",
     "<p>Everyday Claude is an independent community project, not affiliated with Anthropic or any government office. An AI assistant helped write this form; no AI runs while you fill it in, and no lawyer has reviewed it. "
     "Text you copy or save as a PDF stays on your device, unless your device syncs it. GitHub hosts this page and logs visitors' IP addresses.</p>\n"
     f'  <p><a href="{REPO}/issues/new?template=fix-or-correction.yml" {NEW_TAB}>Report a mistake</a> (public, needs a free GitHub account; never post real details) · '
     f'<a href="{REPO}/tree/main/scripts/us_letter_form" {NEW_TAB}>Source code</a> · <a href="{REPO}/blob/main/LICENSE" {NEW_TAB}>MIT license</a></p>'),
]


def read(path):
    return path.read_text(encoding="utf-8").replace("\r\n", "\n")


def once(html, old, new):
    if html.count(old) != 1:
        raise SystemExit(f"{SOURCE.name}: this text must appear exactly once: {old[:70]!r}")
    return html.replace(old, new)


def build():
    core = read(CORE).rstrip("\n")
    if "</script" in core.lower() or "<!--" in core:
        raise SystemExit("letter.js contains '</script' or '<!--', which would break the embedded copy")
    css = re.search(r"<style>\n(.*?)\n</style>", read(PETITION_FORM), re.S).group(1)
    html = once(read(SOURCE), "/*@@FORM_CSS@@*/", css.replace("onayli", "approved"))
    html = once(html, "@@CHECKED@@", CHECKED)
    return once(html, "/*@@LETTER_CORE@@*/", core)


def build_web():
    html = build()
    for old, new in WEB_EDITS:
        html = once(html, old, new)
    return html


def main():
    outputs = [(OUTPUT, build()), (WEB_OUTPUT, build_web())]
    if "--check" in sys.argv[1:]:
        stale = [p for p, html in outputs if not p.exists() or p.read_text(encoding="utf-8") != html]
        for p in stale:
            print(f"{p.relative_to(ROOT).as_posix()} is out of date: run python scripts/build_us_letter_form.py")
        if stale:
            sys.exit(1)
        print("both copies of the US letter form are up to date")
        return
    for p, html in outputs:
        p.parent.mkdir(parents=True, exist_ok=True)
        with open(p, "w", encoding="utf-8", newline="\n") as f:
            f.write(html)
        print(f"wrote {p.relative_to(ROOT).as_posix()} ({len(html.encode('utf-8'))} bytes)")


if __name__ == "__main__":
    main()
