# A register of open questions

**Part I** — the design note, 2026-08-23, against 48 records.
**Part II** — the gene-editing pass, 2026-11-20, against 170.

---

## Part I — design note, not yet built

Jeremy's proposal, 2026-08-23: progress is not only a disease count. What blocks
a disease matters as much, and the biggest **open questions in biology** are
themselves a list worth holding as data. The two registers feed each other —
*disease X is blocked by question Y*, and *answering Y would unblock these N
diseases.*

This note records what the existing corpus says about that idea, the decisions it
forces, and what to build first. **Nothing here is built.**

> **STATUS, added 2026-11-20.** Part I below is the design note as written on
> 2026-08-23, against 48 records, and it is left exactly as it was. It *was*
> built: the register it proposes is `Engpass/`, now 23 obstacles against 170
> records, and it took option A's recommendation (bottom-up, Nordstern is truth
> for the link) and §B's rule (every obstacle must say what becomes possible if
> answered). Read Part I as a record of the reasoning, not as a to-do list.
> **Part II is a second, later use of the same instrument** — the first time the
> question was turned around and asked of one proposed answer rather than of the
> diseases.

---

## What 48 records already say

### 1. Most of what blocks medicine is not an open question in biology

```
179 blockers across 48 records
  knowledge        42  (23%)
  everything else 137  (77%)   logistics 35 · diagnosis 31 · policy 22 ·
                               no-sponsor 15 · evidence-incomplete 10 ·
                               cost 7 · tooling 7 · manufacturing 4 ·
                               adherence 3 · regulatory 2 · candidate-untested 1
```

A questions register addresses **under a quarter** of what the corpus records as
standing in the way. That is not an argument against building it — it is the size
of it, and it should be stated up front rather than discovered later.

Two things cut the other way and both matter:

- **`scale: null` on 42 of 42.** Not one knowledge blocker in the register has a
  price. They are categorically the ones money cannot triage, which is exactly
  why they need a different instrument from the delivery blockers.
- **Only one record is blocked *solely* by knowledge** — Huntington's. Everywhere
  else, answering the question still leaves a delivery problem behind it.

The register's own warning applies: the 4:1 ratio is partly a **sampling
artefact**, since several records were added specifically to exercise the
delivery axis. It should be recomputed at 100 records before anyone quotes it.

### 2. Forty-two blockers are about five or six questions

Read together rather than one record at a time, the knowledge blockers collapse
hard. Rough clustering, with the mortality of the records citing each:

| deaths/yr | records | the question |
|---|---|---|
| ~19.3M | 10 | **Why this person and not that one?** — same exposure, same infection, and some progress. COPD susceptibility · which plaque ruptures · which child crosses into noma · who gets a leprosy reaction · who develops PKDL · who recurs after trachoma treatment · which third of Chagas patients ever gets ill |
| ~19.1M | 6 | **Can destroyed tissue be repaired?** — myocardium, brain, alveolus, bowel wall, striatum |
| ~0.7M | 7 | **Why does the pathogen survive treatment?** — HIV latency, adult filarial worms, hydatid cysts, filovirus persistence in the eye and testis |
| ~0.15M | 7 | **How many are there, and how does it spread?** — epidemiology and surveillance, not biology |
| **0** | 7 | **What is actually wrong in these people?** — ME/CFS, hEDS, POTS, MCAS, low back pain, depression, bipolar |

**Nine or ten records asking one question is the finding.** The register has been
recording it forty-two separate times, in forty-two different phrasings, with no
way to see that they are the same thing.

Two cautions about the table, both important:

- **The top two rows are large because they contain ischaemic heart disease,
  stroke and COPD**, not because the questions are deeper. Burden-weighting a
  question inherits every problem #48 already has with burden-weighting a
  disease.
- **The bottom row has zero deaths and is the purest open question in the
  register.** Seven records where nobody can say what is physically wrong with
  the patient. A mortality-ranked view makes the clearest scientific gap in the
  corpus invisible, which is #88 and #104 arriving in a new place.

### 3. `knowledge` is doing at least three jobs

Roughly a quarter of the 42 are **not open questions at all** — they are missing
products:

> a vaccine that prevents adult pulmonary tuberculosis · a macrofilaricide · a
> drug that kills the adult worm and can be given in a village · an antifungal
> that works for eumycetoma · a second drug for schistosomiasis · an antiviral
> for dengue · a regimen that works on all four helminth species

"Nobody has made the drug" is a different object from "nobody knows how this
works", and the distinction decides which register the blocker belongs in. Some
of these are blocked by science; several are blocked by **no market**, and are
`no-sponsor` wearing a lab coat.

**This is a Nordstern schema change that the second register would force**, which
is the corpus-before-schema rule working as intended. Candidate split:

| kind | meaning | goes to |
|---|---|---|
| `mechanism-unknown` | nobody knows what is happening | the questions register |
| `no-candidate` | the mechanism is known, nothing has been built | Nordstern, priced |
| `candidate-untested` | something exists, nobody ran the trial | Nordstern, priced (exists already) |

---

## Decisions this needs before anything is built

### A. Top-down or bottom-up? — **recommend bottom-up**

"The biggest open questions in biology" is a *Science*-125 kind of list: how does
memory work, what is consciousness, how did life begin. Interesting, and
**an opinion nobody can argue with** — which is the exact thing Nordstern refuses
to do with the word "solved".

The corpus-derived list is different, smaller, and defensible: *these are the
questions that are demonstrably blocking records we hold.* Every entry arrives
with the diseases that forced it, the same way every gap in `gaps.md` names the
record that forced it.

Start there. If a great curiosity-driven question turns out to block nothing, the
register should be able to say so — and that is more interesting than omitting it.

### B. Every question must say what becomes possible if answered — **non-negotiable**

This comes straight out of `gaps.md #101`, which Marburg forced:

> Ebola's record filed the unknown reservoir as its headline knowledge blocker,
> reasoning that identifying it would let you act before the first human case.
> **Marburg's reservoir is established** — Egyptian rousette bats, virus isolated
> from wild colonies, outbreaks traced to named caves. What followed was: tell
> miners. No product, no surveillance system, no capability.

**A knowledge question can be answered and change nothing.** Without a
`what_it_unblocks` field, a questions register is an infinite list of things
nobody knows, which is not a register, it is a mood.

The honest values include *nothing much*, and recording that is the point.

### C. What is the unit? — the hardest one, unresolved

Nordstern's founding rule is **"disease IDs are borrowed, never minted"** —
MONDO exists, is open, and already merges DOID/OMIM/Orphanet/ICD. **There is
nothing to borrow for open questions.** This would be the first time the project
mints entity identifiers rather than assertion identifiers, and that is a real
commitment with a permanent maintenance cost.

The granularity problem is worse than it looks. All three of these are "open
questions" and none of them is the same kind of object:

- *Why does a chronic plaque suddenly rupture?* — a mechanism
- *What is wrong in ME/CFS?* — an entity-shaped hole
- *Can adult human myocardium be made to regenerate?* — a capability target

A rule is needed before the first record, not after the twentieth. The candidate
worth trying: **a question earns a record when at least two disease records cite
it.** That makes the corpus the arbiter of granularity, keeps the list finite,
and means the first version can be *derived* rather than authored.

### D. Naming

Deferred, deliberately. Nordstern's own name changed once, because the first
name described the artefact and the second described the work. Do not name this until
it is clear whether it is a register of *questions*, of *obstacles*, or of
*what the process must produce* — those are three different projects.

---

## What to build first — one afternoon, no new schema

**A derived view, not a new register.** `check.py` already holds every knowledge
blocker. A `--questions` report could:

1. Group knowledge blockers by hand-assigned cluster tags added to the existing
   records — one new optional field, `blockers[].question: <slug>`.
2. Emit, per cluster: the diseases citing it, their combined burden, their
   combined `reach`, and how many are blocked *only* by that question.
3. Report the questions that block the most **records**, not the most deaths —
   because of the caution in §2, and because the zero-mortality cluster is the
   most purely scientific one in the corpus.

That is enough to test whether the idea earns its own database. If the derived
view is useful, the register is worth building; if the clusters do not hold up
under a real tagging pass, better to find out from one field than from a schema.

**And it answers the question this project exists to answer** — *based on the
data, what should the next project be* — in a form nothing currently can:
not *which disease*, but *which question, and how much does it unblock.*

---

## The honest summary for fndtn's thesis

If the goal is a process that solves medicine, this corpus currently says:

- **~23% of what blocks the diseases in it is an open question in biology.**
- **~77% is delivery, money, policy, regulation and manufacturing** — and those
  have prices, which means they are triable with resources rather than with
  discovery.
- **The knowledge blockers are the ones no amount of money resolves**, so they
  need a different instrument, which is what this register would be.
- The single largest cluster is **"why this person and not that one"** — and it
  is a measurement question as much as a biological one, which points back at
  Nordstern's own `prognostic` axis rather than away from it.

Both halves are the process. Neither register is the whole of it.

---
---

# Part II — the gene-editing pass

**2026-11-20. Jeremy's question:** *grant the best tools ever invented — modify
a mutation in any number of cells, the exact ones. How many diseases does that
take off the board? Should we double down, or is it not that many compared with
all the others?*

This is Part I's instrument turned around. Part I asked *which question blocks
the most diseases.* This asks **what one specific answer would be worth**, which
is the form the resource question actually arrives in.

## The answer, in one table

Against 170 records. Classification is judged, record by record, and the
assignments are listed below so they can be argued with individually — **argue
with the lines, not with the totals.**

| | records | counted deaths/yr | share of the register's counted mortality |
|---|---|---|---|
| **A** — the lesion *is* the disease; edit ends it | 10 | 43k | 0.06% |
| **B** — edit prevents it; gives back nothing already lost | 5 | 24k | 0.03% |
| **E** — host-factor edit (HIV, CCR5) | 1 | 630k | 0.83% |
| **A + B + E — off the board** | **16 of 170 (9%)** | **698k** | **0.92%** |
| **C** — a minority stratum only; record stays on the board | 17 | 9.4M | 12.35% |
| **A + B + C + E — touched at all** | **33 of 170 (19%)** | | |

**Strip HIV and a perfect editor removes 0.09% of the deaths this register
counts.**

- **A:** `sickle-cell` (HBB) · `cystic-fibrosis` (CFTR) · `pku` (PAH) ·
  `wilsons-disease` (ATP7B) · `familial-hypercholesterolaemia` ·
  `neonatal-diabetes` (KATP) · `polycythaemia-vera` (edit the JAK2 clone) ·
  `msmds` (ACTA2 R179) · `spinal-muscular-atrophy` (SMN1) · `cml` (BCR-ABL).
- **B**, all window-gated: `tay-sachs` · `huntington` · `duchenne` ·
  `usher-syndrome` · `prion-disease` (inherited forms only).
- **C:** the germline-predisposition fraction of seven cancers, plus the
  monogenic strata of `parkinsons`, `alzheimers`, `obesity`, `heart-failure`,
  `hearing-loss`, `epilepsy`, `anaemia`, `congenital-heart-disease`, `mcas`,
  `al-amyloidosis`.

## The top ten killers are untouched

Sepsis 11M · hypertension 10.8M · ischaemic heart disease 9M · stroke 6.6M ·
obesity 5M · COPD 3.5M · type-2 diabetes 3.4M · neonatal conditions 2.3M ·
lung cancer 1.8M · diarrhoeal disease 1.5M.

**54.9M deaths/year — 72% of the register's counted mortality — and 0.0M of it
is editable.** Obesity carries an MC4R stratum; the rest have no sequence lesion
to aim at.

Two further exclusions worth stating because they are structural and not
oversights:

- **Seven records have no target at all.** `me-cfs`, `heds`, `keloid`,
  `depression`, `bipolar`, `low-back-pain`, `multiple-symmetric-lipomatosis` rate
  `mechanism: correlates` or `none`. A perfect editor is useless without a
  target, and for these nobody has one.
- **Aneuploidy is out.** `patau-syndrome` is a whole extra chromosome. That is
  not a mutation, and no editor the question describes reaches it.

## The case for — and it is not the count

**1. The editable records are the worst-served in the whole register.**

```
reach 0        huntington          reach 0.03     tay-sachs
reach 0        msmds               reach 0.085    familial-hypercholesterolaemia
reach 0        prion-disease       reach 0.14     spinal-muscular-atrophy
reach 0.0009   sickle-cell         reach 0.14     duchenne
```

A small number of records, and the delta per record is close to total. Nothing
reaches these people now.

**2. The real prize is a category, not a record count.** A perfect editor
dissolves `function-restoration` (FND-O-0023's sibling, FND-O-0020) — the
obstacle holding that medicine's chemistry is subtractive, that a lost function
leaves nothing to bind, and that this is why *TP53* sits in seventeen records
with no move against it. That file's own hole says so: *"loss of function becomes
the EASY case — you write the normal sequence back."* That covers most of
recessive monogenic disease and half of cancer genetics, and it does not appear
in any per-record tally.

## The case against — and the register makes it twice, from the data

**1. The question grants away the bottleneck.** *"Any number of cells, the exact
ones"* **is** `cell-targeting` (FND-O-0008). That obstacle is cited by **14
records, derived from the records themselves** — and six of the fourteen are in
the editable set: `cystic-fibrosis`, `duchenne`, `huntington`, `msmds`,
`sickle-cell`, `tay-sachs`. Meanwhile `function-restoration`, the obstacle
editing answers, is **cited by nobody** — top-down, four `alleged` claims.

The register has already recorded, from the disease side and without being asked,
that for exactly these diseases the thing in the way is **getting there**. The
question hands that over for free and then asks what is left.

**2. The experiment has already been run, and `sickle-cell` is the result.** A
near-perfect editor for it exists, is approved and is curative. The record's
`access` is **0.001**, its reach is 0.0009, its toll is `catastrophic`, and its
two blockers are:

```
cost        exa-cel / lovo-cel (curative)
logistics   hydroxyurea (disease-modifying)
```

**Neither is knowledge.** We built the tool and one patient in a thousand gets
it.

**3. And the blocker mix across the editable set reproduces Part I's finding.**

```
16 editable records, 76 blockers
  knowledge                          16
  cost + logistics + diagnosis       30
  policy · no-sponsor · regulatory    9
  evidence-incomplete · tooling · … 21
```

Part I found 23% knowledge / 77% everything-else across the whole register and
concluded that the knowledge blockers need a different instrument because money
cannot triage them. **Inside the subset where editing is the answer, the ratio is
not better — it is about two to one against the thing you would be doubling down
on.** The ten `diagnosis` blockers are the window problem of category B: find
the patient before the damage.

## Verdict on the resource question

**Do not double down on the editing chemistry. It is the part that is nearly
done, and it is not what binds.** Three places the same money does more, in
order:

1. **Delivery** — `cell-targeting`, the most-cited capability obstacle among
   precisely these records. Every route that restores a function is a large
   molecule or a nucleic acid, so delivery is the next obstacle in every case.
2. **Cost and manufacturing** — `sickle-cell` is the proof that an approved cure
   at a reach of 0.0009 is a payment and manufacturing problem wearing a
   biology problem's clothes.
3. **Newborn diagnosis** — ten `diagnosis` blockers, and the whole of category B
   is window-gated. A perfect editor does nothing for a symptomatic Tay-Sachs
   child, and editing does not supply a screening programme.

**Push editing as a bet on dissolving `function-restoration`** — the one argument
whose upside is not a 9% record count — and fund delivery as the thing that
turns it into treatment.

## What is wrong with this analysis

- **Eight of the sixteen have no deaths figure at all** — `sickle-cell`, `pku`,
  `huntington`, `msmds`, `spinal-muscular-atrophy`, `usher-syndrome`,
  `familial-hypercholesterolaemia`, `polycythaemia-vera`. So **0.92% is not a
  measurement of the editable burden; it is a measurement of what this register
  has counted**, and the editable diseases are disproportionately the ones it has
  not. Sickle cell alone kills on the order of a few hundred thousand a year.
  Filling those eight would roughly double the share and would not change the
  conclusion — but the number is soft and should not be quoted as precise.
- **The 76.2M denominator double-counts.** `sepsis`, `amr-infection` and
  `neonatal-conditions` overlap the specific records. `bucket` is the register's
  partition; `deaths` is not.
- **One line was drawn by fiat.** If *"the exact cells we wanted"* means reverting
  every driver in every cell of an established tumour, including micrometastases,
  a large part of the cancer block comes off the board too. But that grant
  includes **finding every cancer cell in a body**, which is no longer an editing
  question. Cancer is therefore in C. Counted the other way this is a different
  and much larger answer, and the honest statement is that the result is
  sensitive to where that line goes.
- **The classification is judged and unsourced.** The weakest assignments are
  `cml` (already managed, so a small win), `congenital-heart-disease` (22q11 is a
  *deletion*), and `polycythaemia-vera` (editing a clone that is already
  established is closer to the cancer case than to the germline one).
- **A perfect editor has no toll in this analysis, and a real one would.**
  Off-target edits, the conditioning regimen that makes an autologous HSC
  transplant possible, and germline-versus-somatic consent are all absent.
  `toll` is an axis in this register for a reason and nothing above uses it.

## For `gaps.md`, if it survives review

The register cannot weigh a therapeutic modality by burden, because the records a
modality would help are selected against having burden figures: rare monogenic
disease is where `burden` is thinnest and where `src: recall` is commonest. **A
modality-level question is answerable here by record count and not by lives**,
and that asymmetry is a property of the corpus rather than of the modality.
