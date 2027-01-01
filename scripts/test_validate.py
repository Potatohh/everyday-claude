"""Tests for scripts/validate.py and scripts/package.py (standard library only).

Run from the repo root:  python scripts/test_validate.py

Each test copies the repository into a temporary folder, breaks one thing
in the copy, runs validate.py there and checks that it fails with the
expected reason. The real files are never changed. The first test checks
that the unbroken copy passes, so a check that rejects good files is caught
too.
"""

import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import unittest
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
IGNORE = shutil.ignore_patterns(".git", "_drafts", "__pycache__", "dist")



def must_sub(pattern, repl, text, count=0, flags=0):
    """re.sub that fails if nothing changed, so a test can't pass by editing nothing."""
    new = re.sub(pattern, repl, text, count=count, flags=flags)
    if new == text:
        raise AssertionError(f"pattern no longer matches, the test would check nothing: {pattern}")
    return new


class Copy:
    def __init__(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.root = Path(self.tmp.name) / "repo"
        shutil.copytree(ROOT, self.root, ignore=IGNORE)

    def path(self, rel):
        return self.root / rel

    def read(self, rel):
        return self.path(rel).read_text(encoding="utf-8")

    def write(self, rel, text):
        self.path(rel).parent.mkdir(parents=True, exist_ok=True)
        self.path(rel).write_text(text, encoding="utf-8", newline="\n")

    def edit(self, rel, old, new, count=1):
        text = self.read(rel)
        assert old in text, f"test setup: {old!r} not found in {rel}"
        self.write(rel, text.replace(old, new, count))

    def run(self, *args):
        return subprocess.run([sys.executable, str(self.root / "scripts" / "validate.py"), *args],
                              cwd=self.root, capture_output=True, text=True, encoding="utf-8")

    def close(self):
        self.tmp.cleanup()


class ValidateTests(unittest.TestCase):
    def setUp(self):
        self.copy = Copy()

    def tearDown(self):
        self.copy.close()

    def assertFails(self, *expected):
        result = self.copy.run()
        self.assertEqual(result.returncode, 1, f"expected a failure, got:\n{result.stdout}{result.stderr}")
        for text in expected:
            self.assertIn(text, result.stdout)
        return result.stdout

    def assertPasses(self):
        result = self.copy.run()
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)

    # --- the valid repository passes ---------------------------------------
    def test_valid_repository_passes(self):
        result = self.copy.run()
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        self.assertIn("All checks passed", result.stdout)

    # --- 1. skill name doesn't match the folder ----------------------------
    def test_name_differs_from_folder(self):
        self.copy.edit("skills/meeting-notes/SKILL.md", "name: meeting-notes", "name: meeting-note")
        self.assertFails("name 'meeting-note' must equal the folder name 'meeting-notes'")

    def test_missing_space_after_colon_in_name_fails(self):
        self.copy.edit("skills/meeting-notes/SKILL.md", "name: meeting-notes", "name:meeting-notes")
        self.assertFails("name '' must equal the folder name 'meeting-notes'")

    def test_missing_space_after_colon_in_description_fails(self):
        text = self.copy.read("skills/meeting-notes/SKILL.md")
        self.copy.write("skills/meeting-notes/SKILL.md",
                        must_sub(r"^description: ", "description:", text, count=1, flags=re.M))
        self.assertFails("description is missing")

    # --- 2. local Markdown link to a file that doesn't exist ---------------
    def test_broken_local_link(self):
        self.copy.edit("guides/00-start-here.md", "\n", "\nSee [the missing guide](99-missing.md).\n")
        self.assertFails("guides/00-start-here.md: broken link -> 99-missing.md")

    def test_link_to_missing_heading(self):
        self.copy.edit("guides/00-start-here.md", "\n", "\nSee [tests](../README.md#no-such-heading).\n")
        self.assertFails("no heading '#no-such-heading' in README.md")

    def test_link_with_single_quote_title_is_checked(self):
        self.copy.edit("guides/00-start-here.md", "\n", "\nSee [tests](../README.md#no-such-heading 'Tests').\n")
        self.assertFails("no heading '#no-such-heading' in README.md")

    def test_link_in_inline_code_is_not_checked(self):
        self.copy.edit("guides/00-start-here.md", "\n", "\nWrite links like `[x](no-such-file.md)`.\n")
        self.assertPasses()

    def test_leading_zero_case_id_fails(self):
        self.copy.edit("evals/test-cases.md", "### TP-2 — ", "### TP-02 — ")
        self.assertFails("heading '### TP-02 — ")

    def test_link_to_existing_heading_passes(self):
        self.copy.edit("guides/00-start-here.md", "\n", "\nSee [tests](../README.md#how-we-test-the-skills) "
                       "and [Türkçe](../translations/tr/README.md).\n")
        self.assertPasses()

    # --- 3. valid YAML, but nothing (or only headings) after it ------------
    def test_empty_body(self):
        text = self.copy.read("skills/plain-language/SKILL.md")
        header = text[: text.index("\n---", 3) + 4]
        self.copy.write("skills/plain-language/SKILL.md", header + "\n")
        self.assertFails("skills/plain-language/SKILL.md: there are no instructions after the front matter")

    def test_body_with_only_headings(self):
        text = self.copy.read("skills/plain-language/SKILL.md")
        header = text[: text.index("\n---", 3) + 4]
        self.copy.write("skills/plain-language/SKILL.md", header + "\n# Plain language\n\n## Step 1\n")
        self.assertFails("there are no instructions after the front matter")

    # --- 4. test document still there, but cases lost ----------------------
    def test_all_cases_removed(self):
        text = self.copy.read("evals/test-cases.md")
        intro, log = text.split("## turkey-official-petition", 1)[0], text.split("## Test log", 1)[1]
        self.copy.write("evals/test-cases.md", intro + "## Test log" + log)
        self.assertFails("no test cases found", "skill 'formal-letter' has no test case")

    def test_one_skills_cases_removed(self):
        text = self.copy.read("evals/test-cases.md")
        start = text.index("## germany-broadcast-fee")
        end = text.index("## us-tenant-letter")
        self.copy.write("evals/test-cases.md", text[:start] + text[end:])
        self.assertFails("skill 'germany-broadcast-fee' has no test case")

    def test_duplicate_case_id(self):
        self.copy.edit("evals/test-cases.md", "### TP-2 — Information request", "### TP-1 — Information request")
        self.assertFails("case ID TP-1 is used twice", "TP cases are missing number(s) [2]")

    def test_gap_in_case_ids(self):
        self.copy.edit("evals/test-cases.md", "### TP-3 — ", "### TP-4 — ")
        self.assertFails("TP cases are missing number(s) [3]")

    def test_case_under_unknown_skill(self):
        self.copy.edit("evals/test-cases.md", "## formal-letter\n", "## formal-letters\n")
        self.assertFails("FL-1 is under '## formal-letters', which is not a skill folder name")

    def test_case_without_request(self):
        self.copy.edit("evals/test-cases.md",
                       "> Belediyeden evimin olduğu parselin imar durumu belgesini istemek istiyorum, nasıl yazarım?",
                       "Belediyeden evimin olduğu parselin imar durumu belgesini istemek istiyorum.")
        self.assertFails("TP-2 has no request")

    def test_case_without_criteria(self):
        text = self.copy.read("evals/test-cases.md")
        start = text.index("### PL-2 — ")
        end = text.index("### PL-3 — ")
        block = re.sub(r"^- \[ \] .*\n", "", text[start:end], flags=re.M)
        self.copy.write("evals/test-cases.md", text[:start] + block + text[end:])
        self.assertFails("PL-2 has no pass criteria")

    def test_test_log_headings_are_not_cases(self):
        self.copy.edit("evals/test-cases.md", "## Test log\n",
                       "## Test log\n\n### TP-9 — not a case, a log note\n\n> quoted log line\n\n- [ ] log item\n")
        self.assertPasses()

    def test_list_cases_matches_headings(self):
        result = self.copy.run("--list-cases")
        listed = json.loads(result.stdout)
        region = self.copy.read("evals/test-cases.md").split("## Test log")[0]
        headings = re.findall(r"^### ([A-Z]{2,3}-\d+) — ", region, re.M)
        self.assertEqual([c["id"] for c in listed], headings)
        self.assertTrue(all(c["criteria"] > 0 for c in listed))

    # --- 5. README states the wrong number of cases ------------------------
    def test_readme_count_wrong(self):
        text = self.copy.read("README.md")
        self.copy.write("README.md", must_sub(r"\*\*\d+ written test cases", "**999 written test cases", text))
        self.assertFails("README.md: says 999 written test cases")

    def test_readme_count_sentence_removed(self):
        text = self.copy.read("README.md")
        self.copy.write("README.md", must_sub(r"\*\*\d+ written test cases covering all \d+ skills\*\*", "some test cases", text))
        self.assertFails("the sentence '**N written test cases covering all M skills**' is missing")

    def test_readme_not_run_count_wrong(self):
        text = self.copy.read("README.md")
        self.copy.write("README.md", must_sub(r"(\*\*\d+ written test cases covering all \d+ skills\*\* \()\d+( of them)", r"\g<1>1\2", text, count=1))
        self.assertFails("cases have not been run, evals/test-cases.md marks")

    # --- YAML front matter parsed by hand ----------------------------------
    def test_quoted_description_with_colon_passes(self):
        text = self.copy.read("skills/meeting-notes/SKILL.md")
        new = must_sub(r"^description: (.*)$",
                     lambda m: 'description: "Note: ' + m.group(1).replace('"', "'") + '"', text, count=1, flags=re.M)
        self.copy.write("skills/meeting-notes/SKILL.md", new)
        self.assertPasses()

    def test_unquoted_colon_fails(self):
        text = self.copy.read("skills/meeting-notes/SKILL.md")
        self.copy.write("skills/meeting-notes/SKILL.md", must_sub(r"^description: ", "description: Note: ", text, count=1, flags=re.M))
        self.assertFails("the description contains ': ' or ' #'")

    def test_unclosed_quote_fails(self):
        text = self.copy.read("skills/meeting-notes/SKILL.md")
        self.copy.write("skills/meeting-notes/SKILL.md", must_sub(r"^description: ", 'description: "', text, count=1, flags=re.M))
        self.assertFails("opens a quote it doesn't close")

    def test_block_description_fails(self):
        text = self.copy.read("skills/meeting-notes/SKILL.md")
        self.copy.write("skills/meeting-notes/SKILL.md",
                        must_sub(r"^description: .*$", "description: >\n  Turns notes into a summary.", text, count=1, flags=re.M))
        self.assertFails("write the description on one line")

    def test_missing_front_matter_end(self):
        text = self.copy.read("skills/meeting-notes/SKILL.md")
        self.copy.write("skills/meeting-notes/SKILL.md", text.replace("\n---\n", "\n", 1))
        self.assertFails("skills/meeting-notes/SKILL.md: missing front matter")

    # --- versions -----------------------------------------------------------
    def test_changelog_version_differs(self):
        self.copy.edit("CHANGELOG.md", "\n## ", "\n## 9.9.9 (1 January 2027)\n\n- Test.\n\n## ")
        self.assertFails("CHANGELOG.md: the newest version heading is 9.9.9")

    # --- privacy scan -------------------------------------------------------
    def test_real_user_folder_fails(self):
        self.copy.edit("evals/runs/2026-12-17-cv-and-deadline-rules.md", "\n", "\nLog: C:\\Users\\ayse\\Desktop\\run.txt\n")
        self.assertFails("looks like a real local user folder")

    def test_turkish_and_uppercase_user_folders_fail(self):
        for name in ["Şükrü", "Ömer Öz", "KAAN"]:
            with self.subTest(name=name):
                copy = Copy()
                try:
                    copy.edit("evals/runs/2026-12-17-cv-and-deadline-rules.md", "\n", f"\nLog: C:\\Users\\{name}\\Desktop\\run.txt\n")
                    r = copy.run()
                    self.assertNotEqual(r.returncode, 0, r.stdout)
                    self.assertIn("looks like a real local user folder", r.stdout)
                finally:
                    copy.close()

    def test_user_folder_in_a_shell_script_fails(self):
        self.copy.write("scripts/example.sh", "cp x /home/ayse/skills\n")
        self.assertFails("looks like a real local user folder")

    def test_placeholder_user_folder_passes(self):
        self.copy.edit("evals/runs/2026-12-17-cv-and-deadline-rules.md", "\n",
                       "\nLog: C:\\Users\\YOUR-NAME\\run.txt and /home/<you>/x\n")
        self.assertPasses()

    def test_email_fails_but_example_passes(self):
        self.copy.edit("USE-CASES.md", "\n", "\nContact ali.veli@gmail.com or name@example.com\n")
        out = self.assertFails("e-mail address ali.veli@gmail.com")
        self.assertNotIn("name@example.com;", out)



# Rules that tools broke even with the skill loaded (Codex CLI run, 17 Dec 2026,
# evals/runs/2026-12-16-other-tools-compat.md#codex-cli-17-skill-run-17-december-2026).
# Codex read only the first 45 lines of professional-email, so each rule must
# be stated, short and specific, in the part of the file read first. These
# tests don't run a model: they only stop the rule from being moved down or
# deleted. Whether a model follows it is tested with the cases in
# evals/test-cases.md (FL-3, PL-4, PE-3, RB-3, RB-4, TT-3, TT-4).
FIRST_LINES = 45
EARLY_RULES = [
    ("professional-email", [r"short and a fuller version|short version and a fuller", r"asks? for (only )?one (version|email)|only one version"]),
    ("resume-builder", [r"job posting", r"(no posting|there is no posting|says there isn't one|there's no posting)", r"(don't|do not) ask (for it )?again",
                        r"every (line|bullet).{0,80}(user's own words|the user said)",
                        # RB-3 pilot, 19 Dec 2026: "Türkçe (ana dil)", "öğrencisi" and a target job were added in 8 of 9 answers
                        r"no language or level \(not even the native language\), student status or target job",
                        r"no target job or objective on the CV", r"doesn't answer, the draft keeps the placeholders"]),
    ("formal-letter", [r"strongest right", r"remedy the user (chose|wants)", r"(not|never) (as )?(the trader's|the company's|the seller's) (choice|decision)"]),
    ("plain-language", [r"in one sentence", r"only (the )?(numbers|figures) (that are )?in the document", r"no (deadlines|numbers)"]),
    ("turkey-tenant-letter", [r"WhatsApp", r"(easy|quick) to send", r"(weak|little) proof",
                              r"three months' rent", r"(monthly rent|the rent).{0,60}(unknown|isn't known|not known|ask)"]),
]


class SkillRuleTests(unittest.TestCase):
    def test_critical_rules_are_in_the_first_lines(self):
        for skill, patterns in EARLY_RULES:
            lines = (ROOT / "skills" / skill / "SKILL.md").read_text(encoding="utf-8").splitlines()
            body_start = lines.index("---", 1) + 1  # the description doesn't count: it's a summary
            head = "\n".join(lines[body_start:FIRST_LINES])
            for pattern in patterns:
                with self.subTest(skill=skill, rule=pattern):
                    self.assertTrue(re.search(pattern, head, re.I),
                                    f"{skill}: rule /{pattern}/ is not in the first {FIRST_LINES} lines")


class ResumeTemplateTests(unittest.TestCase):
    def test_template_shows_no_example_language_or_level(self):
        # The template used to say "Languages: English (C1), Turkish (native)"; with the
        # skill in use, all 5 first-pilot answers then wrote "Türkçe (ana dil)" unasked.
        text = (ROOT / "skills" / "resume-builder" / "SKILL.md").read_text(encoding="utf-8")
        self.assertNotRegex(text, r"Languages: [A-Z][a-z]+ \((native|C1|B2|fluent)", "a filled-in language example in the CV template")


class TurkishHolidayRuleTests(unittest.TestCase):
    """19 Dec 2026: one line ("on a weekend or holiday, use the working day before") was
    applied to every Turkish procedure. Now each skill keeps the safety date apart from
    the legal deadline and cites only rules checked on mevzuat.gov.tr. Cases TP-7, TC-5."""

    LAWS = {"turkey-official-petition": "İYUK m.8", "turkey-consumer-complaint": "HMK m.93",
            "turkey-tenant-letter": "TBK m.93"}

    def test_safety_date_and_legal_deadline_are_kept_apart(self):
        for name, law in self.LAWS.items():
            text = (ROOT / "skills" / name / "SKILL.md").read_text(encoding="utf-8")
            with self.subTest(skill=name):
                self.assertNotIn("(including bayram days), use the working day before it.", text, "the old one-size rule")
                self.assertIn("**The safety date is a day the user can act on, not the legal deadline.**", text)
                self.assertIn("**Never use a holiday to give a later date.**", text)
                self.assertIn('(if that day has passed, say "today"; if offices are closed today, name a way that works today, such as filing online; if the user can\'t file online, say to go the first day offices open, not later, and that a lawyer', text, "a past safety date must become 'today'")
                self.assertIn("if the legal last day comes before that day, say plainly that going then may be too late", text)
                self.assertIn("don't promise extra days", text)
                self.assertIn(law, text)
                sources = text.split("## Sources", 1)[1]
                self.assertIn("1.5.2429.pdf", sources, "Law 2429 (holidays) must be in the sources")
                article = law.split()[1]
                self.assertRegex(sources, re.escape(article) + r" \(", f"{law} is cited but not in the sources")


class GermanDateRuleTests(unittest.TestCase):
    """19 Dec 2026 (night): the three German skills had the blanket line "on a weekend or holiday,
    use the working day before". Checked on gesetze-im-internet.de: SGG § 64 (3), AO § 108 (3),
    VwGO § 57 (2) with ZPO § 222 (2) move a last day on a Saturday, Sunday or holiday to the next working day; no rule
    was found that moves a permit's expiry date. Case GB-3."""

    LAWS = {"germany-benefits-objection": "§ 64 (3) SGG", "germany-broadcast-fee": "§ 57 (2) VwGO with § 222 (2) ZPO",
            "germany-immigration-office": None}

    def test_safety_date_kept_apart_from_the_legal_deadline(self):
        for name, law in self.LAWS.items():
            text = (ROOT / "skills" / name / "SKILL.md").read_text(encoding="utf-8")
            with self.subTest(skill=name):
                self.assertNotIn("If the safety date falls on a weekend or public holiday, use the working day before it.", text)
                self.assertIn("**The safety date is a day the user can act on, not the legal deadline.**", text)
                self.assertIn("holidays differ by federal state", text)
                self.assertIn('if that day has passed, say "today"; if offices are closed today, name a way that works today, such as filing online; if the user can\'t, say to hand it in the first day the office opens, not later', text)
                self.assertIn("this may be too late", text)
                self.assertIn("**Never use a weekend or holiday to give a later date", text)
                if law:
                    self.assertIn(law, text)
                    self.assertIn("never as a plan", text)
                else:
                    self.assertIn("we found no rule that moves the expiry date on the card", text)


class PetitionLawTests(unittest.TestCase):
    """19 Dec 2026 (night), checked on mevzuat.gov.tr: since Law 5432 (2005) the Board appeal of
    4982 m.13 is open for any refusal; İYUK m.11 lets an itiraz to the authority pause the lawsuit
    period, so the old example "writing to them doesn't stop the deadline" contradicted the skill."""

    def test_petition_rules(self):
        text = (ROOT / "skills" / "turkey-official-petition" / "SKILL.md").read_text(encoding="utf-8")
        self.assertNotIn("certain refusal grounds", text)
        self.assertNotIn("writing to them doesn't stop the deadline", text)
        self.assertIn("Law 5432", text)
        self.assertIn("**Write what they asked for when the law allows it.**", text)
        self.assertRegex(text, r"follow it, and keep it apart from the lawsuit period")


class ProfessionalEmailExampleTests(unittest.TestCase):
    """19 Dec 2026 (night): the skill's own template and examples put words in the sender's mouth
    ("I'll confirm by…", "I can take it…", "offer an alternative", quoted promises in the
    checklist); a free model then added promises in 3 of 4 runs. Cases PE-6, PE-7, PE-8."""

    def test_no_sender_promises_in_template_or_examples(self):
        text = (ROOT / "skills" / "professional-email" / "SKILL.md").read_text(encoding="utf-8")
        for seed in ("I'll confirm by", "I'll send a formal quote", "I can take it", "I'll make sure",
                     "hand over my work", "if I finish earlier", "[The next step, with a date",
                     "offer an alternative if there is one", "Offer a call. |", "A date for confirming"):
            with self.subTest(seed=seed):
                self.assertNotIn(seed, text)
        self.assertIn("the sender does only what the user said they will do", text)


class SourceLineTests(unittest.TestCase):
    """20 Dec 2026: in the online runs almost no answer gave the user a link for what it relied on, and nothing said
    whether a link was checked. Every country skill now says how to cite its Sources list without faking a check."""
    SKILLS = ["turkey-official-petition", "turkey-consumer-complaint", "turkey-tenant-letter", "germany-benefits-objection",
              "germany-broadcast-fee", "germany-immigration-office", "germany-tenant-letter", "us-billing-dispute",
              "us-debt-credit-letter", "us-health-insurance-appeal", "us-tenant-letter", "us-unemployment-appeal",
              "bangladesh-cv-experience-certificate"]

    def test_country_skills_say_how_to_cite_sources(self):
        for name in self.SKILLS:
            text = (ROOT / "skills" / name / "SKILL.md").read_text(encoding="utf-8")
            with self.subTest(skill=name):
                self.assertIn("**When you rely on these in an answer:**", text)
                self.assertIn('Write "checked today" only if you opened the page in this conversation', text)
                self.assertIn("Never invent a link, an article or a page", text)
                self.assertIn("after the draft (outside the letter itself)", text)


class ModelRunRuleTests(unittest.TestCase):
    """Rules added after the free-model runs of 19 Dec 2026 (evals/test-cases.md, test log)."""
    RULES = [
        ("meeting-notes", r"Relative dates .{0,80}stay in the user's words", "MN-3: 'Wed 31 Dec' for a Thursday"),
        ("meeting-notes", r"add a weekday only if you checked it with a calendar or a tool", "MN-3"),
        ("professional-email", r"Neither version adds a reason, promise", "an unasked 'I'll hand over my work'"),
        ("professional-email", r"No promise, offer or reason the user didn't give", "checklist line: still added in 2 of 3 reruns"),
        ("formal-letter", r"faulty product is usually not a billing error", "60-day billing rule given as the deadline for a broken machine"),
        ("meeting-notes", r'say which day you took as "today" and where it came from', "MN-3 (20 Dec): system date stated as fact"),
        ("germany-benefits-objection", r"the period is usually \*\*one month\*\* \(§ 84 SGG; § 355 AO for Kindergeld\) and that the objection must \*\*arrive\*\* within it", "GB-1 (20 Dec): one-month rule missing"),
        ("turkey-official-petition", r"asks by when they can object to or sue over such a body's decision", "TP-7 old wording: skill not loaded in 3 of 3 runs"),
        ("professional-email", r"No promise to confirm, come back or copy someone in unless the user said so", "PE-1 (20 Dec): 'I'll confirm the exact amount'"),
        ("turkey-official-petition", r"no answer in \*\*30 days\*\*, not 60 since Law 7331", "TP-8 (20 Dec): '60 gün cevap verilmezse' in both runs"),
        ("turkey-official-petition", r"there is \*\*no new 60 days\*\*", "deadline section mixed m.10 and m.11 (review, 20 Dec)"),
        ("turkey-official-petition", r"Those 30 days are the office's time to answer, not the user's deadline", "TP-8 offline read the 30 days as the user's deadline (r6, 20 Dec)"),
        ("professional-email", r"not \"Thursday no longer works on my side\"", "RT-6 invented a reason and an offer (r6, 20 Dec)"),
        ("professional-email", r"no offer of flexibility the user didn't make", "RT-6 fuller version offered to fit around another time (r7, 20 Dec)"),
        ("turkey-official-petition", r"is usually \*\*30 days\*\*, not 60 \(m\.20/A\)", "IV-CHECK gave 60 days in an ivedi case (r7, 20 Dec)"),
        ("germany-benefits-objection", r"Not the third day: that was the old rule", "GB-3 said '3rd day' (r6, 20 Dec)"),
        ("germany-benefits-objection", r"24 and 31 December are not public holidays", "GB-3 called 24 Dec a holiday (r6, 20 Dec)"),
        ("turkey-official-petition", r"for each sentence that says something happened, was said, sent or received, exists or is owned, find the user's words it rests on", "RT-4 stated an earlier report the user never made (r6, 20 Dec); FC-3 photos and a hazard (r9)"),
        ("turkey-official-petition", r"compute nothing beyond the period printed on the user's paper", "v0.14.0 limit on unreviewed date maths (20 Dec)"),
        ("turkey-official-petition", r"\*\*ÇED \(environmental impact\) decisions\*\* \(not administrative fines or sanctions\).*Cumhurbaşkanı kararı.*If the decision may be one of these, treat it as one", "release-r8 IV-P2: ÇED is expedited (İYUK m.20/A)"),
        ("turkey-official-petition", r"Address the appeal to the Kurul itself.*the Ministry of Justice only runs its secretariat \(4982 m\.14\)", "release-r8 TP-9: the Kurul is the addressee; the ministry is only its secretariat"),
        ("turkey-official-petition", r"count 30\) and no pause for an itiraz", "release-r8: the safety date never counts a pause"),
        ("turkey-official-petition", r"Dilekçedeki her olay, zarar, kişisel bilgi ve ek sizin beyanınız", "FC-3: the user checks statements and attachments before filing"),
        ("turkey-official-petition", r"It can only contain what the user typed or said, a `\[placeholder\]`, or a fixed line", "FC-3, D architecture (21 Dec): the petition text comes from petition.js, not from the model"),
        ("turkey-official-petition", r"Show a draft in your first reply, whatever is missing\.\*\*.*becomes a `\[placeholder\]`.*at most 3 short, neutral questions", "PF-2, PG-1: thin requests got a full draft with invented links (r10, r11); since rc.2 the program makes the draft, so what's missing stays blank"),
        ("turkey-official-petition", r"put in only what they typed, run `prepare` for the new code, then `render` at once", "22 Dec chat tests: 'evet yaz' twice and still no petition after 3 messages"),
        ("turkey-official-petition", r"If you added or changed anything the user didn't type, it needs a new yes", "a yes covers only what the user saw or typed"),
        ("turkey-official-petition", r"Silence is not a \"no\"", "PF-2: 'tarafımıza bildirilmemiştir' from silence (r11)"),
        ("turkey-official-petition", r"m\.10 or m\.11, never both for one case", "PG-1 mixed İYUK m.10 and m.11 (r11)"),
        ("turkey-official-petition", r"`\"ekle\": true` \*\*only if the user said they will attach it\*\*: having the bill is not attaching it\. Your own advice", "PG-1, N1: advised photos and bills listed as attachments (r12)"),
        ("turkey-official-petition", r"never write that no period applies", "second-model PG-1: 'no legal objection period' for a bill (r12)"),
        ("turkey-official-petition", r"3071 doesn't require the T\.C\. kimlik no", "PF-1: a petition isn't refused for a missing T.C. no (3071 m.4)"),
        ("germany-benefits-objection", r"No lawyer has reviewed this guide yet, so don't compute the legal last day", "v0.14.0 limit on unreviewed date maths (20 Dec)"),
        ("turkey-official-petition", r"This pause doesn't apply in expedited cases \(\*ivedi yargılama\*, İYUK m\.20/A", "m.11 pause wrongly applied to ivedi cases (review, 20 Dec)"),
        ("turkey-official-petition", r"For a petition or itiraz, keep this order: \(1\) what to do today, only steps the user can really do today", "TP-8 role-play (Ayşe 5/10): 'hand it in today' before the draft was filled"),
    ]

    def test_rules_are_present(self):
        for skill, pattern, why in self.RULES:
            text = (ROOT / "skills" / skill / "SKILL.md").read_text(encoding="utf-8")
            with self.subTest(skill=skill, why=why):
                self.assertRegex(text, pattern)


class WeekdayRuleTests(unittest.TestCase):
    """A wrong weekday next to a date made users doubt the whole date (Claude app,
    Kiro and Goose runs, 16-17 Dec 2026). No skill may ask for a weekday by default;
    every skill with a "[date]" safety-date template says when a weekday may be added.
    Model behaviour is tested by FL-5, TP-6, MN-3, PE-5, PL-7 and UU-4."""

    def test_no_default_weekday_and_the_rule_is_next_to_the_template(self):
        for f in sorted((ROOT / "skills").glob("*/SKILL.md")):
            text = f.read_text(encoding="utf-8")
            name = f.parent.name
            with self.subTest(skill=name):
                self.assertNotRegex(text, r"\[(weekday|day of the week|day name)", f"{name}: a template asks for a weekday")
                self.assertNotRegex(text, r"include the day of the week", name)
                # every skill that gives a safety date says when a weekday may be added
                if re.search(r"\[date\]|safety date|\"act by\"|\"send by\"", text):
                    self.assertRegex(text, r"weekday only if you checked it|without a weekday unless you have checked",
                                     f"{name}: gives a safety date but has no weekday rule")


class PackageTests(unittest.TestCase):
    def run_package(self, *args):
        result = subprocess.run([sys.executable, str(ROOT / "scripts" / "package.py"), *args],
                                cwd=ROOT, capture_output=True, text=True, encoding="utf-8")
        if args[0] == "build":
            self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        return result

    def test_build_is_reproducible_and_matches_source(self):
        with tempfile.TemporaryDirectory() as tmp:
            a, b = Path(tmp) / "a", Path(tmp) / "b"
            self.assertEqual(self.run_package("build", "--ref", "HEAD", "--out", str(a)).returncode, 0)
            self.assertEqual(self.run_package("build", "--ref", "HEAD", "--out", str(b)).returncode, 0)
            self.assertEqual((a / "SHA256SUMS.txt").read_text(), (b / "SHA256SUMS.txt").read_text())
            result = self.run_package("compare", "--ref", "HEAD", "--zips", str(a))
            self.assertEqual(result.returncode, 0, result.stdout)
            self.assertIn("0 text equal, bytes differ", result.stdout)

    def test_sha256sums_match_the_zips_and_catch_a_change(self):
        with tempfile.TemporaryDirectory() as tmp:
            out = Path(tmp) / "zips"
            self.run_package("build", "--ref", "HEAD", "--out", str(out))
            raw = (out / "SHA256SUMS.txt").read_bytes()
            self.assertNotIn(b"\r", raw, "SHA256SUMS.txt must use LF on every computer")
            lines = raw.decode("utf-8").splitlines()
            self.assertEqual(len(lines), len(skill_names()) + 2)  # one ZIP per skill, plus the two offline forms
            for line in lines:  # the format sha256sum -c expects
                digest, name = line.split("  ")
                self.assertEqual(hashlib.sha256((out / name).read_bytes()).hexdigest(), digest)
            for name, skill in (("dilekce-formu.html", "turkey-official-petition"), ("us-letter-form.html", "us-debt-credit-letter")):
                form = subprocess.run(["git", "show", f"HEAD:skills/{skill}/assets/{name}"], cwd=ROOT, capture_output=True, check=True).stdout
                self.assertEqual((out / name).read_bytes(), form, "the released form must be the committed file")
            ok = self.run_package("verify", "--zips", str(out))
            self.assertEqual(ok.returncode, 0, ok.stdout)
            # Upper-case hex is valid (sha256sum accepts it); a second line for one ZIP is not.
            sums = out / "SHA256SUMS.txt"
            upper = "".join(d.upper() + "  " + n + "\n" for d, n in (l.split("  ") for l in lines))
            sums.write_bytes(upper.encode("utf-8"))
            self.assertEqual(self.run_package("verify", "--zips", str(out)).returncode, 0)
            sums.write_bytes(("0" * 64 + "  formal-letter.zip\n").encode("utf-8") + raw)
            dup = self.run_package("verify", "--zips", str(out))
            self.assertEqual(dup.returncode, 1, dup.stdout)
            self.assertIn("formal-letter.zip: listed more than once", dup.stdout)
            sums.write_bytes(raw)
            # One changed byte, one missing file, one unlisted file: each must fail.
            target = out / "meeting-notes.zip"
            data = bytearray(target.read_bytes())
            data[-1] ^= 1
            target.write_bytes(bytes(data))
            (out / "plain-language.zip").unlink()
            (out / "extra.zip").write_bytes(b"x")
            bad = self.run_package("verify", "--zips", str(out))
            self.assertEqual(bad.returncode, 1, bad.stdout)
            self.assertIn("meeting-notes.zip: CHECKSUM DIFFERS", bad.stdout)
            self.assertIn("plain-language.zip: listed but missing", bad.stdout)
            self.assertIn("extra.zip: not listed in SHA256SUMS.txt", bad.stdout)
            (out / "dilekce-formu.html").write_bytes(b"changed")
            bad = self.run_package("verify", "--zips", str(out))
            self.assertIn("dilekce-formu.html: CHECKSUM DIFFERS", bad.stdout)

    def test_compare_separates_line_endings_from_text_changes(self):
        with tempfile.TemporaryDirectory() as tmp:
            out = Path(tmp) / "zips"
            self.run_package("build", "--ref", "HEAD", "--out", str(out))
            for name, change in (("meeting-notes", lambda d: d.replace(b"\n", b"\r\n")),
                                 ("plain-language", lambda d: d.replace(b"plain", b"plane", 1))):
                zpath = out / f"{name}.zip"
                with zipfile.ZipFile(zpath) as z:
                    data = z.read(f"{name}/SKILL.md")
                with zipfile.ZipFile(zpath, "w") as z:
                    z.writestr(f"{name}/SKILL.md", change(data))
            result = self.run_package("compare", "--ref", "HEAD", "--zips", str(out))
            self.assertEqual(result.returncode, 1)
            self.assertIn("meeting-notes/SKILL.md: text equal, bytes differ (line endings)", result.stdout)
            self.assertIn("plain-language/SKILL.md: TEXT DIFFERS", result.stdout)
            self.assertIn("us-letter-form.html: bytes identical", result.stdout)
            (out / "us-letter-form.html").write_bytes(b"changed")
            (out / "dilekce-formu.html").unlink()
            result = self.run_package("compare", "--ref", "HEAD", "--zips", str(out))
            for name in ("us-letter-form.html", "dilekce-formu.html"):
                self.assertIn(f"{name}: MISSING OR DIFFERENT", result.stdout)



class AffectedCasesTests(unittest.TestCase):
    """scripts/affected_cases.py in a throw-away git repository."""

    def setUp(self):
        self.copy = Copy()
        r = self.copy.root
        for args in (["init", "-q"], ["add", "-A"],
                     ["-c", "user.name=test", "-c", "user.email=test@example.com", "commit", "-q", "-m", "base"]):
            subprocess.run(["git", *args], cwd=r, check=True, capture_output=True)

    def tearDown(self):
        self.copy.close()

    def affected(self):
        out = subprocess.run([sys.executable, str(self.copy.root / "scripts" / "affected_cases.py"), "--base", "HEAD", "--json"],
                             cwd=self.copy.root, capture_output=True, text=True, encoding="utf-8")
        self.assertEqual(out.returncode, 0, out.stderr)
        return json.loads(out.stdout)

    def test_docs_only_change_needs_no_model_run(self):
        self.copy.edit("guides/00-start-here.md", "\n", "\nA small wording change.\n")
        result = self.affected()
        self.assertEqual(result["cases"], [])
        self.assertIn("guides/00-start-here.md", result["no_model_run_needed"])

    def test_one_skill_change_selects_its_cases_run_first_first(self):
        self.copy.edit("skills/resume-builder/SKILL.md", "## Step 1 — Get the inputs", "## Step 1 — Get the inputs\n\nA new rule only here, long enough to count as a rule.")
        ids = [c["id"] for c in self.affected()["cases"]]
        self.assertEqual(ids[0], "RB-2")
        self.assertTrue(all(i.startswith("RB-") for i in ids), ids)

    def test_shared_rule_change_widens_to_every_skill_with_that_line(self):
        shared = "7. **Assume a phone only** unless the user says otherwise"
        users = [p.parent.name for p in (self.copy.root / "skills").glob("*/SKILL.md")
                 if shared in p.read_text(encoding="utf-8")]
        self.assertGreater(len(users), 5)
        self.copy.edit("skills/formal-letter/SKILL.md", shared, "7. **Assume a phone only** unless the user clearly says otherwise")
        result = self.affected()
        sections = {c["id"].split("-")[0] for c in result["cases"]}
        self.assertIn("FL", sections)
        self.assertGreater(len(sections), 5, sections)
        self.assertTrue(any("shared rule changed" in w for c in result["cases"] for w in c["why"]))

    def test_description_change_adds_routing_cases(self):
        text = self.copy.read("skills/meeting-notes/SKILL.md")
        self.copy.write("skills/meeting-notes/SKILL.md", text.replace("description: Turns", "description: Quickly turns", 1))
        ids = [c["id"] for c in self.affected()["cases"]]
        self.assertIn("RT-1", ids)
        self.assertIn("MN-1", ids)


GUIDE_11 = ROOT / "guides" / "11-use-with-other-ai-tools.md"
MAIN_ZIP_URL = "https://github.com/Potatohh/everyday-claude/archive/refs/heads/main.zip"
# Spaces and Turkish letters, like a real Windows user folder (C:\Users\Gülşen Öz\...).
ODD_NAME = "Test Klasörü ğüşıöç"


def guide_blocks(lang):
    """The fenced blocks of one language in guide 11, in order:
    download, install all (2a), install one (2b), move (update/remove)."""
    text = GUIDE_11.read_text(encoding="utf-8")
    blocks = re.findall(rf"^```{lang}\n(.*?)^```", text, re.S | re.M)
    if len(blocks) != 4 or MAIN_ZIP_URL not in blocks[0]:
        raise AssertionError(f"guide 11: expected 4 {lang} blocks, the first downloading main.zip; "
                             f"found {len(blocks)}. Update InstallGuideTests if the guide changed on purpose.")
    return dict(zip(["download", "all", "one", "move"], blocks))


class CommunityHealthTests(unittest.TestCase):
    """scripts/community_health.py on made-up API data (no network)."""

    def test_definitions(self):
        sys.path.insert(0, str(ROOT / "scripts"))
        try:
            import community_health as ch
        finally:
            sys.path.pop(0)
        from datetime import datetime, timezone
        u = lambda login, kind="User": {"login": login, "type": kind}
        pulls = [
            {"number": 1, "merged_at": "2026-11-01T10:00:00Z", "user": u("old-friend")},   # before the window
            {"number": 2, "merged_at": "2026-12-10T10:00:00Z", "user": u("old-friend")},   # returning
            {"number": 3, "merged_at": "2026-12-11T10:00:00Z", "user": u("newcomer")},     # first-time
            {"number": 4, "merged_at": "2026-12-12T10:00:00Z", "user": u("newcomer")},     # repeat
            {"number": 5, "merged_at": "2026-12-13T10:00:00Z", "user": u("Potatohh")},     # maintainer
            {"number": 6, "merged_at": "2026-12-14T10:00:00Z", "user": u("dependabot[bot]", "Bot")},
            {"number": 7, "merged_at": None, "user": u("closed-unmerged")},
            {"number": 8, "merged_at": "2027-03-05T10:00:00Z", "user": u("later")},        # after the window
            {"number": 9, "merged_at": "2026-12-15T10:00:00Z", "user": u("ghost")},        # deleted account
            {"number": 10, "merged_at": "2026-12-16T10:00:00Z", "user": u("side-branch"),
             "base": {"ref": "draft-work"}},                                                # not the default branch
        ]
        issues = [
            {"created_at": "2026-12-05T00:00:00Z", "closed_at": "2026-12-06T00:00:00Z", "state_reason": "completed", "user": u("reader")},
            {"created_at": "2026-12-07T00:00:00Z", "closed_at": "2026-12-08T00:00:00Z", "state_reason": "not_planned", "user": u("reader")},
            {"created_at": "2026-12-09T00:00:00Z", "closed_at": None, "state_reason": None, "user": u("reader")},
            {"created_at": "2026-12-09T00:00:00Z", "closed_at": None, "pull_request": {}, "user": u("reader")},  # a PR, not an issue
            {"created_at": "2026-12-10T00:00:00Z", "closed_at": None, "user": u("Potatohh")},  # the maintainer's own
        ]
        since = datetime(2026, 12, 3, tzinfo=timezone.utc)
        until = datetime(2027, 3, 3, tzinfo=timezone.utc)
        m = ch.measure(pulls, issues, since, until)
        self.assertEqual(m["merged_prs"], 3)
        self.assertEqual(m["contributors"], ["newcomer", "old-friend"])
        self.assertEqual(m["first_time"], ["newcomer"])
        self.assertEqual(m["returning"], ["old-friend"])
        self.assertEqual(m["repeat_in_window"], ["newcomer"])
        self.assertEqual((m["corrections_opened"], m["corrections_fixed"], m["corrections_not_planned"]), (3, 1, 1))
        self.assertEqual(m["contributors_12_months"], 2)
        self.assertIn("| Distinct external contributors | 2 | @newcomer, @old-friend |", ch.report(m))


class ZipServer:
    """Serves main.zip (built from the working tree's skills/) and a cut-off copy
    on 127.0.0.1, so the guide's download commands run unchanged except for the URL."""

    def __init__(self, folder):
        import http.server
        import threading
        folder = Path(folder)
        good = folder / "main.zip"
        with zipfile.ZipFile(good, "w", zipfile.ZIP_DEFLATED) as z:
            for f in sorted((ROOT / "skills").rglob("*")):
                if f.is_file():
                    z.write(f, "everyday-claude-main/" + f.relative_to(ROOT).as_posix())
        data = good.read_bytes()
        (folder / "cut.zip").write_bytes(data[: len(data) // 2])  # an interrupted download

        class Quiet(http.server.SimpleHTTPRequestHandler):
            def __init__(self, *a, **k):
                super().__init__(*a, directory=str(folder), **k)

            def log_message(self, *a):
                pass

        self.httpd = http.server.ThreadingHTTPServer(("127.0.0.1", 0), Quiet)
        self.base = f"http://127.0.0.1:{self.httpd.server_address[1]}/"
        threading.Thread(target=self.httpd.serve_forever, daemon=True).start()

    def close(self):
        self.httpd.shutdown()
        self.httpd.server_close()


def skill_names():
    return sorted(p.parent.name for p in (ROOT / "skills").glob("*/SKILL.md"))


class InstallGuideTests(unittest.TestCase):
    """Runs guide 11's own install, update and remove blocks in a temporary
    home folder whose name has spaces and Turkish letters. Only the download
    URL and the skills folder are swapped; the real ~/.agents/skills is never used.
    Skipped where the shell (or unzip for bash) isn't installed."""

    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        base = Path(self.tmp.name) / ODD_NAME
        self.home = base / "home"
        self.temp = base / "temp"
        self.temp.mkdir(parents=True)
        self.dest = self.home / ".agents" / "skills"
        self.server = ZipServer(Path(self.tmp.name))

    def tearDown(self):
        self.server.close()
        self.tmp.cleanup()

    def installed(self):
        return sorted(p.parent.name for p in self.dest.glob("*/SKILL.md"))

    def backups(self):
        return sorted(p.name for p in self.dest.parent.glob("skills-old-*"))

    # -- running the blocks -------------------------------------------------

    def run_ps(self, steps, zip_name="main.zip"):
        exe = shutil.which("pwsh") or shutil.which("powershell")
        if not exe:
            self.skipTest("PowerShell not installed")
        b = guide_blocks("powershell")
        dest = str(self.dest).replace("'", "''")
        script = ["$ErrorActionPreference = 'Continue'"]
        for step in steps:
            code = b[step[0]]
            if step[0] == "download":
                code = code.replace(MAIN_ZIP_URL, self.server.base + (step[1] if len(step) > 1 else zip_name))
                code = code.replace('$ecDest = "$HOME\\.agents\\skills"', f"$ecDest = '{dest}'")
                self.assertIn(f"$ecDest = '{dest}'", code, "guide 11 changed how $ecDest is set")
            if len(step) > 1 and step[0] != "download":  # a different skill name for 2b / move
                code = code.replace('$ecName = "resume-builder"', f'$ecName = "{step[1]}"')
            script += [f"'--- {step[0]}'", code]
        ps1 = Path(self.tmp.name) / "steps.ps1"
        ps1.write_text("\n".join(script), encoding="utf-8-sig")  # BOM: Windows PowerShell 5.1 reads it as UTF-8
        env = dict(os.environ, TMP=str(self.temp), TEMP=str(self.temp), TMPDIR=str(self.temp))
        r = subprocess.run([exe, "-NoProfile", "-NonInteractive", "-ExecutionPolicy", "Bypass", "-File", str(ps1)],
                           capture_output=True, text=True, encoding="utf-8", errors="replace", env=env, timeout=180)
        return r.stdout + r.stderr

    def unzip_stand_in(self):
        """Git Bash on Windows has no unzip. Put a tiny stand-in on PATH that does
        what the guide asks of unzip (-q FILE -d DIR, non-zero exit on a broken
        file). Only used when real unzip is missing; CI on Linux uses the real one."""
        folder = Path(self.tmp.name) / "unzip-stand-in"
        folder.mkdir()
        (folder / "unzip.py").write_text(
            "import sys, zipfile\n"
            "a = sys.argv[1:]\n"
            "if a[:1] != ['-q'] or len(a) != 4 or a[2] != '-d':\n"
            "    sys.exit('unzip stand-in: only -q FILE -d DIR is supported')\n"
            "try:\n"
            "    zipfile.ZipFile(a[1]).extractall(a[3])\n"
            "except Exception as e:\n"
            "    sys.exit('unzip: ' + str(e))\n", encoding="utf-8")
        py = Path(sys.executable).as_posix()
        if os.name == "nt":
            py = re.sub(r"^([A-Za-z]):", lambda m: "/" + m.group(1).lower(), py)
        sh = folder / "unzip"
        sh.write_text(f'#!/bin/sh\nexec "{py}" "$(dirname "$0")/unzip.py" "$@"\n', encoding="utf-8", newline="\n")
        sh.chmod(0o755)
        p = folder.as_posix()
        if os.name == "nt":
            p = re.sub(r"^([A-Za-z]):", lambda m: "/" + m.group(1).lower(), p)
        return p

    def run_sh(self, steps, zip_name="main.zip"):
        bash = shutil.which("bash")
        if not bash or subprocess.run([bash, "-c", "command -v curl"], capture_output=True).returncode != 0:
            self.skipTest("bash or curl not installed")
        extra_path = ""
        if subprocess.run([bash, "-c", "command -v unzip"], capture_output=True).returncode != 0:
            if os.name != "nt":
                self.skipTest("unzip not installed")
            if not hasattr(self, "_unzip_path"):
                self._unzip_path = self.unzip_stand_in()
            extra_path = self._unzip_path
        b = guide_blocks("bash")
        script = []
        for step in steps:
            code = b[step[0]]
            if step[0] == "download":
                code = code.replace(MAIN_ZIP_URL, self.server.base + (step[1] if len(step) > 1 else zip_name))
                new = 'EC_DEST="$EC_TEST_DEST"'
                code = code.replace('EC_DEST="$HOME/.agents/skills"', new)
                self.assertIn(new, code, "guide 11 changed how EC_DEST is set")
            if len(step) > 1 and step[0] != "download":
                code = code.replace("EC_NAME=resume-builder", f"EC_NAME={step[1]}")
            script += [f"echo '--- {step[0]}'", code]
        sh = Path(self.tmp.name) / "steps.sh"
        sh.write_text("\n".join(script) + "\n", encoding="utf-8", newline="\n")
        dest = self.dest.as_posix()
        if os.name == "nt":  # Git Bash: C:/x -> /c/x
            dest = re.sub(r"^([A-Za-z]):", lambda m: "/" + m.group(1).lower(), dest)
        env = dict(os.environ, EC_TEST_DEST=dest, TMPDIR=self.temp.as_posix())
        if extra_path:  # prepended inside bash, so Git Bash reads it as a POSIX path
            script_path = f'PATH="{extra_path}:$PATH" '
        else:
            script_path = ""
        r = subprocess.run([bash, "-c", f'{script_path}exec bash "$0"', sh.as_posix()], capture_output=True, text=True, encoding="utf-8",
                           errors="replace", env=env, timeout=180)
        return r.stdout + r.stderr

    # -- the same checks for both shells ------------------------------------

    def check_install_update_remove(self, run):
        names = skill_names()
        out = run([("download",), ("all",)])
        self.assertEqual(self.installed(), names, out)
        self.assertEqual(out.count("installed "), len(names), out)

        # Running it again never overwrites.
        mine = self.dest / "resume-builder" / "SKILL.md"
        mine.write_text(mine.read_text(encoding="utf-8") + "\nMY OWN NOTE\n", encoding="utf-8")
        out = run([("download",), ("all",)])
        self.assertEqual(out.count("skipped "), len(names), out)
        self.assertIn("MY OWN NOTE", mine.read_text(encoding="utf-8"))

        # A name that isn't ours, or tries to leave the folder, does nothing.
        for bad in ["../evil", "Resume-Builder", "not-a-skill"]:
            out = run([("download",), ("one", bad), ("move", bad)])
            self.assertIn("Skill not found", out, out)
            self.assertIn("Not one of our skills", out, out)
        self.assertEqual(self.backups(), [])

        # Update: move one skill to a backup (the edited copy is kept), install it again.
        out = run([("download",), ("move", "resume-builder"), ("one", "resume-builder")])
        self.assertIn("moved resume-builder", out, out)
        self.assertIn("installed resume-builder", out, out)
        backups = self.backups()
        self.assertEqual(len(backups), 1, out)
        kept = self.dest.parent / backups[0] / "resume-builder" / "SKILL.md"
        self.assertIn("MY OWN NOTE", kept.read_text(encoding="utf-8"))
        self.assertNotIn("MY OWN NOTE", mine.read_text(encoding="utf-8"))

        # A different skill of the user's with one of our names is not moved.
        own = self.dest / "plain-language" / "SKILL.md"
        own.write_text("---\nname: Plain-Language\ndescription: mine\n---\n\nMine.\n", encoding="utf-8")
        out = run([("download",), ("move", "plain-language")])
        self.assertIn("No installed skill named plain-language", out, out)
        self.assertTrue(own.exists())

        # Remove = move without installing again.
        out = run([("download",), ("move", "formal-letter")])
        self.assertIn("moved formal-letter", out, out)
        self.assertNotIn("formal-letter", self.installed())

    def check_cut_download(self, run):
        out = run([("download",), ("all",)])
        before = self.installed()
        # Every block after a cut-off download must refuse, and change nothing.
        out = run([("download",), ("download", "cut.zip"), ("all",), ("one", "resume-builder"), ("move", "resume-builder")])
        self.assertIn("Download failed", out, out)
        # The good download earlier in the same window must not be used.
        self.assertEqual(out.count("Run the download block first"), 3, out)
        self.assertEqual(self.installed(), before)
        self.assertEqual(self.backups(), [])

    def test_powershell_install_update_remove(self):
        self.check_install_update_remove(self.run_ps)

    def test_powershell_cut_download_changes_nothing(self):
        self.check_cut_download(self.run_ps)

    def test_bash_install_update_remove(self):
        self.check_install_update_remove(self.run_sh)

    def test_bash_cut_download_changes_nothing(self):
        self.check_cut_download(self.run_sh)


if __name__ == "__main__":
    unittest.main(verbosity=2)
