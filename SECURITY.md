# Security and safety

Two different things live in this repository, and it matters which one you're using:

- **The skills** (`skills/*/SKILL.md` and the ZIPs in Releases) are plain-text instructions for an AI. A skill never asks the AI to send your information anywhere. Since v0.14.0, two skills also contain files with program code: `us-debt-credit-letter` and `turkey-official-petition` each have an offline letter form (one HTML file with JavaScript, also attached to the release), and the Turkish one has a small program, `petition.js`, that the AI may run on your computer to put the petition together. They make no network requests. The other skills are one text file each. (Some suggest checking an official website, which the AI does only if it can browse and you allow it.)
- **Commands you choose to run yourself:** the install, update and remove commands in [guide 11](guides/11-use-with-other-ai-tools.md) run on your computer, in your terminal. They only download this repository's ZIP and copy or move skill folders; read them before you paste them. The scripts in `scripts/` are checks for maintainers (they run on GitHub for every pull request) and are never needed to use a skill.

## A skill gives harmful or wrong advice

For example a wrong legal deadline, the wrong office, or advice that could cost someone money or a right.

- **If it is urgent** (people could be acting on it right now): open an issue with the title starting `[URGENT]`, or use [Fix or correction](https://github.com/Potatohh/everyday-claude/issues/new?template=fix-or-correction.yml). Please include the official source that shows the correct rule.
- This is a volunteer project with no guaranteed response time. We read every report, and a confirmed wrong deadline or office is our top priority. If your own deadline is close, don't wait for us: contact a lawyer or a free advice service.

### What we do when a serious error is confirmed

We fill in this note in the issue, so everyone can see what was affected and what changed:

```
Affected skill and versions: [skill], [first version with the error] to [last version]
What was wrong: [one sentence], source: [official link]
Temporary warning: [where it was added, e.g. top of the skill and the README row], on [date]
Fix: [commit or pull request], released in [version] on [date]
Re-test: [test case IDs], [tool and model], result: [pass/fail], log: [link]
Still open: [anything not yet checked, e.g. no local expert review]
```

## A security problem

For example a skill that tells the AI to send data somewhere, run commands, or ignore the user, or a downloaded ZIP that does not match the files in this repository.

- Please report it privately: use **[Report a vulnerability](https://github.com/Potatohh/everyday-claude/security/advisories/new)** (GitHub's private reporting), not a public issue. If that page doesn't work for you, open an issue titled `[SECURITY] please contact me` with no details, and we'll reach out.
- Include the file, what you saw, and how to reproduce it.

## If you posted a real document or personal details by mistake

Issues, discussions and pull requests are public, and GitHub keeps the edit history of comments.

1. **Edit or delete it yourself** right away (the ⋯ menu on your comment). If you can't, open a new issue titled `[PRIVACY] please remove` with **no details**, and a maintainer will hide or delete it.
2. A maintainer also removes the comment's earlier versions from its edit history where GitHub allows it, and asks [GitHub Support](https://support.github.com/) to purge anything that can't be removed that way (for example an uploaded image).
3. We tell you in the issue what was removed. If an ID, account or card number was exposed, consider telling the bank or office that issued it.

Deleting can't recall e-mail notifications GitHub already sent to people who follow the repository, or copies others made. Would you rather not post anything public, even a request? Use a [private report](https://github.com/Potatohh/everyday-claude/security/advisories/new) instead.

We never ask for real documents. Every form and test here uses made-up names and placeholders like `[NAME]`.

## What you can check yourself

- Each ZIP in [Releases](https://github.com/Potatohh/everyday-claude/releases) contains the skill's folder from [skills/](skills/): one plain-text `SKILL.md`, plus the form and program files named above in two of them. Read `SKILL.md` before you upload it to Claude.
- **Check that a download wasn't changed.** GitHub records a SHA-256 checksum for every release file (`gh release view v0.13.0 --json assets` shows it; use the version you downloaded). Compare it with the checksum of your file:
  - Windows (PowerShell): `Get-FileHash .\turkey-tenant-letter.zip -Algorithm SHA256`
  - Mac: `shasum -a 256 turkey-tenant-letter.zip` · Linux: `sha256sum turkey-tenant-letter.zip`

  The two should be the same; upper or lower case and the `sha256:` in front don't matter. This shows your file is the one GitHub published. The check below shows that file matches the source.
- **Maintainers compare the release with the tagged source** with `python scripts/package.py compare --ref v0.13.0 --zips <folder>`. It reports raw bytes and text separately. Result for v0.13.0 (checked 19 December 2026): all 17 ZIPs contain exactly the tagged `SKILL.md` text; 7 are byte-identical, and 10 differ only in line endings (Windows CRLF instead of the repository's LF), not in a single word. Future ZIPs can be built from the committed files with `python scripts/package.py build`, which gives byte-identical ZIPs and a `SHA256SUMS.txt` (checked on one computer twice; another Python or zlib version may compress differently, so the text check in `compare` is the one that holds everywhere). **Not done yet:** no release has a `SHA256SUMS.txt` attached so far (v0.13.0 doesn't). Once one does, download it next to your ZIPs and run `sha256sum -c SHA256SUMS.txt --ignore-missing` (Linux), `shasum -a 256 -c SHA256SUMS.txt --ignore-missing` (Mac), or `python scripts/package.py verify --zips <folder>` (any computer with Python and all the release files). With `--ignore-missing`, `sha256sum` checks only the ZIPs you downloaded and doesn't notice extra files; `verify` also reports missing, extra and twice-listed ZIPs. A checksum file sitting next to the ZIPs only shows they weren't damaged or swapped on the way; it can't prove the release itself is genuine.
- Skills in this project never ask the AI to send your information anywhere, and only `turkey-official-petition` asks it to run code (its own `petition.js`). If a skill asks for more, report it.
