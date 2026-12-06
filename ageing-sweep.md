# Is ageing the developmental programme running on?

**A judgement pass over all 166 records, 2026-11-15.** Re-run the counts with
`python3 ageing_sweep.py`. The classification is a literal in that script, not a
derivation from declared fields — which makes this the softest document in the
repo, and the reason the criteria below were written down **before** the counting
ran.

**The hypothesis under test**, in the register owner's words: *ageing and many
diseases are not different from development — not denying stages, but it is all
the same process, because biology has to reuse and has no project manager. It is
running a computation optimised for getting you to puberty. Cancer is that
process gone off the rails. Ageing is the byproduct.*

**The answer is a narrowing, not a confirmation.** On the strict reading the
hypothesis covers **a fifth of the corpus**; on the strong reading — the one that
is a genuine alternative to damage theory rather than a complement to it — it
covers **eight records out of 166**. Both numbers are more useful than the
hypothesis was without them, and the second one is the one to build on.

---

## The criteria, fixed before counting

For a record to count, its **own `witness.mechanism` text** — not what is known
about the disease elsewhere, and not what a theory says about it — must describe
a *normal endogenous programme of growth, development, maintenance or repair*
operating when, where, or for longer than it should.

Five buckets:

| | meaning |
|---|---|
| **A1** | the programme runs on and **no lesion is required** — nothing ever switched it off |
| **A2** | a **lesion locks a reused programme on** — the programme is normal, a mutation holds it open |
| **B** | a **developmental programme re-entered** at the wrong time or by the wrong cell |
| **C** | a **maintenance or repair programme without a termination**, or running at the wrong rate |
| **?** | the shape fits and **the register's own mechanism rating cannot assert it** |
| **D** | not this |

Exclusions held strictly, because without them every disease qualifies and the
hypothesis stops being falsifiable:

- **An exogenous agent is disqualifying**, even where the host's own response
  does all the damage. Infection, toxin, carcinogen, trauma, radiation, noise,
  nutrition. `sepsis` is the hardest case and is excluded.
- **A broken part is not a programme.** Monogenic loss of function — `pku`,
  `tay-sachs`, `cystic-fibrosis`, `duchenne`, `sickle-cell` — is a missing
  component, not a computation running past its stop.
- **A specificity failure is not a programme running on.** Autoimmunity is
  excluded: `lupus`, `type-1-diabetes`, `multiple-sclerosis`,
  `rheumatoid-arthritis`.
- **Loss is not continuation, and this is the discipline that makes the whole
  thing mean something.** A tissue that degenerates is not thereby a programme
  overshooting. `sarcopenia`, `hearing-loss`, `parkinsons` and `als` are
  **excluded** unless the record's own text names something still running. They
  are the diseases most often called "ageing", and that is the point: the
  hypothesis is not "things wear out", it is "things do not stop", and those are
  different claims with different predictions.
- **A1 versus A2 is the load-bearing distinction in this document.** A reused
  growth programme held open by a somatic mutation is *compatible with* damage
  theory — the damage broke the off-switch. Only A1 is an alternative to it.

---

## The result

```
A1  programme runs on, NO lesion required       8
A2  a lesion locks a reused programme on        7
B   developmental programme re-entered          7
C   maintenance/repair without termination     11
?   shape fits, register cannot assert it       7
D   not this                                  126
```

- **STRICT (A1+A2+B+C): 33 / 166 = 20%**
- **Upper bound (+ `?`): 40 / 166 = 24%**
- **A1 alone — the strong claim: 8 / 166 = 5%**

### The strict set

**A1** · benign-prostatic-hyperplasia · breast-cancer · chronic-kidney-disease ·
endometriosis · heart-failure · presbyopia · prostate-cancer · uterine-cancer

**A2** · cml · msl-partial-lipodystrophy · polycythaemia-vera ·
renal-cell-carcinoma · thyroid-cancer · uterine-fibroids · uveal-melanoma

**B** · acute-myeloid-leukaemia · childhood-all · colorectal-cancer · dipg ·
non-hodgkin-lymphoma · pleomorphic-adenoma · retinopathy-of-prematurity

**C** · abdominal-aortic-aneurysm · atrial-fibrillation · cataract · cirrhosis ·
huntington · idiopathic-pulmonary-fibrosis · keloid · liver-cancer ·
osteoarthritis · osteoporosis · thoracic-aortic-aneurysm

**?** · alzheimers · glaucoma · glioblastoma · hypertension ·
multiple-symmetric-lipomatosis · obesity · type-2-diabetes

---

## Six findings, and three of them are unwelcome

### 1. Two records nobody would have nominated are the best A1 cases in the corpus

**`heart-failure`** and **`chronic-kidney-disease`**, and the register wrote both
accounts before anyone was looking for them.

Heart failure: *"The body responds as though to haemorrhage — sympathetic
activation, renin-angiotensin-aldosterone activation, vasoconstriction."* That
response is correct for bleeding and lethal for a failing heart, and **the entire
modern drug kit is blockade of it** — beta blockers, ACE inhibitors, MRAs,
sacubitril. A normal programme, at the wrong intensity for the situation, treated
by restraint.

Chronic kidney disease: *"the survivors compensate by hyperfiltering,"* which
maintains a normal-looking creatinine and destroys the remnant nephrons. The
compensation is the disease.

**Neither has anything to do with ageing, neither is in the hyperfunction
literature's example list, and between them they are two of the largest-burden
records in the register.** If the hypothesis has a strongest case, it is these
two and not presbyopia.

### 2. The theory's own flagship claims are exactly where the register has holes

Every one of the article's headline examples that is not a benign overgrowth
lands in **`?`**: `hypertension` (which Blagosklonny called the most prevalent
age-related disease), `alzheimers`, `obesity`, `type-2-diabetes`. Not excluded —
**unassertable**, because each record's mechanism rating is `partial` or `correlates`
at precisely the point the claim is made. `hypertension` is 90-95% "essential",
which means nobody knows why the pressure is high.

**So the hyperfunction account is strongest where the register is weakest, and
that is a fact about the theory, not about the register.** A theory that explains
best the diseases nobody has a mechanism for is in the position the amyloid
cascade was in before it was testable.

### 3. The largest killer in the register is an honest exclusion

The article presents atherosclerosis as hyperfunction — arterial smooth muscle
cells over-contracting, proliferating and accumulating lipid.
**`ischaemic-heart-disease` is in `D`**, because the register's own account is
ApoB-lipoprotein retention in the intima plus a chronic inflammatory response —
a retention-and-response story, not a programme failing to terminate. Same for
`stroke`.

That is 15.6 million deaths a year excluded on the strength of the register's own
mechanism text against the theory's claim. **If the hypothesis is to be taken
seriously it has to win this record, and it does not currently hold it.**

### 4. The A1 set is unusually *treatable*, which is not the romantic reading

| bucket | intervention mix |
|---|---|
| **A1** | 4 curative · 3 suppressive · 1 disease-modifying — **no `symptomatic`, no `none`** |
| D | 63 curative · 26 suppressive · 22 symptomatic · 12 disease-modifying · 3 none |

**Every A1 record has something that alters the course.** The reason is
unglamorous: a programme driven by a hormone can be blocked, and an overgrowth
can be cut out. Castration, tamoxifen, finasteride, ACE inhibition, a lens in
front of the eye.

So the hypothesis does **not** pick out the register's hard cases. It picks out a
set medicine already does comparatively well at — which is an argument that the
framing is *true* and a counter-argument to the idea that adopting it would
redirect much effort.

### 5. And it is under-represented in burden, not over

The strict 33 carry **16% of the prevalence** and **9% of the deaths** among
records that have those figures. A fifth of the records, a tenth of the dying.
Mortality in this corpus is concentrated in infection, exogenous carcinogenesis
and vascular disease, and the hypothesis reaches none of those three.

### 6. `growth-control` is a near-perfect marker for the hypothesis, and is tagged on eight records

Of the 8 records citing FND-O-0015, **7 are in the strict set** — the only
exception is `hearing-loss`, which cites it alongside `tissue-repair` for the
"will not start" face. The obstacle's own text already contains the trade-off
the hypothesis rests on:

> the leading accounts connect the loss of regeneration to the suppression of
> proliferation that keeps large long-lived animals from getting cancer.

**So the register has been carrying the hypothesis as an obstacle since before
this sweep, and it is pointed at 8 of the 33 records it predicts.** The gap
between 8 and 33 is the cheapest work this document identifies — and tagging it
is a rating decision, not a derivation, which is why nothing has been tagged.

---

## What the sweep says about the hypothesis

**It survives, smaller and sharper.** "Ageing and many diseases are the
developmental computation running on" is defensible for about a fifth of the
corpus and, in the form that genuinely rivals damage theory, for about one
record in twenty. That is not a disappointment: *many diseases* was the original
claim and 33 records is many.

What the sweep removes is the word **all**. The register's mechanisms say the
largest causes of human death are exogenous — organisms, carcinogens, lipids —
and no reading of 166 records makes those a developmental programme running on.
**"Biology has to reuse" is a true constraint and it is not a theory of
everything.**

Three things the hypothesis would need next, in order of how cheaply they could
be got:

1. **Win `ischaemic-heart-disease`, or concede it.** It is the biggest record it
   claims and does not hold.
2. **Say what sets the clock.** The same reused machinery ages a mouse in two
   years and a bowhead whale in two hundred. The sweep cannot speak to this and
   it is the hypothesis's main debt.
3. **Predict something damage theory does not**, in a record here, so the next
   pass can check it rather than classify it.

## What this document is wrong about, probably

- **It is one person's classification and the person was briefed on the
  hypothesis.** The guard is that the criteria were written first and the
  exclusions are strict enough to produce three unwelcome findings; it is not a
  guarantee. A second pass by someone who had not read the article would be
  worth more than any refinement of these buckets.
- **The buckets are a first cut.** A1/A2 is the only one carrying real weight.
  B and C may not be separate things, and C is doing a lot of work for
  "fibrosis".
- **It should be a field, and it is not.** If this survives a second pass the
  classification belongs on each record as `drive:` so `check.py` counts it and a
  reader argues with one record instead of with a list. One pass is not enough to
  know these are the right buckets — the same reason `disparity:` and the
  everybody-gets-this field are proposed in `gaps.md` and not built.
- **`witness.mechanism` is prose, and prose is what was classified.** A record
  whose witness emphasises a different half of its mechanism would land in a
  different bucket. `ischaemic-heart-disease` is the clearest instance: a witness
  written around smooth-muscle proliferation rather than lipoprotein retention
  would move 15.6 million deaths across the line, with no new biology.
