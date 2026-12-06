#!/usr/bin/env python3
"""Populate `burden.ylds` from one GBD Results export — and refuse to guess.

    python3 ylds_ingest.py GBD.csv              # propose, write nothing
    python3 ylds_ingest.py GBD.csv --apply      # write the unambiguous ones
    python3 ylds_ingest.py --unmapped GBD.csv   # list causes with no slug yet

WHY THIS EXISTS, AND WHY IT IS NOT A SEARCH.

`records-queue.md`'s first instruction has been **wire up `ylds`** since
2026-09-01, on the grounds that the register "was built to see things that kill
people and most of what disables people does not". The derivation has since been
wired: `knowledge_yld()` and `delivery_yld()` exist, the snapshots aggregate
them, `query.js` can filter on them. What was never done is the sourcing pass.

As of 2026-12-06 **five records carry `ylds` and four of those are
`src: recall`** — anaemia, asthma, low-back-pain and osteoarthritis. Only
`periodontitis` is cited. So the one operator that can see disability is
computed, four times out of five, from exactly what the instruction forbids:

    Do not invent YLD figures from recall. A YLD is prevalence x disability
    weight, and the disability weights are a published, argued-over table.
    A recalled YLD is two guesses multiplied.

**AND THEY CANNOT BE SOURCED BY SEARCHING.** Attempting it for hearing loss
alone returns five different numbers — ~40M (GBD 2019, all ages), 3.91M and
2.4M (children, two papers in direct conflict), 26.55M (ages 15-64), 26.30M
(60+, age-related), 67.9M (45+) — with different age scopes and no way to tell
from an abstract which is all-ages. Picking one would be the same error in a
better disguise. There is no public GBD API: `api.healthdata.org` does not
resolve, and the Results tool is an interactive application.

So the dataset has to be exported once, by a person, and this script is the
thing that turns that one export into populated fields with real provenance —
which is what "one dataset answers all of it" in `records-queue.md` means.

HOW TO GET THE EXPORT.

    https://vizhub.healthdata.org/gbd-results/

Query it as follows, because the script refuses an export that is not this
shape — an age-standardised rate or a single age band silently means something
else, and that is the failure mode the hearing-loss search above demonstrates:

    Measure   YLDs
    Metric    Number
    Cause     (select the causes you want, or all Level 3)
    Location  Global
    Age       All ages
    Sex       Both
    Year      the most recent available

WHAT IT WILL AND WILL NOT DO.

  * **It proposes; a person decides.** Without `--apply` it writes nothing.
  * **It refuses every cause it cannot map to exactly one slug**, and prints
    them, so the mapping below grows by review rather than by fuzzy matching.
    A GBD cause is not a Nordstern record: "Diabetes mellitus" covers two
    records here, "Other musculoskeletal disorders" covers none, and a
    first-occurrence string match would put numbers in the wrong files — which
    is how index.md's quadrant cells drifted (see check.py).
  * **It writes a citation, never `recall`.** Every value carries the GBD
    release, the exact query, and the row as read, so the claim is checkable in
    ten seconds. That is `SCHEMA.md`'s rule for the `sourceable` tier.
  * **It replaces a `recall` value and refuses to overwrite a citation.** The
    four recalled figures are the point of the exercise; a value somebody
    already sourced is not this script's business.
  * **It will not touch a record whose `capability` is `preventable`**, because
    `_burden_inputs` returns None for those anyway and a populated field that
    nothing reads is the orphan this whole exercise is about.
"""

import csv
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))

# THE MAPPING IS THE REVIEWABLE ARTEFACT, AND IT IS DELIBERATELY INCOMPLETE.
#
# GBD cause name -> register slug. One slug per cause; a cause that covers more
# than one record, or none, is left out and reported as unmapped. Spelling is
# GBD's, including its American spellings, because the export is matched
# verbatim.
#
# Left out on purpose, with the reason, because these are the judgements:
#   "Diabetes mellitus"                 -> covers type-1-diabetes AND
#                                          type-2-diabetes; splitting a single
#                                          YLD figure between them would be
#                                          invention.
#   "Other musculoskeletal disorders"   -> a residual GBD bucket with no record.
#   "Headache disorders"                -> covers migraine AND tension-type;
#                                          the register holds `migraine` and
#                                          `migraine-with-aura` and neither is
#                                          the whole cause.
#   "Low back pain"                     -> mapped; it is one cause and one record.
CAUSE_TO_SLUG = {
    "Self-harm": "self-harm",
    "Low back pain": "low-back-pain",
    "Age-related and other hearing loss": "hearing-loss",
    "Osteoarthritis": "osteoarthritis",
    "Asthma": "asthma",
    "Depressive disorders": "depression",
    "Anxiety disorders": "anxiety-disorders",
    "Schizophrenia": "schizophrenia",
    "Bipolar disorder": "bipolar",
    "Dietary iron deficiency": "anaemia",
    "Chronic obstructive pulmonary disease": "copd",
    "Periodontal diseases": "periodontitis",
    "Caries of deciduous teeth": None,          # the register's `dental-caries`
    "Caries of permanent teeth": None,          # is one record over both; unmapped
    "Blindness and vision loss": None,          # covers cataract/glaucoma/refractive
    "Cataract": "cataract",
    "Glaucoma": "glaucoma",
    "Refraction disorders": "refractive-error",
    "Age-related macular degeneration": "macular-degeneration",
    "Rheumatoid arthritis": "rheumatoid-arthritis",
    "Psoriasis": "psoriasis",
    "Atopic dermatitis": None,                  # no record yet
    "Inflammatory bowel disease": None,         # covers crohns AND ulcerative-colitis
    "Multiple sclerosis": "multiple-sclerosis",
    "Parkinson's disease": "parkinsons",
    "Alzheimer's disease and other dementias": None,   # covers alzheimers + others
    "Epilepsy": "epilepsy",
    "Chronic kidney disease": "chronic-kidney-disease",
    "Cirrhosis and other chronic liver diseases": "cirrhosis",
    "Sickle cell disorders": "sickle-cell",
    "Thalassemias": None,                       # no record yet
    "Endometriosis": "endometriosis",
    "Uterine fibroids": "uterine-fibroids",
    "Benign prostatic hyperplasia": "benign-prostatic-hyperplasia",
    "Tinnitus": "tinnitus",
    "Psoriatic arthritis": None,                # no record yet
    "Gout": None,                               # no record yet
    "Obesity": "obesity",
    "Sarcopenia": "sarcopenia",
}

# The query this script accepts, and nothing else. An age-standardised rate or
# a single age band is a different quantity wearing the same column name.
REQUIRED = {
    "measure_name": "YLDs (Years Lived with Disability)",
    "metric_name": "Number",
    "location_name": "Global",
    "sex_name": "Both",
    "age_name": "All ages",
}
# GBD has renamed the measure column value between releases; accept both.
MEASURE_OK = {"YLDs (Years Lived with Disability)", "YLDs"}


def read_export(path):
    """Return (rows, release_year) or exit with why the export is unusable."""
    with open(path, newline="", encoding="utf-8-sig") as fh:
        rows = list(csv.DictReader(fh))
    if not rows:
        sys.exit(f"{path}: no rows")
    need = {"cause_name", "val", "year"}
    missing = need - set(rows[0])
    if missing:
        sys.exit(f"{path}: not a GBD Results export — missing {', '.join(sorted(missing))}")

    bad = []
    for col, want in REQUIRED.items():
        if col not in rows[0]:
            continue
        seen = {r[col] for r in rows}
        ok = MEASURE_OK if col == "measure_name" else {want}
        if not seen <= ok:
            bad.append(f"{col}: export has {sorted(seen)}, this script accepts {sorted(ok)}")
    if bad:
        sys.exit("REFUSING THE EXPORT — it is not the query this script can read:\n  "
                 + "\n  ".join(bad)
                 + "\n\nRe-export with Measure=YLDs, Metric=Number, Location=Global, "
                   "Sex=Both, Age=All ages. See the docstring for why this matters.")
    years = sorted({r["year"] for r in rows})
    if len(years) > 1:
        sys.exit(f"{path}: export spans several years ({', '.join(years)}) — "
                 "pick one, or this script would have to choose for you")
    return rows, years[0]


def ylds_block(val, lower, upper, year, cause):
    """The YAML to insert, with a citation that carries what was read."""
    v = float(val)
    q = (f"GBD {year}, Global, both sexes, all ages, YLDs, Number. "
         f"{cause}: {v:,.0f}")
    if lower and upper:
        q += f" (95% UI {float(lower):,.0f}-{float(upper):,.0f})"
    return (
        "  ylds:\n"
        f"    value: {v:.3e}\n"
        "    units: >\n"
        "      YLD/year — years lived with disability, from the GBD Results tool:\n"
        f"      measure YLDs, metric Number, Global, both sexes, all ages, {year}.\n"
        "      **Not comparable with `deaths`** and never to be summed with it\n"
        "    src:\n"
        "      id: 10.1016/s0140-6736(24)00757-8\n"
        "      retrieved: __TODAY__\n"
        "      quote: >\n"
        f"        {q}\n"
    )


def splice(text, block):
    """Put `ylds:` into an existing `burden:` map, replacing a recalled one.

    Returns (new_text, what_happened). Refuses rather than guesses: a citation
    already there is left alone, and a `burden:` block this cannot parse is
    reported instead of edited.
    """
    m = re.search(r"(?m)^burden:\n", text)
    if not m:
        return None, "no burden: block"

    existing = re.search(r"(?m)^  ylds:\n(?:(?:    |      |#).*\n|\n)*", text)
    if existing:
        if re.search(r"(?m)^    src:\s*$", existing.group(0)):
            return None, "already cited — left alone"
        if not re.search(r"(?m)^    src: recall\s*$", existing.group(0)):
            return None, f"src is neither recall nor a citation — left alone"
        return text[:existing.start()] + block + text[existing.end():], "replaced a recall value"

    # Insert after the last scalar of burden:, before `note:` if there is one.
    nxt = re.search(r"(?m)^  note:|^[a-z_]+:", text[m.end():])
    at = m.end() + (nxt.start() if nxt else 0)
    return text[:at] + block + text[at:], "inserted"


def main():
    argv = sys.argv[1:]
    apply_ = "--apply" in argv
    only_unmapped = "--unmapped" in argv
    paths = [a for a in argv if not a.startswith("--")]
    if len(paths) != 1:
        sys.exit(__doc__.strip().split("\n\n")[0] + "\n\n"
                 "usage: python3 ylds_ingest.py <GBD-export.csv> [--apply] [--unmapped]")

    sys.path.insert(0, HERE)
    import check
    from datetime import date

    rows, year = read_export(paths[0])
    print(f"export: {len(rows)} rows, GBD {year}, query accepted\n")

    unmapped = sorted({r["cause_name"] for r in rows
                       if CAUSE_TO_SLUG.get(r["cause_name"]) is None})
    if only_unmapped:
        print("causes with no unambiguous slug (add to CAUSE_TO_SLUG by hand):")
        for c in unmapped:
            print(f"  {c}")
        return 0

    wrote = skipped = 0
    for r in rows:
        slug = CAUSE_TO_SLUG.get(r["cause_name"])
        if slug is None:
            continue
        path = os.path.join(HERE, "entities", f"{slug}.yaml")
        if not os.path.exists(path):
            print(f"  !!    {slug:28} no such record — mapping is stale")
            continue
        rec = check.load(path)
        if check.capability(rec) == "preventable":
            print(f"  skip  {slug:28} capability is preventable; _burden_inputs ignores ylds")
            skipped += 1
            continue
        block = ylds_block(r["val"], r.get("lower"), r.get("upper"),
                           year, r["cause_name"]).replace("__TODAY__", str(date.today()))
        text = open(path, encoding="utf-8").read()
        new, what = splice(text, block)
        if new is None:
            print(f"  skip  {slug:28} {what}")
            skipped += 1
            continue
        print(f"  {'WROTE' if apply_ else 'would'} {slug:28} {float(r['val']):>14,.0f} YLD/y  ({what})")
        if apply_:
            open(path, "w", encoding="utf-8").write(new)
            wrote += 1

    print(f"\n{'wrote' if apply_ else 'would write'} {wrote if apply_ else '—'}, skipped {skipped}")
    if unmapped:
        print(f"\n{len(unmapped)} causes left unmapped on purpose — run --unmapped to see them.")
    if not apply_:
        print("\nnothing written. re-run with --apply once the proposals look right.")
    print("\nthen: python3 check.py && python3 -m unittest test_check && "
          "python3 check.py --build")
    return 0


if __name__ == "__main__":
    sys.exit(main())
