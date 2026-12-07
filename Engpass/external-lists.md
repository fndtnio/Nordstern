# External lists of open questions — what exists, and what it is worth

Written 2026-12-07, answering *"is there a db of open biology questions?"* and
*"can we document them for reference, then sample one?"*

**The short answer is that the good ones are small and the big ones cannot say
where their entries came from.** That is the opposite of what you would hope, and
it is the reason this file exists rather than an import script.

---

## Why Engpass does not want most of them

`README.md` in this directory records that `questions/` was renamed `obstacles/`
because *"most of these are not questions"*. The register asks **what is in the
way and how much does clearing it release** — which is narrower than *what is
unknown*, deliberately.

So a question only earns an `FND-O` entry if something is held up by not knowing
it. That disqualifies most of what is on the lists below, and it is the right
filter rather than a limitation: `rna-folding.yaml` carries the standing warning
in full — *"Marburg is the standing warning: its reservoir WAS identified,
everybody expected that to unblock something, and what followed was advice to
miners."* None of the external lists has a theory of what answering one buys.

---

## The lists

### 1. Wikipedia — *List of unsolved problems in biology*

`https://en.wikipedia.org/wiki/List_of_unsolved_problems_in_biology`
Read 2026-12-07, revision 1379882679, last edited 12 October 2026.

**~98 top-level entries, ~37 with inline citations (~38%).** Sections: evolution
and origins of life (9), biochemistry and cell biology (14), other (5), human
biology (11), neurophysiology (4), cognition and psychology (9), ecology and
palaeontology (28), ethology (5), non-human organs and biomolecules (10),
artificial life (3).

**Verdict: the most useful of the lot, and the one to sample.** It is
human-written, openly incomplete — the page carries *"This is a dynamic list and
may never be able to satisfy particular standards for completeness"* and a
"needs more citations" banner from March 2020 — and its entries are
recognisably the questions working biologists name. The 38% citation rate is
poor, and some citations are popular press (BBC Future, Smithsonian, Audubon),
so an entry is a **pointer to check** and never a claim to repeat.

**Two sibling pages not yet read**, both linked from it and both more on-topic
than the parent: *Unsolved problems in medicine* and *List of unsolved problems
in neuroscience*. These are the obvious next sample.

### 2. `ulamai/UnsolvedBiology` — Hugging Face

`https://huggingface.co/datasets/ulamai/UnsolvedBiology`
Read 2026-12-07. CC BY 4.0 tag. 0 likes, 1 community discussion.

**18,200 rows, 44 fields each**, including `difficulty` (L4 Field-Defining, L5
Grand Challenge), `status`, `research_classification`, `literature_assessment`,
`literature_checked_at` and `statement_verification`. Every row sampled carried
`source: William J. Sutherland et al. (2013), Journal of Ecology, "Identification
of 100 fundamental ecological questions"` (`10.1111/1365-2745.12025`) and
`set: fundamental_ecology_100_questions`.

**Verdict: not usable here, and the reason is arithmetic rather than suspicion.**

- **The sampled set expands 100 source questions into 18,200 rows** — a factor of
  182. Whatever those rows are, they are not the 2013 paper's questions.
- **Provenance to human wording is broken at the first link.** `statement` is
  marked `paraphrased_verified`, and the field named `original_statement` is
  *itself a paraphrase* rather than the source's sentence. There is no field
  holding what the paper actually said.
- **There is no dataset card.** No README prose, no method statement, no citation
  section, no named author, lab or paper for the dataset itself. `ulam.ai` is the
  only attribution.
- **Nothing says who paraphrased or who verified.** The rows assert
  `OPEN-VERIFIED` and *"Verified open as of 2026-10-17 across originating source
  … and 4 domain-matched peer-reviewed studies"*, and name no reviewer or
  process.
- The four "domain-matched" studies cited per row include an Authorea preprint
  and an entry credited to an *"Author panel (2025)"*.

**A correction to the record.** On 2026-12-06 this project characterised the
dataset as having "the signature of generated content". **That went further than
the evidence supports and is withdrawn.** The page nowhere states that a model
was used, and this file does not claim it. The defensible statement is the one
above: no stated method, no field preserving the source's own words, and a 182×
expansion from a single paper. That is enough to decline it without guessing at
how it was made.

**And a lesson about search results.** The search that surfaced this dataset
reported it as drawing on the Royal Society *Open Biology* "Open Questions"
collection and as holding 10,000 problems. **Fetching the page found neither** —
no such set, and 18.2k rows. A search snippet about a database is not a reading
of it.

### 3. `Okidoki9903/unsolved-science` — GitHub

Claims 6,677+ open problems across "6 SciNet domains", with "Anti-Loophole
Specs", a "Dead-End Graveyard", "Impact Cascades" and automated verifiers.

**Verdict: not read, not assessed, not recommended.** It is listed here only so
the next pass knows it was seen and skipped. "SciNet domains" is not a taxonomy
this project recognises, and biology is a fraction of the whole. If it is ever
sampled, the first question is the same one that disqualified the entry above:
**what field holds the source's own words?**

### 4. `questd.ai/biology`

**32 problems**, described as drawn from NIH, ARPA-H and frontier research,
covering ageing, drug discovery, diagnostics and gene therapy.

**Verdict: not read in full; the most promising of the curated-small kind.** Thirty-two
entries chosen by somebody is a different object from 18,200 rows, and the stated
domains overlap Nordstern's far more than Wikipedia's ecology-heavy list does.
Worth a proper read on the next pass.

### 5. Royal Society *Open Biology* — "Open Questions"

An editorial collection of commissioned review articles, each framing open
questions in a field. **Verdict: real, and a different shape** — prose essays
rather than a list, so it cannot be sampled mechanically. Useful as reading, not
as a source of rows.

---

## The sampling protocol

Not an import. The exercise is: **take an external list, ask of each entry
whether this project can see it, and record only what it cannot.**

1. Read the list and extract its entries as written.
2. For each, grep `entities/` and `obstacles/`. Three outcomes:
   - **covered** — a record or obstacle already holds it. Says nothing new, and
     is the expected result.
   - **absent and out of scope** — nothing is held up by it. Record the decision,
     do nothing. Most entries land here.
   - **absent and consequential** — something clinical is blocked by it, and
     neither register holds it. **This is the only output that matters.**
3. Write the third category into `gaps.md` or as a new `FND-O`.
4. Note the list's shape, because a list's blind spots are as informative as its
   contents.

**Expect a low hit rate and do not treat that as failure.** These lists index
basic-science puzzles; Nordstern indexes disease status. The overlap is thin by
construction, which is exactly why the hits are worth having — they are not
things this project would have found by writing more records.

---

## Pass 1 — Wikipedia, 2026-12-07

Only the medical, physiological and human-biology entries were tested; the
ecology and palaeontology sections (38 of 98 entries) were read and skipped as
out of scope.

**Already covered, which is the reassuring half:**

| Wikipedia entry | where this project holds it |
|---|---|
| General anaesthetic — mechanism of action | **`FND-O-0011`** *How does general anaesthesia switch consciousness off?* — 15 records, 4 obstacles touch it |
| Protein folding; RNA folding problem | **`FND-O-0006`** *How does RNA fold, and what does the fold do?* — 9 obstacles touch it |
| "whether lost sensory or motor function can be recovered" | **`FND-O-0020`** *Can a function that is gone be put back?*, with `FND-O-0002` and `FND-O-0023` |
| Neuropsychiatric disease — neural bases | records exist for all four named: `schizophrenia`, `parkinsons`, `alzheimers`, and addiction as `opioid-use-disorder` |
| How organs grow to correct shape and size | **`FND-O-0015`** *What sets the size of a tissue, and what stops it there?* |

**Absent and consequential — the output of this pass:**

1. **Why biological ageing occurs.** **No record and no obstacle.** Two records
   mention senescence in passing (`idiopathic-pulmonary-fibrosis`,
   `varicella-zoster`) and nothing holds the question. This is the largest gap
   the pass found, and it is larger than Nordstern: **ageing is one of the
   lifecycle sections of the book this register feeds.** Whether it becomes a
   record, an obstacle, or neither is a decision, not an oversight.
2. **Lithium's mechanism of action is unknown.** Lithium appears in 7 records and
   **0 obstacles.** `self-harm` (FND-D-0200, written 2026-12-06) rests its
   `intervention` rung partly on lithium's effect on suicide — pooled OR 0.39
   with an interval touching 1.00 — **so the register leans on a drug whose
   mechanism it cannot state and has not filed that as a blocker.** Wikipedia
   lists lithium beside thalidomide and ketamine as the standing examples of
   drugs in use without an understood mechanism. Ketamine is also in `self-harm`.
   This is the sharpest hit of the pass because it is about a record written the
   day before.
3. **Neuroplasticity of the mature brain.** 1 record, 0 obstacles. Bears directly
   on `stroke`, `peripheral-nerve-injury` and gaps.md #266's 35-record nerve
   cluster, and no obstacle names it.
4. **Orphan receptors — endogenous ligands unknown.** 0 and 0. A drug-target
   question with no disease attached, so it is probably correctly out of scope;
   recorded because the judgement should be visible.
5. **Endothelium-derived hyperpolarizing factor — identity unknown.** 0 and 0.
   A named unidentified substance in vascular physiology, with `hypertension` in
   the register carrying the largest `delivery_gap` of any record.
6. **The ~0.6 °C decline in average human body temperature since the 19th
   century.** 0 and 0. Unexplained, possibly reduced inflammatory burden. No
   disease attached; out of scope, recorded for the shape of it.
7. **~20% of human proteins have no established role.** Not tested against the
   corpus as a string. Upstream of everything and attached to nothing, which is
   the definition of what Engpass declines.

**The list's blind spots, which are the other finding:**

- **Zero cancer entries**, against 32 cancer records in Nordstern.
- **One immunity entry** — blood types — and nothing on the immune system, which
  is the next section of the book.
- Ecology and palaeontology are 38 of 98 entries.

**So the two registers are close to complementary.** Wikipedia indexes puzzles
that are interesting; Nordstern indexes diseases whose status can be rated. Where
they overlap, Engpass already had the entry — which is the pass's best news about
Engpass and the reason to keep doing this occasionally rather than often.

### What pass 1 produced — 2026-12-07

Two obstacles, and they came out of the register in opposite conditions:

- **`FND-O-0029` `lithium-mechanism`** — *What does lithium actually do?* It is
  **bottom-up**, which was the surprise: `bipolar` had said the problem in prose
  since it was written — *"seventy-seven years of the most effective drug in the
  field being prescribed by trial"* — and filed it under `unexplained-illness`,
  which is about not knowing what the *disease* is. **Not knowing what the drug
  does is a different hole.** Both citing records now carry it: `bipolar`'s
  existing knowledge blocker, and a new one on `self-harm`. The derived table
  shows it with 2 citations and a 746,000 scale, and both its claims are
  `derived` rather than `alleged`.
  The checker refused the `derived` standings until the Nordstern blockers
  existed — *"a receipt for a link that is not there"* — which is the boundary
  rule working on the first attempt to lean on it.
- **`FND-O-0030` `ageing-mechanism`** — *Why does biological ageing occur?* Pure
  **top-down**, the second after `rna-folding`, and it is admitted **with its
  payoff claims cut down by the register's own data.** The standard argument is
  that ageing is upstream of many diseases at once. Tested against the eight
  age-related records, that splits in half: **four already have
  `mechanism: established` and fail at delivery** — `osteoporosis` (reach 0.075),
  `presbyopia` (0.52), `hearing-loss` (0.15), `cataract` (0.315). **Those four
  are deliberately not claimed, and the omission carries more information than
  the four claims do.** Only the `partial`-mechanism records are claimed —
  `alzheimers`, `sarcopenia`, `macular-degeneration`, `osteoarthritis` — all
  `alleged`.
  Its derived row reads **0 citations and a scale of "—"**, which is the register
  displaying honestly that nothing is waiting on it. On `rna-folding`'s own rule
  that is a reason for suspicion at 201 records, and the record says so.

**So the pass found one hole that was already load-bearing and one claim that
needed deflating.** Neither would have come from writing another record, which is
the case for repeating this occasionally.

**The remaining 89 are in `sampling-backlog.md`**, ranked in five tiers by what
waits on them rather than by how interesting they are — which puts several of the
most famous questions in biology in tier 3. The working rule there is the one
that produced the two good entries above: **add one when a record forces it, not
when the backlog is long.**

**Next pass:** *Unsolved problems in medicine* and *List of unsolved problems in
neuroscience* (both linked from the page above and both more on-topic), then
`questd.ai`'s 32.
