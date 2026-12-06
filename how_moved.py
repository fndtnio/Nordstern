#!/usr/bin/env python3
"""Classify what KIND of thing moved each `moved:` rating — proposing, never deciding.

    python3 how_moved.py            # validate the ledger, rewrite moved-how.md
    python3 how_moved.py --check    # validate only, non-zero exit on drift

WHY
---
gaps.md #120 observed that `moved` records *that* a rating changed and never
*how*, and proposed a closed vocabulary. gaps.md #248 applied it to all 246
entries and found three places the proposed six do not fit. This holds the
result.

THE RULES IT INHERITS
---------------------
From `source_moved.py` and `resolve_mondo.py`:

  * **It proposes; a person decides.** This writes nothing into any record. The
    `how:` field does not exist in the schema yet, and adding it is 246 rating
    decisions, which are not this script's to make.
  * **A label is a judgement, not a measurement.** Every label came from reading
    the entry's own `why` text. Nine are flagged `judgement` in the ledger
    because the entry genuinely sits between two values; they are listed in the
    report rather than hidden in the total.
  * **Drift announces itself.** A ledger key is `slug|date|axis`. If a record's
    `moved` entry is edited, added or removed, `--check` fails rather than
    silently reporting a stale number.
"""
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
LEDGER = os.path.join(HERE, "moved-how.json")
REPORT = os.path.join(HERE, "moved-how.md")

# The order the report groups by: forward progress first, then the reverses.
ORDER = ["molecule", "hardware", "knowledge", "iteration", "measurement",
         "delivery", "policy", "de-implementation", "capability-lost",
         "delivery-lost", "resistance"]

GLOSS = {
    "molecule":          "a drug, biologic or vaccine that did not exist before",
    "hardware":          "a device, an operation or a piece of engineering",
    "knowledge":         "a cause or mechanism established, with nothing to give yet",
    "iteration":         "the same tools, used better — combined, re-dosed, re-sequenced, re-trialled",
    "measurement":       "a test, assay, image, score, classification or registry did the work",
    "delivery":          "existing tools reached more people",
    "policy":            "a law, a ban, a price or a statute",
    "de-implementation": "**progress by stopping** — something harmful or useless was withdrawn",
    "capability-lost":   "a treatment was withdrawn or abandoned and nothing replaced it",
    "delivery-lost":     "the tools still work and fewer people get them",
    "resistance":        "**the disease moved**, not the medicine",
}


def moved_entries():
    """Every `moved:` entry in the corpus, as (slug, date, axis, why)."""
    out = []
    ents = os.path.join(HERE, "entities")
    for fn in sorted(os.listdir(ents)):
        if not fn.endswith(".yaml"):
            continue
        slug = fn[:-5]
        lines = open(os.path.join(ents, fn), encoding="utf-8").read().split("\n")
        if "moved:" not in lines:
            continue
        i = lines.index("moved:") + 1
        cur = None
        while i < len(lines):
            line = lines[i]
            if line and not line.startswith(" "):
                break
            m = re.match(r"  - date: (.+)$", line)
            if m:
                if cur:
                    out.append(cur)
                cur = {"slug": slug, "date": m.group(1).strip(),
                       "axis": "", "from": "", "to": "", "why": ""}
            elif cur is not None:
                m2 = re.match(r"    (axis|from|to): (.+)$", line)
                if m2:
                    cur[m2.group(1)] = m2.group(2).strip()
                elif re.match(r"    why: >", line):
                    j, buf = i + 1, []
                    while j < len(lines) and (lines[j].startswith("      ")
                                              or not lines[j].strip()):
                        buf.append(lines[j].strip())
                        j += 1
                    cur["why"] = " ".join(buf).strip()
                    i = j - 1
            i += 1
        if cur:
            out.append(cur)
    return out


def key(e):
    return "{slug}|{date}|{axis}".format(**e)


def main():
    check_only = "--check" in sys.argv
    led = json.load(open(LEDGER, encoding="utf-8"))
    entries = moved_entries()
    have = {key(e) for e in entries}
    want = set(led["entries"])

    problems = []
    for k in sorted(want - have):
        problems.append("ledger key has no `moved` entry behind it: " + k)
    for k in sorted(have - want):
        problems.append("`moved` entry is unclassified: " + k)
    for k, v in sorted(led["entries"].items()):
        if v["how"] not in ORDER:
            problems.append("unknown `how` value {!r} on {}".format(v["how"], k))
    if len(have) != len(entries):
        problems.append("duplicate slug|date|axis keys in the corpus: "
                        "{} entries collapse to {}".format(len(entries), len(have)))

    if problems:
        print("DRIFT ({} problem(s)):".format(len(problems)))
        for p in problems:
            print("  -", p)
        return 1
    print("{} moved entries, all classified, no drift.".format(len(entries)))
    if check_only:
        return 0

    by = {}
    for e in entries:
        v = led["entries"][key(e)]
        by.setdefault(v["how"], []).append((e, v))
    total = len(entries)

    w = []
    w.append("# `moved:` — what kind of thing moved it\n")
    w.append("GENERATED by `python3 how_moved.py`. **Proposals, not decisions.**")
    w.append("No `how:` field exists in the schema; see `gaps.md` #120 and #248.\n")
    w.append(led["method"] + "\n")
    w.append("**{} entries in {} records.**\n".format(
        total, len({e["slug"] for e in entries})))
    w.append("| how | n | share | what it means |")
    w.append("|---|---:|---:|---|")
    for h in ORDER:
        n = len(by.get(h, []))
        w.append("| `{}` | {} | {:.1f}% | {} |".format(h, n, 100 * n / total, GLOSS[h]))
    w.append("")
    nulls = [e for e in entries if e["from"] == e["to"]]
    if nulls:
        w.append("## Null moves — `from` == `to`, {} of {}\n".format(len(nulls), total))
        w.append("Something happened and the rating did not change. **This is "
                 "already machine-detectable and nothing reads it**, and the prose "
                 "flags it in only some of them — see `gaps.md` #248. It is "
                 "orthogonal to `how`, the way `how` is orthogonal to `axis`.\n")
        w.append("| record | date | axis | value | how | prose says so |")
        w.append("|---|---|---|---|---|---|")
        for e in nulls:
            said = "non-move" in e["why"].lower() or "null axis move" in e["why"].lower()
            w.append("| `{}` | {} | `{}` | {} | `{}` | {} |".format(
                e["slug"], e["date"], e["axis"], e["from"],
                led["entries"][key(e)]["how"], "yes" if said else "**no**"))
        w.append("")

    judged = [(e, v) for e, v in
              ((e, led["entries"][key(e)]) for e in entries) if "judgement" in v]
    w.append("**{} entries sit between two values and are flagged rather than "
             "hidden:**\n".format(len(judged)))
    for e, v in judged:
        w.append("- `{}` {} ({}) — proposed `{}`: {}".format(
            e["slug"], e["date"], e["axis"], v["how"], v["judgement"]))
    w.append("")
    for h in ORDER:
        rows = by.get(h, [])
        if not rows:
            continue
        w.append("## `{}` — {} · {}\n".format(h, len(rows), GLOSS[h]))
        for e, v in rows:
            flag = " ⚖" if "judgement" in v else ""
            w.append("- **{}** {} · `{}`{}".format(e["slug"], e["date"], e["axis"], flag))
        w.append("")
    open(REPORT, "w", encoding="utf-8").write("\n".join(w) + "\n")
    print("wrote", os.path.relpath(REPORT, HERE))
    return 0


if __name__ == "__main__":
    sys.exit(main())
