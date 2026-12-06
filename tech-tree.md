# Tech tree completion bets

**Written 2026-11-30.** A list of things that could be pushed until they are dead.

The idea, in the register owner's words: *it is very hard to find a thing that
unlocks a thing, innovation has a lot of chance, but you can take things off the
board. If you drop some money and push it as far as you can, then either you make
something cool, or you take it off the board so people stop wasting time on it.*

That is a **different bet from the one research funding usually makes.** The usual
bet is *this will work, so fund it*. This bet is *resolution is the product,
whichever way it resolves* — and it is only available for a specific kind of
candidate, which is what most of this file is about.

**Everything below is a proposal. None of it is a rating.** Prices are the
author's order-of-magnitude estimates unless a published figure is quoted, and
they are marked. The citations were checked for retractions and corrections on
2026-11-30, by `commentCorrectionList` and by independent title sweep across all
six topic areas. **Nothing cited here is retracted or corrected.**

---

## Why the register needs this file

**There are 825 blockers across 186 records. Exactly one is `refuted`.**

| standing | count |
| --- | --- |
| documented | 778 |
| alleged | 36 |
| disputed | 10 |
| **refuted** | **1** |

`SCHEMA.md` is explicit that this is the whole point of the field: *"The
register's job is to convert `alleged` into `documented` or `refuted`. A project
that only ever finds `documented` blockers is not investigating, it is
campaigning."* The one `refuted` blocker is measles–autism, and its own text
observes that after 175 blockers it was the first. It is now 825 and it is still
the only one.

**But `refuted` is not the field this file needs**, and the distinction matters.
`standing: refuted` means *the claim that this obstacle exists has been checked
and is false*. This file is about something else: *this avenue was pushed hard
and it is closed*. The register has no value for that at all.

**The consequence is that the register forgets what has been tried.** When a
`candidate-untested` blocker's candidate gets tested and fails, the blocker is
rewritten or deleted and nothing records that anyone looked. The clearest example
already in the corpus is in `parkinsons.yaml`, which notes that *"a large phase 3
trial of exenatide read out negative, after a promising phase 2 had made GLP-1
repurposing the field's best hope for several years."* **That is a completed
tech-tree branch — somebody spent the money, got the answer, and closed the
question — and the register holds it as one sentence inside a prose field.** It
is not queryable, it is not counted, and nothing stops a future reader proposing
it again.

`Pruefstand/corpus/refuted.md` is the nearest thing that exists, and it is about
**papers**, not avenues.

### The board that does exist

`candidate-untested` is already the register's name for *a thing nobody has
pushed until dead*, and there are ten, priced:

| price | record | what it would unlock |
| --- | --- | --- |
| $1e7 | multiple-symmetric-lipomatosis | pharmacological suppression of the lipomatous tissue |
| $1e8 | narcolepsy-type-1 | preserving hypocretin neurons at onset |
| $1e8 | presbyopia | chemical softening of the lens |
| $2e8 | cystic-fibrosis | an organism that costs a patient the transplant |
| $2e8 | ewing-sarcoma | anything at all for relapsed disease |
| $2e8 | glioblastoma | a licensed drug aimed at a demonstrated mechanism |
| $2e8 | peripheral-nerve-injury | keeping the target alive until the axon gets there |
| $5e8 | malaria | vector control on odour rather than insecticide |
| $5e8 | non-typhoidal-salmonellosis | an iNTS vaccine |
| $1e9 | rheumatic-heart-disease | group A streptococcal vaccine (`alleged`) |

**Ten, out of 825.** That list is derivable today and is not derived anywhere.

---

## The six tests

A candidate has to pass all six. Most things that feel like candidates fail test
3, and it is the one that does the real work.

1. **The decisive experiment is nameable.** You can write the protocol today, in
   a paragraph, without inventing anything.
2. **It is cheap relative to the question.** Single-digit millions to low tens,
   not a registrational programme.
3. **More of the current kind of work cannot resolve it.** The field is stuck in
   a preparation, an endpoint or an architecture that structurally cannot answer
   the question, so accumulation will never converge. **If another ten papers of
   the existing sort would settle it, this is not a completion bet — it is just
   underfunded.**
4. **The circling is long enough to be evidence.** A decade or more, a handful of
   groups, no convergence.
5. **A negative result would be believed.** There is a community that would
   accept the answer and stop. A field whose positive results are case reports
   will not be stopped by one negative trial.
6. **The surviving branch is worth having.** Design it so that if it lives, it
   lives as the valuable thing. **A bet you can win and still have nothing is
   badly specified**, not unlucky.

### The taxonomy that makes this a tree rather than a wish list

**The useful axis is not how promising a thing is. It is what kind of stuck it
is**, because the kind of stuck determines the experiment and the price.

| kind of stuck | meaning | price shape |
| --- | --- | --- |
| **wrong preparation** | the question is not in the model system being used | cheap — change the preparation |
| **confound** | every positive result is ambiguous for a known reason | cheap — control the confound |
| **non-replication** | one site, large claimed effect, nobody independent has repeated it | moderate — one honest replication |
| **no endpoint** | nobody knows what to measure, so no trial can fail | moderate — the work is choosing, then powering |
| **no sponsor** | fully designed, fully priced, generic, unfunded | exactly the published price |
| **architecture** | the regulatory or manufacturing frame cannot accommodate the thing | expensive and partly political |
| **unproven benefit** | the effect is real and demonstrated; nobody has shown it helps a patient | expensive — a real efficacy trial |

**The last row is not the same bet as the others** and conflating them is the
main way to waste money here. A thing stuck on a confound costs a million. A
thing stuck on unproven benefit costs fifty.

---

## A — Electromechanical reshaping of the cornea

**Stuck in: the wrong preparation. Price to resolve: ~$1e6. Confidence the
protocol is right: high.**

Electrolyse water at an electrode held against collagenous tissue; protons
diffuse into the matrix; the fixed negative charges on sulfated proteoglycans
protonate; the ionic bonding network lets go and the tissue becomes mouldable;
re-equilibration to physiological pH restores the charges and the new shape
persists. Non-thermal. No tissue removed, which is the entire difference from
laser ablation.

**The published cornea evidence is two papers and both are *ex vivo*.**
`10.1021/acsbiomaterials.2c01177` (2023) changed curvature across a wide range of
refractive powers in extracted rabbit eyes with transparency and stromal cell
viability preserved. `10.1016/j.exer.2024.109941` (2024) used second-harmonic
generation microscopy on **five** rabbit globes and found that **continuous DC
gave a reduced, non-homogeneous collagen signal while pulsed preserved
structure** — so dosimetry is open, and the paper says so. The widely reported
2025 result (12 rabbit eyeballs, 10 treated for myopia, about one minute, −3.12 D
in one figure) was an American Chemical Society meeting presentation, **not a
paper**, and is recorded here as what it is.

**Why accumulation cannot fix this.** The question is whether a *living* cornea
holds the new curvature. Dead tissue has no keratocytes remodelling, no epithelial
turnover and no intraocular pressure pushing outward for forty years. **The
question is not in the preparation**, so fifteen years of *ex vivo* work could
not have answered it and neither can the next fifteen.

**And the one long-term in vivo dataset the technique has points the wrong way.**
It is in cartilage, where this method is roughly fifteen years older. The rabbit
auricle study `10.1001/jamafacial.2016.0166` **splinted the ears for six months**
along the bend. Splinted — the shape was held mechanically while the tissue
remodelled around it, which is not *the tissue keeps its shape*, and **a cornea
cannot be splinted.** The long-term study `10.1002/lary.25237` found focal
degeneration and fibrosis 2.2–3.9 mm around the electrodes, and reported that
*"the response to injury increased with increasing charge transfer and survival
duration"* — **the injury grew with time in the living animal.**

In fairness the cornea work is not simply the cartilage work again: the milled
contact-lens electrode replaces needle electrodes, and the needle tracks were
where all the cartilage injury was. That is a real design fix. Against it, the
working window is about half a pH unit from opacifying the tissue.

**The decisive experiment.** In vivo rabbit, 20–30 eyes, pulsed dosimetry only,
serial corneal topography and Scheimpflug tomography at 1, 3, 6 and 12 months,
with confocal microscopy for keratocyte density and specular microscopy for
endothelial cell count. If curvature regresses, the technique is finished for
refractive correction and no further *ex vivo* work can rescue it.

**Test 6 is where this one is weakest and it is fixable for almost nothing.**
`refractive-error` carries efficacy 0.98 on spectacles, a technology from 1286, so
a perfect result here would be a **null move on that record** — the same shape as
the two null moves `presbyopia` already carries for its miotic drops. Add
**keratoconus and corneal ectasia arms**: there, reshaping would be
disease-modifying rather than cosmetic, the register has no record for it, and the
marginal cost of the extra arms is close to zero. **Without those arms this is a
bet you can win and still have nothing.**

---

## B — Transcranial ultrasound neuromodulation

**Stuck in: unproven benefit, which is a different and costlier kind. Price to
resolve: ~$3e7–8e7 for one indication. Confidence: moderate.**

**This is not a nothing-burger and the evidence against treating it as one is
strong.** It is listed because of where it sits, not because it looks weak.

- **The confound was real, is characterised, and is controllable.** In humans
  `10.1016/j.brs.2020.08.014` showed participants can *hear* the sonication and
  distinguish stimulation from sham, with corroborating auditory EEG — and that
  an audio mask reduces detection to chance and abolishes the signal.
  `10.1016/j.brs.2019.03.005` localised the cause to sharp edges in the pulse
  envelope and showed **smoothing them removes the auditory response while
  keeping the motor response.**
- **Deafened-animal controls hold.** `10.1038/s41467-021-22743-7` reproduced
  neuron-type-selective effects in chemically deafened rats and genetically deaf
  mice.
- **There is a molecule.** `10.1073/pnas.2300291120` showed conditional knockout
  of the mechanosensitive channel **Piezo1** significantly reduces
  ultrasound-induced neuronal calcium responses, limb movement and EMG.
- **Target engagement is demonstrated in the human deep brain with an active
  sham.** `10.1038/s41467-025-57883-7` recorded local field potentials through
  existing DBS leads in globus pallidus internus: theta-burst sonication raised
  theta power, 10 Hz raised beta, effects lasting up to 40 minutes, and a
  behavioural effect (prolonged stop-signal reaction time) that **pulvinar
  sonication as active sham did not produce.**
- **The field has written its own standards** — ITRUSST consensus on reporting
  (`10.1016/j.brs.2024.04.013`) and on biophysical safety
  (`10.1016/j.brs.2025.10.007`).

**So the open question is not whether the effect exists. It is whether the effect
does anything for a patient.** A 2024 systematic review
(`10.1016/j.brs.2024.06.005`) found **187 studies, 116 preclinical and 71
clinical**, across diverse cohorts — and no definitive efficacy trial in any
indication.

**Why this matters for how the list is read.** Ultrasound as a whole is the best
illustration in this file of a tech tree with **branches already completed**, which
is why its open branches keep attracting money: see the calibration section
below. But the open neuro branch fails test 2. **It needs a real efficacy trial,
not a clever experiment**, and that is thirty to eighty million dollars for one
well-chosen indication rather than one million. It belongs on the board and it
should not be priced like item A.

---

## C — Photobiomodulation for intermediate dry AMD

**Stuck in: non-replication. Price to resolve: ~$1e7–2e7. Confidence: moderate.**

A 2026 cost-effectiveness model built on the LIGHTSITE III trial
(`10.1016/j.ajo.2026.07.035`) reports a base-case ICER of **$73,910 per QALY**,
inside conventional willingness-to-pay, *"driven primarily by a 71.7% relative
reduction in incident geographic atrophy at 24 months."*

**If that reduction is real it is the largest effect anywhere in
`macular-degeneration`**, by a wide margin, in the stratum that is 92% of the
disease and currently has nothing but a supplement with a hazard ratio of 0.90.
The two licensed complement inhibitors slow lesion growth and improve no measure
of vision in any trial.

**Why it is here rather than in the record as a capability.** It is one trial, and
the modelling paper has already drawn a published Comment
(`10.1016/j.ajo.2026.08.051`). The register does not promote a capability from a
cost-effectiveness analysis of a single trial, and `macular-degeneration` carries
it as a hole for exactly that reason.

**The decisive experiment.** One adequately powered independent multi-site
replication with incident geographic atrophy on fundus autofluorescence as the
primary endpoint, read by masked graders not affiliated with the device sponsor.
Either it produces the most valuable intervention in the disease, or it ends a
device business. **A 71.7% effect is large enough that a replication can be
small**, which is what makes this cheap.

**It passes test 5 unusually well:** retina has the imaging infrastructure,
standardised endpoints and reading centres to make a negative believed.

**And the surrounding field has a retraction record, which strengthens rather
than weakens the case for the bet.** A retraction sweep on 2026-11-30 found three
retractions and one Expression of Concern among photobiomodulation papers —
including a withdrawn trial of low-level laser for neurosensory recovery after
orthognathic surgery (`10.1016/j.joms.2021.09.024`) and a 2016 retraction of a
photobiomodulation trial in open-angle glaucoma. **None of them is LIGHTSITE III
or the cost-effectiveness model**, and none bears on this bet directly. What they
establish is that *shine red light at a tissue* is a claim-rich, evidence-poor
area with a history of papers that did not survive. A single unreplicated 71.7%
effect inside such a field is the exact object an independent replication exists
to settle.

---

## D — Chemical softening of the crystalline lens

**Stuck in: pre-clinical. Price: $1e8, and the register has already priced it.**

Already in the corpus as a `candidate-untested` blocker on `presbyopia`, so this
entry is a cross-reference rather than a proposal.

The lens stiffens because its core fibre cells have no nuclei or organelles and
its crystallins are never replaced, accumulating disulfide and non-disulfide
crosslinks and advanced glycation end products. If that is the cause, cleaving
those bonds or removing those adducts should soften it. Agents that cleave
disulfides and deglycating enzymes have been proposed on exactly that reasoning;
a separate line restores the eye's geometry rather than the lens, with
intravitreal hyaluronic acid increasing accommodative amplitude in presbyopic
monkeys months later. **Neither has a human efficacy trial.**

**Why it belongs on a completion-bet list.** Presbyopia has essentially complete
penetrance over fifty, 1.8 billion people, and **not one approved treatment acts
on the lens** — every one substitutes from outside with a lens or a smaller pupil.
Seven centuries of correction and two recent waves of miotic drops have produced
two null moves on the record. **A drop that softened the lens would be the first
treatment in the record's history aimed at the disease rather than around it**, and
a negative would close the only branch that is.

---

## E — Phage therapy

**Stuck in: architecture. Price to resolve: ~$1e8–3e8 and partly political.
Confidence the diagnosis is right: high.**

**A century of circling, abundant case reports, and the field's own review says
every regulatory-grade trial has failed.** `10.3390/antibiotics9110827`:
*"While phage therapy carried out as compassionate use (experimental therapy) has
recently flourished, providing numerous case reports of supposedly healed
patients, clinical trials aiming to formally prove their value in accord with
current regulatory requirements have failed."*

And there is a **mechanistic** signal in the failures, not only an efficacy one.
The randomised oral coliphage trial in Bangladeshi children
(`10.1016/j.ebiom.2015.12.023`) found no safety problem and no benefit — and the
reason was that *"the titers did not show substantial intestinal phage
replication."* **The phage did not amplify.** The whole theory of phage therapy is
self-amplification at the site of infection. A venous leg ulcer trial
(`10.12968/jowc.2009.18.6.42801`, n=42) found no difference in healing rate or
frequency.

**Why accumulation cannot fix this, and it is the most interesting stuckness on
the list.** Each phage is a different biological entity with a different host
range, so a personalised cocktail is a different drug for every patient. **The
regulatory frame has no object of that shape.** Which means the field is
structurally confined to compassionate-use case series — the one design that can
never produce a believable negative — and the trials that escape into
randomisation have to fix the cocktail in advance, which is the thing clinicians
say is why it fails.

**So the bet is not another trial of a phage. It is a trial of the
architecture:** a platform authorisation for personalised cocktails, with
pre-agreed release specifications and an adaptive design that randomises the
*decision to use phage* rather than the phage itself. Two current efforts are the
right scaffolding — the CF Pseudomonas RCT (`10.1186/s13063-022-07047-5`, ~72
participants, randomised, placebo-controlled, dose-escalating) and Australia's
standardised protocol under Special Access (`10.1136/bmjopen-2022-065401`, 50–100
patients over five years, primary outcome safety).

**It fails test 5 and that is the honest objection.** A community sustained by
case reports for a hundred years will not be stopped by one negative trial. The
counter-argument is that this is precisely why the architecture is the target: if
the platform route is built and *then* fails, the failure is attributable to the
therapy rather than to the frame, and that is the only version that closes
anything. `amr-infection`, `mrsa` and `cre` are the records that would move.

---

## F — Senolytics

**Stuck in: no endpoint. Price to resolve: ~$5e7 for one indication.
Confidence: moderate.**

Senolytics have been a named class since 2015, rest on a very large body of mouse
data, and connect directly to the hypothesis `ageing-sweep.md` exists to test.

**The human evidence is thinner than the field's profile suggests.** The
first open-label trial of dasatinib plus quercetin in early Alzheimer's disease
had **N = 5** (`10.1016/j.neurot.2025.e00591`), and its value was showing central
nervous system penetration plus safety. That same paper states the problem
exactly: clinical trials in this area *"have yet to establish reliable outcome
measures reflecting senescent cell burden or response to senolytics."*

**You cannot push a thing until dead if you do not know what you are
measuring**, and that is this candidate's whole situation. A 2025 human neuron and
astrocyte model (`10.1186/s13195-025-01822-7`) adds a translation warning:
dasatinib–quercetin was safe in human neurons while **navitoclax showed
toxicity** — a divergence from the mouse results that would not have been seen
without the human model.

**The decisive experiment is a choice before it is a trial.** Pick one indication
where senescent-cell burden is high and a hard functional endpoint already exists
and is accepted — idiopathic pulmonary fibrosis and diabetic kidney disease are
the two usually named — then power it on that endpoint rather than on a
senescence biomarker. **A trial powered on a biomarker nobody has validated
cannot fail informatively**, which is why eleven years have produced no closure.

---

## G — Metformin for ageing (TAME)

**Stuck in: no sponsor. Price: the published one. Confidence the diagnosis is
right: high.**

**This is the purest instance on the list, and arguably the purest available
anywhere.** There is nothing left to design.

- The trial was specified a decade ago (`10.1016/j.cmet.2016.05.011`).
- The **biomarker panel was published in 2018** by an expert panel that screened
  258 candidates down to a short list — IL-6, TNFα-receptor I or II, CRP, GDF15,
  insulin, IGF1, cystatin C, NT-proBNP and HbA1c (`10.1007/s11357-018-0042-y`).
- The cost is public. Secondary reporting gives a figure around **$80 million**;
  **this file has not verified that against a primary source** and the number
  should be checked before it is used for anything.
- **It has never enrolled a patient.**

The reason is that metformin is generic, so no sponsor recovers the cost of
finding out. **That is the `no-sponsor` blocker in its undiluted form** — 34 of
them exist across the corpus — and it is the one case on this list where
"drop some money and push it" is not a metaphor for designing an experiment. The
experiment is designed. The cheque is the whole intervention.

**And the question is live in both directions**, which is what makes it a
completion bet rather than an advocacy position. A critical review
(`10.3389/fendo.2021.718942`) concludes that *"the evidence that metformin
increases lifespan remains controversial"* and notes it *"remains controversial as
to whether metformin is protective in those subjects free of disease"* — the
population TAME would enrol. **A null result would take the most-discussed
geroprotective candidate in medicine off the board**, which is worth $80 million
on its own.

---

## H — Low-dose naltrexone

**Stuck in: no sponsor, compounded by non-replication. Price to resolve:
~$5e6–1e7 — the cheapest kill on this list. Confidence: moderate.**

**The pair with item G is instructive: same stuckness, opposite readiness.** TAME
is `no-sponsor` with a finished design and nothing left to decide. This is
`no-sponsor` with an unfinished design and eighteen years of trials too small to
settle anything.

Naltrexone at 1–5 mg — a hundredth of the dose licensed for opioid dependence —
has a proposed mechanism that is not the licensed one: reducing glial
inflammatory response by modulating Toll-like receptor 4 signalling, plus
transient opioid-receptor blockade that upregulates endogenous opioid signalling
(`10.3390/medsci6040082`). It is used off-label for fibromyalgia, Crohn's
disease, multiple sclerosis and chronic pain, including by patients with records
in this register (`me-cfs`, `crohns`, `multiple-sclerosis`).

**The evidence is a two-decade run of trials that are each one size too small.**

- **Fibromyalgia**, randomised crossover, **n = 31** women: 28.8% versus 18.0%
  reduction in baseline pain (P = 0.016), response in 32% versus 11% (P = 0.05),
  tolerability equal to placebo (`10.1002/art.37734`). A positive signal at a
  sample size that cannot carry it.
- **Multiple sclerosis quality of life**, and **the two trials disagree.** One
  (n = 80 enrolled, 60 completed) found significant improvement on several mental
  health measures but states plainly that *"the high rate of subject dropout and
  data management errors substantially reduced the trial's statistical power"*
  (`10.1002/ana.22006`). The other (n = 96) found that pain, energy, emotional
  well-being, social, cognitive and sexual function, role limitation, health
  distress and overall quality of life *"did not show any meaningful
  statistically difference between the two groups"* (`10.1177/1352458510366857`).
- **Primary progressive MS**, n = 40, phase II pilot: primary endpoints were
  safety and tolerability, which it met (`10.1177/1352458508095828`).

The field's own reviews say what the state is. A 2018 review:
*"all of the low-dose features regarding naltrexone and naloxone have been only
recently and still scarcely scientifically evaluated."* A 2020 systematic review
concludes it *"should be further investigated in clinical practice"*
(`10.1007/s11916-020-00898-0`) — which, eighteen years in, is itself the finding.

**Why it will not resolve on its own.** Naltrexone is generic and the dose is a
fraction of a licensed tablet, so **nobody recovers the cost of finding out**, and
there is no commercial route by which the definitive trial ever gets funded.
Meanwhile compounding pharmacies and off-label prescribing meet real demand, so
the question stays open indefinitely while patients pay for it.

**The decisive experiment.** One indication — fibromyalgia, where the signal is
and where validated pain endpoints exist — powered on that endpoint at a few
hundred participants rather than thirty, parallel-group rather than crossover,
with the dose and formulation fixed. **At a generic drug cost this is single-digit
millions**, which makes it the best value per question closed on this list.

**Test 6 needs stating honestly.** A positive result licenses a cheap generic for
a condition with few good options, which is a real win and a commercially
worthless one — so the funder has to be a public or philanthropic body by
construction. A negative result would end a large off-label market, which is a
public good with no owner. **Both outcomes are valuable and neither is
bankable**, which is precisely why it is still open.

---

## Calibration: branches that are already complete

A tech tree is only legible if the finished branches are drawn. These are
recorded because **they are the reason the open branches are worth betting on** —
each of these was once exactly as speculative as the items above.

| branch | outcome | where the register holds it |
| --- | --- | --- |
| **Diagnostic ultrasound** | **complete, positive** — the cheap lever in dozens of records | `abdominal-aortic-aneurysm` ("a five-minute ultrasound"), `cirrhosis`, `clubfoot`, `benign-prostatic-hyperplasia` |
| **Ultrasound as a surgical tool** — phacoemulsification | **complete, positive** — curative | `cataract` |
| **MRI-guided focused ultrasound lesioning** | **complete, positive** — incisionless, no implanted hardware, symptomatic, access-limited | `parkinsons` |
| **Measles vaccine causes autism** | **complete, refuted** — the register's only `refuted` blocker | `measles` |
| **Exenatide / GLP-1 for Parkinson's** | **complete, negative** — phase 3 read out negative after a promising phase 2 | `parkinsons`, as one sentence of prose |

**Three branches of ultrasound are finished and positive.** That is the honest
case for item B and the honest warning about item B's price: the finished branches
were all *ablation and imaging* — depositing or detecting energy — and the open
branch is *modulation*, which is a different physics problem with a much harder
endpoint.

**The last row is the argument for this whole file.** A completed negative branch
is held as prose and nothing counts it.

---

## Considered and not included

**Low-dose naltrexone was in this section** when the file was first written,
because its literature pass had not finished. It finished, the evidence was
stronger than expected, and it is now item H. Recorded because the promotion is
the process working.

- **Hyperbaric oxygen.** Too diffuse. Several indications are complete and
  positive (decompression illness, carbon monoxide poisoning, some wounds) and
  the open tail is a dozen unrelated questions, not one bet. Would need splitting
  per indication before it could be scored.
- **Deep brain stimulation for depression.** Already partly resolved in the
  negative by the BROADEN futility finding, then re-opened on better targeting.
  Fails test 2: resolving it now is a registrational programme.
- **Faecal microbiota transplant beyond *C. difficile*.** Complete and positive
  for recurrent *C. difficile*; the rest is a fifteen-year sprawl of small trials
  across unrelated indications. Same splitting problem as hyperbaric oxygen.

**And the general anti-criterion.** A thing that is merely promising and
underfunded is not on this list. That is the ordinary bet, and it is a good bet,
and it is a different one. **The entries here earn their place by being
resolvable, not by being likely.**

---

## What it would take to wire this in

Three things, in increasing order of cost, none of them done:

1. **A derived view**: `candidate-untested` blockers sorted by `scale`, which is
   the board and is computable from what is already stored. A `check.py
   --markdown` section, roughly fifteen lines.
2. **A `gaps.md` item** for the missing tombstone — the register can say
   *untried* and *impossible* and has no way to say *closed* — with the 825-to-1
   `standing` count and the exenatide sentence in `parkinsons.yaml` as the two
   pieces of evidence.
3. **A schema proposal**, which is the register owner's call and is not made
   here: either a fifth `standing` value meaning *this avenue was pushed and
   failed*, or — probably better, because it is a different kind of fact — a
   `closed` list per record holding what was tried, at what scale, and the
   citation that ended it. The second shape has the advantage that it survives
   the blocker being deleted, which is what currently loses the information.
