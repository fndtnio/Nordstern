# Nordstern

> **Experimental.** This is a schema under test, not a data source. 199
> diseases rated by hand, mostly from memory; 267 of roughly 3,400 empirical
> numbers carry a citation. The ratings are meant to be argued with. Nothing
> here should be cited as a fact about medicine without reading the record and
> its `src` fields first. See *Before citing anything* below.

*Nordstern* — **north star**. A fixed reference you navigate by and can take a
bearing against every year.

## Why it exists

Nobody has a definition of *solved* in medicine. Without one there is no way to
say what is left, no way to rank it, and no way to tell a year later whether
anything moved.

The enumeration of diseases already exists and is open (Mondo). The burden data
already exists (GBD). What does not exist is the column in between: for each
disease, **where does it stand?** This register is an attempt at that column,
built so that it can be re-measured. The loop it is meant to close is *measure
where we are, take something off the queue, solve it, re-measure*.

### What belongs in it — widened 2026-12-06

**A record earns its place by being a major problem, not by being a deadly one.**
The register was built to see things that kill people, and `records-queue.md`
noticed on 2026-09-01 that most of what disables people does not. The inclusion
bar is now breadth: if a condition is a significant problem for the people who
have it, it belongs here, whether or not it appears in a mortality table.

**Two reasons, and the second is the one that changed the rule.** The quadrant
map still answers *how many things can kill you and cannot be stopped* — that
reading does not need every record to carry a death count, because the records
that do carry one still supply it. And a larger corpus is what makes
**commonalities** findable: a capability that limits thirty-five records across
five capability tiers is invisible in a register of fifty diseases and obvious in
a register of two hundred. gaps.md #266 is the first finding of that kind that
could not have come from any single record, and it arrived only because the
corpus was large enough for a word to recur.

**What this does not relax.** A record still needs a real `src` on every scalar,
still may not fill a hole with a plausible guess, and still has to say what it
does not know. Loosening *what counts as important* is not loosening *what counts
as known*. The cost is accepted openly: 54 of 199 records can be ranked on
neither deaths nor `ylds`, which is why `ylds_ingest.py` exists and why the GBD
export is the next thing the register needs.

## What it is trying to do

Each record answers two questions and refuses a third:

- **Do we understand it?** — `mechanism`: established · partial · correlates · none.
- **Can we do anything about it?** — `intervention`, on a five-rung ladder:

| rung | meaning | example |
|---|---|---|
| `none` | nothing alters the course | ME/CFS |
| `symptomatic` | masks the phenotype | Huntington's |
| `disease-modifying` | slows, does not arrest | ALS |
| `suppressive` | near-normal life, **treated indefinitely** | HIV |
| `curative` | a **finite** intervention ends it | hepatitis C |

HIV and hepatitis C are both triumphs and not the same triumph. A register that
files them together cannot say what is left to do.

**It never stores whether a disease is "solved".** That verdict is *derived*
from the axes by `check.py`, because a stored verdict is an opinion that cannot
be argued with and a derived one is a calculation that can. The derivation
splits into **capability** (what medicine can do at its best) and **delivery**
(`efficacy × access`, the fraction of patients it actually reaches), so
hepatitis C reads *curable / barely delivered* rather than *solved*.

Around those two axes the schema carries what the records forced it to:

- **`toll`** — what the cure takes permanently, and **`residue`** — what the
  disease already took before the cure arrived. Together they answer *are they
  back to the state they were in before any of this?*
- **`window`** — where capability depends on catching it in time.
- **`measurement`** — three questions, not one: is it there, what will it do if
  left alone, will *this* treatment work in *this* patient.
- **`strata`** — where one entity spans the ladder (stage I breast cancer is
  cured, stage IV is not), so that "is it solved" is reported as a malformed
  question rather than averaged.
- **`blockers`** — what stands in the way, **who could move it**, and roughly
  what it would cost. Twelve kinds, from `knowledge` to `cost` to `policy`,
  chosen so that different blockers name different actors. Every blocker
  carries a `standing` (documented · alleged · disputed · refuted), because
  *"it's solvable but industry won't allow it"* is a common claim of unknown
  truth and the register's job is to test it, not echo it.
- **`moved`** — dated changes on an axis with a reason. This is what makes a
  second pass a comparison rather than a fresh opinion. Hepatitis C moved from
  disease-modifying to curative in about three years; sickle cell took
  seventy-five years from solved mechanism to approved cure.

Disease identifiers are **borrowed, never minted**: `mondo:` points at the Mondo
Disease Ontology. The only IDs Nordstern creates are for its own records
(`FND-D-NNNN`) and ratings (`FND-A-NNNN`), and the register is append-only, so
a citation keeps resolving.

## The one number

> A disease is **solved** when medicine can end it, the treatment reaches most
> of the people who have it, and it costs them nothing permanent.

The front page opens with the share of rated diseases that meet all three.
It is a **count with its definition printed**, not a score: each clause is a
fact the register already derives for every record (`capability` is curable
or preventable; `reach` is at least 0.6, the floor of the `mostly` band; `terms`
is clean), and `check.py` computes the three counts (`solved_staircase`) and
freezes them into every snapshot, so a later pass can say what the number was
and whether it moved. The staircase under the number — how many medicine
can end, how many of those it delivers, how many of those leave no mark — is
the register's thesis in three lines.

What the number does not say, and the page says instead: it counts diseases,
not people; it counts the records rated so far, not medicine; the 0.6 floor is
a line; and prevention has no reach number in the schema (gaps.md #109), so a
`preventable` record passes the reach step by assumption. An earlier version of
the front page said there would never be a single score. That was right about
averages and wrong about counts.

`SCHEMA.md` is the full specification. `gaps.md` is the design log: every
schema decision, named for the record that forced it.

## How to use it

Zero dependencies. PyYAML is used if importable; otherwise a bounded loader
built in reads the records.

```bash
python3 check.py              # validate every record, print the derived tables
python3 check.py --json       # the whole register + every derived field
python3 check.py --build      # YAML -> web/ artifacts, and today's snapshot
python3 check.py --diff       # what moved between the two latest snapshots
python3 -m unittest test_check   # 127 tests
node --test web/                 # 119 tests: query language, tool, map
```

`--json` is what makes this a database rather than a document:

```bash
# Where would a nonprofit get the most for $10M?
python3 check.py --json | jq -r '.records[] | select(.derived.orphaned and
  (.derived.cheapest_priced_blocker // 1e99) <= 1e7) | .slug'
```

**The web pages** are static files built from the YAML and committed:

- `web/index.html` — **the number.** One figure first: the share of rated
  diseases that are *solved*, with its definition printed under it and the
  three counts it falls through. See *The one number* below.
- `web/query.html` — **the diseases.** One row each, five columns in plain
  words (what it does to you · treatment · prevention · how many it reaches);
  the coded columns are behind *all columns*. A query bar over the whole
  register, with the spec at `?spec`. The query lives in the URL, so a view is
  a link.
- `web/readings.html` — **the readings.** The same records read 26 ways, as
  charts; every figure links to the query that produces it.

```
capability:curable reach:<0.5            space means AND
-blocker.kind:knowledge                  a leading minus negates
blocker.standing:(alleged OR disputed)   alternation within one field
deaths:>100k  witness:"overdiagnosis"    comparisons with k/M/B; quotes carry spaces
lithium                                  no field = free text over the whole record
```

A wrong value answers with the valid ones rather than with zero rows.

**Adding a record.** Copy the shape of any file in `entities/`, read
`SCHEMA.md`, and run `check.py`. Every empirical number is a
`{value, units, src}` block; `units` are required, and `src` is either one of
three honest words (`recall` · `reasoning` · `unknown`) or a citation carrying
the quote it read. Then:

```bash
python3 resolve_mondo.py            # proposes a Mondo id; writes nothing without --apply
python3 check.py --markdown > index.md
python3 check.py --holes    > holes.md
python3 check.py --build
python3 mondo_sync.py               # checks every id against the live ontology
```

**Files.**

- `entities/*.yaml` — one record per disease. The data. CC BY 4.0.
- `SCHEMA.md` — the record format and the derivation rules. Read first.
- `check.py` — validation and every derived field, in one place.
- `index.md` — generated: the derived tables and the quadrant map.
- `holes.md` — generated: **every open question the register admits**, 1,205 of
  them across all 201 records, extracted from each record's `holes:` field.
  Added 2026-12-06 after the question *"is there a db of open biology questions,
  should we keep a list?"* turned out to have the answer *the register already
  wrote one and could not read it back*. **What distinguishes it from a general
  list of unsolved problems is the attachment**: every entry was written while
  rating a specific disease, by somebody who had just declined to fill that field
  with a guess, and it stays bound to the record whose rating it limits. So each
  one carries a consequence rather than only an interest. Not one of the 201
  records declares zero holes.
- `gaps.md` — the design log.
- `Engpass/obstacles/*.yaml` — the other half: 28 obstacles, each named as a
  question, with a `resolution` state. Engpass asks *what is in the way and how
  much does clearing it release*, which is deliberately narrower than *what is
  unknown* — its own README records that `questions/` was renamed `obstacles/`
  because "most of these are not questions".
- `resolve_mondo.py`, `mondo_sync.py`, `mondo.md`, `mondo-sync.md` — the join
  to Mondo: proposals a person confirms, and a ledger of what matched and
  against which release.
- `source_moved.py`, `moved-sources.md` — the first sourcing pass, against
  PubMed. The tool copies a quote out of a paper; it cannot compose one.
- `web/` — the number, the diseases, the readings, the query language
  (`query.js`), the built artifacts, and their tests.
- `Engpass/` — a sibling register of *obstacles*, so that a blocker can say what
  open question it is waiting on, and the obstacle can say how many diseases
  answering it would unblock. It reads Nordstern's built artifact and nothing
  else.

## Before citing anything

Provenance is recorded, not assumed. Every empirical scalar says where it came
from, and most say `recall`: written from the author's memory, unverified.
`check.py` refuses a citation that does not carry the verbatim quote it read,
because a plausible DOI is exactly what a language model produces when it does
not know.

What a citation could even settle is tiered and reported on every build:
burden figures are **sourceable** (GBD publishes them); dated `moved` events
are **supportable**; and the axes themselves, the fraction of patients a
treatment works for and reaches, are **judged**. Nothing published holds those
numbers. They are the thing this register exists to supply, and a sourcing
pass that treats them as lookups will invent citations for them.

The ratings on the axes are the work product. The numbers are placeholders with
their weakness recorded. Disagree with a rating by opening a record and arguing
with its `witness`; that is what it is for.

## Method

Corpus before schema. Records were chosen for **structural diversity rather
than importance**, and the schema was extended only when a real record broke
it. Each such break is an entry in `gaps.md`, named for the record that forced
it.

## Licence

Code and documentation are **MIT** (`LICENSE`). The register itself, every
record under `entities/` and every obstacle under `Engpass/obstacles/`, is data
and is **CC BY 4.0** (`entities/LICENSE`). Cite a record by its permanent
`FND-D-NNNN` id and a rating by its `FND-A-NNNN` assertion id.
