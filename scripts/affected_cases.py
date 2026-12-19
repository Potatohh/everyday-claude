"""Which test cases does a change touch? No model is called; nothing is sent anywhere.

Run from the repo root (Python 3.9+ and git, no packages):

    python scripts/affected_cases.py                 # changes since origin/main (or HEAD)
    python scripts/affected_cases.py --base v0.13.0  # changes since a tag
    python scripts/affected_cases.py --runs 3 --tools 2

How it decides, and it prints the reason for every case:
- A skill's SKILL.md changed      -> that skill's cases.
- A changed line also appears, word for word, in other skills (a shared rule,
  like the "How to answer" list) -> those skills' cases too: the rule should
  change everywhere, and be tested everywhere.
- A case's own text in evals/test-cases.md changed -> that case.
- Routing cases (## routing) run when a skill's description (the line tools
  use to pick a skill) changed.
- Anything else (README, guides, translations, website, scripts, workflows)
  -> no model run; `python scripts/validate.py` and
  `python scripts/test_validate.py` cover it.
"Run first" cases (listed in evals/test-cases.md) come first.

The estimate at the end is the number of model answers (cases x runs x tools)
plus as many gradings, and a rough token count (characters / 4) you can
multiply by your own price. It is an estimate, not a bill.
"""

import argparse
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")


def git(*args, check=True):
    out = subprocess.run(["git", *args], cwd=ROOT, capture_output=True, text=True, encoding="utf-8")
    if check and out.returncode != 0:
        sys.exit(out.stderr.strip())
    return out


def default_base():
    """Where this branch left main (merge-base), so main's newer changes aren't counted as yours."""
    for ref in ("origin/main", "HEAD"):
        if git("rev-parse", "--verify", "--quiet", ref, check=False).returncode == 0:
            if ref == "HEAD":
                return ref
            mb = git("merge-base", "HEAD", ref, check=False).stdout.strip()
            return mb or ref
    sys.exit("No git history found.")


def changed_files(base):
    # -z: names with spaces or non-ASCII letters (translations) come through unquoted
    files = set(git("diff", "--name-only", "--no-renames", "-z", base).stdout.split("\0"))
    files |= set(git("ls-files", "--others", "--exclude-standard", "-z").stdout.split("\0"))
    return sorted(f for f in files if f)


def changed_lines(base, path):
    """Added and removed lines (without the +/-), for a tracked or new file."""
    if git("cat-file", "-e", f"{base}:{path}", check=False).returncode != 0:
        return [l for l in (ROOT / path).read_text(encoding="utf-8").splitlines()]
    diff = git("diff", "-U0", base, "--", path).stdout
    return [l[1:] for l in diff.splitlines()
            if l[:1] in ("+", "-") and not l.startswith(("+++ ", "--- "))]


def case_blocks(text):
    region = re.split(r"^## Test log\b", text, maxsplit=1, flags=re.M)[0]
    blocks = {}
    for m in re.finditer(r"^### ([A-Z]{2,3}-\d+) — .*?(?=^### |^## |\Z)", region, re.M | re.S):
        lines = [l.rstrip() for l in m.group(0).splitlines() if l.strip() not in ("", "---")]
        blocks[m.group(1)] = "\n".join(lines)
    return blocks


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--base", help="git ref to compare with (default: origin/main, else HEAD)")
    parser.add_argument("--runs", type=int, default=1, help="runs per case (default 1)")
    parser.add_argument("--tools", type=int, default=1, help="tools or models to run in (default 1)")
    parser.add_argument("--json", action="store_true", help="print the result as JSON")
    args = parser.parse_args()
    base = args.base or default_base()

    cases = json.loads(subprocess.run([sys.executable, str(ROOT / "scripts" / "validate.py"), "--list-cases"],
                                      cwd=ROOT, capture_output=True, text=True, encoding="utf-8").stdout)
    by_section = {}
    for c in cases:
        by_section.setdefault(c["section"], []).append(c["id"])
    skills = sorted(p.parent.name for p in (ROOT / "skills").glob("*/SKILL.md"))
    skill_text = {s: (ROOT / "skills" / s / "SKILL.md").read_text(encoding="utf-8") for s in skills}
    cases_text = (ROOT / "evals" / "test-cases.md").read_text(encoding="utf-8")
    run_first = re.search(r"\*\*Run first\*\*[^:]*:\s*([A-Z0-9, -]+)", cases_text)
    run_first = [x.strip() for x in run_first.group(1).split(",") if x.strip()] if run_first else []

    files = changed_files(base)
    reasons = {}  # case id -> list of reasons
    no_model = []

    def add(ids, why):
        for cid in ids:
            reasons.setdefault(cid, [])
            if why not in reasons[cid]:
                reasons[cid].append(why)

    for f in files:
        m = re.fullmatch(r"skills/([^/]+)/SKILL\.md", f)
        if m and m.group(1) in skill_text:
            skill = m.group(1)
            add(by_section.get(skill, []), f"{f} changed")
            lines = [l.strip() for l in changed_lines(base, f)]
            if any(l.startswith("description:") for l in lines):
                add(by_section.get("routing", []), f"{skill}'s description changed (tools pick skills by it)")
            for line in lines:
                line = re.sub(r"^(\d+\.|[-*])\s+", "", line)  # item numbers differ between skills
                if len(line) < 40 or line.startswith(("description:", "name:")):
                    continue
                for other in skills:
                    if other != skill and line in skill_text[other]:
                        add(by_section.get(other, []),
                            f"shared rule changed in {skill} and also in {other}: \"{line[:70]}…\"")
        elif f == "evals/test-cases.md":
            old = git("show", f"{base}:{f}", check=False).stdout
            old_blocks, new_blocks = case_blocks(old), case_blocks(cases_text)
            changed = [cid for cid, block in new_blocks.items() if old_blocks.get(cid) != block]
            add(changed, "the case's own text in evals/test-cases.md is new or changed")
        elif f.startswith("skills/"):
            add(by_section.get(f.split("/")[1], []), f"{f} changed")
        else:
            no_model.append(f)

    order = {cid: n for n, cid in enumerate(c["id"] for c in cases)}
    selected = sorted(reasons, key=lambda cid: (cid not in run_first, order.get(cid, 10**6)))
    answers = len(selected) * args.runs * args.tools
    request_chars = {cid: len(b) for cid, b in case_blocks(cases_text).items()}
    section_of = {c["id"]: c["section"] for c in cases}
    est_tokens = 0
    for cid in selected:
        skill_chars = len(skill_text.get(section_of.get(cid), "")) or sum(len(t) for t in skill_text.values()) // 10
        est_tokens += (skill_chars + request_chars.get(cid, 0)) // 4 + 1500  # + about 1,500 answer tokens
    est_tokens *= args.runs * args.tools
    not_run = {c["id"] for c in cases if c.get("not_run")}

    result = {
        "base": base, "changed_files": files, "run_first": [c for c in selected if c in run_first],
        "cases": [{"id": cid, "not_yet_run": cid in not_run, "why": reasons[cid]} for cid in selected],
        "no_model_run_needed": no_model,
        "estimate": {"answers": answers, "gradings": answers, "min_tokens_for_answers_lower_bound": est_tokens,
                     "runs_per_case": args.runs, "tools": args.tools},
    }
    if args.json:
        print(json.dumps(result, ensure_ascii=False, indent=1))
        return
    print(f"Compared with {base}: {len(files)} changed file(s).\n")
    if not selected:
        print("No test case is affected: no model run needed.")
    else:
        print(f"{len(selected)} case(s) to run ({len(not_run & set(selected))} of them not yet run before):")
        for cid in selected:
            tag = " [run first]" if cid in run_first else ""
            print(f"- {cid}{tag}: " + "; ".join(reasons[cid]))
    if no_model:
        print("\nNo model run needed for (run validate.py and test_validate.py instead):")
        for f in no_model:
            print(f"- {f}")
    print(f"\nEstimate: {answers} answer(s) + {answers} grading(s) "
          f"({len(selected)} case(s) x {args.runs} run(s) x {args.tools} tool(s)); "
          f"at least {est_tokens:,} tokens for the answers (characters / 4 + 1,500 per answer). "
          "This is a lower bound: it leaves out the tool's own instructions, the gradings and second messages, "
          "and Turkish or German text uses more tokens per character. Multiply by your own price; nothing has been run.")


if __name__ == "__main__":
    main()
