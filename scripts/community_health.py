"""Community health for one time window (default: the last 90 days).

Read-only: it asks GitHub's public API for this repository's pull requests and
`correction` issues and prints a short report. Nothing is changed or sent.
No packages needed (Python 3.9+). Run from anywhere:

    python scripts/community_health.py                          # last 90 days
    python scripts/community_health.py --since 2026-12-03 --until 2027-03-03
    python scripts/community_health.py --json                   # data, not a report

Without a token GitHub allows 60 requests an hour, plenty for this. In GitHub
Actions it uses GITHUB_TOKEN if that is set; never paste a token by hand.

What it measures (definitions written before any data was looked at):
- External contributor: author of a pull request merged into the default
  branch who is not the maintainer (MAINTAINERS below), not a bot (login
  ending in [bot], or GitHub account type "Bot") and not GitHub's "ghost"
  placeholder for deleted accounts.
- Merged PRs and distinct external contributors in the window.
- First-time contributors: their first merged PR ever is in the window.
- Returning contributors: a merged PR in the window and one before it.
- Repeat contributors: two or more merged PRs inside the window.
- Corrections: issues labelled `correction` opened in the window by someone
  other than the maintainer or a bot, and those closed in the window as
  completed (fixed) or as not planned. (Changed 19 December 2026, after the
  first run: the maintainer's own issues and the base branch were not
  filtered before; for 3-19 December 2026 that took the corrections opened
  from 3 to 0, because the maintainer had opened all three.)
- For context, distinct external contributors in the 12 months before the
  window's end (the measure open-source programs often ask about).

Limits: it counts merged pull requests, not reviews, comments or issue reports;
a pull request merged by squash still counts for its author. It can't tell
when one person uses two accounts, and the contributor list is printed so a
person can check every name. Nothing runs it automatically: run it every three
months and copy the report into the maintainer's log; don't edit the numbers.
"""

import argparse
import json
import os
import sys
import urllib.error
import urllib.request
from datetime import datetime, timedelta, timezone

REPO = "Potatohh/everyday-claude"
MAINTAINERS = {"Potatohh"}
NOT_PEOPLE = {"ghost"}  # GitHub's placeholder for deleted accounts
DEFAULT_BRANCH = "main"
if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")


def parse_time(value):
    return datetime.fromisoformat(value.replace("Z", "+00:00")) if value else None


def is_external(user):
    login = (user or {}).get("login", "")
    return bool(login) and login not in MAINTAINERS and login not in NOT_PEOPLE \
        and not login.endswith("[bot]") and (user or {}).get("type") != "Bot"


def measure(pulls, issues, since, until):
    """pulls/issues: lists of GitHub API objects. Returns a dict of counts and names."""
    merged = sorted(((parse_time(p.get("merged_at")), p["user"]["login"], p["number"])
                     for p in pulls if p.get("merged_at") and is_external(p.get("user"))
                     and (p.get("base") or {}).get("ref", DEFAULT_BRANCH) == DEFAULT_BRANCH))
    year_start = until - timedelta(days=365)
    in_window = [m for m in merged if since <= m[0] < until]
    authors = sorted({login for _, login, _ in in_window})
    first_pr = {}
    for when, login, _ in merged:
        first_pr.setdefault(login, when)
    per_author = {a: sum(1 for _, login, _ in in_window if login == a) for a in authors}
    corrections = [i for i in issues if "pull_request" not in i and is_external(i.get("user"))]
    opened = [i for i in corrections if since <= parse_time(i["created_at"]) < until]
    closed = [i for i in corrections if i.get("closed_at") and since <= parse_time(i["closed_at"]) < until]
    return {
        "window": [since.date().isoformat(), until.date().isoformat()],
        "merged_prs": len(in_window),
        "contributors": authors,
        "first_time": sorted(a for a in authors if since <= first_pr[a] < until),
        "returning": sorted(a for a in authors if first_pr[a] < since),
        "repeat_in_window": sorted(a for a, n in per_author.items() if n >= 2),
        "corrections_opened": len(opened),
        "corrections_fixed": sum(1 for i in closed if i.get("state_reason") == "completed"),
        "corrections_not_planned": sum(1 for i in closed if i.get("state_reason") == "not_planned"),
        "contributors_12_months": len({login for when, login, _ in merged if year_start <= when < until}),
    }


def report(m):
    names = lambda xs: ", ".join(f"@{x}" for x in xs) or "none"
    return "\n".join([
        f"## Community health, {m['window'][0]} to {m['window'][1]} (end date not included)",
        "",
        "| Measure | Count | Who |",
        "| --- | --- | --- |",
        f"| Merged PRs by external contributors | {m['merged_prs']} | |",
        f"| Distinct external contributors | {len(m['contributors'])} | {names(m['contributors'])} |",
        f"| First-time (first merged PR ever) | {len(m['first_time'])} | {names(m['first_time'])} |",
        f"| Returning (also merged before the window) | {len(m['returning'])} | {names(m['returning'])} |",
        f"| Repeat (2+ merged PRs in the window) | {len(m['repeat_in_window'])} | {names(m['repeat_in_window'])} |",
        f"| `correction` issues opened by others | {m['corrections_opened']} | |",
        f"| `correction` issues closed as fixed | {m['corrections_fixed']} | |",
        f"| `correction` issues closed as not planned | {m['corrections_not_planned']} | |",
        f"| Distinct external contributors, 12 months to the end date | {m['contributors_12_months']} | |",
        "",
        "Counts only merged pull requests and labelled issues; small numbers, no percentages.",
    ])


def fetch(path):
    items, page = [], 1
    headers = {"Accept": "application/vnd.github+json", "User-Agent": "everyday-claude-community-health"}
    if os.environ.get("GITHUB_TOKEN"):
        headers["Authorization"] = f"Bearer {os.environ['GITHUB_TOKEN']}"
    while True:
        sep = "&" if "?" in path else "?"
        req = urllib.request.Request(f"https://api.github.com/repos/{REPO}/{path}{sep}per_page=100&page={page}",
                                     headers=headers)
        with urllib.request.urlopen(req, timeout=30) as r:
            batch = json.load(r)
        items += batch
        if len(batch) < 100:
            return items
        page += 1


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--since", help="YYYY-MM-DD, UTC (default: 90 days before --until)")
    parser.add_argument("--until", help="YYYY-MM-DD, not included (default: tomorrow, UTC, so today counts)")
    parser.add_argument("--json", action="store_true")
    args = parser.parse_args()
    day = lambda s: datetime.fromisoformat(s[:10]).replace(tzinfo=timezone.utc)  # a date only, in UTC
    today = datetime.now(timezone.utc).replace(hour=0, minute=0, second=0, microsecond=0)
    until = day(args.until) if args.until else today + timedelta(days=1)
    since = day(args.since) if args.since else until - timedelta(days=90)
    if since >= until:
        sys.exit(f"--since ({since.date()}) must be before --until ({until.date()})")
    try:
        m = measure(fetch("pulls?state=closed"), fetch("issues?state=all&labels=correction"), since, until)
    except urllib.error.HTTPError as e:
        sys.exit(f"GitHub answered {e.code} {e.reason}. If it's 403 or 429, the hourly limit was reached: "
                 "wait an hour, or run it in GitHub Actions where GITHUB_TOKEN is set.")
    except urllib.error.URLError as e:
        sys.exit(f"Couldn't reach GitHub ({e.reason}). Check the internet connection and try again.")
    print(json.dumps(m, indent=1) if args.json else report(m))


if __name__ == "__main__":
    main()
