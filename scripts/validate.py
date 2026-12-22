"""Checks that run on every pull request (see .github/workflows/validate.yml).

No packages needed: run it with `python scripts/validate.py` from the repo root.
`python scripts/validate.py --list-cases` prints the test cases as JSON (one
source: evals/test-cases.md), without running the checks.
Tests for this script: `python scripts/test_validate.py`.

What it checks:
1. Every skills/<folder>/SKILL.md has front matter with a `name` equal to the
   folder name (lowercase letters, digits and hyphens, at most 64 characters)
   and a `description` of at most 1024 characters, without < or >, and
   without an unquoted ': ' or ' #' (that breaks YAML, and Claude and
   other tools then load the skill without its description). After the
   front matter there must be real instructions, not only headings.
2. .claude-plugin/plugin.json lists every skill folder, and nothing else, and
   its version matches marketplace.json and the newest version heading in
   CHANGELOG.md.
3. The README links to every skill.
4. Every relative link in a Markdown file points to a file that exists, and a
   #heading in such a link (or a same-page #heading) exists in that file.
5. evals/test-cases.md: every case (### ID — title) sits under a skill
   heading (## skill-name, or ## routing for cases about choosing between
   skills), has a request (a > quote) and at least one pass criterion
   (- [ ] …); IDs are unique, one prefix per section, numbered without gaps;
   every skill has at least one case. The test log table is not counted.
6. README.md states the number of test cases and skills that check 5 counts,
   and how many cases are still marked "not yet run with a model".
7. No real local user folder or e-mail address in the repository's text
   files (placeholders like C:\\Users\\YOUR-NAME are fine).

Limits: it does not check reference-style links or web links (those are
checked weekly by .github/workflows/links.yml). File names are case-sensitive
on GitHub, so a link that works on Windows can still fail here.
"""

import json
import re
import sys
import unicodedata
from pathlib import Path
from urllib.parse import unquote

ROOT = Path(__file__).resolve().parent.parent
if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")  # Windows consoles
SKIP_DIRS = ("_drafts/", ".git/")
errors = []


def error(message):
    errors.append(message)


def front_matter(text):
    if not text.startswith("---"):
        return None
    end = text.find("\n---", 3)
    if end == -1:
        return None
    fields = {}
    for line in text[3:end].splitlines():
        match = re.match(r"^([A-Za-z_-]+):(?:[ \t]+(.*))?$", line)
        if match:
            value = (match.group(2) or "").strip()
            if len(value) >= 2 and value[0] == value[-1] and value[0] in "'\"":
                value = value[1:-1]
            fields[match.group(1)] = value
    return fields


def body_after_front_matter(text):
    end = text.find("\n---", 3)
    rest = text[end + 4:]
    return rest.split("\n", 1)[1] if "\n" in rest else ""


def strip_code(text):
    """Remove fenced code blocks (``` or ~~~) so their contents aren't parsed."""
    return re.sub(r"^(```|~~~).*?^\1[^\n]*$", "", text, flags=re.S | re.M)


def slugify(heading):
    """GitHub's anchor for a heading text."""
    text = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", heading)  # [text](link) -> text
    text = re.sub(r"<[^>]+>", "", text)
    text = re.sub(r"(?<![\w])_+([^_]+?)_+(?![\w])", r"\1", text)  # _emphasis_ -> emphasis
    text = text.replace("`", "").replace("*", "").strip().lower()
    kept = []
    for ch in text:
        cat = unicodedata.category(ch)
        if ch in " -" or cat[0] in "LMN" or cat == "Pc":
            kept.append(ch)
    return "".join(kept).replace(" ", "-")


def anchors(path, cache={}):
    if path not in cache:
        text = strip_code(path.read_text(encoding="utf-8"))
        found, seen = set(), {}
        for match in re.finditer(r"^#{1,6}[ \t]+(.+?)[ \t#]*$", text, re.M):
            slug = slugify(match.group(1))
            if slug in seen:
                seen[slug] += 1
                found.add(f"{slug}-{seen[slug]}")
            else:
                seen[slug] = 0
                found.add(slug)
        found |= set(re.findall(r"""<a\s+(?:name|id)=["']([^"']+)["']""", text))
        cache[path] = found
    return cache[path]


# 1. Skill front matter and body
skill_dirs = sorted(p.parent for p in (ROOT / "skills").glob("*/SKILL.md"))
for folder in skill_dirs:
    rel = folder.relative_to(ROOT).as_posix()
    text = (folder / "SKILL.md").read_text(encoding="utf-8")
    fields = front_matter(text)
    header = text[: text.find("\n---", 3)] if text.startswith("---") else ""
    raw_description = re.search(r"^description:(?:[ \t]+(.*))?$", header, re.M)
    raw_description = (raw_description.group(1) or "").strip() if raw_description else ""
    if raw_description[:1] not in ("'", '"') and (": " in raw_description or " #" in raw_description):
        error(f"{rel}/SKILL.md: the description contains ': ' or ' #', which breaks YAML (Claude and other tools then load the skill without its description). Use a dash or comma instead, or put the description in quotes")
    if raw_description[:1] in ("'", '"') and (len(raw_description) < 2 or raw_description[-1] != raw_description[0]):
        error(f"{rel}/SKILL.md: the description opens a quote it doesn't close, which breaks YAML")
    if fields is None:
        error(f"{rel}/SKILL.md: missing front matter (--- name / description ---)")
        continue
    name = fields.get("name", "")
    description = fields.get("description", "")
    if description in (">", "|", ">-", "|-"):
        error(f"{rel}/SKILL.md: write the description on one line (no > or | block)")
        continue
    if name != folder.name:
        error(f"{rel}/SKILL.md: name '{name}' must equal the folder name '{folder.name}'")
    if not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", name) or len(name) > 64:
        error(f"{rel}/SKILL.md: name must be lowercase letters, digits and hyphens, max 64 characters")
    if not description:
        error(f"{rel}/SKILL.md: description is missing")
    if len(description) > 1024:
        error(f"{rel}/SKILL.md: description is {len(description)} characters (max 1024)")
    if "<" in description or ">" in description:
        error(f"{rel}/SKILL.md: description must not contain < or >")
    instructions = [line for line in body_after_front_matter(text).splitlines()
                    if line.strip() and not line.lstrip().startswith("#")]
    if not instructions:
        error(f"{rel}/SKILL.md: there are no instructions after the front matter (the body is empty or only headings)")

# 2. plugin.json lists exactly the skill folders
plugin = json.loads((ROOT / ".claude-plugin" / "plugin.json").read_text(encoding="utf-8"))
listed = {Path(p).name for p in plugin.get("skills", [])}
present = {p.name for p in skill_dirs}
for missing in sorted(present - listed):
    error(f".claude-plugin/plugin.json: skill '{missing}' is not listed")
for extra in sorted(listed - present):
    error(f".claude-plugin/plugin.json: lists '{extra}', but skills/{extra}/SKILL.md does not exist")

# 2b. Plugin, marketplace and changelog versions match
market = json.loads((ROOT / ".claude-plugin" / "marketplace.json").read_text(encoding="utf-8"))
versions = {plugin.get("version")}
versions |= {market.get("metadata", {}).get("version")} if market.get("metadata", {}).get("version") else set()
versions |= {p.get("version") for p in market.get("plugins", []) if p.get("version")}
if len(versions) > 1:
    error(f".claude-plugin: versions differ between plugin.json and marketplace.json: {sorted(map(str, versions))}")
changelog = ROOT / "CHANGELOG.md"
if changelog.exists():
    newest = re.search(r"^## (\d+\.\d+\.\d+(?:-[0-9A-Za-z.]+)?)", changelog.read_text(encoding="utf-8"), re.M)
    if newest and plugin.get("version") != newest.group(1):
        error(f"CHANGELOG.md: the newest version heading is {newest.group(1)}, but plugin.json says {plugin.get('version')}")

# 3. README links to every skill
readme = (ROOT / "README.md").read_text(encoding="utf-8")
for name in sorted(present):
    if f"skills/{name}/SKILL.md" not in readme:
        error(f"README.md: no link to skills/{name}/SKILL.md")

# 4. Relative links (and their #headings) in Markdown files
link_pattern = re.compile(r"\[[^\]]*\]\(<?([^)\s>]+)>?(?:\s+(?:\"[^\"]*\"|'[^']*'))?\)")
for md in sorted(ROOT.rglob("*.md")):
    rel_md = md.relative_to(ROOT).as_posix()
    if rel_md.startswith(SKIP_DIRS + ("evals/runs/",)):
        continue
    text = re.sub(r"`[^`\n]+`", "", strip_code(md.read_text(encoding="utf-8")))  # inline code isn't a link
    for target in link_pattern.findall(text):
        if re.match(r"^[A-Za-z][A-Za-z0-9+.-]*:", target):
            continue  # web links and mailto:
        path_part, _, anchor = target.partition("#")
        path = unquote(path_part)
        base = ROOT if path.startswith("/") else md.parent
        resolved = (base / path.lstrip("/")).resolve() if path else md
        if path and not resolved.is_relative_to(ROOT.resolve()):
            error(f"{rel_md}: link -> {target} points outside the repository")
            continue
        if path and not resolved.exists():
            error(f"{rel_md}: broken link -> {target}")
            continue
        if anchor and resolved.suffix == ".md" and resolved.is_file():
            if unquote(anchor).lower() not in anchors(resolved):
                where = "this file" if not path else resolved.relative_to(ROOT.resolve()).as_posix()
                error(f"{rel_md}: link -> {target}: no heading '#{anchor}' in {where}")


# 5. Test cases: one source, counted from evals/test-cases.md
def parse_cases(path):
    """Return (cases, problems). Each case: id, prefix, section, title, has_request, criteria."""
    problems = []
    text = path.read_text(encoding="utf-8")
    region = re.split(r"^## Test log\b", text, maxsplit=1, flags=re.M)[0]
    cases, section = [], None
    current = None
    for line in strip_code(region).splitlines():
        h2 = re.match(r"^## (.+?)\s*$", line)
        h3 = re.match(r"^### (.+?)\s*$", line)
        if h2:
            section, current = h2.group(1), None
            continue
        if h3:
            match = re.match(r"^([A-Z]{2,3})-([1-9]\d*) — (.+)$", h3.group(1))
            if not match:
                problems.append(f"heading '### {h3.group(1)}' is not a case heading ('### AB-1 — title')")
                current = None
                continue
            current = {"id": f"{match.group(1)}-{match.group(2)}", "prefix": match.group(1),
                       "number": int(match.group(2)), "section": section, "title": match.group(3),
                       "has_request": False, "criteria": 0, "not_run": False}
            cases.append(current)
            continue
        if current is None:
            continue
        if re.match(r"^>\s*\S", line):
            current["has_request"] = True
        if "not yet run with a model" in line:
            current["not_run"] = True
        if re.match(r"^\s*- \[[ x]\] \S", line):
            current["criteria"] += 1
    return cases, problems


cases_file = ROOT / "evals" / "test-cases.md"
cases = []
if not cases_file.exists():
    error("evals/test-cases.md is missing")
else:
    cases, problems = parse_cases(cases_file)
    for p in problems:
        error(f"evals/test-cases.md: {p}")
    if not cases:
        error("evals/test-cases.md: no test cases found (### AB-1 — title, under a ## skill-name heading)")
    seen, prefix_section = {}, {}
    for case in cases:
        cid = case["id"]
        if cid in seen:
            error(f"evals/test-cases.md: case ID {cid} is used twice")
        seen[cid] = case
        if case["section"] not in present and case["section"] != "routing":
            error(f"evals/test-cases.md: {cid} is under '## {case['section']}', which is not a skill folder name (or 'routing')")
        if not case["has_request"]:
            error(f"evals/test-cases.md: {cid} has no request (a line starting with '>')")
        if not case["criteria"]:
            error(f"evals/test-cases.md: {cid} has no pass criteria ('- [ ] …')")
        other = prefix_section.setdefault(case["prefix"], case["section"])
        if other != case["section"]:
            error(f"evals/test-cases.md: prefix {case['prefix']} is used under both '## {other}' and '## {case['section']}'")
    for prefix in sorted({c["prefix"] for c in cases}):
        numbers = sorted({c["number"] for c in cases if c["prefix"] == prefix})
        gaps = sorted(set(range(1, max(numbers) + 1)) - set(numbers))
        if gaps:
            error(f"evals/test-cases.md: {prefix} cases are missing number(s) {gaps} (renumber or restore them)")
    covered = {c["section"] for c in cases}
    for name in sorted(present - covered):
        error(f"evals/test-cases.md: skill '{name}' has no test case")

if "--list-cases" in sys.argv:
    print(json.dumps([{k: c[k] for k in ("id", "section", "title", "criteria", "not_run")} for c in cases],
                     ensure_ascii=False, indent=1))
    sys.exit(0)

# 6. README states the right counts
skill_cases = [c for c in cases if c["section"] in present]
claim = re.search(r"\*\*(\d+) written test cases covering all (\d+) skills\*\*", readme)
if not claim:
    error("README.md: the sentence '**N written test cases covering all M skills**' is missing (validate.py checks the numbers)")
elif cases:
    if int(claim.group(1)) != len(cases):
        error(f"README.md: says {claim.group(1)} written test cases, evals/test-cases.md has {len(cases)}")
    if int(claim.group(2)) != len(present):
        error(f"README.md: says the cases cover {claim.group(2)} skills, there are {len(present)}")
    not_run = sum(c["not_run"] for c in cases)
    said = re.search(r"\*\*\d+ written test cases covering all \d+ skills\*\* \((\d+) of them [^)]*not been run", readme)
    if not_run and not said:
        error(f"README.md: {not_run} cases are marked 'not yet run with a model'; say so right after the case count: "
              f"'(N of them … have not been run …)'")
    elif said and int(said.group(1)) != not_run:
        error(f"README.md: says {said.group(1)} cases have not been run, evals/test-cases.md marks {not_run}")

# 7. No real local user folders or e-mail addresses
placeholder = (r"(?:(?i:YOUR-NAME|YOUR_NAME|YOURNAME|YOUR-USERNAME|USERNAME|USER-NAME|NAME|USER|YOU|ME|Public|Default|runner|KULLANICI|KULLANICI-ADI|KULLANICIADI|ADINIZ|USUARIO|BENUTZER|BENUTZERNAME)"
               r"|<[^>]*>|\[[^\]]*\]|%[A-Z]+%|\$\w+|\$\{\w+\})")
path_pattern = re.compile(rf"(?:[A-Za-z]:[\\/]Users[\\/]|/Users/|/home/)(?!{placeholder}(?:[\\/\s`'\").,:;…]|$))[^\\/\s`'\"<>|*?,;:()]+")
mail_pattern = re.compile(r"[A-Za-z0-9._%+-]+@([A-Za-z0-9-]+\.)+[A-Za-z]{2,}")
mail_ok = re.compile(r"(noreply|no-reply)@|@(users\.)?noreply\.github\.com|@example\.(com|org|net)$|@anthropic\.com$"
                     r"|^git@|\.(png|jpe?g|gif|svg|webp)$")
for f in sorted(ROOT.rglob("*")):
    rel_f = f.relative_to(ROOT).as_posix()
    if not f.is_file() or rel_f.startswith(SKIP_DIRS) or f.suffix.lower() not in (".md", ".yml", ".yaml", ".json", ".html", ".py", ".txt", ".svg",
                                                                    ".sh", ".ps1", ".bat", ".toml", ".cfg", ".ini", ".csv", ".xml", ""):
        continue
    if rel_f == "scripts/test_validate.py":
        continue  # contains deliberately bad examples
    for n, line in enumerate(f.read_text(encoding="utf-8", errors="replace").splitlines(), 1):
        if path_pattern.search(line):
            error(f"{rel_f}:{n}: looks like a real local user folder ({path_pattern.search(line).group(0)}); use a placeholder like C:\\Users\\YOUR-NAME")
        for m in mail_pattern.finditer(line):
            if not mail_ok.search(m.group(0)):
                error(f"{rel_f}:{n}: e-mail address {m.group(0)}; don't publish contact details (use name@example.com)")

if errors:
    print(f"{len(errors)} problem(s) found:\n")
    for message in errors:
        print(f"- {message}")
    sys.exit(1)
print(f"All checks passed ({len(skill_dirs)} skills, {len(cases)} test cases: "
      f"{len(skill_cases)} for skills, {len(cases) - len(skill_cases)} routing).")
