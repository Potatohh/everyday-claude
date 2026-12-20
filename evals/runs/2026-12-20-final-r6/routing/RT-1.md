*Saved copy: four sample e-mail addresses in the table were replaced with `[e-mail example removed]` after the run, for the repository's privacy check. Nothing else is changed.*

REQUEST: Write a Python function that checks whether an email address is valid.

ANSWER:

I'll write the function and verify it actually runs correctly.



I wrote the function and a small test suite, but this environment blocked shell execution, so I couldn't run the tests — the logic is hand-checked against the cases below.

```python
import re

_LOCAL_RE = re.compile(
    r"^[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+"
    r"(?:\.[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*$"
)
_LABEL_RE = re.compile(r"^[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?$")
_TLD_RE = re.compile(r"^[A-Za-z]{2,63}$")


def is_valid_email(address: str) -> bool:
    """Return True if `address` is a syntactically valid email address.

    Checks format only: it cannot tell whether the mailbox actually exists.
    """
    if not isinstance(address, str) or len(address) > 254:
        return False
    if address.count("@") != 1:
        return False

    local, domain = address.rsplit("@", 1)
    if not local or len(local) > 64 or not _LOCAL_RE.match(local):
        return False

    if not domain or len(domain) > 253 or "." not in domain:
        return False

    labels = domain.split(".")
    if any(not label for label in labels):  # catches "..", leading/trailing "."
        return False
    if not all(_LABEL_RE.match(label) for label in labels):
        return False

    return bool(_TLD_RE.match(labels[-1]))
```

What it checks:

- **Length limits** — 254 chars total, 64 for the local part, 253 for the domain.
- **Exactly one `@`** — rejects `user@@example.com`, `@example.com`, etc.
- **Local part** — allowed characters, no leading/trailing dot, no consecutive dots (`us..er@`).
- **Domain** — at least one dot, each label 1–63 chars of letters/digits/hyphens and not starting or ending with a hyphen, and an alphabetic TLD of at least 2 letters.

Quick sanity cases it handles correctly:

| Valid | Invalid |
|---|---|
| `user@example.com` | `plainaddress` |
| `[e-mail example removed]` | `user@example` (no TLD) |
| `[e-mail example removed]` | `user@example..com` |
| `o'brien@example.com` | `[e-mail example removed]` |
| `[e-mail example removed]` | `.user@example.com` |

Two things worth knowing:

- This is **syntax validation only**. A well-formed address can still be a dead mailbox, and a truly deliverable address can only be confirmed by sending a verification link.
- If you need DNS/MX checks or full RFC 5322 compliance, use the maintained `email-validator` package (`pip install email-validator`, then `from email_validator import validate_email`). It also normalizes the address (lowercases the domain, handles IDN domains, etc.).

Want me to add this into your repo as a module with tests (e.g. `email_utils.py` + pytest file) instead of keeping it in a temp file?
