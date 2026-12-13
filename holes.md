# Open questions — the register's own, extracted

> **Generated. Do not edit.** `python3 check.py --holes > holes.md`
> The holes live in `entities/*.yaml`; this file is a view of them.

**1252 entries across 208 of 208 records.**

Each one was written while rating a specific disease, by somebody who
had just declined to fill that field with a plausible guess. So every
entry arrives attached to a consequence — not *this is unknown and
interesting*, but *this is unknown and it is why that axis reads the way
it does*. That attachment is the thing a general list of unsolved
problems in biology does not have.

Two warnings about reading the counts. **A long list is a sign of
attention, not of a bad record** — it means somebody looked. And a short
one may mean the record is solid or may mean nobody has pressed it yet,
and this view cannot tell you which.

## Where the ignorance sits

| record | id | capability | holes |
|---|---|---|---|
| [age-related macular degeneration](#macular-degeneration) | `FND-D-0186` | managed | 12 |
| [migraine with aura](#migraine-with-aura) | `FND-D-0185` | managed | 10 |
| [Patau syndrome](#patau-syndrome) | `FND-D-0169` | unsolved | 10 |
| [Peripheral nerve injury](#peripheral-nerve-injury) | `FND-D-0170` | partial | 10 |
| [Usher syndrome](#usher-syndrome) | `FND-D-0168` | unsolved | 10 |
| [Anxiety disorders](#anxiety-disorders) | `FND-D-0174` | managed | 9 |
| [Dental caries](#dental-caries) | `FND-D-0173` | managed | 9 |
| [familial hypercholesterolaemia](#familial-hypercholesterolaemia) | `FND-D-0146` | managed | 9 |
| [glioblastoma](#glioblastoma) | `FND-D-0105` | partial | 9 |
| [Kleine-Levin syndrome](#kleine-levin-syndrome) | `FND-D-0184` | unsolved | 9 |
| [Parkinson's disease](#parkinsons) | `FND-D-0087` | unsolved | 9 |
| [Periodontitis](#periodontitis) | `FND-D-0172` | managed | 9 |
| [Road traffic injuries](#road-injuries) | `FND-D-0175` | curable | 9 |
| [strongyloidiasis](#strongyloidiasis) | `FND-D-0167` | curable | 9 |
| [testicular cancer](#testicular-cancer) | `FND-D-0182` | curable | 9 |
| [tuberculosis](#tuberculosis) | `FND-D-0023` | curable | 9 |
| [acute bronchitis](#acute-bronchitis) | `FND-D-0113` | unsolved | 8 |
| [colorectal cancer](#colorectal-cancer) | `FND-D-0052` | curable | 8 |
| [Epstein-Barr virus infection](#ebv-infection) | `FND-D-0149` | unsolved | 8 |
| [Ewing sarcoma](#ewing-sarcoma) | `FND-D-0177` | curable | 8 |

## By record

### abdominal aortic aneurysm

`abdominal-aortic-aneurysm` · `FND-D-0157` · curable · 5 holes

- > **SPLITTING THE ENTITY MADE A `sourceable` FIELD UNSOURCEABLE, AND THE SOURCING MODEL CANNOT SEE THAT.** `SCHEMA.md` assigns the sourcing tier from the FIELD PATH: everything under `burden.*` is `sourceable`, meaning *a citation settles it*. That is true of the entity GBD publishes — *aortic aneurysm*, thoracic and abdominal together, 172,427 deaths in 2019 — and false of both records that now exist, because no published figure splits them. **The tier is a property of how the entity is carved, not of the field name**, and the carving is this register's own decision. The 2/3-1/3 split used here and in `thoracic-aortic-aneurysm` is `reasoning` and the two records sum to the GBD total by construction. gaps.md #255.
- > **The derived `overtreatment risk` flag does not fire on this record and the overtreatment is demonstrated by randomised trial.** The flag needs `prognostic: none`; diameter is a genuinely informative marker, so the honest rating is `partial`. What causes the overtreatment is the base rate, not the marker's quality. The rating is left honest and the gap is written up rather than the rating being bent to make the flag fire. gaps.md #254.
- > **The strata fractions are the softest numbers here.** Nobody publishes a lifetime disposition table for all prevalent aneurysms — what share reach the threshold, what share rupture first, what share die of something else with the aneurysm still in place. The screening cohorts could answer it and report it by screen interval rather than by lifetime outcome. If the surveillance stratum is really three quarters rather than 62%, the record's central claim — that most patients get measurement and no treatment — gets stronger, not weaker.
- > **A demonstrated, randomised, population-scale programme contributes nothing to this record's verdict.** MASS cut AAA deaths 42%; the UK and Sweden run national programmes; the record reads `prevention: risk-reduction` and the derived capability is unaffected. Two countries with and without screening produce the same record. This is **gaps.md #253's fourth instance** and the first where the upstream programme is clinical and its actor IS a health system — so #253's second half, *"the actor is a food regulator who will never read a disease register"*, does not apply here. The exclusion is purely the schema's.
- > **`ylds` absent.** An intact aneurysm causes no disability at all and the disability it does cause — after a ruptured repair — is counted under renal failure, stoma and critical illness. The field is left off rather than given a number, as in `sarcopenia`.

### acute bronchitis

`acute-bronchitis` · `FND-D-0113` · unsolved · 8 holes

- > **`capability: unsolved` for an illness everyone recovers from is the schema's error, not the record's**, and it is left standing on purpose. The intervention ladder describes what treatment achieves and has no rung for *resolves on its own* — gaps.md #225, third bullet, forced by `coccidioidomycosis` and now arriving in its purest form. **This record should be the one that fixes it.**
- > **The toll is per-patient and the harm is per-population**, so no derived flag fires. `harm_without_benefit` needs a non-clean toll; `minor` is the honest rating for one patient taking one unnecessary course. **`minor` × three hundred million episodes is among the largest avoidable harms in the corpus** and the schema cannot multiply. Inflating the severity to make the flag fire would be fitting the instrument to the answer.
- > **Most of the harm lands on people who are not the patient.** Resistance selected by an unnecessary course is paid by whoever is infected by the resistant organism later. gaps.md #51 logged this externality for tuberculosis and visceral leishmaniasis, where the residue *was* the transmission reservoir; here the externality is not the disease at all but the treatment. **The register still has no field for a harm to third parties.**
- > **There is no blocker kind for a clinician knowingly doing the wrong thing.** `adherence` is used throughout the corpus for patients — taking the tablet, accepting the test. The blocker here is prescriber behaviour under time pressure, diagnostic uncertainty and patient expectation, and it is filed as `policy` because nothing fits better.
- > MONDO has `bronchitis` and `chronic bronchitis` and **`acute bronchitis, non-human animal`** — and no human acute term, so this record points at the parent. gaps.md #227 found three such holes in mycology and framed it as a mycology problem; **this is a common cold with a stethoscope, and it has the same hole.**
- The prescribing-rate figures are recalled from repeated US and European audits and vary substantially by country, setting and decade. The direction and the persistence are far better established than any particular number.
- > The boundary with pneumonia, COPD exacerbation, asthma and pertussis is genuinely fuzzy, and some of what is coded here is one of those. **A record defined by the absence of findings on a test nobody performs** — a chest radiograph — is a soft entity, and this one is softer than most.
- Written from model recall. The viral aetiology, the meta-analytic effect size, the purulence misunderstanding and the persistence of prescribing are the parts most likely right; every number is the part most likely wrong.

### acute myeloid leukaemia

`acute-myeloid-leukaemia` · `FND-D-0147` · partial · 6 holes

- The four strata and their fractions are reasoned, not measured. Real practice divides on fitness rather than on age, and fitness is assessed clinically with no agreed instrument, so the 0.28 / 0.30 / 0.35 split is a reconstruction from the age distribution and should be read as such.
- The age-band survival figures quoted in the header (55 / 42 / 19 / 2 percent) come from a Netherlands Cancer Registry series, not from SEER, and mix relative with overall survival across sources. The direction and the size of the cliff are solid; the individual numbers are not interchangeable.
- `access` at 0.30 is derived from the global deaths-to-cases ratio against best-care efficacy. That arithmetic assumes the GBD death and incidence estimates are consistent with each other, which for a disease diagnosed only where haematology exists is exactly the assumption most likely to be wrong — undercounted incidence in low-income settings would inflate the apparent ratio and make access look worse than it is.
- Whether the 2017–2020 approvals have moved population survival at all is not yet visible: SEER 2016–2022 straddles their introduction, and the record cannot presently distinguish a drug effect from better supportive care.
- The rate at which clonal haematopoiesis progresses to AML, and what if anything modifies it, is poorly quantified — which is why `prevention` is `none` rather than `risk-reduction`.
- Paediatric AML is a materially different disease with better outcomes and is folded into this record without a stratum, in the way `childhood-all` is held separately from adult ALL. That asymmetry is a known inconsistency.

### AL amyloidosis

`al-amyloidosis` · `FND-D-0163` · partial · 7 holes

- > **`intervention` is the rating call of this record.** Drafted `disease-modifying`. The case for `suppressive`: in a patient reaching haematologic complete response the disease is arrested, not slowed, and many stop treatment entirely — which is closer to a treated lymphoma than to a disease being held down. The case against, and the reason it is drafted as it is: median survival in modern referral cohorts is under seven years, relapse is common, and the field's own reviews still describe AL as incurable. **Jeremy's call.**
- > **`mechanism: established` versus `partial` is the second rating call.** The causal chain is complete and has survived removal of the cause. Organ tropism — why the heart in one patient and the kidney in another — is partly explained by light-chain germline gene usage and not fully. On the `lupus` precedent, an unexplained organ distribution was enough for `partial`; here the difference is that the chain from cause to phenotype is demonstrated and the tropism is a refinement of *which* phenotype. Stated so it can be argued with.
- > **The stage distribution at diagnosis is reasoned, not measured, and three numbers depend on it** — the three `strata` fractions and `window.caught_in_time`. Daratumumab-era cohorts report 26% and 32% stage IIIb among newly diagnosed patients, but those are treatment-cohort denominators from referral centres, not a population at diagnosis. A population-based stage distribution would settle four fields at once and is the cheapest sourcing win in this record.
- > `survival.untreated` is reconstructed from a pre-modern-therapy cardiac cohort and marked in the field. **No untreated cohort exists for this disease and none will**, which makes the register's most interesting half permanently unsourceable here.
- > **MISTYPING IS A SAFETY PROBLEM AND THE SCHEMA HAS NOWHERE TO PUT IT.** AL and ATTR look alike on imaging and are treated completely differently, and the distinction requires mass spectrometry on the deposit or a careful combination of free-light-chain testing, genotyping and scintigraphy. Treating AL as ATTR means the clone is never touched. The register can record `diagnostic: objective`, and cannot record *the objective test distinguishes this entity from the one in the next record and is often not done*. **Proposed as a gaps.md entry rather than written to one.**
- > `deaths` is absent rather than estimated. See `burden.note`.
- > **The Mondo term is the parent and includes localized AL, which this record excludes** (MONDO:0019438 against the narrower MONDO:0017816 `primary systemic amyloidosis`). Flagged rather than resolved, because the register's rule is that a wrong identifier is worse than a debatable one and the decision is the owner's.

### alpha-gal syndrome

`alpha-gal-syndrome` · `FND-D-0205` · managed · 7 holes

- > **`intervention: suppressive` MAY UNDERSTATE IT, AND THE WANING SENSITISATION IS THE REASON.** If alpha-gal IgE reliably declines when bites stop, and tolerance reliably returns, the rung is `curative` — a finite intervention ending the disease. **How reliable, how long, and in what fraction of patients was not sourced here**, and it is the most valuable missing number in the file, because it decides a rung and therefore the quadrant.
- > **THE SEROPREVALENCE FIGURE WAS NOT RETRIEVED** from the blood-donor survey across ten states (`10.15585/mmwr.mm7525a1`), only its framing. **The ratio of sensitised to symptomatic is the number this whole record turns on** — it determines how wrong the 450,000 estimate is and why screening is dominated — and this record quotes the estimate without it.
- > **WHETHER FATAL CASES ARE ALPHA-GAL OR COMORBID MAST CELL DISEASE IS DISPUTED IN PRINT AND THE EXCHANGE WAS NOT READ.** `10.1016/j.jaip.2026.01.019` is a reply to the argument; neither side's reasoning was retrieved. **The dispute runs between this record and `mcas`**, and the post-mortem tryptase ambiguity described in the witness is this record's own reading, not either party's argument.
- > **MEDICAL PRODUCTS CONTAINING ALPHA-GAL ARE A HAZARD WITH NO FIELD.** Cetuximab, gelatin-containing products, heparin and bovine or porcine bioprosthetic valves. **A patient could avoid red meat scrupulously and be anaphylactic on the operating table**, and nothing in this schema connects a dietary allergy to an implant or an infusion. `rheumatic-heart-disease` and the valve-replacement pathway are the records this should link to and there is no mechanism to link them.
- > **THE ONLY RELIABLE PREVENTIVE ACT IS NOT BEING BITTEN, AND IT IS THE SAME UNDELIVERED LEVER AS `lyme-disease`'s.** Two records now share it and neither cites an obstacle for it, because it is not a knowledge problem — it is that nobody owns tick-bite prevention.
- > **NO `strata`, AND SEVERITY IS THE SPLIT THAT MATTERS.** Patients whose reactions are urticarial and patients who have had anaphylaxis are different records in every practical sense, and the cofactor effect — alcohol, exercise, NSAIDs — means the same patient is two strata on different evenings. No fractions were located.
- > **GEOGRAPHY IS BAKED INTO THE BURDEN AND NOT INTO THE RECORD.** AGS tracks *Amblyomma americanum*; other tick species elsewhere are implicated and the non-US picture was not examined. A national US estimate stands in for a global record, which is the same flaw `lyme-disease` carries.

### amyotrophic lateral sclerosis

`als` · `FND-D-0104` · partial · 6 holes

- > **`survival: a chance` puts this record beside `pancreatic-cancer` and they are not comparable** — 13% of pancreatic patients are *cured* and 20% of ALS patients are *still alive*. The axis cannot distinguish cure from delay (gaps.md #216), and this record is what showed it.
- > **No `residue` block, because nobody survives to have one.** The permanent damage in ALS is the disease still doing it, which is `copd`'s shape (gaps.md #97) — but here it terminates rather than accumulating, and the schema has no way to express that either.
- > **`toll: minor` is accurate and reads as good news.** Almost nothing is done to these patients by medicine; everything is done by the disease. The register's permanent-price machinery is built for treatment and is nearly silent on the record where the price is highest.
- > **`ongoing: high` is carried overwhelmingly by unpaid family care**, and no field holds that. It is the largest cost in this record by any measure and it appears in no derived figure.
- > **The tracheostomy decision has no home.** It extends life by years in a failing body, is chosen by a small minority in most countries and a much larger one in Japan, and is a choice about how to die rather than a treatment or a toll. gaps.md #140's shape, one step further.
- > Every scalar is `recall` or `reasoning`. Population-based ALS registers exist in several countries and none is cited; the survival figures in particular are `sourceable` and belong in the sourcing pass.

### Alzheimer's disease

`alzheimers` · `FND-D-0078` · partial · 6 holes

- > **`efficacy: 0.25` is a fabricated fraction.** These drugs slow decline in everybody by a little; there is no responder subgroup and therefore no fraction of patients for whom it "works". The number is a placeholder for a quantity the schema cannot express (gaps.md #168).
- > **`contested: true` names a live and specific dispute**: the 2024 Alzheimer's Association criteria define the disease biologically, so an asymptomatic amyloid-positive person has it; the International Working Group published a dissent arguing the label requires clinical impairment. The parties are named and the disagreement is about **where the entity's edge is**, which is exactly what the flag means. Whether the anti-amyloid benefit is clinically meaningful is a second and separate dispute the same boolean is also carrying.
- > **Mixed pathology means this record's boundary is wrong in the age group that matters.** Most demented people over eighty have Alzheimer's changes plus vascular disease plus something else, and the register holds none of the others.
- > The strata fractions describe *diagnosed* patients in systems that diagnose, and a large majority of the world's dementia is never diagnosed at all — so the denominator excludes most of the disease.
- > `access: 0.08` describes anti-amyloid therapy. Cholinesterase inhibitors are cheap generics available almost everywhere, and because they are `symptomatic` they do not set the rung — so the record derives `undelivered` while most patients do receive *a* treatment. That is the axes working as designed and it reads wrongly at a glance.
- > Everything is `recall` or `reasoning`, in a field with two large recent randomised trials whose numbers are public and are not cited here.

### infection with multidrug-resistant bacteria

`amr-infection` · `FND-D-0014` · curable · 3 holes

- The entity must be split. "Effective agent exists" and "nothing exists" are different diseases sharing a name, and averaging them produces a rating (`curative`, efficacy 0.75) that describes no actual patient.
- Whether phage therapy works, in whom, is genuinely open — and the register should record that the usual explanation for the uncertainty is not the correct one.
- Attributable-versus-associated mortality differs roughly fourfold and the two are frequently quoted interchangeably; any burden-weighted use must pick one and say which.

### anaemia

`anaemia` · `FND-D-0098` · curable · 6 holes

- > **This record double-counts most of the corpus and there is no way to say so.** Its causes include `sickle-cell`, `malaria`, `soil-transmitted-helminths`, `schistosomiasis`, `chronic-kidney-disease`, `colorectal-cancer`, `h-pylori-ulcer`, `tuberculosis` and `hiv` — all already rated separately. gaps.md #39's fourth and most extreme record.
- > **The threshold that defines the disease may have been derived from a population that had the disease** (gaps.md #206), it was revised in 2024, and the register stores a prevalence of 1.92 billion computed against it.
- > **The largest intervention reaches a population containing no patients** (gaps.md #207). Fortification has no diagnosis, no prescription and no encounter, and `access` is a fraction of patients.
- > **`deaths: 0` is a third distinct kind of zero** — not literal, not an attribution artefact, but **multiplicative**. Anaemia makes other records' events lethal, and the deaths are correctly filed elsewhere.
- > **A cheap tablet that prevents disability in one setting killed children in another** (gaps.md #157), and no field can hold a conditional whose condition is another record in the register.
- > **Most of this record's importance rests on association rather than trial evidence**, and the `knowledge` blocker says so deliberately, so that the largest prevalence figure in the corpus does not become an argument by assertion.

### anal cancer

`anal-cancer` · `FND-D-0123` · curable · 5 holes

- > `MONDO:0000405` is *anal canal cancer* and this record also covers anal margin tumours, which the ontology holds separately. The distinction matters clinically — margin lesions are managed more like skin cancer — and the record does not carry it as strata.
- The incidence and mortality figures are global estimates over a cancer whose rate varies by more than an order of magnitude between risk groups, so the single figure describes nobody in particular.
- > **ANCHOR was conducted in people with HIV** and whether its result transfers to other high-risk groups — men who have sex with men without HIV, women with prior cervical neoplasia, transplant recipients — is assumed rather than shown.
- The de-escalation question that dominates HPV-positive oropharyngeal cancer has barely been asked here, despite the same favourable biology and a permanent toll worth reducing.
- Written from model recall. ANCHOR, the Nigro protocol and the risk concentration in HIV are the parts most likely right; every number is the part most likely wrong.

### ANCA-associated vasculitis

`anca-associated-vasculitis` · `FND-D-0190` · managed · 6 holes

- > **PR3 HAS NO TRANSFER MODEL AND MPO DOES.** Half the disease by serology rests on causal evidence a grade weaker than the other half, and it is the half that relapses. This is the named hole behind `mechanism: partial`.
- > **THE PIVOTAL TRIAL FOR THE ONE MECHANISM-DESIGNED ORAL DRUG IS RETRACTED.** Recorded in full in the `intervention` witness. The register's position is that non-inferiority and the glucocorticoid reduction survive and the week-52 superiority does not, and that the source for the readjudication is a preprint. **Any future record or chart citing avacopan for superiority at week 52 is citing a retracted paper for a claim its own readjudication does not support.**
- > **THE RETRACTION NOTICE'S STATED REASONS WERE NOT READ HERE**, only the fact of the retraction and the readjudication's own summary. The KDIGO response was not read. Both are named so the gap is visible.
- > **THREE DISEASES IN ONE RECORD, AND EGPA FITS WORST.** EGPA has eosinophilia, asthma and a much lower ANCA-positive fraction, and is increasingly treated as an eosinophilic disease with IL-5 blockade rather than as an ANCA disease. It is in here because the incidence source counts it here, and that is a reason of convenience.
- > **NO `strata`, AND THIS RECORD WANTS THEM MORE THAN MOST.** Capability differs by serology (PR3 versus MPO relapse risk and drug choice) and by renal function at presentation — the 19.4% needing dialysis on day one are a different disease from the rest in every way the axes measure. The fractions exist in the incidence source as rates rather than as fraction-of-diagnoses, and the per-stratum efficacy figures were not located.
- > **NO `deaths` AND NO `survival`, SO THE RECORD IS INVISIBLE TO EVERY WEIGHTED VIEW** — and in this case the absent number is the most dramatic one in the file, because the disease went from uniformly fatal to a few percent at one year. The register can narrate that in prose and cannot rank on it.

### anti-NMDA receptor encephalitis

`anti-nmda-receptor-encephalitis` · `FND-D-0159` · curable · 5 holes

- > **THE RECORD HAS NO `survival` BLOCK AND THAT IS A DELIBERATE REFUSAL.** Mortality here is roughly one in twenty and is not the question; what this disease takes is cognition and character. The register's one comparable axis measures whether you are alive at a horizon, so it is silent about the outcome that matters, and a `survival` block would have made the record look better than it is. This is #216's neighbourhood from a new direction: not *cure versus delay*, but **alive, cured, and not who they were.**
- > **THE PRIMARY ENDPOINT IS A WALKING SCALE.** `efficacy: 0.79` is mRS 0-2 at 24 months, and the modified Rankin Scale was built for stroke: it grades physical dependence. mRS 2 is "unable to carry out all previous activities, able to look after own affairs without assistance" — which is compatible with having lost the executive function, the memory and the personality that the illness actually attacked. **The number is honestly transcribed and it is measuring the wrong thing**, and the register has no way to say that about a sourced value. See the `tooling` blocker.
- > **The burden figures are the weakest in the record and the direction of error is known.** The count is bounded by who sends a CSF assay, which is bounded by who has heard of it. The California Encephalitis Project found it more than four times commoner than HSV-1 in people under thirty *while looking for viruses*. `burden-unknown` is tagged for a case that inverts its usual one: a disease under-counted inside wealthy health systems rather than outside them.
- > **The people who had this before 2007 are in no denominator anywhere.** They were diagnosed with schizophrenia, catatonia, encephalitis lethargica or drug-induced psychosis, and the ones who survived are in long-stay care with a psychiatric label. Nothing in this register can hold *"the historical misattribution of a now-mechanistic disease to a syndromic one"*, and it is the fact this record most wants to state. gaps.md #256.
- > **Why recovery is slow is unexplained, and it is the most clinically valuable open question here.** Receptor internalisation reverses in days once antibody is withdrawn in culture. Patients take one to two years and frequently plateau short of baseline. Either something else is being damaged, or the antibody persists in a compartment the serum does not report, or the synapse does not rebuild the way the receptor does. Nobody knows, and the answer would change how long immunotherapy is continued.

### Anxiety disorders

`anxiety-disorders` · `FND-D-0174` · managed · 9 holes

- > **THE PREVALENCE FIGURE IS MY ARITHMETIC, NOT THE PAPER'S.** The quote gives a rate of 4802.4 per 100,000; the 3.75e8 is that rate times a world population of roughly 7.8 billion. The source does not print a global count, so the value is one multiplication away from the evidence and is labelled that way in `units`. GBD 2021 and 2023 figures exist, are higher, and were not obtained with a verbatim global quote.
- > **`intervention: suppressive` IS THE CALL TO ARGUE ABOUT, AND IT PUTS THIS RECORD ABOVE `depression`.** The justification is 23.8% relapse after completed CBT; the counter-evidence is 48% still symptomatic at two to fourteen years and no demonstrated durability advantage over drugs. **If the rating is wrong, this record should read `symptomatic` and the register's four psychiatric entries would then be identical on the ladder except `bipolar` and `schizophrenia`** — which is itself a finding worth having either way.
- > **THE RECORD DERIVES `restored` AND IT IS THE FIRST PSYCHIATRIC RECORD TO DO SO.** That follows from rating both `toll` and `residue` as `minor`, which `TERMS` maps to `clean`. It is defensible — nothing is structurally lost — and it conceals the thing named in `residue.what`: burden peaks at ages 10-14, and fifteen years of adolescent and early-adult avoidance shapes a life permanently even when the fear remits. **The alternative rating would have been a `major` permanent residue with no evidence behind it.** This is the derivation to check first.
- > **NO STRATA, AND THE DISORDERS INSIDE THIS RECORD ARE FURTHER APART THAN THE STRATA OF ANY RECORD WRITTEN THIS WEEK.** Specific phobia is close to curable with brief exposure; generalised anxiety disorder is chronic, partially responsive and relapsing; panic disorder sits between them; social anxiety disorder has the earliest onset and the longest untreated duration. **One `efficacy` figure and one ladder rung cover all of them.** Nothing to hand gives defensible fractions of the total by subtype, so the block is absent rather than invented.
- > **NO `window`, DELIBERATELY, AND IT MAY BE WRONG.** Onset is early, burden peaks in early adolescence, and relapse after CBT is lower in youth — which together suggest capability genuinely changes with timing. **The record has no `window` block because `caught_in_time` would have been a pure guess**, and the schema says a window should be *"genuinely absent where it is not"* rather than present with an invented number. If early-intervention evidence firms up, this is the first thing to add.
- > **`deaths: 0.0` IS WRONG IN A WAY THE SCHEMA FORCES.** Anxiety disorders raise suicide risk; suicide is coded to self-harm, which the register does not hold. So the figure is correct as attribution and false as contribution. **Fifth record in a week limited by burden accounting** — after the gene-editing pass, `eosinophilic-oesophagitis`, `periodontitis` and `dental-caries`. The gaps.md entry is overdue.
- > **THE ONE REAL MECHANISM IN THIS RECORD IS PSYCHOLOGICAL AND THE SCHEMA CANNOT SCORE IT.** Avoidance maintains fear by preventing extinction; that claim predicted exposure therapy and exposure therapy works. **It is the only place in the register where a successful treatment was derived from a mechanism rather than found empirically and explained afterwards** — and because `mechanism` is implicitly molecular, it contributes nothing to the rating, which stays `correlates`. Either the axis means molecular mechanism and should say so, or this record is underrated.
- > **NO OBSTACLE TAGS, CONSISTENT WITH THE LAST TWO RECORDS AND NOT BECAUSE NONE FIT.** `who-progresses` (FND-O-0001) fits the chronicity question exactly. `unexplained-illness` (FND-O-0004) does not, because this is a named entity with criteria. Tagging is a rating decision and three records in a row have now been left untagged for that reason, which is starting to look like a backlog rather than restraint.
- > **NO MONDO IDENTIFIER.** Left `unresolved`. The choice is consequential here: there are separate terms for each disorder and for the family, and DSM-5 moved PTSD and OCD *out* of the anxiety disorders while the cited treatment-gap survey used DSM-IV, **which included PTSD**. The access figure therefore covers a slightly wider set than the record does.

### asthma

`asthma` · `FND-D-0097` · managed · 6 holes

- > **`access: 0.35` is one number for a regimen with two parts that are not substitutes** (gaps.md #204). The reliever reaches most of the world and the preventer does not, and reliever-alone is associated with death — so this record's access figure is not just imprecise, it has the wrong sign on the part it is mostly measuring.
- > **A large fraction of childhood asthma remits and no field records it** (gaps.md #205). `intervention: suppressive` describes a lifelong treatment for a disease many patients will stop having, and the register cannot tell a treated remission from a natural one.
- > **The deaths are in the mild stratum**, which means the record's own severity grading does not identify the people at risk of its worst outcome. `prognostic: partial` is generous.
- > **`mechanism: partial` and `intervention: suppressive` against `copd`'s `established` and `symptomatic`** — the two records invert, in the direction gaps.md #193 and #198 keep finding, and nothing in the schema connects a contrast that was the explicit reason this record was queued.
- > **The treatment has a cost that lands on people who do not have the disease** — pressurised inhalers use propellants with a high global warming potential, and inhalers are a measurable fraction of some health systems' carbon footprint. gaps.md #78 said externalities have a sign; this one has an address outside medicine entirely, and `scale` is denominated in money.
- > Every scalar is `recall` or `reasoning`. The mortality figure in particular is quotable-looking and unverified, and national asthma death reviews — which are the best evidence for the "mostly preventable" claim this record leans on — are not cited.

### atrial fibrillation

`atrial-fibrillation` · `FND-D-0083` · managed · 6 holes

- > **No `residue` block, and the reason is that this record's residue is in another record.** What AF leaves behind is a stroke, and the disability that follows belongs to `stroke`. The register has no way to say that an entity's permanent damage is filed elsewhere (gaps.md #160).
- > **`deaths: 3.4e5` is close to meaningless in isolation** and the record says so in `burden.note`. The deaths AF causes are certified as strokes and as heart failure.
- > **The `permanent` stratum is defined by a clinical decision rather than by physiology** — it means nobody is going to attempt rhythm control any more. It is the only stratum in the register named after an intention, and its boundary with `persistent` moves as ablation improves.
- > `access: 0.45` describes anticoagulation and conceals that the shortfall is mostly prescriber behaviour rather than availability — a distinction the axis cannot make.
- > **The subclinical AF question is unresolved and this record takes a position by omission.** Device-detected atrial fibrillation of short duration is treated here as the same entity as clinical AF, and the trial evidence suggests anticoagulating it is close to net-neutral. If it is a different entity, the prevalence figure above is wrong and rising.
- > Every scalar is `recall` or `reasoning`, in a field with unusually large and well-reported randomised trials.

### bacterial meningitis

`bacterial-meningitis` · `FND-D-0129` · curable · 6 holes

- > **The strata fractions describe a world that vaccination is actively changing**, and they differ by an order of magnitude between a country with universal Hib and pneumococcal conjugate vaccination and one without. A single global split describes neither.
- > Meningococcal **septicaemia** without meningitis is folded into this record and is arguably a different disease — the deaths are faster, the mechanism is shock rather than central nervous system inflammation, and the residue is limb loss rather than deafness. Mondo holds `meningococcemia` separately.
- > **Tuberculous meningitis is excluded** and belongs with `tuberculosis`, where treatment, duration and outcomes are entirely different. Cryptococcal meningitis has its own record.
- > `caught_in_time: 0.55` is the least evidenced number here. **Time-to-antibiotic distributions are measured in individual health systems and not globally**, and the figure is reasoned from the shape of those studies rather than from a denominator anybody has.
- > The dexamethasone divergence — benefit in high-income trials, none in low-income, HIV-prevalent populations — is real, repeatedly replicated and **unexplained**. The record states it rather than resolving it, and it is a caution about assuming trial results transfer.
- Written from model recall. The Hib and MenAfriVac results, the serogroup B self-antigen problem and hearing loss as the commonest sequela are the parts most likely right; every number is the part most likely wrong.

### Bell's palsy

`bells-palsy` · `FND-D-0199` · curable · 5 holes

- > **NO `strata`, AND THE RECORD SHOULD PROBABLY HAVE THEM.** Degree of weakness at presentation is the main prognostic split — complete paralysis recovers materially worse than partial — and it is exactly the kind of division `strata` exists for. **The fractions were not located**, and a stratum with invented fractions is worse than none, so the field is absent and this entry stands in its place. `residual: true` without `strata` also puts this record into `test_check.py`'s tripwire list, which is where it belongs: the tripwire's purpose is to make the omission a decision rather than an oversight.
- > **`access: 0.4` AND `caught_in_time: 0.45` ARE REASONED AND NEARLY THE SAME NUMBER.** For most records those are independent; here the drug is cheap and everywhere, so both are mostly asking whether the patient arrived inside 72 hours. A sourced figure for the proportion treated within the window — from any national dataset — would improve both at once and is the single most valuable addition to this file.
- > **THE INCIDENCE FIGURE IS `src: recall` AND THE RANGE IN THE LITERATURE IS WIDE.** For a diagnosis of exclusion, incidence depends on how rigorously secondary causes were excluded before the label was applied, so series are not straightforwardly comparable. It is the weakest sourced claim here.
- > **NERVE REPAIR IS THE COMMONALITY THIS RECORD MAKES VISIBLE, AND IT IS BIGGER THAN THIS RECORD.** Thirty-seven records in the corpus turn on nerve damage or its repair, and they are spread across every capability tier: as **the disease** (`als`, `parkinsons`, `multiple-sclerosis`, `peripheral-nerve-injury`, `prion-disease`, `multiple-system-atrophy`), as **the permanent toll of curing something else** (`nasopharyngeal-carcinoma`, `pleomorphic-adenoma`, `colorectal-cancer`, `pancreatic-cancer`, `lung-cancer`, `soft-tissue-sarcoma`), and as **the residue a cure does not undo** (`leprosy`, `chagas`, `varicella-zoster`, and this record). The register's own verdict on the underlying problem is already filed: `peripheral-nerve-injury` is `mechanism: established`, `intervention: disease-modifying`, `efficacy: 0.45`, quadrant **known & modifiable** — meaning the biology is understood and nothing arrests it. **Nothing in the register regrows a nerve correctly**, and this record's synkinesis is the clearest statement of why that matters: repair does happen here, and it reaches the wrong muscles. **No field expresses a problem shared across thirty-seven records**, and this is the strongest case yet for one. It belongs in gaps.md rather than in this file.
- > **ACYCLOVIR IS STILL GIVEN AND THE TRIAL SAYS NOT TO.** The register has no way to record *a treatment in common use that the evidence does not support*. `low-back-pain` has the same problem from the harm side with opioids and imaging; here the drug is merely useless rather than harmful, which may be why nothing flags it.

### Benign prostatic hyperplasia

`benign-prostatic-hyperplasia` · `FND-D-0138` · curable · 6 holes

- > **THE PREVALENCE FIGURE IS A JUDGEMENT ABOUT WHERE A DISEASE STARTS, NOT A MEASUREMENT**, and it is the softest number in the record. Histological BPH is close to universal in old men; symptomatic obstruction is not. Everything downstream — how large this record looks, what `access` is a fraction of — moves with a threshold that was chosen rather than found. State it as reasoning and do not quote it.
- > **`diagnostic: complaint` MEANS TWO OPPOSITE THINGS IN THIS REGISTER AND THE SCHEMA CANNOT SEPARATE THEM.** In `me-cfs` and `low-back-pain` it records that no objective measure exists. Here it records that objective measures exist, are trivial to perform, and **do not correspond to the disease.** A field that means *nothing to measure* and *measuring the wrong thing* with one value is under-specified, and this is the second instance — the first being the same complaint in the endometriosis record about a test that got less invasive. Candidate for `gaps.md`.
- > **THE TOLL IS RATED FOR AN OPERATION MOST MEN IN THE WORLD WILL NEVER RECEIVE.** Retrograde ejaculation in seventy percent is a fact about transurethral resection, and `access: 0.6` says a large minority never reach any procedure. The register weights `toll` by what the best available treatment costs, so a record's toll can describe a smaller population than its efficacy does, and nothing flags that.
- > **THE AGE AT WHICH THE PERMANENT PRICE IS PAID IS NOT RECORDED AND CHANGES ITS MEANING COMPLETELY.** Retrograde ejaculation at seventy-eight and at fifty-two are not the same event. `uterine-fibroids` records the same problem much more sharply — hysterectomy before and after a completed family — and the two records together are the argument that `toll.severity` needs a life-stage qualifier. Logged in both.
- > **THE CITATION OF `growth-control` IS NOT INDEPENDENT EVIDENCE FOR THAT OBSTACLE.** This record was written on the same day, by the same author, in direct response to that obstacle's holes naming BPH as a missing test case. The blocker below is a genuine reading of the disease and it is also exactly what somebody looking for confirmation would write. The obstacle's own holes now record this.
- > Written from model recall. The androgen mechanism, the natural experiments, the direction of the surgical outcomes and the existence of the detrusor decompensation problem are the parts most likely right; every fraction is the part most likely wrong.

### bipolar disorder

`bipolar` · `FND-D-0011` · managed · 3 holes

- The mechanism of the field's most effective drug. Solving this is the clearest example anywhere in the register of a question whose answer would move a rating from `correlates` to `established` without changing what a patient receives tomorrow.
- No biomarker, hence years of diagnostic delay during which the wrong treatment (antidepressant monotherapy) can precipitate mania.
- Why lithium responders are a subset, and who they are in advance, is unanswered and caps `efficacy` directly.

### bladder cancer

`bladder-cancer` · `FND-D-0062` · curable · 5 holes

- Every scalar is `src: recall` or `src: reasoning`. The strata fractions are approximate and the squamous fraction is far larger in schistosomiasis-endemic regions, which changes the whole record there.
- `efficacy: 0.60` counts decades of managed recurrence as durable control, which is defensible and generous, and is not comparable with any other record's figure.
- The sex disparity in diagnostic delay is well described and its size is debated; the direction is not.
- Upper tract urothelial carcinoma shares the biology and is excluded here, as is squamous bladder cancer's separate natural history beyond a mention.
- Trimodal bladder-preserving therapy is probably underused relative to its evidence, and the register records `access` to treatment without recording which treatment was offered — gaps.md #122 again.

### botulism

`botulism` · `FND-D-0154` · curable · 4 holes

- > **The global burden is a guess and the record says so in the units.** Case counts outside the United States, Europe, Japan and a few other systems are not collected, and the forms that dominate elsewhere — fermented aquatic foods in the far north, home preservation in central Asia and the Caucasus — are reported sporadically. The order of magnitude could be wrong by one.
- > **Nothing reverses established paralysis and nobody is seriously trying.** The light chain persists inside the terminal for weeks to months and continues to cleave its target; small-molecule inhibitors of the metalloprotease have been pursued largely as biodefence countermeasures and none has reached clinical use. **A drug that cleared or inhibited internalised light chain would convert months of intensive care into days**, and it is the single highest-value unmet need in this record.
- > `course` is not stated. Botulism is acute and self-limiting, but the recovery is measured in months, and the register's `acute | chronic` distinction has no value for an illness that is over in one sense and not in another for a year.
- > **The `efficacy` move of 1960 has no therapeutic behind it**, and the register has no way to attribute an improvement to supportive care, infrastructure or a machine. Noted in that entry and not resolved here.

### brain metastases

`brain-metastases` · `FND-D-0208` · partial · 5 holes

- > **THE REGISTER HAS NO GLOBAL INCIDENCE FIGURE FOR THIS CONDITION AND THE ONE IN `burden` IS UNITED STATES ONLY.** A global number would require applying per-primary brain-metastasis rates to global cancer incidence, which is arithmetic this record declines to do and present as a measurement. **The world figure is certainly many times the US one and no cited source for it was found**, which makes this the register's largest unquantified record by likely true burden.
- > **BOTH SURVIVAL FIGURES ARE `recall`.** The month-level comparisons in `survival.witness` were read from a search summary of US registry data and a Canadian population study, and **the specific papers were not opened**, so attaching a DOI to them would be a fabricated citation of the kind `check_src` exists to refuse. The incidence range is properly cited; the survival numbers are not, and should be before either is quoted.
- > **THE `deaths` OMISSION IS A SCHEMA PROBLEM, NOT A DATA GAP.** This condition kills and its deaths belong, by convention, to five other records. The register can express *a cause with no condition* (now seven times) and *a condition with no attributable mortality* only by leaving the field empty and explaining in prose. **A field for deaths-this-record-contributes-to, distinct from deaths-attributed-to, would hold it** — and would also serve `self-harm`, `falls` and `opioid-use-disorder`. Jeremy's call; this is the clearest instance so far.
- > **`prevention: prophylaxis` RESTS ON A CONTESTED INTERVENTION.** Prophylactic cranial irradiation genuinely reduces the incidence of brain metastases in small cell lung cancer, which is what the axis records. **Whether it improves survival once MRI surveillance is routine is disputed**, and a Japanese trial found no survival benefit under surveillance. The rating describes a demonstrated reduction in the event this record is about, and should not be read as a recommendation.
- > **NO OBSTACLE IS TAGGED FOR THE ORGANOTROPISM QUESTION AND ONE PROBABLY BELONGS.** *Why this organ, for this primary* is a mechanism question of the kind Engpass holds, it is upstream of any attempt at prevention, and it is not `who-progresses` — that obstacle is about which patients progress, not which organ receives. Left untagged deliberately: **minting an obstacle to give a record I have just written something to cite is the failure mode the tagging rule exists to prevent.**

### breast cancer

`breast-cancer` · `FND-D-0017` · curable · 4 holes

- Overdiagnosis estimates range from roughly a tenth to a third of screen-detected cancers and the methods disagree fundamentally. Any use of this record's window must carry the range, and the disagreement may be a `contested: true` case in disguise.
- DCIS probably deserves its own record. Much of it never progresses, it is treated as cancer, and it is the purest instance of the harm-without-benefit problem inside a screening programme.
- The stratum fractions are high-income screened-population figures. In most of the world the distribution is shifted heavily toward stage III and IV, which means the record as rated describes the minority of patients — a limitation the schema cannot currently express, since strata have one fraction each.
- Subtype (hormone-receptor-positive, HER2-positive, triple-negative) drives prognosis and treatment as strongly as stage does, and cuts across it. A second, orthogonal stratification axis is not supported.

### burn injury

`burns` · `FND-D-0151` · curable · 7 holes

- > **`kind` HAS NO VALUE FOR AN INJURY AND THIS RECORD IS FILED AS A `disease`.** The enum is `disease | syndrome | complaint`. A burn is none of the three: it is an event with a consequence, and the consequence is what the record describes. **This is the third forcing case gaps.md #159 said it was waiting for** — it named `road-injury`, `opioid-use-disorder` and a maternal record as the watch list, and the first injury to actually be written arrived before any of them. Filing it as `disease` is the least wrong option available and it is wrong.
- > **`prevalence` IS THE WRONG FIELD AND THE RIGHT ONE DOES NOT EXIST.** An injury has an incidence; what persists is the residue. The field here holds an annual incidence with the units saying so, and **there is nowhere to record the number this record is actually about: people alive now living with burn contractures and disfigurement.** GBD's answer — 13.0 million severe and 235 million mild — is a twenty-fold range created by a case definition, which is why the figure is not carried.
- > **`window` HOLDS ONE THING AND THIS RECORD HAS THREE**, at hours, days and months, with different interventions, different actors and different failure modes. `closes_on` is prose naming all three because the field cannot structure them, and `caught_in_time: 0.25` is a single number over three independent gates — so it is neither the product of them nor any one of them.
- > **`toll` AND `residue` ARE NOT CLEANLY SEPARABLE HERE AND THE SPLIT IS A CONVENTION.** Scar where the burn was is residue; scar where the surgeon harvested is toll. Both are permanent scar in the same patient from the same episode, and a reader summing the two incidence figures would be double-counting a person.
- > **THE SEX GRADIENT IS SOCIAL AND NO FIELD HOLDS IT.** About 84,600 of 163,000 deaths are female, and in the WHO South-East Asia Region females are about seventy percent — produced by who cooks over what, and by intentional burning. Every other female-weighted record here is female by anatomy. `strata` carries the intentional-burn row and cannot say that the row and the cooking row have the same cause upstream.
- > **`mechanism: established` IS TRUE AND BUYS NOTHING**, because the mechanism is thermodynamics and a cooking fire. The axis asks whether the disease process is understood, which for an injury is the wrong question — and there is no axis asking the question that matters, which is whether the *exposure* is controllable. For this record it emphatically is, by a legislator.
- > Every scalar is `reasoning`. Three quantities are cited — the WHO 2023 mortality figures with their regional and age breakdown, the GBD 2021 incidence and DALY figures, and the Malawi excision-timing mortality — and all were read on 2026-11-07 from the WHO fact sheet and from PubMed abstracts, **not from the GBD results tool or the full texts.** The two authorities on mortality disagree by about forty percent and the record states both.

### Buruli ulcer

`buruli-ulcer` · `FND-D-0033` · curable · 6 holes

- How Mycobacterium ulcerans reaches human beings. This is the central hole and it gates the entire prevention axis; see gaps.md #70.
- Why the Victorian focus is expanding while the West African burden falls. Two epidemiologies, possibly two transmission routes, one organism.
- What predicts progression from an early nodule to an extensive ulcer, which would let treatment be aimed at those who need it soonest.
- How much of the permanent disability is preventable by physiotherapy delivered alongside antibiotics. Believed to be a great deal, and thinly trialled.
- Reported case counts are a floor, not an estimate. A painless lesion in a rural district with no laboratory is not a case anybody counts.
- Written from model recall. Mycolactone's three actions, the eight-week all-oral regimen and the unknown transmission route are the parts most likely right; every number is the part most likely wrong.

### candidaemia

`candidaemia` · `FND-D-0112` · curable · 7 holes

- > **Attributable mortality is contested and the record uses crude mortality anyway.** The modal patient is critically ill with something else, and thirty years of case-control and matched-cohort work has not settled how much of the 30-40% belongs to the yeast. Every survival and efficacy figure here inherits that, and the record states it rather than picking a side.
- > Deep-seated invasive candidiasis without candidaemia is real, common, and outside this record by construction — blood culture is roughly fifty percent sensitive for invasive disease overall. **The record is defined by its own imperfect test**, which is a shape worth noticing: change the test and the entity changes.
- > *Candida auris* is held as a stratum and is arguably a separate record. It transmits between people, persists in the environment, and needs an infection-control programme — none of which is true of the rest of this entity. **It has no MONDO term at all**, checked on the day this was written, joining chronic pulmonary aspergillosis and coccidioidal meningitis.
- The strata fractions are reasoned from the shape of published surveillance and vary substantially by country, unit type and decade. The multidrug-resistant fraction in particular is a global average over a distribution with very heavy local tails.
- > The *C. auris* climate hypothesis is repeated here because it is serious and published, and it is **unproven**. It should not be read as this register endorsing it.
- > `intervention: curative` for the multidrug-resistant stratum is a judgement that will age. Pan-resistant isolates exist and for those patients the honest rating is `none`; the stratum holds because they remain a minority, and the fraction is exactly what nobody is measuring well.
- Written from model recall. The commensal biology, the catheter-biofilm mechanism, the echinocandin transition and the *C. auris* emergence are the parts most likely right; every number is the part most likely wrong.

### cataract

`cataract` · `FND-D-0089` · curable · 6 holes

- > **`deaths: 0` is wrong in two directions and the schema cannot express either.** Cataract blindness causes falls and hip fractures, which kill — and those deaths are counted elsewhere. **And cataract surgery is associated with substantially lower subsequent mortality** in older people in cohort studies, with reduced hip fracture risk as one plausible route. So the register holds a record with no attributed deaths whose treatment may be a mortality intervention, and can say neither thing (gaps.md #182, #160).
- > **`efficacy: 0.90` describes best practice and population surveys find substantially worse** — chiefly from uncorrected refractive error after technically successful surgery. The gap between what the operation can do and what programmes achieve is large, measured, and folded into one number.
- > `access: 0.35` is effective coverage and is the entire record. It varies by more than an order of magnitude between countries, and a single global fraction conceals that this is a solved problem in some places and untouched in others (gaps.md #52).
- > **The strata fractions are reasoned, and the coexisting-eye-disease stratum is growing** with diabetes and population ageing in a way the snapshot cannot show.
- > **The residue and the window are the same fact and the schema stores them twice.** Everything permanent in this record is a consequence of waiting.
- > Every scalar is `recall` or `reasoning`, in a field with unusually good population survey methodology — rapid assessments of avoidable blindness have been run in dozens of countries and none is cited here.

### coeliac disease

`celiac-disease` · `FND-D-0194` · managed · 6 holes

- > **THE LADDER HAS NO RUNG FOR AN AVOIDANCE TREATMENT.** `suppressive` is the least wrong of five options and it is wrong: nothing is administered, the toll is zero, the efficacy is near-total and the entire difficulty is behavioural and economic. **This is the clearest argument in the corpus for a sixth intervention value**, and the record does not propose one because that is a schema decision.
- > **`access: 0.3` IS TWO POORLY MEASURED FRACTIONS MULTIPLIED** — undiagnosed proportion times non-adherent proportion — and it is the weakest number here. Neither input has a sourced global value.
- > **MOST PEOPLE WITH THE NECESSARY GENOTYPE WHO EAT GLUTEN DO NOT GET THE DISEASE**, and what supplies the difference is unknown. This is the one remaining mechanistic hole and it is the interesting one, because the trigger being identified makes the question answerable in a way it is not for any other autoimmune record here.
- > **THE DIAGNOSTIC TEST IS DESTROYED BY THE FREELY AVAILABLE TREATMENT.** Someone who tries a gluten-free diet before being tested must re-expose themselves for weeks to be diagnosed. No other record in the register has a treatment that patients can start without permission and that invalidates the diagnostic pathway.
- > **WHETHER TO SCREEN THE POPULATION IS UNRESOLVED AND THE RECORD DOES NOT TAKE A SIDE.** Seroprevalence is roughly double confirmed prevalence and both exceed the diagnosed fraction; the treatment is free of toll; and the argument against screening rests on whether asymptomatic detected disease benefits from lifelong dietary restriction. That is a real open question, not an oversight.
- > **NON-COELIAC GLUTEN SENSITIVITY IS NOT THIS RECORD AND IS NOT A RECORD.** It shares the treatment, has no established mechanism, no biomarker and a contested existence, and it is a large fraction of the people following the diet. Holding it would require `contested: true` and a different kind of file.

### cellulitis

`cellulitis` · `FND-D-0176` · curable · 7 holes

- > **THE MOST IMPORTANT NUMBER IN THIS RECORD CANNOT BE WRITTEN ANYWHERE IN IT.** Roughly a third of the people treated for this disease do not have it. `strata` partition patients *who have the disease*, so the misdiagnosed are not a stratum; `measurement.diagnostic` is an enum with four values and no room for a proportion; and `toll` describes what treatment costs the people who have the disease, not what it costs the people who do not. The 30.5% lives in prose in a `moved` entry and in this hole. **A `measurement` sub-field for the error rate of the diagnosis — how often the label is wrong, where it has been measured — would be a real addition and this is the record that forces the question.**
- > **THE CITED INCIDENCE INCLUDES A DISEASE THE REGISTER ALREADY HOLDS.** The best available source counts *"abscesses/cellulitis/other SSTIs"* as one category at 25.7 per 1000 person-years, and the abscess half is `mrsa`'s `skin and soft tissue infection` stratum. So this record's `burden.incidence` overlaps an existing record by an unknown amount, the overlap cannot be quantified from the source, and **nothing in the schema can express "this figure is shared with that record."** The boundary between the two is asserted in this record's header comment and enforced by nothing.
- > **THE DEATHS FIGURE IS MY ARITHMETIC AND IT IS ENGLAND ONLY.** 4 million episodes over 11 years, times a reported 0.4% to 0.5% SSTI mortality, gives about 1,600 a year. Both inputs are cited and the multiplication is not: the mortality proportion's denominator is *SSTI and related complications* and may not be episodes, the figure is dominated by hospitalised patients, and deaths in cellulitis are frequently attributed to `sepsis` instead. **No global figure was found for a disease this common**, which is the `burden-unknown` tag on the fourth blocker doing real work rather than decorative work.
- > **`access` IS RATED 0.85 AND THE DISEASE'S DOCUMENTED PROBLEM IS THE OPPOSITE OF POOR ACCESS.** The axis asks what fraction of people who need the treatment get it; here the answer is most of them, and the measured harm is in the people who get it *without* needing it. The register has no axis for over-treatment, and `delivery` will therefore read well for a disease that wastes between $195 million and $515 million a year in one country. This is the mirror of gaps.md #254's overtreatment flag, arriving from the diagnostic side rather than the screening side.
- > **`mechanism: established` IS GENEROUS AND SHOULD BE CHECKED FIRST.** What is established is the pathophysiology in general: a skin breach, β-haemolytic streptococci, spread through dermal lymphatics, host inflammatory response. What is not established is the organism in the individual patient — cultures are positive in a small minority, so almost all treatment is empirical — or why one person with the same leg and the same breach recurs four times and another never does. `partial` is defensible. The call is Jeremy's and it is the first thing to review in this record.
- > **THE RECURRENT STRATUM RATES `suppressive` INSIDE A `curative` RECORD AND THAT TENSION IS THE DISEASE.** Every individual episode is cured. The disposition that produces episodes is not touched, and PATCH I's convergence after stopping is the proof. The register resolves the record to `curable` on the strength of the common stratum, which is arithmetically right and reads wrong for the quarter of patients who will be back.
- > **WRITTEN WITHOUT READING A PRIMARY DIAGNOSTIC-CRITERIA PAPER IN FULL.** The five citations are abstracts and metadata retrieved through Europe PMC on 2026-11-25, each checked for retraction or expression of concern and clean at that date. The prose about organisms, duration and route is `src: recall` and would not survive a specialist reading unchanged. **No necrotising fasciitis record exists**, which means this record's most dangerous differential has nowhere to point.

### cerebral palsy

`cerebral-palsy` · `FND-D-0099` · unsolved · 7 holes

- > **The entity is the residue** (gaps.md #208). The lesion is non-progressive and finished; everything recorded here is consequence. No `residue` block is written, because a residue field inside a record that is entirely residue is a category error — the same reasoning as the dracunculiasis correction, arriving from the opposite direction to `copd`'s gaps.md #97.
- > **The measurement that fails is of the person, not the disease** (gaps.md #209). Cognition is underestimated in those who cannot speak or point, and pain is under-recorded in those who cannot report it, and the `measurement` block has no slot for either.
- > **`capability: unsolved` and the quadrant "engineering problem" are derived correctly and read as a verdict on the person.** Nothing repairs the lesion, which is true; a great deal can be done, which the derivation cannot see. This is gaps.md #89's argument in a record where the middle column does not help.
- > **One route into this record is fully preventable and the schema cannot say so** — kernicterus, prevented by a lamp, still a leading cause across much of the world. `preventable` (gaps.md #66) applies to whole records.
- > **The most consequential change this century was diagnostic timing, recorded here on a `measurement` axis that `check.py` does not validate** (gaps.md
- > **Therapeutic hypothermia works in high-income units and increased mortality in a low-resource trial** (gaps.md #157, second instance in two records), and `efficacy: 0.55` is a single number covering both.
- > Every scalar is `recall` or `reasoning`. Cerebral palsy registers — Australian, Swedish, European — are exactly the kind of long-running population dataset this record needs and none is cited.

### cervical cancer

`cervical-cancer` · `FND-D-0053` · curable · 5 holes

- Every scalar is `src: recall` or `src: reasoning`. The strata fractions describe a mixed global population and differ enormously between screened and unscreened settings, which is the record's whole point and makes any single set of fractions misleading.
- The regression rate of CIN2 is given as roughly half in young women, and the literature spans a wide range depending on age, lesion grade and follow-up. The preterm birth risk after excision rises with depth and the size of the effect is debated.
- HIV co-infection multiplies cervical cancer risk substantially and concentrates the burden further; the register holds both records and cannot connect them.
- The vaccine's effect on invasive cancer is still emerging, because the earliest vaccinated cohorts are only now reaching the ages at which invasive disease appears. The results so far are strong and the follow-up is short relative to a twenty-year natural history.
- Anal, oropharyngeal, vulvar, vaginal and penile cancers are also HPV-driven and are not in this register. The vaccine prevents them too, which means every cost-effectiveness figure attributed to this record understates what the intervention buys — gaps.md #87 in miniature.

### Chagas disease

`chagas` · `FND-D-0022` · curable · 7 holes

- Whether antiparasitic treatment in the chronic indeterminate phase prevents cardiomyopathy. This is the single most valuable unanswered question here: it decides whether treating millions of well people is worthwhile, and the trial that would answer it needs decades of follow-up because the endpoint is decades away.
- Persistence versus autoimmunity as the driver of chronic damage. Everything about when to treat depends on which is right.
- What predicts progression. Nothing does, and a marker that did would spare two thirds of the treated population a course they do not need.
- A test of cure. Without one, no trial can use cure as an endpoint and no patient can be told the outcome, which is why the field leans on parasite detection as a surrogate and why BENEFIT's result was so hard to interpret.
- The strata fractions here are reasoned proportions from the commonly quoted "about a third progress", not a measured partition. The cardiac and digestive forms also overlap in some patients, so treating them as disjoint strata is an approximation the schema forces.
- `access: 0.05` is the most consequential number in this file and the least firm. It combines an under-10% diagnosis rate with a far smaller treated fraction; both figures are recalled, not verified.
- Written from model recall. The BENEFIT result, the two-serology diagnostic rule and the vector-faeces transmission route are the parts most likely right; every number is the part most likely wrong.

### childhood acute lymphoblastic leukaemia

`childhood-all` · `FND-D-0055` · curable · 5 holes

- The global survival figures are the weakest numbers here. Registration is poor where survival is worst, so the deaths estimate compounds an uncertain incidence with an uncertain case fatality.
- `toll.incidence: 0.55` is drawn from long-term survivorship cohorts that largely describe people treated in earlier eras, with more cranial irradiation and more anthracycline than a child would receive today. **The number describes the price of a cure delivered thirty years ago**, and the price of a cure delivered now will not be known for thirty more — which is gaps.md #121 stated as a limitation of this record rather than of the schema.
- Strata fractions are approximate and the risk-group definitions themselves have moved as MRD replaced older criteria.
- Adult ALL is a different record and is absent. The age gradient — roughly ninety percent in children, under half in adults — is one of the steepest in oncology and this register holds only the good half.
- The delayed-infection hypothesis is stated as a hypothesis. It is the best account available and it is not established.

### pneumonia in children under five

`childhood-pneumonia` · `FND-D-0071` · curable · 6 holes

- > **`kind: disease` is arguable and `syndrome` may be more honest.** Mondo defines pneumonia anatomically; the 140 million episodes are counted by an algorithm that fires on several conditions. The record keeps `disease` because the underlying entity is real and anatomical, and flags the tension rather than resolving it (gaps.md #155).
- > **The strata fractions are the softest in the file and carry the most weight.** The hypoxaemic share drives every mortality figure here and published estimates vary widely by setting, altitude, and whether saturation was measured at all — which it usually was not.
- > Aetiological proportions are taken from PERCH, which studied *severe* pneumonia in seven specific settings after conjugate vaccine introduction. Generalising them to all episodes everywhere is a stretch the record makes knowingly.
- > **The residue link to `copd` is real and unquantified.** The life-course literature on childhood lower respiratory infection and adult lung function is consistent and mostly from high-income cohorts, and no figure exists for how much of the world's COPD was manufactured in a childhood chest infection.
- > `access: 0.45` averages antibiotic availability, which is decent, against oxygen availability, which is poor, over strata with wildly different needs for each. It is one number doing at least three jobs.
- > Adult and elderly lower respiratory infection is a comparably large burden and is not in this register at all.

### cholera

`cholera` · `FND-D-0065` · partial · 5 holes

- **The burden figures are the least reliable in this register and the reason is political rather than technical.** WHO's own range spans roughly seven-fold on deaths. Any analysis that ranks diseases by mortality will place cholera somewhere between rabies and tuberculosis depending on which end of the range is used.
- `access: 0.55` is a global average over settings that differ by an order of magnitude — a well-run treatment centre and a besieged city — and the schema forbids splitting them because access tiers are not strata.
- The relative contribution of vaccination, water and sanitation, and treatment to any particular outbreak's outcome is contested and setting-specific.
- Antimicrobial resistance in *V. cholerae* is rising and is not quantified in this record. It matters less than it would elsewhere because antibiotics are adjunctive.
- Diarrhoeal disease generally is queued and unwritten, is a far larger burden, and shares the entire treatment. Cholera is the dramatic member of a family the register has not yet described.

### chronic kidney disease

`chronic-kidney-disease` · `FND-D-0081` · managed · 6 holes

- > **The strata separate dialysis from transplant, which is partly a clinical distinction and partly an access tier** — SCHEMA.md forbids access tiers as strata, and not everybody is a transplant candidate, so the partition is defensible and impure. The record says so rather than pretending otherwise.
- > **The 2.3-7.1 million annual deaths from lack of dialysis are not in the `deaths` field**, which holds attributed CKD deaths. The range is that wide because nobody counts people who die of untreated kidney failure in countries without registries.
- > `efficacy: 0.65` averages a dialysis stratum with five-year survival worse than several cancers and a transplant stratum far better. The strata carry the honest figures.
- > **Most of this record's deaths are counted elsewhere.** Impaired kidney function is among the strongest cardiovascular risk factors, and roughly another 1.5 million deaths a year are attributed to it inside `ischaemic-heart-disease` and `stroke`.
- > **CKDu has no separate record and probably deserves one.** It has a distinct epidemiology, an unknown cause, an occupational and environmental profile, and a young male agricultural population — and the register has no field for climate or occupation at all.
- > Every scalar is `recall` or `reasoning`, against one of the better-registered diseases in the world.

### cirrhosis

`cirrhosis` · `FND-D-0082` · curable · 6 holes

- > **`intervention: curative` disagrees with `chronic-kidney-disease`'s `suppressive` on what looks like the same operation**, and `witness.intervention` argues why. Two records, two transplants, two ratings, and nothing in the schema flags that the disagreement is deliberate — the same problem `influenza` and `h5n1` have over neuraminidase inhibitors.
- > **`residue.permanent: true` is wrong for a large part of what this record's residue contains**, and there is no other value to use. Fibrosis regresses; liver cancer risk does not (gaps.md #176).
- > **The strata are stages and the aetiologies are not represented**, although aetiology determines whether the cause can be removed at all — a cured hepatitis C is not the same problem as an ongoing alcohol use disorder, and the record's `curative` rating means very different things across them.
- > **The causal mix is changing fast and every rating here is dated to it.** Viral causes are falling, alcohol is rising, metabolic disease is rising fastest, and the blockers below would have been different blockers in 1995.
- > `access: 0.35` mixes organ scarcity, transplant capacity, hepatitis treatment access and an eligibility rule about conduct into one number, and only the first of those is a supply problem.
- > Every scalar is `recall` or `reasoning`.

### Clubfoot

`clubfoot` · `FND-D-0135` · curable · 6 holes

- > **THE COVERAGE FIGURE CARRIES THIS RECORD AND IT IS QUOTED FROM RECALL.** "Roughly a fifth of affected children in low- and middle-income countries receive Ponseti treatment" is the number that makes this entry damning rather than encouraging, and it comes from programme estimates rather than from any registry. If the true figure is 40%, the record still says the same thing more quietly; if it is 5%, it says it much louder.
- > **THE 1963-TO-2000 ADOPTION LAG IS THE MOST CHECKABLE CLAIM HERE AND IT IS NOT CHECKED.** Ponseti's publication date and the approximate turn-of-the- century displacement of soft-tissue release are both stated from recall. They are the register's clearest dated instance of *the answer existed and was ignored*, which makes them worth sourcing properly — the natural next target for `source_moved.py` after `retinopathy-of-prematurity`'s 1973 figure.
- > **`ongoing: low` IS RIGHT FOR THE LIFETIME AND WRONG FOR THE FOUR YEARS**, and the axis has no way to describe an intense-then-finished treatment. This is the same compression `gaps.md` records elsewhere, and it matters more here than usual because **the burden the axis cannot see is precisely the mechanism by which the treatment fails.**
- > **THE UNTREATED OUTCOME HAS NOWHERE TO LIVE.** `residue` is defined as what the disease leaves in someone it was cured in, so a treated clubfoot's slightly smaller foot goes there and **a lifetime of walking on the dorsum of the foot does not.** It appears only as `access: 0.25`. Every record in this register with a large untreated population has the same hole; clubfoot makes it obvious because the treated and untreated outcomes are so far apart.
- > **THE BUCKET DERIVATION READS `changes-you` AND THAT MAY OVERSTATE IT.** The rule assigns `changes-you` to any record carrying a `residue` block, and this record's residue is a shoe size and a thinner calf in someone who runs normally. Either the residue should not be recorded — which would be dishonest — or the bucket rule should weigh residue *severity* rather than its presence. Logged here rather than fixed, because changing it is a versioned `buckets.yaml` decision.
- > Written from model recall. The method, the anatomy, the tenotomy, the bracing schedule and the direction of the long-term surgical follow-up findings are the parts most likely right; every number is the part most likely wrong.

### chronic myeloid leukaemia

`cml` · `FND-D-0056` · managed · 5 holes

- Incidence and deaths are both `src: reasoning` and soft. CML registration is reasonable in high-income countries and poor elsewhere, and the global deaths figure is dominated by places where TKIs are not reliably available.
- The treatment-free remission fractions are stated as roughly half of a selected group, and both the eligibility criteria and the success rate are still moving as trials mature.
- `access: 0.45` conflates two very different things — availability of a cheap generic tablet, and availability of standardised molecular monitoring. They are unbundled in the blockers and not in the scalar.
- The strata fractions for accelerated phase and blast crisis are estimates and have fallen substantially since 2001, because the treatment prevents progression. They describe a moving target.
- Ph-positive acute lymphoblastic leukaemia shares the fusion and is a different disease; it is covered inside the childhood ALL record and not here.

### cytomegalovirus infection

`cmv-infection` · `FND-D-0128` · partial · 6 holes

- > **The link to `hearing-loss` is real and is not made in either record.** Congenital CMV is the leading non-genetic cause of childhood sensorineural hearing loss; that record's blocker is about hair cell regeneration and says nothing about preventable causes. **This is the strongest cross-record link the register has found by adding a record, and it should be written into both.**
- > The mRNA CMV vaccine's phase 3 result is **recalled as disappointing and is the single least certain fact in this record.** It should be checked before anything is inferred from it, and the vaccine blocker is written so that it does not depend on the outcome.
- > The residue incidence of 0.20 spans symptomatic and initially-asymptomatic infants and **the late-onset hearing loss fraction is poorly counted**, because it requires audiological follow-up of children who were never diagnosed.
- > `intervention: disease-modifying` is a compromise across strata that run from `none` to `curative`, and the record does not carry ⧉ only because the capability tiers happen not to split. **The transplant stratum and the newborn stratum are different diseases in every respect that matters.**
- > The denominator on the strata — *fraction of clinically relevant infections* — is invented for this record because the natural denominator, all infections, would put ninety-nine percent in the asymptomatic bucket and make the others invisible. **That is a schema problem `toxoplasmosis` also has and neither record solves.**
- Written from model recall. The congenital burden, the three-week diagnostic window, non-primary maternal infection and letermovir are the parts most likely right; every number is the part most likely wrong.

### coccidioidomycosis

`coccidioidomycosis` · `FND-D-0111` · curable · 7 holes

- > **The register has no way to hold a disease whose incidence is driven by weather and land use.** Drought-then-rain cycles drive outbreak years, dust storms drive exposure, and the endemic map is projected to expand with aridification — locally acquired cases have appeared well north of the historical range. No axis, blocker kind or actor describes this, and only two other records mention warming at all.
- > This is the **third record rated on a named severe subpopulation** rather than the whole entity, after `asthma` and `hypertension`. The horizon field carries the qualifier, but there is no rule saying when that is legitimate, and three instances is enough to need one.
- > The strata fractions are the standard textbook shape — roughly 60% asymptomatic, ~1% disseminated — restated as fractions of infection. They are reasoned rather than measured and the denominator is itself estimated.
- The disproportionate risk of dissemination in people of African and Filipino ancestry is consistently reported and **mechanistically unexplained**. It is recorded here because it is real and because the register should not quietly omit a risk factor it cannot account for.
- > Burden outside the United States is close to unmeasured. Mexico, Guatemala, Argentina, Brazil and Paraguay have endemic foci and thin surveillance, so the global figure is a US figure with a gesture attached.
- > `intervention: curative` for the self-limiting stratum is uncomfortable — **the disease ends and nothing medicine did ended it.** The ladder describes what treatment achieves and has no rung for "resolves on its own", which is the same gap `course: acute` patched on the survival axis (gaps.md #222).
- Written from model recall. The natural history, the immunity, the prison outbreaks and the meningitis relapse rate are the parts most likely right; every number is the part most likely wrong.

### colorectal cancer

`colorectal-cancer` · `FND-D-0052` · curable · 8 holes

- Every scalar is `src: recall` or `src: reasoning`. The strata fractions describe a screened high-income population; where colonoscopy is unavailable the metastatic fraction is far larger.
- The colonoscopy evidence is genuinely contested at the margin. A large randomised trial reported a modest incidence reduction and a non-significant mortality reduction on intention-to-screen, with much larger effects among those actually screened — and the argument about which analysis answers the policy question has not settled.
- `efficacy: 0.65` inherits gaps.md #95's problem like every cancer record, and the strata carry the honest numbers.
- The young-onset rise is stated as unexplained because it is. Any number in this record about people under fifty is moving.
- > **THE FIRST LARGE DESCRIPTION OF YOUNG-ONSET TUMOURS, AND IT DOES NOT SAY WHY.** Porter et al., *Nature Medicine*, 29 October 2026 (doi:10.1038/s41591-026-04721-y), built a single-nucleus RNA-seq atlas of 189 frozen primary resections — 54 diagnosed before fifty, 135 at fifty or after — reading about 858,000 nuclei, treating age as a continuum rather than a split, and adjusting for tumour location, stage, sex and prior treatment. Validation in a further 564 tumours by gene activity and 712 by image analysis. In the commonest subtype the younger patients' tumours carried a higher proportion of connective and supporting cells relative to cancer cells; long non-coding RNA activity was higher, much of it in RNAs whose function is unknown; and signalling patterns were consistent with invasion. **It describes how these tumours differ. It does not touch what caused them**, and the sentence in the `knowledge` blocker above — that the rise under fifty is unexplained — stands exactly as written. Why it bears on this record anyway: everything here about young-onset disease records a response that is a threshold. The screening age moved from fifty to forty-five, which addresses when the disease is looked for and nothing else. If young-onset colorectal cancer is a biologically distinct tumour ecosystem rather than the same disease arriving earlier, a threshold is the wrong instrument. **That is a larger claim than the paper makes and is not asserted here.** Limits, and they are real. Retrospective archived surgical specimens from one hospital system, so only resected tumours are in it and the stage and operability mix is selected. No effect sizes were available to this note. The authors state that the differences are not shown to make the disease more aggressive. And immune cells were sparse in the data, so this says nothing about the second half of the `knowledge` blocker — why microsatellite-stable metastatic disease is immunologically cold. **Nothing in this record is re-rated on it.** No scalar moves, `mechanism` stays `established`, and the knowledge blocker stays as it is. Read 2026-11-05 from the Dana-Farber news release announcing the paper, not from the paper itself; the DOI above was recovered by search and has not been checked against the article.
- Screening ages — fifty, then forty-five — are thresholds somebody chose, and the register records the consequence and not the choice (gaps.md #90).
- > **THE COLIBACTIN FINDING MAKES AN OBSTACLE LINK EARNABLE AND IT IS NOT TAGGED.** `microbiome-control` (FND-O-0018) carries an `alleged` claim on this record, written on 2026-11-24, on the strength of exactly the evidence now in the `mechanism` witness. **Tagging a blocker here would convert it to `derived`** — the register catching up with itself rather than a new assertion. It is left untagged because tagging is a rating decision, and because this record is now the fifth in a week to park one.
- > **AND THE FINDING SITS AWKWARDLY ON EVERY AXIS THIS RECORD HAS.** It is not a `prevention` move, because nothing prevents colibactin exposure. It is not an `intervention` move, because the mutations are written decades before diagnosis. It is not a `mechanism` move, because that axis was already at its ceiling. **A cause was identified for a quarter of the initiating events in one of the commonest cancers on earth, and the register's eight axes record nothing.** The `moved` entry above says so, and it is the strongest argument in the corpus for an axis that measures *how much of the disease is explained* rather than how well it is described.

### congenital heart disease

`congenital-heart-disease` · `FND-D-0094` · curable · 6 holes

- > **`access: 0.15` alongside `efficacy: 0.90` is the widest capability-delivery gap in the register**, and both numbers are reasoned rather than sourced. The access figure is the important one and deserves a citation more than almost any other number in the corpus.
- > **`intervention: curative` is true of the two large strata and false of the third.** Single-ventricle palliation substitutes a circulation rather than repairing one and has a designed-in failure trajectory; the ladder has no rung for that and the record flags ⧉ instead.
- > **A share of `cirrhosis` originates here.** Fontan-associated liver disease is a predictable consequence of a cardiac operation, and neither record can say so (gaps.md #147, #160).
- > **The pulse oximetry screen carries a known population-dependent inaccuracy** and the `objective` rating does not qualify it — the third record in which this register has recommended the device without noting it (gaps.md #175).
- > Prenatal detection and its consequences are recorded under `prevention` in the same field used for vaccination, which is a category error the schema forces (gaps.md #159).
- > Every scalar is `recall` or `reasoning`. Congenital cardiac surgery has unusually good outcome registries in high-income countries and essentially none elsewhere, so the global figures are modelled from the places that do least of the dying.

### chronic obstructive pulmonary disease

`copd` · `FND-D-0044` · unsolved · 5 holes

- Every scalar is `src: recall` or `src: reasoning`. The prevalence figure is especially soft because it counts people on one side of a contested threshold — a different but defensible criterion gives a materially different number, which is the point of the measurement witness.
- The never-smoker fraction is given as a range because it varies enormously by region and by how household air pollution exposure is ascertained.
- `efficacy: 0.55` measures symptom control only. There is no course-altering treatment for this to be a fraction of, and comparing this number to hepatitis C's or stroke's is meaningless.
- Whether COPD, asthma, and the overlap between them are one entity, two or three is genuinely unsettled, and the register records only one of them. Asthma is absent and should not be — it is common, has real capability, and is the natural contrast case.
- Lung cancer is absent and shares the dominant exposure. Three of the top four causes of death now in this register are driven by tobacco and air pollution, and the fourth is missing.

### COVID-19

`covid-19` · `FND-D-0076` · curable · 6 holes

- > **THE CURRENT BURDEN IS NOT KNOWN AND THIS RECORD CANNOT FIX THAT.** The `deaths` value is an order-of-magnitude reasoning estimate because testing, reporting and sequencing were withdrawn. It is the least defensible number in the register and the reason is a policy decision rather than a measurement difficulty (gaps.md #165).
- > **Long COVID probably deserves its own record.** It has its own Mondo term (`MONDO:0100233`), its own contested definition, `intervention: none`, and a prevalence range spanning an order of magnitude. Holding it as `residue` here understates it and holding it separately would double-count it — which is
- > The strata fractions are a 2026 reading of a disease whose severity distribution changed several times. Applying them to 2020 would be wrong by an enormous margin, and **the register has no date on a rating** other than `assertion.rated`.
- > `contested: false` is defensible and the disputed quantities are real: the death toll depends on choosing reported or excess, long COVID prevalence spans 5-30%, and the origin of the virus remains unresolved and is outside this register's scope.
- > **Non-pharmaceutical interventions are absent from every axis** and were the dominant intervention for the first year. Their costs fell outside health entirely. The register would rate this disease identically if they had never happened.
- > Everything here is `recall` or `reasoning` against what is probably the largest body of evidence ever assembled about a single disease, which makes this the record where not citing sources is least excusable.

### infection with carbapenem-resistant Enterobacterales

`cre` · `FND-D-0068` · curable · 6 holes

- > **The burden numbers are the softest in the register's bacterial block, and the record says why in `burden.note` rather than pretending otherwise.** Carbapenem resistance is only counted where a laboratory can test for it.
- > **No `residue` block, and that is a judgement call.** Survivors of severe Gram-negative sepsis carry real long-term sequelae — persistent organ dysfunction, functional decline, excess mortality for years. That belongs to sepsis, which is a queued record, and attributing it to the resistance would double-count. The consequence is that this record derives `cure-costs` when a fuller account might read `both`.
- > The strata fractions are a global composite over a distribution that is strongly geographic and moving. KPC-dominant and NDM-dominant settings would each produce a different record, and this one averages them.
- > Efficacy of 0.60 mixes trial populations receiving modern agents with a much larger real-world population receiving colistin, and the honest form of that figure is a range rather than a number.
- > **`amr-infection` is the held umbrella and this is the second specific instance filed under it with no way to state the relation.** Engpass can carry the shared obstacle; it cannot carry "this record is an instance of that one".
- > Neonatal sepsis in South Asia and sub-Saharan Africa is arguably its own record and is folded in here, which is exactly the merge that `burden.note` complains about.

### Crohn's disease

`crohns` · `FND-D-0016` · managed · 3 holes

- The surgery rate is falling in the biologic era and the figure used here is a historical central estimate; it needs a dated source, and the trend is itself the most interesting number about the disease.
- Whether early aggressive therapy actually prevents fibrosis, rather than deferring it, is not settled — the whole window argument rests on it.
- Whether Crohn's is one disease is open in the same way as depression; ileal, colonic, penetrating and fibrostenotic phenotypes behave differently enough that a single set of ratings may be averaging unlike things.

### cryptococcal meningitis

`cryptococcal-meningitis` · `FND-D-0109` · curable · 7 holes

- The burden figures are the weakest numbers here and they are **estimates built on estimates** — antigenaemia prevalence times a CD4 distribution times an assumed progression rate. The 2009, 2017 and 2022 global estimates differ by nearly an order of magnitude, mostly because the modelling changed rather than because the disease did.
- > `deaths` double-counts `hiv` almost completely and the record says so rather than adjusting it. **The register has no way to express "this mortality is a subset of that record's"**, which is the same defect that makes the corpus-wide deaths column exceed all human mortality (gaps.md #182).
- The `access` figure is a construct spanning two different things — screening coverage and induction-regimen availability — which do not move together and probably should not share a number.
- > `residue` incidence is poorly evidenced. Survivor follow-up in the highest-burden settings is close to absent, so the blindness and cognitive impairment figures come from cohorts that are unlikely to be representative.
- > *C. gattii* is folded into this record and is arguably a different disease: it infects immunocompetent people, occurs in outbreaks — the Pacific Northwest cluster from 1999 — responds more slowly, and its epidemiology is environmental rather than immunological. **A candidate for `strata`, or for its own record.**
- > The claim that cryptococcal virulence is an adaptation to amoebal predation is a well-supported hypothesis and is **stated more confidently in the witness than the evidence strictly warrants.**
- Written from model recall. AMBITION-cm, the flucytosine registration failure, and the antigen screening strategy are the parts most likely right; every number is the part most likely wrong.

### cryptosporidiosis

`cryptosporidiosis` · `FND-D-0115` · unsolved · 7 holes

- > **`survival` is not rated, and this is the SECOND CONSECUTIVE RECORD DECLINING IT** — after `toxoplasmosis`, and for the same reason. Across all infection this disease is survived by essentially everyone; the informative population is malnourished children under five, and rating that would be the fourth instance of scoring a named severe subpopulation, which gaps.md #226 logged as needing a rule that does not exist. **Two consecutive declines should make writing that rule urgent**: the register is now accumulating unrated survival on exactly the records where the axis would say something.
- > The `residue` figure rests on **association rather than intervention.** Cohort studies link infection to stunting and later cognitive deficit; no trial has shown that preventing or treating the infection prevents the deficit. The number is recorded because the harm is almost certainly real and is otherwise invisible, and it should not be read as an established causal effect size.
- > `residue` is also being **stretched past its definition** — the schema calls it *what the disease leaves in someone it was cured in*, and here it is damage done to a child who was never diagnosed or treated. The field has no better home and the definition should probably widen.
- Burden figures have been revised upward twice by better assays and remain uncertain by a factor of two or more. **The direction of the error is known and is one-way**: microscopy undercounts, so historical series understate this organism relative to others in the same stool.
- > The claim that nitazoxanide requires a host immune response is the standard reading of why it fails in the malnourished and immunosuppressed, and is **inference from trial subgroups rather than a demonstrated mechanism.**
- The strata fractions are the shape of the natural history rather than measurements, and the immunosuppressed fraction in particular has collapsed in high-income settings since antiretroviral therapy while remaining substantial where HIV is untreated.
- Written from model recall. The lost apicoplast, the epicellular niche, chlorine resistance, Milwaukee and the GEMS result are the parts most likely right; every number is the part most likely wrong.

### cystic fibrosis

`cystic-fibrosis` · `FND-D-0090` · managed · 6 holes

- > **`efficacy: 0.80` is a genotype frequency wearing a response rate's clothing.** Roughly nine in ten patients carry a mutation the drugs correct and roughly one in ten carry one they cannot touch at all. The number is not "how well does it work" — it is "how many people have the right mutation", and the schema has one field for both.
- > **The deaths figure is collapsing and the record stores one value.** Median predicted survival has moved from a decade to beyond fifty years, more adults than children now have CF, and every scalar here is dated implicitly to a moment in a fast-moving trajectory (gaps.md #91).
- > **Under-diagnosis outside high-income countries is unquantified and probably large.** CF was long treated as a European-ancestry disease; the mutation spectrum differs elsewhere, panels are built around F508del, and newborn screening is absent. **The prevalence figure is partly a map of who screens.**
- > `prevention: risk-reduction` covers carrier screening and reproductive choice, which is not the same kind of object as a prophylactic drug, and the axis cannot distinguish them.
- > **The long-term outcome of treating a two-year-old for sixty years is unknown and unknowable within any trial** (gaps.md #191). Approval rested on lung function and sweat chloride; the question that matters is whether such a child develops the disease at all, and the answer arrives around 2080.
- > Every scalar is `recall` or `reasoning`, in a disease with unusually good national registries.

### dengue

`dengue` · `FND-D-0031` · preventable · 6 holes

- Why only a minority of secondary infections become severe. Antibody-dependent enhancement explains the elevated risk and does not identify the individual.
- What protective immunity looks like. Without a correlate of protection, vaccine candidates cannot be screened short of full efficacy trials, which is how a vaccine reached hundreds of thousands of children before its seronegative effect was understood.
- Whether post-dengue fatigue and post-severe-dengue organ sequelae amount to a genuine residue. Described, thinly characterised, and deliberately NOT given a `residue` block here rather than asserting one on weak evidence.
- How much of the 100-400 million estimate is real. The range is a factor of four and is modelled rather than counted.
- Whether the vaccine-confidence damage in the Philippines caused the subsequent measles outbreak. The confidence collapse is documented in survey data and the coverage fall and outbreak followed; the causal attribution is strongly argued and remains an inference.
- Written from model recall. Antibody-dependent enhancement, the four serotypes, the seronegative vaccine finding and the Wolbachia trial result are the parts most likely right; every number is the part most likely wrong.

### Dental caries

`dental-caries` · `FND-D-0173` · managed · 9 holes

- > **I PREDICTED THIS RECORD WOULD DIFFER FROM `periodontitis` ON `prevention` AND IT DOES NOT.** Proposing caries as the next record, I argued that fluoride makes it *"genuinely preventable at population scale, where periodontitis's prevention is weak"*, and that the contrast would test the axis. **It did test the axis, and the answer went the other way.** Fluoride toothpaste prevents 24% of decay; the contemporary water-fluoridation effect is a 3-4 percentage-point shift in the caries-free proportion; the disease still affects most schoolchildren in the countries with the best programmes. Both records rate `risk-reduction`. **The real divergence is `mechanism` — `established` here, `partial` there — and it is a better contrast than the one I expected**, because it separates *knowing what causes a disease* from *being able to stop it*, on two diseases of the same tissue. Recorded because a prediction that failed is worth more in the file than out of it.
- > **NO STRATA, AND THE RECORD NEEDS THEM.** Its own burden note names three diseases in one row — early childhood caries, young-adult coronal caries and root caries in the old, at the *"3 peaks in prevalence at ages 6, 25, and 70 y"* — with different lesion sites, different interventions and different efficacies. **Nothing available gives defensible fractions**, and inventing them to populate a block would be exactly the failure the strata field exists to expose. The highest-value addition to this record is sourced fractions for those three.
- > **`access: 0.15` IS TWO NUMBERS PRETENDING TO BE ONE.** Fluoride toothpaste reaches most of the world through ordinary commerce, with no health system involved. Restorative care reaches a small minority. The register has one `access` axis per record, `reach` multiplies it by one `efficacy`, and **a disease whose preventive and curative halves have access figures an order of magnitude apart cannot be expressed.** The same problem would hit any record where a consumer product does the prevention.
- > **THE BURDEN FIGURE IS PARTLY AN ACCESS FIGURE, WHICH BREAKS AN ASSUMPTION THE DERIVATIONS MAKE.** The 2.5 billion is *untreated* caries. Treated caries is not in it. So `prevalence` falls when access rises, independently of incidence — and `reach = efficacy x access` assumes burden and access are separate quantities. **This is the first record where they are not**, and any view that ranks by prevalence is ranking partly by how poor the patients are.
- > **THE 2024 FLUORIDATION EVIDENCE IS CONTESTED AND THE DISPUTE IS POLITICAL.** The Cochrane update is logged as a null move, its finding quoted, and the published critique quoted against it — including that it *"has particularly impacted decisions in the USA."* **The record deliberately takes no side**, and that is a real limitation rather than neutrality: if the critique is right, the `prevention` witness understates fluoridation and the first hole's conclusion is partly an artefact of a methodology argument.
- > **`intervention: suppressive` IS DEFENSIBLE AND `curative` IS ARGUABLE.** An individual lesion is definitively removed by a restoration. The rating treats the disease as the lifelong balance rather than the lesion, which is consistent with how the register rates `periodontitis` and inconsistent with how a patient would describe having a filling.
- > **`deaths: 0.0` ON THE MOST PREVALENT DISEASE IN THE WORLD.** Odontogenic infections kill and are counted as sepsis. **This is the fourth record in a week whose conclusion is limited by burden measurement** — after the gene-editing pass, `eosinophilic-oesophagitis` and `periodontitis` — and the gaps.md entry those three were said to deserve should now be written, because the pattern is no longer anecdotal.
- > **TWO OBSTACLES WERE LEFT UNTAGGED, AND ONE OF THEM IS THIS REGISTER'S PUREST INSTANCE.** `tissue-repair` (FND-O-0002) asks whether destroyed tissue can be repaired. **Enamel is acellular and the cells that made it are dead, so this is not a repair that fails but a repair with no mechanism** — a stronger case than `periodontitis`, where the same obstacle was left untagged yesterday for the same reason. If either record is ever tagged it should be this one. `microbiome-control` (FND-O-0018) also fits, through the acidogenic shift in the plaque community, and is left for the same reason: **tagging is a rating decision and consistency matters more than being right twice.**
- > **NO MONDO IDENTIFIER.** Left `unresolved` rather than guessed, and the choice matters the way `prion-disease`'s did: there are separate terms for dental caries, early childhood caries and root caries, and this record is the family.

### major depressive disorder

`depression` · `FND-D-0007` · unsolved · 3 holes

- Whether MDD is one entity is unresolved, and if it is not, every number in this file is an average over unlike things. This is the register's most consequential open question about a high-burden entry.
- No objective diagnostic marker, so treatment allocation is trial and error.
- The mechanism of every effective treatment, including the fast-acting ones and ECT, is unknown. `intervention` improving without `mechanism` moving is the definition of this quadrant and should be watched as a pattern.

### diabetic retinopathy

`diabetic-retinopathy` · `FND-D-0206` · managed · 7 holes

- > **NO `ylds`, AND THIS IS THE RECORD THAT MOST DESERVES THEM.** No deaths and 103 million people with a blinding disease means both burden operators return nothing. `records-queue.md`'s demand for `ylds` was triggered by exactly this class of record — `glaucoma`, `refractive-error`, `retinopathy-of-prematurity`, `migraine` — and this is the largest of them. **Running the GBD export would change this record's standing more than any new fact about the disease.**
- > **`toll: major` IS RATED ON DELIBERATE DESTRUCTION AND THE SCHEMA CANNOT MARK THAT.** Panretinal photocoagulation's harm is its mechanism of action, not a complication: the field loss is how the treatment works. `cataract` is the other record of this kind and is `toll: minor` because the lens is replaceable. **A field for *the harm is the mechanism* would catch both**, and nothing in `SCHEMA.md` distinguishes an intended sacrifice from an adverse effect.
- > **`intervention: suppressive` UNDER-RATES PHOTOCOAGULATION AND THE RECORD CHOSE THAT DELIBERATELY.** PRP is a finite intervention that ends proliferative disease, which is the literal `curative` definition. It is not rated so because the disease ends by removing the organ's periphery. **If the register ever gets a rung for a cure that costs function, this record and `cataract` are the two that need it.**
- > **NO `strata`, AND THE DISEASE IS DEFINED BY ITS STAGES.** Non-proliferative, proliferative, and macular oedema have different treatments, different efficacy and different residues, and the grading scales that separate them are the best-validated in the register. **This is the record where `strata` would be easiest to populate and it is empty**, because the fractions by stage were not sourced.
- > **THE EARLY-WORSENING FIGURES ARE FROM TYPE 1 DIABETES AND INSULIN, AND ARE APPLIED HERE TO A TYPE 2 AND GLP-1 QUESTION.** The DCCT was type 1. The mechanism argument — that rate of change is the exposure — is supported by the pancreas-transplant and bariatric-surgery observations, but **the quantitative transfer to semaglutide in type 2 diabetes is reasoning rather than measurement**, and this record should not be cited as though it were the latter.
- > **NAION IS NOT THIS DISEASE AND THE PUBLIC DISCUSSION CONFLATES THEM.** The FDA's November 2026 class-wide GLP-1 warning concerns non-arteritic anterior ischaemic optic neuropathy — optic nerve, not retina; occurring in non-diabetics; usually permanent; mechanism unknown. **It has nothing to do with early worsening of retinopathy** and is filed as a separate Engpass obstacle. Two different eye problems attached to one drug class is exactly the situation in which a register earns its keep.
- > **THE `access: 0.3` AND `caught_in_time: 0.35` FIGURES ARE REASONED AND CARRY THE RECORD'S ARGUMENT.** Screening coverage data exist by country and none was sourced. Given that this record's entire claim is that the failure is attendance rather than medicine, **those two numbers are the ones a critic should attack first.**

### diarrhoeal disease

`diarrhoeal-disease` · `FND-D-0074` · curable · 6 holes

- > **This record contains `cholera` and the register cannot say so.** 95,000 deaths are counted in both files, the blockers overlap, and nothing in the schema marks the containment (gaps.md #160).
- > **`access: 0.45` is the ORS coverage figure and it is doing duty as an access number when it is largely an adherence and belief number.** Supply is genuinely not the constraint in most of the shortfall, which makes this the record where `access` most clearly conflates *could not get it* with *did not use it*.
- > The residue figure attributes a share of global stunting to enteric infection. The association is strong and the causal fraction is genuinely contested between diarrhoea, diet, EED and everything else correlated with poverty. It is the largest and least defensible number in the file.
- > Strata fractions are reasoned from the pathogen studies and shift by age, season and setting; the persistent-diarrhoea share in particular is a small fraction of episodes and a large fraction of deaths, and the record's record-level scalars average that away (gaps.md #151).
- > All-ages deaths and under-five deaths are both quoted and the file rates against a mixture, with the strata and interventions written mostly for children. Adult and elderly diarrhoeal death — a real and rising share in ageing populations — is barely represented.
- > Every scalar is `recall` or `reasoning` against a field with unusually good coverage data. The ORS coverage figure in particular is published annually and is not cited here.

### Diffuse intrinsic pontine glioma

`dipg` · `FND-D-0141` · partial · 6 holes

- > **EVERY NUMBER HERE IS RECALLED AND THE INCIDENCE IS THE WEAKEST.** Roughly 300-400 cases a year in the United States is the figure usually quoted; scaling it to a world total assumes a uniform rate and diagnostic capacity that certainly does not exist. **In settings without paediatric MRI this disease is not diagnosed at all**, so the global figure is not merely uncertain, it is structurally an undercount, and the deaths are attributed to something else or to nothing.
- > **`predictive: none` IS THE WRONG VALUE AND THERE IS NO RIGHT ONE.** The field asks whether medicine can say in advance who a treatment will work for. Here nothing works for anyone, so the question does not arise — which is not the same as asking it and failing. `n/a` is reserved for a question *abolished by a good-enough treatment* (`hepatitis-c` genotyping). The register needs a value for **a question abolished by having nothing to choose between**, and `tay-sachs` needs it too. Candidate for `gaps.md`.
- > **THE `toll` FIELD ASSUMES A SURVIVOR AND THIS RECORD HAS ALMOST NONE.** `toll` is what the cure takes, permanently, from the person it worked on. Rated `major` / `permanent: false` here, which is close to a category error: the steroid changes the child profoundly and then the child dies. The burden is real, it is most of what families remember, and the schema can only record it as a cost of a treatment that did not save anybody.
- > **ONC201 MAY DATE THIS RECORD AND IT IS RATED AS THOUGH IT WILL NOT.** Responses have been reported and the agent is under active study. The record takes the conservative position — fifty years of hopeful agents in this disease have all come to nothing — and if that is wrong, the `efficacy` and `intervention` axes here are the first things that should move. Recorded so the eventual `moved:` entry has something to move from.
- > **THE DERIVED TAG `nobody-makes-it` IS WRONG ON THIS RECORD AND THE RULE IS WHY.** Its guard admits any capability that is not `unsolved`, and `disease-modifying` derives `partial` — so radiotherapy buying six months is enough to make this look like a disease whose solution nobody manufactures. **The bucket should require a capability that actually solves something.** First instance in the corpus; a second would make it a `buckets.yaml` v5 change. Noted in the blocker below and here so it is not discovered as a surprise on the public page.
- > Written from model recall. The anatomy, the surgical impossibility, the H3K27M discovery and the flatness of the survival curve are the parts most likely right; every figure is the part most likely wrong.

### Disorders of consciousness

`disorders-of-consciousness` · `FND-D-0130` · unsolved · 7 holes

- > **EVERY NUMBER IN THIS FILE IS WEAKER THAN USUAL AND THE BURDEN FIGURES ARE BARELY NUMBERS.** Prevalence is marked `src: unknown` because published estimates differ by an order of magnitude between countries and methods. Anything computed from it — and the buckets deliberately do not use it — is an order of magnitude at best.
- > **THE 40% MISDIAGNOSIS FIGURE AND THE COGNITIVE-MOTOR DISSOCIATION RATE ARE QUOTED FROM RECALL AND CARRY THE RECORD'S ARGUMENT.** They are consistently reported across independent groups over two decades, which is why they are stated with confidence, but neither is cited here and the CMD estimates in particular span 15% to 25% depending on cohort, technique and how command-following is scored. If the true CMD rate is at the low end, the diagnosis blocker is smaller than this record implies.
- > **THE WINDOW ARGUMENT IS THE MOST LOAD-BEARING AND THE LEAST SETTLED CLAIM HERE.** That most severe-brain-injury deaths follow withdrawal, and that withdrawal often occurs early, is well described. That earlier withdrawal *causes* worse outcomes through self-fulfilling prophecy is an inference from that pattern, not a demonstrated effect, and it cannot be tested by the obvious experiment. Rated as a `policy` blocker with `standing: disputed` below for exactly this reason.
- > **`efficacy: 0.15` is close to arbitrary.** It is trying to combine a drug that speeds recovery without changing its endpoint, a rehabilitation effect that is real and poorly quantified, and an assessment practice that changes the diagnosis rather than the patient. Three different kinds of benefit compressed into one fraction, which is gaps.md's standing complaint about this axis appearing in an unusually sharp form.
- > **THE RESIDUE FIELD CANNOT HOLD WHAT THIS COSTS A FAMILY**, and this record is the strongest argument yet that the schema needs somewhere to record third-party burden. Caregiver harm appears in `alzheimers`, `cerebral-palsy` and `duchenne` as prose and nowhere as a field.
- > **`kind: syndrome` is right and hides something.** The traumatic and the hypoxic-ischaemic groups differ in prognosis, in recovery trajectory and probably in mechanism, enough that a future pass may want them as strata or as separate records. They are rated together here because the diagnostic and measurement failure — the thing this record exists to document — is common to both.
- > Written from model recall. The clinical categories, the direction of the misdiagnosis error, the existence of covert command-following on imaging and the amantadine result are the parts most likely right; every number is the part most likely wrong.

### dracunculiasis

`dracunculiasis` · `FND-D-0040` · unsolved · 5 holes

- How dogs acquire the infection, and whether the canine cycle can be interrupted. This is the binding constraint on eradication and it appeared only when human cases had already fallen below a hundred.
- Whether the worms in dogs and in humans are the same population. If they are not, the eradication target means something different.
- Whether a serological or molecular test could detect infection during the ten to fourteen silent months. It would transform an endgame that currently detects every case on the day it becomes infectious.
- How much disability follows secondary infection. The acute disease is well described and the long-term outcomes are not, because nobody followed patients when there were millions of them.
- Written from model recall. The life cycle, the water-contact discharge mechanism, the case numbers and the emergence of the dog reservoir are the parts most likely right; every number is the part most likely wrong.

### Duchenne muscular dystrophy

`duchenne` · `FND-D-0092` · partial · 6 holes

- > **`efficacy: 0.40` describes corticosteroids and supportive care and would be roughly the same if the four accelerated-approval drugs did not exist.** The schema has one number and no way to record that a large part of the treatment landscape is approved and unevidenced (gaps.md #195).
- > **The strata are a genotype partition in which all three strata have the same efficacy**, because the mutation-specific drugs have not been shown to change outcomes. That is the honest reading and it makes the partition look pointless — which is itself the finding.
- > **No `residue` block**, because there is no cure and therefore no afterwards; everything the disease takes it keeps. Same convention as `alzheimers` and `parkinsons`.
- > **Female carriers are absent from every field.** A minority have skeletal muscle involvement and a substantial fraction develop cardiomyopathy requiring surveillance. They are not in the prevalence, the burden, or any register.
- > **Survival figures are from high-income specialist centres** and the global picture is far worse — most of the world's patients receive neither ventilation nor cardiac care, which is where the survival gain came from.
- > Every scalar is `recall` or `reasoning`. The trial evidence in this record is unusually contested and none of it is cited here, which matters more than usual.

### Ebola virus disease

`ebola` · `FND-D-0045` · curable · 5 holes

- Every scalar is `src: recall` or `src: reasoning`, and the burden figures are worse than usual because the annual rate is a construct rather than a measurement. Do not quote it; see the note.
- The strata fractions are historical case shares dominated by two Zaire outbreaks. They describe the past, not the risk going forward, and a single large Sudan virus outbreak would invert them.
- `efficacy: 0.70` is drawn from trial arms in one outbreak in one country with one health system, and the gradient with time-to-presentation is steeper than any single number can carry.
- Whether Ebola and Marburg should be one record or two is genuinely open. Same family, comparable presentation and lethality, and the difference in capability is entirely a difference in who invested. Marburg is next in the queue precisely as the control.
- The count of survivors is soft, and post-Ebola syndrome was scarcely described before 2014 because there had never been a cohort large enough.

### Epstein-Barr virus infection

`ebv-infection` · `FND-D-0149` · unsolved · 8 holes

- > **`mechanism: established` is a judgement and the case for `partial` is real.** The virology is established to the point of being a laboratory reagent. What has a named hole is the step from infection to any of the diseases: more than nine in ten adults are infected, the diseases are rare, and nothing explains who. The rating follows `nasopharyngeal-carcinoma`, which rates the same virus `established` with the same qualification stated in prose — **so the two records are at least consistent, which is the strongest defence available for it.**
- > **`intervention: symptomatic` hides two `curative` strata and the derived capability will read `neither`.** For a virus that nothing prevents, nothing clears and nothing can be vaccinated against, that is arguably the correct verdict; a reader who weights the 60% cure of post-transplant disease and the 70% cure of the EBV-associated cancers would argue for a higher rung. The record is rated on the infection, as `hpv-infection` is, and the disagreement is legitimate.
- > **The denominator — *fraction of recognised infections* — is invented for this record**, exactly as `cmv-infection` and `toxoplasmosis` invented theirs. The natural denominator, all infections, would put more than ninety-nine percent in a silent-childhood bucket and make everything else invisible. The consequence is that the strata fractions compare a common benign illness with a quarter of a million cancers and **the cancers come out smaller**, which is the wrong way round for every purpose except counting episodes.
- > **Survival is deliberately not rated, for `hpv-infection`'s reason.** The mortality of EBV is real and is already rated in `nasopharyngeal-carcinoma`, `non-hodgkin-lymphoma`, `gastric-cancer` and `multiple-sclerosis`. Rating it here would either duplicate those figures into an axis meant to be comparable across records, or report close to 1.0 for an infection whose entire significance is what it causes elsewhere. The axis has no way to say *"rated elsewhere"*.
- > **`mondo: unresolved`, deliberately.** EBV infection and infectious mononucleosis are separate terms in most ontologies and this record spans both plus the latent carriage, so the right term is a choice rather than a lookup, and **a guessed id is worse than an absent one.** Run `resolve_mondo.py` and pick.
- > **Four cross-record links this record creates and does not write.** Each is another record's to change: `non-hodgkin-lymphoma`, which asked for this record by name and should now cite it; `gastric-cancer`, where EBV is held as a molecular class and a biomarker and never as a cause; `me-cfs`, which names no infectious trigger at all; and Hodgkin lymphoma and post-transplant lymphoproliferative disease, which are not records and are where a third of this record's attributed cancer sits. gaps.md #242, #243, #247.
- > **The least certain facts, in order.** The tabelecleucel licence — scope, jurisdiction and date — is recalled and should be checked before it is quoted; it is the subject of the `moved:` entry, so an error there is load bearing. The gp350 phase 2 result (roughly a 78% reduction in mononucleosis with no reduction in infection) is recalled and is the premise of the vaccine blocker, which is written so that the blocker survives if the number is wrong. The one-percent-of-all-cancer attribution is from press coverage of the IARC tally, **not from the paper**, and the per-agent absolute counts differ between outlets.
- > Every scalar here is `src: reasoning` or `src: recall`. The seroprevalence and the mechanism are the parts most likely right; the strata fractions, the residue incidence and the window's `caught_in_time` are estimates over populations nobody counts this way.

### echinococcosis

`echinococcosis` · `FND-D-0032` · curable · 6 holes

- Why some cysts spontaneously degenerate and others grow. Watch-and-wait rests on a stage-level rule where an individual-level prediction would be better.
- How much echinococcosis there is. Both forms are silent for years, both are underdiagnosed, and prevalence estimates rest on ultrasound surveys in a handful of well-studied communities.
- Whether albendazole can ever be curative in alveolar disease, or is permanently parasitostatic. The answer decides whether that stratum is `suppressive` forever.
- Comparative effectiveness of puncture-aspiration against surgery against albendazole alone. The stage-specific guidance rests substantially on observational series rather than on trials.
- No `residue` block is asserted. Successfully treated cystic disease usually leaves a calcified remnant and no functional deficit; alveolar disease leaves real hepatic and biliary damage, in a small stratum, on thin evidence. See the dengue record for the same decision.
- Written from model recall. The WHO-IWGE staging and its watch-and-wait implication, the two life cycles, and the existence of a sheep vaccine are the parts most likely right; every number is the part most likely wrong.

### Endometriosis

`endometriosis` · `FND-D-0137` · managed · 7 holes

- > **THE 7-10 YEAR DELAY IS THE HEADLINE AND IT IS QUOTED FROM RECALL.** Published estimates vary by country and by method, with figures from about four to about eleven years, and the definition of "symptom onset" is self-reported and retrospective. **The claim that this is the worst delay in the register is a superlative I have not checked against the other 136 records**, and gaps.md #244 exists because I have made exactly that mistake before.
- > **`ongoing: high` DESCRIBES THE DIAGNOSED POPULATION, NOT THE DISEASED ONE**, and the diagnosed population is selected for severity by the very delay this record is about. Every axis here has that bias and `ongoing` has it worst. A record whose central finding is that most cases go unrecognised for a decade cannot rate the typical case, only the visible one.
- > **THE 2022 `moved:` ENTRY MOVES AN AXIS DOWNWARDS TO RECORD AN IMPROVEMENT**, because `measurement.diagnostic` grades the kind of evidence and dropping the laparoscopy requirement means weaker evidence and better care. Any derived view treating that axis as a quality score reads this backwards. **The register has no way to say "the test got less invasive"**, and this is the first record to need one.
- > **THIS RECORD CANNOT USE `strata` AND THAT IS A FINDING RATHER THAN AN OMISSION.** The available staging system does not correlate with the symptom being rated, so stratifying by it would produce two confidently wrong ratings instead of one honestly averaged one. Compare `migraine`, where episodic and chronic genuinely differ and strata work.
- > **THE WINDOW IS ASSERTED ON A MECHANISM RATHER THAN ON EVIDENCE.** Central sensitisation is a plausible and widely held account of why early treatment should matter, and the trial that would demonstrate it would require randomising women to delayed diagnosis and will not be run. The delay unambiguously causes years of untreated pain; whether it causes permanent disease is not established.
- > **THE GENDER DIMENSION IS NOW A PATTERN AND THE REGISTER STILL HAS NO FIELD FOR IT.** `migraine` and this record are both common, both predominantly affect women, both lack a simple objective test, both are historically dismissed as ordinary discomfort, and both are systematically under-diagnosed. Both file it as a `diagnosis` or `policy` blocker because that form is checkable. **Two independent instances is the threshold this corpus normally uses to justify a schema change**, and no change is proposed here because nobody has worked out what the field would be. It should not be left implicit indefinitely.
- > Written from model recall. The stage-symptom discordance, the retrograde menstruation theory's insufficiency, the ovarian reserve cost of endometrioma excision and the non-curative nature of hysterectomy are the parts most likely right; every number is the part most likely wrong.

### Eosinophilic oesophagitis

`eosinophilic-oesophagitis` · `FND-D-0171` · managed · 7 holes

- > **EVERY EFFICACY NUMBER IN THIS RECORD COUNTS EOSINOPHILS, AND THE PIVOTAL TRIAL SHOWED THAT COUNTING THEM IS NOT ENOUGH.** Weekly and fortnightly dupilumab achieved 59% and 60% histologic remission; only the weekly arm improved dysphagia, the fortnightly arm scoring -0.51 (95% CI -5.42 to 4.41). **The surrogate was identical and the clinical result was opposite.** `efficacy: 0.6` is therefore a histologic figure standing in for a clinical one, and the register has no way to mark a scalar as a surrogate. This is the sharpest instance in the corpus of gaps.md's recurring problem that one number is asked to mean two things.
- > **NO YLD FIGURE, FOR A DISEASE THAT IS ALMOST ENTIRELY DISABILITY.** Deaths are zero and GBD does not report EoE separately, so the record carries no burden weight at all. In any ranking that weights by mortality this disease is invisible, and in any ranking that weights by YLD it is absent. Four records in the register have a YLD figure; this is the clearest case yet that the number is needed (gaps.md's standing complaint about `low-back-pain` applies here in miniature).
- > **THE PREVALENCE IS A MAP OF ENDOSCOPY.** The pooled figure comes from 15 countries, is higher in high-income countries and in North America, and describes a disease that cannot be diagnosed without an endoscope and a pathologist. The global extrapolation in `burden` is therefore an upper bound on what is *known* and probably an underestimate of what *exists* — and the two errors run in opposite directions, so the sign of the bias is genuinely unclear. This is `burden-unknown`'s shape and the record does not cite that obstacle, because nothing has been tagged.
- > **THE WINDOW EVIDENCE IS RETROSPECTIVE AND WILL STAY THAT WAY.** The dose-response between diagnostic delay and stricture is consistent across Swiss, Dutch and American series, and every one of them is retrospective and uses time since symptom onset as a surrogate for duration of untreated disease. One review notes that no prospective study exists for ethical reasons — you cannot randomise people to a later diagnosis. So the single most load-bearing claim in this record is **permanently un-upgradeable** by the usual evidential route, and the 9%-per-year figure may be confounded by severity: a more aggressive disease may both scar faster and present later because it was hiding behind adaptation.
- > **NO STRATA, AND THE REFUSAL IS ARGUABLE.** The inflammatory and fibrostenotic phenotypes differ enormously in what can be done for them, which is what `strata` is for — but they are a **stage** rather than a population, and `window` already carries the transition between them with numbers. Splitting them as strata would double-count the record's central claim. The paediatric/adult split is a second candidate and was also declined: the two differ in how they present and in how good the trial evidence is, not in what medicine can achieve.
- > **THE PAEDIATRIC EVIDENCE IS WEAKER THAN THE ADULT EVIDENCE AND THE RECORD IS RATED ON THE ADULT TRIAL.** In children aged 1-11, dupilumab reached 68% histologic remission against 3% on placebo — a larger separation than in adults — but the trial *"was not powered to detect significant differences in the main symptom measure"*, and its own post-hoc analysis concludes that improvements *"were not consistent within certain PROs"*. Since children are where elimination diets are hardest and where every monitoring endoscopy costs an anaesthetic, rating the record on adult data understates the toll and overstates the certainty.
- > **THE PROMPT FOR THIS RECORD IS NOT EVIDENCE IN IT, AND THE DISTINCTION MATTERS.** The record was written because a 2026 hypothesis paper found a mitochondrial clearance deficit in 13 of 13 EoE cohorts (HIF1A -1.94, BNIP3 -1.98), the strongest result in a study whose wider claim about allergy its own abstract declined to support. Three reasons it changes nothing here: it is bulk transcriptomics of diseased tissue, where cell-composition shifts produce exactly this signal; EoE mucosa is by definition full of eosinophils; and the authors state that *"prospective and experimental studies must establish temporal and causal relationships."* **What would make it matter:** the same deficit found in uninvolved oesophageal epithelium, or before disease onset, in a design that is not bulk tissue. If that arrived, `mechanism` would have a candidate answer to *why the oesophagus* — which is the half of this record's mechanism that is missing — and the axis would move for the first time since the entity was named.

### epilepsy

`epilepsy` · `FND-D-0008` · managed · 3 holes

- The entity is a bag of conditions. Splitting it (Dravet, mesial temporal lobe epilepsy with sclerosis, idiopathic generalised) would give several honest records instead of one averaged one, and would likely place them in different quadrants.
- Why a third are drug-resistant, and whether they are predictable in advance, is the central unanswered question and the one that caps efficacy.
- Antiepileptogenesis — preventing epilepsy after a known insult such as head trauma — has no proven therapy, and would be a move to `prevention: prophylaxis` if it did.

### Ewing sarcoma

`ewing-sarcoma` · `FND-D-0177` · curable · 8 holes

- > **THE RECORD'S MOST INTERESTING FACT HAS NOWHERE TO LIVE.** The GGAA microsatellites that make a person susceptible are the same sequences the fusion protein binds to drive the tumour. That is a statement about the relationship between a germline feature and a somatic mechanism, and the schema has `mechanism` (a chain) and `prevention` (what can be done) and nothing for *why this population and not that one*. The 2026 `moved` entry is filed on `mechanism` with `from` equal to `to`, which is the register's standard workaround for knowledge that does not fit an axis. **gaps.md #259 is the general version of this complaint.**
- > **`efficacy: 0.70` AND `curative` ARE BOTH TRUE AND THEY FIGHT.** The record resolves to `curable` because most patients are localised and most of those are cured; a quarter of patients are metastatic at diagnosis with 3-year event-free survival around 38%, and relapse is close to uniformly fatal. The ⧉ flag will fire. This is the same malformation `cellulitis` produced yesterday from the opposite direction, and two records in two days is evidence that the single-capability resolution is the schema's weakest point.
- > **THE DEATHS FIGURE IS AN ORDER-OF-MAGNITUDE GUESS AND SHOULD BE TREATED AS A PLACEHOLDER.** It is built from a paediatric incidence rate measured in one high-income country, a world population, and a survival fraction that does not apply outside specialist centres. No global mortality estimate for this disease was found. The incidence figure is cited and solid for the Netherlands and for children; **the adult cases are not in it at all**, which matters because Ewing runs into the thirties and the COG data show adults doing worse.
- > **THE RELAPSE STRATUM'S NUMBERS ARE RECALLED, NOT SOURCED.** Its fraction is a placeholder for primary refractory disease and its 15% five-year survival is from memory of the relapse literature. It is the stratum where the disease is least solved and the record is least evidenced, which is the wrong way round and is the first thing a literature pass should fix.
- > **`residue` VERSUS `toll` IS AN ATTRIBUTION I MADE AND COULD DEFEND EITHER WAY.** In a cured survivor with an endoprosthesis, a short leg and no fertility, almost every permanent consequence was inflicted by treatment, so it sits in `toll` — leaving `residue` to hold only the bone the tumour itself destroyed. A reviewer could reasonably say the whole thing is treatment toll and that `residue` should be `none`. The 0.30 incidence there is the softest number in the record.
- > **ONE CITED PAPER CARRIES AN ERRATUM.** The 2021 COG trial (`10.1200/jco.21.00358`) lists an erratum and two comments in its Europe PMC record; the quoted survival figures are from the abstract as retrieved on 2026-11-25 and I did not check what the erratum changed. All five citations were checked for retraction and expression of concern and were clean at that date. The mutational-burden and cell-of-origin prose is `src: recall`.
- > **THIS RECORD WAS WRITTEN WITHOUT MENTIONING THE FACE, AND THAT IS A SELECTION EFFECT WORTH NAMING.** The commonest Ewing primaries are femur, pelvis and chest wall, so the first draft of `toll` described limb salvage, limb-length discrepancy and amputation — and said nothing about the craniofacial minority, where the permanent consequence is a face that cannot be reconstructed and that grows asymmetrically for the rest of a childhood. The toll is carried by survivors, the register rates it with a single enum value plus prose, **and prose written from the central tendency silently drops the worst-affected tail.** Every record with a `toll` block and a varying primary site has this failure mode available to it, and nothing in the checker can see it.
- > **THE REGISTER HAS NO OTHER SARCOMA.** Not osteosarcoma, not rhabdomyosarcoma, not soft-tissue sarcoma, not the *CIC*- and *BCOR*-rearranged tumours this record distinguishes itself from. So the boundaries drawn in the mechanism witness point at nothing, and the comparison that would make this record legible — osteosarcoma, the other adolescent bone cancer, with no fusion and a chaotic genome — cannot be made.

### familial hypercholesterolaemia

`familial-hypercholesterolaemia` · `FND-D-0146` · managed · 9 holes

- Every scalar in this record is `recall` or `reasoning`. None of it has been read against a paper for this record.
- No `deaths` figure, and the reason is unlike the register's other absences. The deaths exist and are counted inside `ischaemic-heart-disease`; a fatal infarction at forty-five is filed as an infarction. So `know-gap` and `deliv-gap` are silent here, and the schema has no way to express "the burden of this record is inside that one". That shape probably recurs for every monogenic contributor to a common disease.
- "Under 10% diagnosed" is the number the whole record turns on and it is from memory. It is widely and consistently cited, which is not the same as having been checked, and it is the first thing a sourcing pass should settle.
- The prevalence shift from 1 in 500 to 1 in 300 is recounted from memory without the cohort studies that produced it, and the 1-in-300,000 figure for the homozygous form is the older order-of-magnitude estimate.
- The untreated survival figure is assembled from clinically ascertained families, who were ascertained because somebody died young. It overstates the untreated risk of the population-prevalence disease by an unknown amount, and the bias is in the same direction as `polycythaemia-vera`'s.
- Base editing of *PCSK9* is narrated in the `intervention` witness with no `moved` entry and no rating, because nothing has been approved. If a single infusion durably lowers LDL, this record's `intervention` becomes the first in the register to test whether `curative` can mean "the exposure is ended once" rather than "the disease is gone".
- `predictive: partial` is the rating with the clearest case for a neighbouring value, and the argument is in the witness.
- The `diagnosis` blocker carries no Engpass obstacle because none fits. **The shape — the test is cheap, available, already on the panel, and the question is not asked — appeared independently on `polycythaemia-vera` eight weeks earlier.** Two instances is the bar this corpus normally uses for minting something, and minting an obstacle is not this record's call.
- Lipoprotein(a) is named as a modifier and has no record of its own.

### IgE-mediated food allergy

`food-allergy` · `FND-D-0148` · unsolved · 7 holes

- `survival` is deliberately NOT rated. Rated, the axis would read "99.95% at ten years — alive and still dying of it", because `survival_outcome()` reads a rated survival on a `symptomatic` rung as `delayed`, and that sentence is false for a disease almost nobody dies of. This record forced buckets.yaml v6: a `window` that `recurs`, held shut by the patient, is the state *you survive, and you are never safe*. Log beside gaps.md #221.
- Every scalar is `recall` or `reasoning`. Prevalence should be anchored to a systematic review distinguishing self-reported from challenge-proven allergy; deaths to national fatal-anaphylaxis registries (the UK series is the best); none of this was checked.
- The LEAP figures (640 infants, ~17% versus ~3% peanut allergy at age five), the 2020 approval of the first peanut oral immunotherapy product, and the February 2024 approval of omalizumab for food allergy are from memory and should be cited before anything here is quoted.
- `prevention: risk-reduction` versus `prophylaxis` is a judgement call made here against the size of the LEAP effect; the rating is the register's to revisit.
- The stratum fractions (0.45 / 0.35 / 0.20) are reasoned from the age distribution of food allergy and should be checked against a population study; they will differ by country.
- The record's central claim — that the burden is the vigilance and the schema cannot hold it — is an argument about the schema, not a fact about the disease. It belongs in gaps.md as a candidate for a self-management or risk-bearing burden field, alongside `asthma`'s reliever note.
- No `residue` block: food allergy that resolves or is desensitised leaves no lasting damage that I know of, but the childhood nutritional effects of long multi-food avoidance may qualify and were not assessed.

### gastric cancer

`gastric-cancer` · `FND-D-0059` · curable · 8 holes

- Every scalar is `src: recall` or `src: reasoning`, and the strata fractions are global averages over a bimodal world — in Japan and Korea the early-stage fraction is far larger and in most countries far smaller.
- Cardia and non-cardia disease are counted together here and are diverging in opposite directions with different causes. They may deserve separate records.
- The magnitude of the refrigeration effect is an inference from time trends and ecological comparison rather than a measured quantity, and it is stated as the leading explanation rather than a settled one.
- The benefit of mass *H. pylori* eradication in preventing cancer is established in trials in high-incidence populations; whether it transfers to low-incidence populations, and at what cost in resistance, is unresolved.
- Oesophageal cancer shares the cardia boundary and is absent from this register. So is `hepatitis-b`, `cirrhosis` and now a fourth upstream entity — the queue keeps producing records whose causes are not yet written.
- > **AND THE SAME ABSENT RECORD IS THE FAR END OF AN EDGE RUNNING THE OTHER WAY.** *H. pylori* is this record's principal cause and is **inversely** associated with oesophageal adenocarcinoma and Barrett's oesophagus, by a route that appears to run through the very corpus atrophy that drives the cancer here — see `h-pylori-ulcer`'s holes for the figures and gaps.md #249 for why no field can hold a protective exposure. It sharpens the cardia-boundary problem above: **the agent's effect may change sign across a few centimetres of mucosa**, and the register has one record on one side of that line and none on the other.
- > **THE AGENT COUNTED AT WORLD SCALE, AND ONE THING THIS RECORD FILES AS A SUBTYPE RATHER THAN A CAUSE.** The IARC infection-attributable tally for 2024 (Rumgay et al., *Lancet Oncol*, 28 September 2026, doi:10.1016/S1470-2045(26)00307-4) attributes **about four percent of all cancer worldwide to *Helicobacter pylori* — on the order of 760,000 cases a year, the great majority of them this record.** That is the largest or joint largest of the twelve carcinogenic agents it counts; HPV is given the same four percent and some ten thousand fewer cases, which is a one percent gap between two modelled estimates, **so the superlative is not written here** (gaps.md #244). Nothing above is re-rated on it: the figure is consistent with this record's `prevalence` and with `witness.mechanism`, and it counts the *edge*, which is a quantity the schema has nowhere to put (gaps.md #247).
- > **AND THE PART THAT IS A GAP IS EBV.** The same tally attributes a share of gastric cancer to **Epstein-Barr virus**, on recent evidence, and makes EBV the fourth-largest carcinogenic infection in the world. This record holds EBV-associated disease as one of four molecular classes, and as a third of a `strata` row that selects checkpoint blockade — **a subtype and a biomarker, never a cause.** Whether it belongs in `witness.mechanism` beside *H. pylori* is a real question and is not answered here. EBV is also not a record in this register at all, though five records name it; **it was written as `ebv-infection` (FND-D-0149) on 2026-11-05**, and *H. pylori* itself acquired an agent record, `h-pylori-infection` (FND-D-0150), on 2026-11-07 — so both ends of this record's two largest causal edges are now nodes, and neither edge can still be written. Both of these were read on 2026-11-05 from the IARC news release and press coverage of the paper, **not from the paper itself.**

### genital chlamydia infection

`genital-chlamydia` · `FND-D-0120` · curable · 6 holes

- > **There is no Mondo term for genital chlamydia.** The parent covers trachoma and chlamydial pneumonia; the four children are the less common presentations. gaps.md #227's fifth instance, and the one where the missing term is by far the largest entity.
- > **The residue incidence is contested and moved downward.** Older figures for tubal damage after chlamydial infection derived from symptomatic hospitalised pelvic inflammatory disease; cohort data on screen-detected asymptomatic infection suggest much lower risk. **The register carries the lower figure and the uncertainty is real**, and it is exactly what the screening arithmetic turns on.
- > `intervention: curative` and `prevention: risk-reduction` together understate how good the treatment is and overstate how well the disease is controlled. The record's whole difficulty is that **an excellent cure and an excellent test have not obviously reduced the harm at population level**, and no axis holds that.
- > The arrested-immunity hypothesis is held as a `disputed` blocker rather than in the witness. If it is right it changes the sign of the intervention, and the register should not be seen to be asserting something that consequential on contested evidence.
- Incidence rests on modelled estimates over a largely asymptomatic infection with very uneven testing, and screening intensity itself changes the measured figure — so trends in reported cases confound the disease with the programme.
- Written from model recall. The English programme's narrowing, the Dutch trial, the absence of resistance and the koala vaccine are the parts most likely right; every number is the part most likely wrong.

### genital herpes

`genital-herpes` · `FND-D-0118` · managed · 6 holes

- > **The record is scoped to genital disease and the organism causes more.** Oral HSV-1 infection reaches several billion people; **herpetic keratitis is a leading infectious cause of corneal blindness in high-income countries**; herpes simplex encephalitis is rare and devastating. Each is arguably its own record and each has its own Mondo term. The genital scope was chosen because the question asked was about sexually transmitted infection.
- > **`residue` is holding two incommensurable things** — neonatal neurological damage, which is rare and catastrophic, and psychological distress from a permanent diagnosis, which is common and social. They share a field because nothing else will take them, and the incidence figure describes the second while the severity describes the first.
- > The distress figure is the least defensible number here. It is reasoned from a literature that is genuinely mixed: distress on diagnosis is well documented and its persistence over time much less so, and much of the research predates the current prevalence and the current stigma.
- > **A well-known negative result belongs in this record and is easy to omit.** HSV-2 infection is associated with roughly two- to three-fold increased HIV acquisition, and randomised trials of aciclovir suppression **did not reduce HIV acquisition or transmission.** The association is real and the obvious intervention failed, which is a caution about acting on associations of this kind and is not usually repeated alongside the association.
- > Genital HSV-1 is displacing HSV-2 in some high-income populations, so the average recurrence rate — and therefore the lived severity of this record — is changing without the biology changing.
- Written from model recall. Neuronal latency, aciclovir's selectivity mechanism, the vaccine failures and the USPSTF position are the parts most likely right; every number is the part most likely wrong.

### giant cell arteritis

`giant-cell-arteritis` · `FND-D-0189` · managed · 6 holes

- > **WHY FIFTY, AND WHY EUROPEAN ANCESTRY.** Both restrictions are robust and neither is explained. They are the sharpest clue the disease offers and nothing has been built on them.
- > **THE BURDEN FIGURE IS A SINGLE-REGION INCIDENCE AND IS LABELLED AS ONE.** No pooled global estimate was located, and the ancestry dependence makes extrapolation from a 93.9%-European cohort unsafe rather than merely imprecise. This is the register's usual problem — see `multiple-symmetric-lipomatosis` — arriving in a disease that is not rare where it occurs.
- > **MORTALITY IS NOT DEMONSTRATED AND THE RECORD THEREFORE CANNOT BE RANKED.** SMR 1.18 (0.83-1.52). With no `deaths` field, `knowledge_gap` and `delivery_gap` are both null and this record is invisible to every weighted view — the same structural hole `tinnitus` records from the disability side.
- > **`efficacy: 0.55` IS A 52-WEEK REMISSION RATE FROM ONE TRIAL** and is not a statement about sight preserved, which is what the disease is actually about. No trial has been powered on visual outcome, because the event is too rare once treatment starts promptly.
- > **THE RELATIONSHIP TO POLYMYALGIA RHEUMATICA IS UNSETTLED** and PMR is not a record. The toll citation here draws on a combined PMR-and-GCA cohort, which is the clearest sign that the register is holding one of a pair.
- > **TAKAYASU ARTERITIS IS THE MISSING SIBLING.** Large-vessel granulomatous vasculitis in the young, predominantly non-European, and absent here. The pairing would test whether the age and ancestry restrictions above are facts about GCA or artefacts of who gets looked at.

### gastrointestinal stromal tumour

`gist` · `FND-D-0180` · curable · 5 holes

- > **THIS RECORD'S MAIN VALUE IS AS A CONTROL FOR THREE OTHER RECORDS AND THE REGISTER CANNOT SAY SO.** `ewing-sarcoma` and `rhabdomyosarcoma` are blocked by an undruggable fusion transcription factor; `osteosarcoma` by having no recurrent driver at all; this one was transformed because its driver is a kinase. **The four together argue that the binding constraint is the target's molecular class, not the tumour's difficulty** — and there is no relation in either register for *this record is the positive control for that one*. Same missing `same_question_as` as gaps.md #258 and #259.
- > **`intervention: curative` IS DOING AWKWARD WORK AGAIN.** Localised disease is cured by surgery; metastatic disease is controlled and not cured, as the discontinuation data show. The record resolves to `curative` on the strength of the localised majority, exactly as `cellulitis` and `ewing-sarcoma` do, and the ⧉ flag will fire. **Three records in three days have hit this** — see the note in `ewing-sarcoma`'s holes.
- > **EVERY SURVIVAL AND INCIDENCE NUMBER IN THIS RECORD IS `recall`.** The pre-imatinib median survival, the imatinib-era median, the incidence, the stratum fractions, the adjuvant trial result and the resistance sequence are all from clinical knowledge rather than from a retrieved source. **For a record whose purpose is to be the comparison case, that is the weakest thing about it**, and the one citable fact I did retrieve — that most patients progress when imatinib is stopped — is in a small discontinuation study rather than in the pivotal trials.
- > **THE OVERDIAGNOSIS DENOMINATOR IS UNQUANTIFIED AND IT MATTERS FOR THE EFFICACY RATING.** Microscopic KIT-mutant lesions are common in older stomachs and almost all are inert. If a meaningful share of diagnosed low-risk GISTs are in that category, the 95% recurrence-free figure in the first stratum is partly a statement about finding harmless things. `thyroid-cancer` carries the same problem and the register's overtreatment flag, per gaps.md #254, fires on neither.
- > **THE WILD-TYPE AND SDH-DEFICIENT MINORITY IS A DIFFERENT DISEASE INSIDE THIS RECORD.** Ten to fifteen percent of patients, frequently young, often germline, metabolically driven, and unresponsive to the drug this record is about. They have no stratum of their own because they would be a fourth partition of a few percent, and they are the group for whom none of the good news here applies. **A record named after its druggable majority hides the patients the drug does not help** — the same structural criticism the Glossary's `cancer-associated fibroblast` card makes about naming.

### Glaucoma

`glaucoma` · `FND-D-0131` · managed · 5 holes

- > **THIS RECORD IS RATED FOR A SPECTRUM AND SHOULD PROBABLY BE STRATA.** Primary open-angle and primary angle-closure differ in mechanism, geography, presentation, prevention and treatment — one is silent and chronic, the other can be an acute painful emergency reversible by a laser. Rating them together produces an `efficacy` and a `prevention` value that describes neither well. Left as one record because the diagnostic failure that dominates the entry is common to both, and flagged here so a later pass can split it.
- > **EVERY NUMBER IN THIS FILE IS `recall` OR `reasoning`.** The 80 million prevalence, the roughly-half-undiagnosed figure and the nine-in-ten figure for low-income settings are quoted from memory and carry the record's whole argument. They are consistently reported and none is cited.
- > **`residue.incidence: 0.15` IS THE LEAST FIRM NUMBER HERE AND IT IS DOING A LOT OF WORK.** It attempts a single global figure for the fraction of diagnosed patients who lose useful vision, across systems where routine optometry finds people early and systems where nobody is found until they are blind in one eye. The true value differs by an order of magnitude between those settings, which arguably makes a single figure meaningless.
- > **NO `deaths` FIGURE MEANS THIS RECORD IS INVISIBLE TO SEVERAL DERIVED VIEWS**, by construction — `knowledge_gap`, `delivery_gap` and the burden-weighted chart all skip it. That is the register reporting its own limitation correctly rather than a defect in this file, and it is the argument for the disability-weighted sibling axis that `bucket-design.md` already says is missing.
- > Written from model recall. The mechanism, the asymptomatic-until-late pattern, the irreversibility and the standing of laser trabeculoplasty as a first-line option are the parts most likely right; every number is the part most likely wrong.

### glioblastoma

`glioblastoma` · `FND-D-0105` · partial · 9 holes

- > **No `window` block, and that is the finding.** Almost every other cancer here has one; glioblastoma is diffusely infiltrative before it is detectable, there is no premalignant phase, no screening, and no good reason to think earlier detection would change the outcome. **The register can record that a window exists and cannot record that one does not** — the field is simply absent, and absence reads as unrated rather than as a claim.
- > **The 2021 reclassification is a denominator change that improves reported survival without treating anybody** (gaps.md #90, #206, #184). Any survival series crossing 2021 compares two different diseases, and the `survival` axis added three days ago inherits the problem in its first week.
- > **`survival: 0.06` is mostly delay with a real tail of something like cure**, and gaps.md #216 says the axis cannot tell those apart. Glioblastoma is the mirror of `als`: same inability, opposite composition.
- > **MGMT is a predictive marker that identifies futility without offering an alternative.** The unmethylated majority receive temozolomide anyway because there is nothing else, which is `futile_treatment_risk` in its purest form.
- > **The tumour takes personality before it takes life** and no field holds that. `toll` records what treatment took; there is no column for what the disease takes that is not measurable function.
- > Burden figures are a sum over a category whose definition changed in 2021, and every scalar is `recall` or `reasoning`. Both burden values and both survival values are `sourceable`.
- > **UNTIL TODAY THIS REGISTER HELD NERVES IN CANCER ONLY AS DAMAGE DONE BY TREATMENT.** `prostate-cancer` prices the cavernous nerves, `head-neck-cancer` the facial nerve, `breast-cancer` taxane neuropathy, and `dipg` lists cranial nerve palsies as symptoms. **The word `perineural` appears in no record at all** — including `pancreatic-cancer`, where perineural invasion is close to universal. This record is the first to hold a nerve as part of the disease rather than as collateral, and the asymmetry across the other seven is a coverage gap of the same kind dentistry was.
- > **THE NEURAL AXIS MAY NOT GENERALISE AND GLIOMA MAY BE THE EASY CASE.** The synapse result was settled by optogenetics in a genetically tractable model of an electrically active organ with a measurable readout. **No equivalent exists for pancreas or stomach**, where the evidence is denervation in mice and confounded human observation. If the neural dependence of cancer turns out to be a property of tumours arising in the brain — made of cells whose normal job is to listen to neurons — then this record is special rather than first, and `FND-O-0025` should be read with that in front of it.
- > **AND IT COMPLICATES `regeneration-rate` (FND-O-0023) IN A DIRECTION THAT OBSTACLE DID NOT ANTICIPATE.** That record prices nerve injury as the irreducible toll of cancer operations that worked, and argues that repairable nerves would make those operations better. **If nerves feed tumours, a spared nerve may be a spared input**, and the surgical calculus acquires a second term with the opposite sign. Speculative, raised here rather than there because this is the record with the mechanism, and flagged because the obstacle was written four days ago without it.

### gonorrhoea

`gonorrhoea` · `FND-D-0117` · curable · 6 holes

- > **`efficacy: 0.95` is a snapshot of a moving frontier and the register has no way to say so.** The axis has been stable for eighty years across six drug classes because a replacement was always found; it would remain stable right up to the point where one was not. **A field that cannot fall until it falls catastrophically is a bad instrument**, and both `moved:` entries here are non-moves recorded to make that visible.
- > **The `deaths: 0` and the survival row are both technically honest and together they misrepresent the disease.** Eighty-two million infections, a survival gain of one part in a thousand, and a burden made of infertility and neonatal blindness. The residue field carries it; no ranking view in this register reads residue.
- > The residue incidence is close to unmeasurable in principle. Tubal damage follows infections that were asymptomatic and undiagnosed, presents years later as infertility, and is attributed to infertility. **The number is a reasoned estimate of something nobody counts.**
- Incidence rests on modelled estimates over a largely asymptomatic infection with very uneven testing — extragenital sites in particular are untested in most systems, so the true figure exceeds the estimate by an unknown margin.
- > The meningococcal B vaccine cross-protection finding is observational and the effect size varies between studies. It is recorded because it changed what the field thinks is possible, not because it is settled.
- Written from model recall. The drug-class sequence, natural competence, the pharyngeal reservoir and the NAAT surveillance problem are the parts most likely right; every number is the part most likely wrong.

### Graves' disease

`graves-disease` · `FND-D-0193` · curable · 6 holes

- > **THE PREVALENCE FIGURE IS NOT THIS DISEASE**, for the same two reasons as in `hashimotos-thyroiditis`: it is undiagnosed thyroid dysfunction in Europe, and the step to Graves' rests on iodine sufficiency. In iodine-deficient populations it would badly overstate this record.
- > **THE CURE'S COST IS A NAMED DISEASE AND THE SCHEMA CANNOT POINT AT IT.** `toll` says *permanent hypothyroidism*; it cannot say *see `hashimotos-thyroiditis` for what the rest of this patient's life looks like*. The register has `deprecated.see` for superseded records and nothing for *this record's treatment creates that record's patient*.
- > **`toll.incidence: 0.9` IS A STRANGE NUMBER AND THE FIELD FORCED IT.** Near-universal permanent hypothyroidism is the intended mechanism of cure, not a complication rate, and averaging it with uncommon surgical and drug harms produces a figure that is accurate and uninformative. The schema has one incidence per record and this disease needs two.
- > **NOTHING TARGETS THE ANTIBODY**, after decades of knowing exactly what it is. No approved therapy depletes TRAb-producing B cells or blocks the receptor. That is a live avenue nobody is walking down because gland ablation works, and it is the clearest case in the register of a complete mechanism going therapeutically unused.
- > **THYROID EYE DISEASE IS A SEPARATE PROBLEM INSIDE THIS RECORD.** It tracks the antibody rather than thyroid function, is worsened by radioiodine, can threaten sight, and has its own approved drug. It arguably deserves its own record and is held here because the antibody is the same.
- > **WHETHER GRAVES' AND HASHIMOTO'S ARE TWO DISEASES IS NOT SETTLED** and the register asserts that they are by holding two records. Patients occasionally convert between them; both involve thyroid autoimmunity in the same gland with overlapping genetics.

### Helicobacter pylori infection

`h-pylori-infection` · `FND-D-0150` · curable · 6 holes

- > **THE `gastric MALT lymphoma` STRATUM'S FRACTION IS WRONG AND DELIBERATELY SO.** 0.005 of colonised people do not develop gastric MALT lymphoma; the true figure is at least an order of magnitude smaller. It is written at the smallest value that keeps the strata summing to one while still giving the row a place, because **the fact that a cancer regresses on antibiotics alone is the strongest evidence in this record that the agent's cancers are the agent's.** The register has no way to carry a stratum that matters and is numerically negligible, which is gaps.md #5's neighbourhood from the opposite direction.
- > **`access: 0.10` IS NOT COMPARABLE WITH ANY OTHER `access` FIGURE IN THE REGISTER.** Every other record's denominator is patients; this one's is carriers, four in five of whom will never be ill. The derived `delivery_gap` and the landing page's single number both treat the two as the same kind of thing. **The figure is honest about this record and corrupting to any aggregate that includes it**, and that is a schema problem rather than a rating one.
- > **THIS RECORD AND `h-pylori-ulcer` NOW OVERLAP, AND THE BOUNDARY IS A CONVENTION RATHER THAN A FACT.** The agent lives here; peptic ulcer disease stays in FND-D-0001, which is the register's reference `curative` and the record nine others are calibrated against. The `peptic ulcer disease` stratum above exists to point at it, not to duplicate it. **A reader querying for *H. pylori* now gets two records and no statement of which is which**, and the same will be true of every agent that acquires an infection record beside a disease record — `hpv-infection` and `cervical-cancer` already have the shape.
- > **THE EFFECT MAY CHANGE SIGN AND NO FIELD CAN SAY SO.** Colonisation is inversely associated with oesophageal adenocarcinoma (pooled OR 0.52) and Barrett's oesophagus (0.64), most strongly for cagA-positive strains, and the association vanishes against reflux controls — so the route is the gastric damage, not oesophageal protection. Oesophageal cancer is not a record here and is queued. Figures, citations and the NordHePEP resolution are in `h-pylori-ulcer`'s holes; the schema problem is gaps.md #249.
- > **THE POPULATION-SCALE TOLL IS CHARGED TO NOBODY.** Mass eradication means mass macrolide and nitroimidazole exposure, and `toll` records only what a treatment does to the patient who receives it. Matsu is the single direct measurement and found no local resistance increase in one population of about 7,600 over fourteen years. **An externality measured once, in one place, is being asked to stand for a policy applied to three billion people.**
- > Every scalar here is `reasoning` or `recall`. Four quantities are cited — the prevalence proportions, the Matsu incidence reduction, the vaccine efficacy and the NordHePEP standardised incidence ratio — and all four were read on 2026-11-07 from PubMed abstracts, **not from the full texts.** `prevalence` is derived arithmetic over two published proportions and is the softest number in the record after `incidence`.

### peptic ulcer disease caused by Helicobacter pylori

`h-pylori-ulcer` · `FND-D-0001` · curable · 4 holes

- Why only a minority of colonised people ulcerate is not settled — host and strain factors are named but not assembled into a chain.
- Rising antibiotic resistance is eroding `efficacy` over time; the register needs to distinguish a rating that fell because the world changed from one that fell because we learned something.
- > **THE SAME ORGANISM IS INVERSELY ASSOCIATED WITH A CANCER, AND THE REGISTER HAS NO WAY TO SAY THAT AN EXPOSURE PROTECTS** (gaps.md #249). *H. pylori* colonisation is **inversely** associated with oesophageal adenocarcinoma — pooled OR **0.52** (95% CI 0.37-0.73) — and with Barrett's oesophagus, OR **0.64** (0.43-0.94); with **no** association for oesophageal squamous cell carcinoma, OR 0.85 (0.55-1.33), which is a useful internal control (Rokkas et al., *Clin Gastroenterol Hepatol* 2007;5:1413-7, PMID 17997357). **And the effect is concentrated in the cagA-positive strains** — Barrett's OR 0.39 (0.21-0.76) there — so on this evidence the more virulent organism is the more strongly inverse one. **It is almost certainly not protection of the oesophagus.** The pooled BEACON analysis found an adjusted OR of **0.44** (0.36-0.55) against population controls and **0.96** (0.67-1.37) against *reflux* controls (Hoffman/El-Serag et al., *Am J Gastroenterol* 2018;113:1148-55, PMID 29880962) — the association disappears once reflux is held constant, so the route runs through corpus atrophy and reduced acid output. **The protection is a side effect of the damage this record is about**, which is why it sits in `holes` and not in `witness.prevention`. **The actionable question is settled, and it is settled the other way.** NordHePEP followed **661,987 adults** given eradication therapy across five Nordic countries over 5,495,552 person-years, median 7.8 years, and found **no increase** in oesophageal adenocarcinoma: SIR **0.89** (0.82-0.97), falling to **0.73** (0.61-0.86) at 11-24 years, against SIR 0.99 for squamous carcinoma (Wiklund et al., *Gastroenterology* 2024;167:485-92, PMID 38513743). So nothing above re-rates this record: eradication stays `curative` with `toll: none`, and the trade-off the inverse association implies **does not appear in the only cohort large enough to see it.** Read 2026-11-07 from the PubMed abstracts, **not from the full texts.**
- > **THIS RECORD IS SCOPED TO A DISEASE AND THE WORLD TREATS THE AGENT AS THE ENTITY — ANSWERED 2026-11-07 BY `h-pylori-infection` (FND-D-0150).** `hpv-infection` and `ebv-infection` are infection records; until that one was written, *H. pylori* had only this file, and gaps.md #247's coverage table listed FND-D-0001 as the register's entire holding for the agent IARC credits with about four percent of all cancer worldwide. Its edges run to `gastric-cancer`, to gastric MALT lymphoma in `non-hodgkin-lymphoma`, to `anaemia`, and — inversely — to an oesophageal cancer record that still does not exist. **None of them could live here, because the subject of this file is the ulcer.** The `burden.note` above already refused to conflate infection with disease; this hole recorded that the refusal had a cost, and the cost has now been paid by splitting the records. **What remains open is the boundary.** The agent, its prevalence, the screen-and-treat argument, the vaccine and the oesophageal edge are all in FND-D-0150. **Peptic ulcer disease stays here**, because this is the register's reference `curative` and nine other records are calibrated against it. A reader querying for *H. pylori* now gets two records and no field tells them which is which.

### H5N1 avian influenza

`h5n1` · `FND-D-0047` · partial · 5 holes

- Every scalar is `src: recall` or `src: reasoning`, and this record's numbers are the least trustworthy in the register — not because the sources are worse but because the denominators are constructed by surveillance intensity. Do not quote the case fatality.
- The 2024-onward dairy cattle situation is recent, was moving quickly, and is the part of this record most likely to be wrong or out of date in its specifics. The general shape — sustained mammal-to-mammal spread in a farmed species, with mild human cases found by active surveillance — is the part worth relying on.
- Whether the mild conjunctivitis cases and the severe Asian pneumonia cases are usefully the same entity is unresolved, and the record declines to stratify for that reason.
- Seasonal influenza is absent from this register and is the natural contrast: the same virus family, an annual vaccine, hundreds of thousands of deaths a year, and none of the dread. It is in the queue.
- The register has no way to represent the counterfactual that is the entire reason this record exists, so everything above describes the wrong disease reasonably well.

### Hashimoto's thyroiditis

`hashimotos-thyroiditis` · `FND-D-0192` · managed · 5 holes

- > **THE PREVALENCE FIGURE IS NOT THIS DISEASE.** It is a European undiagnosed-thyroid-dysfunction rate with two reasoning steps attached, and it is the weakest number in the record. No global prevalence estimate for autoimmune thyroiditis specifically was located, in the commonest autoimmune disease there is.
- > **PERSISTENT SYMPTOMS ON ADEQUATE REPLACEMENT ARE REAL, COMMON AND UNEXPLAINED.** A substantial minority of biochemically euthyroid patients report continuing fatigue, weight and cognitive symptoms. Combination T4/T3 therapy has been trialled repeatedly with no consistent benefit at group level, while some patients insist on it. **`efficacy: 0.95` measures TSH and the complaint is about how people feel**, and the register has no field in which those two can disagree — which is the same hole `copd` and `measles` record from the other direction (gaps.md #98).
- > **THE DISEASE BOUNDARY IS A THRESHOLD ON A CONTINUUM.** Subclinical hypothyroidism is commoner than overt disease and whether to treat it is unresolved; antibody positivity without dysfunction is commoner still and is not disease. `prevalence` therefore depends on a cut-off somebody chose, which is gaps.md #90 arriving in the largest denominator it has yet had.
- > **NOBODY IS TRYING TO STOP THE AUTOIMMUNITY**, and this record does not claim that is wrong. But it means the disease's mechanism — which is `established` — has produced no therapeutic programme at all, which is the exact inverse of `../framing.org`'s complaint. A mechanism can be understood, complete, and commercially irrelevant because a cheap workaround exists.
- > **THE RELATIONSHIP TO `graves-disease` IS NOT MODELLED.** Same gland, same autoimmunity, opposite function, and patients occasionally convert between them. They are two records and the register has no way to say they are two faces of one process — if that is what they are, which is not established.

### human African trypanosomiasis

`hat` · `FND-D-0026` · curable · 6 holes

- Whether asymptomatic human carriers and skin-dwelling trypanosomes constitute a reservoir that blood screening cannot find. The elimination target rests on the answer.
- Whether transmission can actually be interrupted for gambiense disease, or only driven very low and held there indefinitely. Those imply completely different funding commitments.
- How much permanent neurological deficit follows cured stage 2 disease. The evidence is small case series, and a disease with eight hundred cases a year will not generate better. The `residue` figure here is the least supported number in this record.
- Who manufactures drugs for eight hundred patients a year once the disease is no longer newsworthy, and who pays for surveillance in countries that have been validated as free of it.
- `deaths` is marked `src: unknown` because mortality now tracks undetected infection, and undetected infection is by definition uncounted.
- Written from model recall. The melarsoprol mortality figure, the fexinidazole date and the gambiense/rhodesiense reservoir distinction are the parts most likely right; every number is the part most likely wrong.

### head and neck cancer

`head-neck-cancer` · `FND-D-0102` · curable · 7 holes

- > **Two `moved` entries record toll reductions and neither moves any derived figure** — organ preservation in 1991 and IMRT in 2011. `terms` reads `toll.severity`, which stays `catastrophic` because the severe cases still exist, and `reach` does not see toll at all. **The register cannot record a toll that became rarer without becoming milder** (gaps.md #183).
- > **`prevention: prophylaxis` is earned by one stratum.** The HPV vaccine prevents perhaps a fifth of this record outright and does nothing for the rest, and the axis applies to whole records (gaps.md #66, #109) — the same hole `cerebral-palsy` records for kernicterus.
- > **The two halves of this record have opposite incidence trends**, different causes, different prognosis and different prevention, and a single `mechanism`, `prevention` and `efficacy` value covers both. It is gaps.md #4 with the strata doing as much as strata can.
- > **The register has no field for the social consequence of the toll**, which in this disease is the outcome patients rank highest — eating and speaking in company. Elevated suicide among survivors is documented and has nowhere to go.
- > **No `residue` block, deliberately.** Almost all permanent damage here is inflicted by the treatment rather than left by the disease, so it belongs in `toll`; and field cancerisation is the *cause still present* rather than damage left behind, which is `copd`'s shape (gaps.md #97).
- > **`toll` reports one severity and this treatment has two.** Catastrophic harm (laryngectomy, feeding tube, osteoradionecrosis) at roughly 0.25 sits under near-universal `major` harm (xerostomia, dysphagia) at roughly 0.60, and the field can carry one pair. The derived `terms` reads the catastrophic one and the register loses the layer that affects most patients.
- > Burden is a **sum across four subsites** rather than a published figure, and every scalar is `recall` or `reasoning`. Both burden values sit in the `sourceable` tier and belong in the GBD pass rather than in memory.

### hearing loss

`hearing-loss` · `FND-D-0095` · managed · 6 holes

- > **`deaths: 0` and 430 million affected makes this gaps.md #182's strongest case, and every ranking view in the register puts it at zero.** The same arithmetic operates on real budgets — a major public insurer has excluded hearing aids by statute for sixty years.
- > **A large share of the remedy is environmental and appears in no field** (gaps.md #200). Captioning, hearing loops, interpretation and acoustic design remove disability without touching the patient, and `efficacy` and `access` are both patient-scoped.
- > **`contested: true` here means something the flag was not built for.** It records a population disputing that the entity is a pathology, not a dispute about a boundary — and the schema cannot tell those apart (gaps.md #201, #6).
- > **A substantial and unquantified share of this record is iatrogenic**, caused by aminoglycosides and cisplatin that other records in this register describe as necessary. Nothing links them (gaps.md #160).
- > `efficacy: 0.75` describes device benefit in people who use a device, and a third to a half of dispensed hearing aids are not used. **Fitting is not the outcome and the field measures fitting.**
- > Every scalar is `recall` or `reasoning`, against a WHO world report with unusually good global estimates that is not cited here.

### heart failure

`heart-failure` · `FND-D-0100` · partial · 6 holes

- > **Four mortality-reducing drug classes, mostly generic, and a small percentage of eligible patients get all of them at target dose** (gaps.md #210). No blocker kind in this register is the prescriber: `adherence` is the patient, `cost` is not binding where most of the shortfall is, and `logistics` and `policy` are both approximations.
- > **Mondo issues a disease identifier and GBD models it as an impairment** (gaps.md #211), so the register's two external dependencies disagree about whether this is a cause of death. `anaemia` has the same problem and the same zero.
- > **Half the record has an unresolved mechanism and thirty years of neutral trials**, and the register rates one `mechanism` for both halves.
- > **The ejection fraction thresholds are conventions narrower than the test's own measurement error**, and they decide which treatments a patient is offered (gaps.md #90, #180).
- > **Recovered ejection fraction is an induced remission proven by a withdrawal trial not to be a cure** — the cleanest case in the corpus for gaps.md #205, and there is no field for it.
- > Every scalar is `recall` or `reasoning`, and this record has unusually good public data behind it — national heart failure audits and large registries report exactly the prescribing figures the `policy` blocker rests on, and none is cited.

### hypermobile Ehlers-Danlos syndrome

`heds` · `FND-D-0019` · unsolved · 7 holes

- No gene, no biomarker, no animal model, and therefore no way to assemble a cohort that anyone else can reproduce. This sits upstream of every other hole, exactly as it does in ME/CFS.
- Whether hEDS is one condition, several pooled, polygenic, or the tail of a normal distribution. Four possibilities implying four different research programmes, and no way to choose between them yet.
- Prevalence is contested by an order of magnitude and is a function of criteria version. See gaps.md #33 — this is the third distinct failure of the burden field.
- Whether early physiotherapy alters the long-run trajectory. Believed, acted on, and poorly trialled. The window in this record leans on it.
- Surgical outcomes have no denominator: how many hEDS patients are operated on, and how many are made permanently worse, is not published anywhere the author is aware of. The toll incidence figure is reasoning, not measurement.
- The strength of the POTS and MCAS associations, and whether they are causal, shared-cause, or ascertainment artefacts of the same specialist clinics.
- Written from model recall. The 2017 criteria structure and the twelve-of- thirteen molecular picture are the parts most likely right; every number here is the part most likely wrong.

### chronic hepatitis B

`hepatitis-b` · `FND-D-0075` · managed · 6 holes

- > **`access: 0.08` has a contested denominator and that is the substantive point, not a caveat.** About 3% of all infected people are treated; the share of *eligible* people treated depends on eligibility criteria that WHO expanded in 2024, moving the denominator without moving a patient (gaps.md #162, #141).
- > **The prevalence figure was revised down by tens of millions by a change in modelling**, which is #141's shape in the largest chronic-infection record here.
- > **The deaths belong to other records.** Hepatitis B kills through cirrhosis and hepatocellular carcinoma; `liver-cancer` is held and `cirrhosis` is queued, and the register cannot express that this record is upstream of both (gaps.md
- > The strata fractions divide a natural history whose phases are descriptive labels rather than understood states, and whose boundaries move with guidelines. The middle stratum in particular is sized by a judgement rather than by biology.
- > `residue: 0.15` mixes treated and untreated natural history. Treatment lowers it substantially and does not abolish it, and the record has one number.
- > Regional heterogeneity is severe and averaged away: the Western Pacific and sub-Saharan Africa dominate prevalence, with different genotypes, different transmission ages and different cancer risk, and this record is a global mean of all of it.

### chronic hepatitis C

`hepatitis-c` · `FND-D-0002` · curable · 2 holes

- Why a minority clear the virus spontaneously while most do not is incompletely explained.
- No vaccine, which matters for reinfection in ongoing-exposure populations and means elimination depends entirely on find-and-treat.

### HIV infection

`hiv` · `FND-D-0004` · managed · 3 holes

- The latent reservoir: its size, anatomic distribution and how to measure it are all contested, and everything about cure depends on them.
- No vaccine, after four decades and several large failed trials. Whether broadly neutralising antibodies change this is open.
- `access` is the largest remaining source of death, and it is geographically concentrated rather than uniformly thin.

### anogenital HPV infection

`hpv-infection` · `FND-D-0119` · preventable · 7 holes

- > **The overlap with `cervical-cancer` and `head-neck-cancer` is substantial and was managed by scoping rather than resolved.** Whether the register should hold an infection and its cancers as separate records, or the cancers as strata of the infection, is genuinely open. The current arrangement means the vaccine's most important effect is recorded in three places and its coverage figure in none.
- > **THIS HOLE WAS CLOSED AND THE RECORD WENT ON SAYING IT.** It read *"four HPV-attributable cancers have no record at all — anal, vulvar, vaginal and penile."* All four were written as FND-D-0123 to FND-D-0126 and the finding is gaps.md #240. The sentence stayed here, true-looking and false, until an unrelated reading pass caught it on 2026-11-05. **A hole that names a missing record goes stale the day the record is written**, and #242's complaint runs the other way — it is about a record exposing a hole, not about a record closing one and nothing noticing.
- > What replaces it is the level above, and it is the first hole here restated with a number. The IARC infection-attributable tally for 2024 puts HPV at **about four percent of all cancer worldwide — on the order of 750,000 cases a year**, which is one of the two largest of the twelve carcinogenic agents it counts — *Helicobacter pylori* is given the same four percent and some ten thousand more cases, a gap of about one percent between two modelled estimates, so neither is "the largest" on this evidence. **Those cases are distributed across six records in this register and no file can add them up**, because the causal edge from this record to each of them exists only in prose and carries no quantity. That is gaps.md #247, and it is why the vaccine's coverage figure has no home (#109, #236).
- > `deaths: 0` is correct and is the fourth instance of a subset-of-another-record zero. The register now has enough of these that the pattern is a schema problem rather than a series of individual notes (gaps.md #182, #211).
- > **Survival is deliberately not rated, for a reason distinct from #226 and `cervical-cancer` and `head-neck-cancer`. Rating it here would either duplicate those figures into an axis that is supposed to be comparable across records, or report ~1.0 for an infection whose whole significance is the cancers it causes. **Neither is honest, and the axis has no way to say "rated elsewhere".**
- The prevalence and incidence figures are weak: most infection is transient, asymptomatic and untested, and point prevalence depends heavily on the age structure of whoever was sampled.
- Written from model recall. The VLP immunology, the epithelial life cycle, the Scottish and English post-vaccination results and the single-dose recommendation are the parts most likely right; every number is the part most likely wrong.

### Huntington's disease

`huntington` · `FND-D-0005` · unsolved · 3 holes

- Cell-type selectivity: why striatal medium spiny neurons first, when HTT is expressed everywhere. Nothing about treatment is likely to be settled while this is open.
- Whether huntingtin lowering is therapeutic at all, at what dose, in what tissue, at what age — the tominersen failure did not answer it either way.
- Somatic repeat instability as a modifier of onset is a live and relatively recent line that could redraw the target.

### hypertension

`hypertension` · `FND-D-0084` · managed · 6 holes

- > **`restored` derives cleanly and the derivation is empty.** The treated patient has no permanent toll and the disease leaves no residue — because hypertension has no natural history of its own. Everything it does is in `stroke`, `ischaemic-heart-disease`, `chronic-kidney-disease` and the queued heart failure and dementia records (gaps.md #179, #160).
- > **`prevalence: 1.28e9` is a policy output.** Two guideline bodies place the threshold differently and the difference is tens of millions of people in the United States alone. Any figure quoted here should carry the threshold with it.
- > **`access: 0.25` was chosen so that reach reproduces the observed 21% control rate**, which makes it a fitted parameter rather than an independent estimate. It is the honest way to encode a cascade in two fields and it should be read as such.
- > The `secondary` stratum's 10% is the upper end of published prevalence for primary aldosteronism plus the other causes, and the true figure is contested precisely because so few people are screened — **the denominator depends on looking.**
- > **Isolated systolic hypertension in the elderly, and the whole question of treatment targets in frailty, are folded in without comment**, and they are where the falls in `toll` concentrate.
- > Every scalar is `recall` or `reasoning`, in the best-measured risk factor in epidemiology.

### idiopathic hypersomnia

`idiopathic-hypersomnia` · `FND-D-0183` · managed · 8 holes

- > **`mechanism: none` IS THE RECORD'S CENTRAL CALL AND `correlates` IS DEFENSIBLE.** For `correlates`: female predominance, consistent age of onset, sleep inertia as a specific feature, and a 2026 incidence analysis tying peaks across these disorders to influenza seasons. Against, and the reason the record says `none`: those are features of the phenotype and of who gets diagnosed, not associations with anything causal, and **the strongest candidate mechanism of the last fifteen years is unsettled enough that this file declines to cite it.** Jeremy's call.
- > **EVERY NUMBER IN THIS RECORD INHERITS A 25% REPRODUCIBILITY AND THE SCHEMA CANNOT PROPAGATE THAT.** Prevalence, strata fractions, efficacy and access are all stated for a population defined by a test that reclassifies three quarters of it on retest. **The uncertainty is not in the measurements; it is in the membership.** No field here can say *this number describes a group whose boundaries move*, and a reader will take 1.1e-4 and 0.55 as if they described a stable set of people.
- > **THE EFFICACY VALUE IS LOWER THAN THE TRIAL AND HIGHER THAN THE WORLD.** 0.55 is reasoned: the trial randomised 115 of 154 enrolled, so a quarter never reached a stable dose and belong in the denominator. But the trial population was recruited at fifty specialist sleep centres, which is not where most people with this diagnosis are, and the third stratum — everyone outside the United States — cannot get the drug at all. **`src: reasoning` is doing a lot of work and it should be read sceptically.**
- > **THE BOUNDARY WITH `me-cfs` AND WITH NARCOLEPSY TYPE 2 MAY NOT BE REAL, AND THE REGISTER NOW HOLDS BOTH SIDES OF IT WITHOUT A RELATION TO SAY SO.** Narcolepsy type 2 differs from this by one threshold on the same unstable test, and the two reclassify into each other. `me-cfs` is a separate record that **does not mention sleep once**, while fatigue, unrefreshing sleep and cognitive slowing are common to both. The quote that prompted this record was a patient describing the overlap from the inside. **There is no `same_question_as` relation** — gaps.md #258's third or fourth arrival — so a reader cannot see from either record that the other might be the same illness.
- > **THE LONG-SLEEP-TIME STRATUM SPLITS A GROUP THE NOSOLOGY MERGED.** The third edition of the International Classification of Sleep Disorders removed *idiopathic hypersomnia with long sleep time* as a subtype. This record reinstates it as a stratum because the phenotype is clinically distinct and the trial itself ran a post-hoc analysis on sleep time. **That is a judgement against a standards body and it is flagged rather than hidden.**
- > **THERE IS NO `deaths` FIELD AND THERE PROBABLY SHOULD BE A NUMBER.** Severe hypersomnolence impairs driving; these disorders carry excess accident risk as a group. Nobody has attributed deaths to this diagnosis, and a diagnosis this unstable could not carry the attribution — **so the record omits the field where there is probably a real figure.** The first draft wrote `value: unknown`, which **no other record in the corpus does**; the field is optional and omitting it is the form the register already has.
- > **NO MONDO ID.** `mondo: unresolved`, which makes 39 of 183 records. This one almost certainly has an identifier and the resolver has not been run.
- > **KLEINE-LEVIN SYNDROME IS ABSENT AND IS THE OTHER HALF OF THIS PROMPT.** Recurrent hypersomnia with episodes of weeks' duration, cognitive and behavioural disturbance, and complete return to normal between — in teenagers. It is a genuinely different shape from anything in this register, which holds nothing episodic and neurological, and it is not in this record because it is not this disease.

### idiopathic pulmonary fibrosis

`idiopathic-pulmonary-fibrosis` · `FND-D-0108` · partial · 6 holes

- > **`survival: a chance` at 0.30, and nobody here is cured** — the third record after `als` and `pancreatic-cancer` where the band cannot distinguish surviving from dying slowly (gaps.md #216).
- > **`residual: true` on a disease with a named common risk allele.** IPF is defined by exclusion, so the flag is correct, and MUC5B and telomere biology mean "we found nothing" is no longer true. **The flag records how the diagnosis is made, not how much is known**, and those have come apart here.
- > **The survival benefit of the only two drugs is supported by surrogate and observational evidence and cannot now be tested**, because withholding an approved therapy is not acceptable. The register's `efficacy` axis cannot express *"clearly worth taking, effect on lifespan unproven"*.
- > **No `residue` block.** The lost lung function is the disease still doing it, which is `copd`'s exact shape (gaps.md #97) — and it terminates rather than accumulating, as in `als`.
- > **`toll: minor` beside a three-to-five-year median survival reads as good news**, the same pairing `prion-disease` and `als` produce. Almost everything permanent here is inflicted by the disease and the schema records what treatment took.
- > Burden figures are `recall` and probably undercounts — death certification frequently records pneumonia or respiratory failure. Both survival values are `sourceable`.

### seasonal influenza

`influenza` · `FND-D-0077` · preventable · 6 holes

- > **`intervention: symptomatic` is a judgement call and the record says so.** It follows the 2014 analysis of the full clinical study reports. A reading that weighted observational data in hospitalised patients more heavily would rate `disease-modifying`, and would then disagree with the evidence hierarchy this register otherwise applies.
- > **It also disagrees with `h5n1`, deliberately**, and the register has no way to flag that two records rate the same intervention differently on purpose.
- > **`efficacy: 0.35` is a mean over an annually redrawn distribution** and is the wrong shape of number for this record. The vaccine effectiveness figure, which is the one that matters, is not on any axis at all because `efficacy` describes treatment (gaps.md #166, #109).
- > The deaths figure is respiratory-only and modelled. Including cardiovascular and other non-respiratory deaths raises it substantially, and those deaths are counted in other records here.
- > Seasonal and pandemic influenza are split between this record and `h5n1`, which is defensible and means neither holds the thing that actually matters most — that the same surveillance, manufacturing base and antiviral class serve both, so the seasonal programme is the pandemic programme's standing capability.
- > Every scalar is `recall` or `reasoning`. Influenza has better public surveillance data than almost anything else in this register and none of it is cited here.

### chronic insomnia disorder

`insomnia` · `FND-D-0203` · curable · 7 holes

- > **`kind: disease` RATHER THAN `complaint`, AND THE DECISION IS ARGUABLE.** `SCHEMA.md` reserves `complaint` for a presentation and notes that rating the mechanism of one is a category error — and `diagnostic: complaint` is exactly what this record carries. **What tips it to `disease` is that a drug designed from a mechanism treats it**, which `low-back-pain` and `tinnitus` cannot say, and that chronic insomnia disorder has criteria requiring persistence and daytime consequence. If the register ever makes `complaint` the default for symptom-defined entities, this record should move and `mechanism` should become `n/a`.
- > **`intervention: curative` IS THE RATING TO CHALLENGE FIRST.** It rests on CBT-I being finite with durable benefit, and the durability evidence runs to 48 weeks, not years. If recurrence is the norm rather than the exception the honest rung is `disease-modifying`, and `capability` and the quadrant move with it.
- > **MOST OF THE TREATED POPULATION RECEIVES THE WRONG TREATMENT AND NO AXIS SHOWS IT.** `efficacy` is rated on CBT-I; most patients get a hypnotic. `access: 0.15` carries this, but `reach` then reads as *the fraction getting an effective treatment* while in most records it reads as *the fraction getting the treatment*. **Fourth record to hit the missing field for "a treatment in common use that the evidence does not support"** — after `bells-palsy` (aciclovir), `low-back-pain` (opioids, imaging) and `mitochondrial-disease` (the vitamin cocktail).
- > **THE SCALABLE SUBSTITUTE EXISTS AND IS NOT DEPLOYED, WHICH MAKES THIS A HARDER ACCESS FAILURE TO EXCUSE.** Digital CBT-I matches face-to-face delivery and needs no therapist per patient. **So the binding constraint is not the supply of clinicians** — it is that nobody is responsible for getting a digital programme to one adult in ten. That is a `logistics` and `policy` failure in a condition where the technology problem is already solved.
- > **NO `ylds`, AND THIS RECORD IS NEARLY ALL DISABILITY.** With no deaths and no YLD figure it is invisible to both burden operators, and is the 55th such record. `ylds_ingest.py` is the fix; GBD's cause naming for insomnia was not checked and may not exist, in which case it will stay invisible.
- > **SECONDARY INSOMNIA IS NOT PARTITIONED OUT.** A large share of the 10% belongs to `depression`, chronic pain, `sleep-apnoea`, menopause or substances. **The register has no way to mark a prevalence that overlaps another record's population**, and summing prevalences across this corpus would double-count here badly.
- > **THE INSOMNIA-TO-DEPRESSION DIRECTION IS UNRESOLVED AND BEARS ON TWO RECORDS.** Insomnia predicts later depression prospectively over 20 years. If it is causal, treating insomnia is depression prevention and `depression`'s `prevention` axis is understated. If it is prodrome, neither record changes. Nothing here settles it and the claim is not made.

### invasive aspergillosis

`invasive-aspergillosis` · `FND-D-0110` · curable · 7 holes

- > **CHRONIC PULMONARY ASPERGILLOSIS IS MISSING AND IS PROBABLY THE LARGER BURDEN.** It colonises healed cavities — most often left by tuberculosis — affects on the order of one to two million people, progresses over years, is treated suppressively rather than curatively, and carries five-year mortality comparable to many cancers here. **It is the residue of another record's disease, and it is itself a disease**, which is a relationship the register has no way to hold. It also has no MONDO term, checked on the day this record was written. It needs its own record.
- > Allergic bronchopulmonary aspergillosis is likewise absent — several million people, mostly with asthma or cystic fibrosis, and a different disease again. **One genus, three records, and this is one of them.**
- The burden figures are order-of-magnitude estimates from modelled at-risk populations, not counts, and antemortem diagnosis is insensitive enough that the true incidence is unknown. Falling autopsy rates mean the historical comparison is unreliable in a direction that is not correctable.
- > Attributable mortality cannot be cleanly separated from the mortality of the underlying condition. **A patient with relapsed leukaemia and invasive aspergillosis is not straightforwardly killed by either**, and every figure in this record inherits that ambiguity.
- The strata fractions are reasoned from the shape of published case series, not measured, and the ICU/virus-associated stratum in particular is a moving target that grew during COVID-19 and may be shrinking again.
- > Global azole resistance prevalence is patchy and contested — a few percent in some surveillance, well above ten in others, with real geographic variation and real differences in how isolates were selected. **The trend direction is better established than the level.**
- Written from model recall. The voriconazole trial, the agricultural resistance mechanism and the diagnostic difficulty are the parts most likely right; every number is the part most likely wrong.

### ischaemic heart disease

`ischaemic-heart-disease` · `FND-D-0042` · partial · 5 holes

- Every scalar here is `src: recall` or `src: reasoning`. The deaths figure is the most load-bearing number in the register and it must be sourced before anything is published, because this single record dominates any burden-weighted view.
- `efficacy: 0.75` is a construct rather than a measurement. There is no natural "fraction of patients in whom treatment works" for a therapy that shifts a risk distribution rather than curing individuals, and the number chosen here reflects target attainment, not lives saved. A different defensible reading would give a very different figure.
- The residue incidence depends heavily on reperfusion timing and on the definition of clinically significant ventricular dysfunction, and the estimate here is not tied to either.
- Whether ischaemic heart disease and stroke should be one record or two is unresolved. They share most of their mechanism, most of their risk factors and most of their prevention, and they differ completely in residue. Stroke is roughly 6.6 million further deaths a year and is not in this register.
- Ischaemia and infarction with non-obstructive coronary arteries — disproportionately affecting women, historically dismissed, and with much less to offer therapeutically — is a genuine parallel population that this record flattens into its averages.

### Kawasaki disease

`kawasaki-disease` · `FND-D-0191` · curable · 6 holes

- > **NO CAUSE, AFTER SIXTY YEARS.** Named first in 1967 and still without an organism, antigen, antibody or animal model. This is the hole the whole record is organised around, and it is `mechanism: correlates` rather than `none` only because the epidemiological associations are strong and repeatable.
- > **WHY IVIg WORKS IS UNKNOWN.** A treatment given to essentially every patient worldwide for forty years, with no established mechanism. The register has `intervention: curative` and `mechanism: correlates` in the same file, which is an honest reading and an uncomfortable one.
- > **THE GEOGRAPHIC GRADIENT HAS NO FIELD AND NO EXPLANATION.** Twenty to thirty times commoner in Japan and Korea than in many European populations, persisting in emigrants. The burden figure in this record is a Korean rate and is labelled as such; applying it globally would be wrong by more than an order of magnitude in either direction depending on the population.
- > **THE RESIDUE ARRIVES DECADES LATE AND LANDS IN ANOTHER RECORD.** A coronary aneurysm at two causes a myocardial infarction at thirty, which is counted as `ischaemic-heart-disease`. `residue` holds what the disease left in the patient; it has no way to say *and it will be attributed elsewhere in forty years*.
- > **THE RISK SCORES DO NOT TRANSFER BETWEEN POPULATIONS**, which means `predictive: partial` is partial in Japan and closer to absent elsewhere. The axis has one value per record and this disease appears to need two.
- > **MIS-C IS NOT THIS RECORD AND IS NOT A RECORD.** The multisystem inflammatory syndrome in children that followed SARS-CoV-2 infection overlaps Kawasaki disease clinically, has a known trigger, and is a separate Mondo term. Its existence is the strongest evidence yet that a Kawasaki-like syndrome can follow an identified infection — and the register holds neither the comparison nor the entity.

### Keloid scarring

`keloid` · `FND-D-0140` · unsolved · 8 holes

- > **THIS RECORD IS LOAD-BEARING FOR A CANCER OBSTACLE AND HAS NO WAY TO SAY SO.** `accessory-cell-sign` (FND-O-0026) asks whether the cells a tumour recruits are helping it or holding it back, and its best negative control is this record: a wound-healing programme with recruited fibroblasts, matrix deposition and growth beyond the original boundary, which never becomes cancer. **Engpass's `claims` take `unblocks: <disease>`, and keloid is not unblocked by that question — it constrains it.** The register has a relation for *this obstacle would help this disease* and none for *this disease is the control for this obstacle*, which is why the link lives in two prose paragraphs and gaps.md #258 rather than in a field.
- > **THE PREVALENCE NUMBER IS THE WEAKEST IN ANY RECORD IN THIS PASS AND THE RECORD SHOULD NOT BE USED FOR SCALE.** The quoted population frequencies span more than an order of magnitude and come from clinic series, not surveys. If the true global figure is a tenth of the estimate here, every ranking that includes this record changes and none of its qualitative claims do.
- > **A HOLE THIS RECORD WAS WRITTEN TO LOG AND THE REGISTER TURNED OUT TO HAVE ALREADY CLOSED, WHICH IS WORTH RECORDING IN THAT DIRECTION FOR ONCE.** `reach` is efficacy multiplied by access, so a treatment that is universally available and does not work produces the same number as one that works and does not arrive — 0.245 here, which is `barely` on the delivery bands, which would have earned the `cannot-reach-people` tag saying *"it works and it does not arrive"* about a disease whose truth is *"it arrives and it does not work."* **It does not fire**: `delivery` is withheld entirely when `capability` is `unsolved`, so this record derives `—` and carries no such tag. The gate was already there. **THE UNDERLYING AMBIGUITY IS STILL REAL FOR EVERY RECORD ON THE OTHER SIDE OF THAT GATE.** Among records with a real capability, a low `reach` still cannot say which of its two factors produced it, and the buckets read the composite. Keloid is protected by an accident of its own hopelessness rather than by the derivation distinguishing the two states.
- > **THE EFFICACY LITERATURE IS CONTAMINATED BY THE DIAGNOSTIC BOUNDARY THIS RECORD RESTS ON.** Hypertrophic scars regress on their own and are routinely included in keloid series. Any treatment studied in a mixed population looks better than it is, and `efficacy: 0.35` is a reasoned estimate over a literature with that bias baked in — biased upward, so the honest reading is that this record is optimistic.
- > **THERE IS NO ANIMAL MODEL BECAUSE NO OTHER SPECIES DOES THIS**, which is tagged `no-model-system` below and belongs in the holes too: it means every mechanistic claim in this record comes from cultured fibroblasts or from excised human tissue, both of which are the disease removed from the conditions that produced it.
- > **THE REGISTER HAS NO FIELD FOR STIGMA OR DISFIGUREMENT AND IT IS MOST OF WHAT THIS DISEASE DOES.** `witness.intervention` carries it in prose, and only because the `residue` block it was first written into turned out to be the wrong home. `noma` and `obstetric-fistula` have the same hole and it is now three records; nothing in the derived views, the buckets or the query language can see it. **A condition with zero deaths whose entire burden is appearance is invisible to every ranking this register produces**, which is the same argument the non-mortality pass was started to make.
- > **THE CITATION OF `growth-control` IS NOT INDEPENDENT EVIDENCE** — same declaration as the other two records in this trio. This one has the strongest substantive claim on the obstacle and was still written to order.
- > Written from model recall. The clinical description, the excision recurrence problem, the ancestry association, the site distribution and the absence of an animal model are the parts most likely right; every fraction is the part most likely wrong.

### Kleine-Levin syndrome

`kleine-levin-syndrome` · `FND-D-0184` · unsolved · 9 holes

- > **THE REGISTER CANNOT SAY WHAT THIS DISEASE IS, AND THE FIELD THAT WOULD IS IN THE WRONG BLOCK.** `survival.course` is the only place the schema records how a disease moves through time. Its values are `acute` and `chronic`; this one is relapsing-remitting with full recovery between attacks and spontaneous remission after about fourteen years. **And `course` is nested inside `survival`, which this record does not have, because nobody dies** — so even the wrong vocabulary is out of reach. The field was added because six acute infections were being described as *"alive and still dying of it"*, which was false. **This is the same defect one disease further on**, and a third value — `episodic` — plus a home outside the mortality block is the minimal fix. gaps.md #216's *"Tempo is still nowhere in the schema"* is the general statement; this is its sharpest instance.
- > **`ongoing: low` AVERAGES TWO STATES THAT SHARE NOTHING.** Eleven months of no treatment at all and a fortnight of total incapacity are one number here. Every axis in this record has the same problem to a lesser degree — `efficacy` means something different inside and outside an episode — and the schema has one value per axis per disease.
- > **EVERY NUMBER IN THE BURDEN BLOCK IS MINE.** Prevalence is a recalled order of magnitude; incidence is derived from it and the duration; there is no registry and no population study. **And the diagnosis requires at least two episodes, so every prevalence figure excludes everyone in their first year of the disease** — a denominator defined by having already had the disease long enough to be recognised.
- > **THE DEFINING FEATURE IS UNDER REVISION AND THE RECORD STILL LEANS ON IT.** Complete normality between episodes is what separates this from `idiopathic-hypersomnia`, and a third of patients may have persistent mild cognitive impairment with altered inter-episode blood flow. The record keeps the classic description, flags the contest in `residue` and in a null `moved` entry, and **does not resolve it, because a systematic review of ten imaging studies is a signal and not a settlement.**
- > **STRATA FRACTIONS ARE REASONED AND THE THIRD STRATUM MAY NOT BELONG.** 0.70 / 0.20 / 0.10 is a judgement from the case-series literature, not a measurement. And *secondary* Kleine-Levin — after head injury, encephalitis or in a genetic syndrome — may be a different disease that shares a shape. **It is a stratum because the register has no way to say *this may not be the same thing*.**
- > **`intervention: symptomatic` TURNS ON LITHIUM AND LITHIUM HAS NEVER HAD A TRIAL.** If lithium genuinely reduces relapse frequency it is disease-modifying by this register's own ladder, and the rating is one step too low. The evidence is observational and the disease is rare enough that it may stay that way. **Jeremy's call**, and it is the single rating in this record most likely to be wrong.
- > **THE THREE-RECORD LADDER IS THE MOST USEFUL THING HERE AND NOTHING CAN STATE IT.** `narcolepsy-type-1` `established` · this record `correlates` · `idiopathic-hypersomnia` `none`, for one presenting complaint. No relation exists for *these records are three answers to the same question* — the fifth arrival of gaps.md #258's missing `same_question_as`, and the second this week.
- > **THE CHECKER FOUND THIS RECORD'S PROBLEM BY ITSELF, AND THE ANSWER TO ITS QUESTION IS "NEITHER".** Writing the file produced a warning that is better than the prose it was warning about: *"residue on a record with no capability — check that the episode ENDS (self-limiting, like dracunculiasis) rather than the disease still causing the damage (progressive, like Huntington's)."* **Both halves of that question are the wrong question here.** The episode ends, like dracunculiasis. The disease also ends, after about fourteen years, which dracunculiasis does not. And the damage is neither the episode's nor progressive: **it is the cumulative absence of a person from their own adolescence**, which no episode caused and no tissue records. The warning is kept rather than silenced. **A checker written to tell self-limiting from progressive has run into a third thing and said so**, which is the fourth face of the missing `episodic` concept in this file — after `survival.course`, after `ongoing`, and after the absent `window`.
- > **NO MONDO ID.** 40 of 184 records now. This one certainly has an identifier.

### leprosy

`leprosy` · `FND-D-0035` · curable · 6 holes

- Why new case detection has been flat at around 200,000 a year for two decades. Whether that is a stable transmission equilibrium or a stable detection capacity is the question, and the two imply opposite responses.
- What triggers leprosy reactions, and who will have one. This is where the disability comes from and nothing predicts it.
- How transmission actually works, and why so few of the exposed develop disease.
- How many people are living with leprosy-related disability. Three to four million is the figure in circulation and it rests on old surveys; the population is by definition no longer in any treatment register.
- Whether the 2000 elimination declaration caused the plateau, or coincided with it. The programme integration that followed is documented; the causal claim is widely argued and remains an inference.
- Written from model recall. The Ridley-Jopling spectrum, the inability to culture the organism, the MDT regimen and the registered-prevalence definition are the parts most likely right; every number is the part most likely wrong.

### listeriosis

`listeriosis` · `FND-D-0152` · curable · 4 holes

- > **THE PRINCIPAL HOLE IS IN THE SCHEMA, NOT IN THE SCIENCE, AND THIS RECORD WAS WRITTEN TO FORCE IT.** `efficacy` is defined as a fraction of patients, and in the pregnancy-associated stratum the patient lives and the fetus dies. Rated honestly on its own terms the stratum reads 0.99 — the best number in the record — and describes the outcome nobody would accept. This is the **third** instance of harm displaced onto someone who is not the patient, after `retinopathy-of-prematurity` (infant deaths from oxygen restriction, per case of blindness prevented) and `migraine` (valproate teratogenicity). `records-queue.md` records that two instances is the bar this corpus normally uses; this is the third, and it is the one where the displaced harm is the **entire clinical significance of the disease** rather than a side effect of its treatment. The field is still not built and this record cannot derive anything from prose.
- > **The non-invasive form is not in this record's denominators.** Febrile listerial gastroenteritis in healthy people — self-limiting, usually recognised only in outbreak investigations — is excluded from the burden figures and from the strata, which cover invasive disease. Including it would raise the case count by an unknown and probably large multiple and drive the apparent case fatality down, and no estimate exists that would let the record do it honestly.
- > **`untreated` survival is reconstructed, not measured**, and is the number in this record most likely to be wrong. It is flagged in the field itself.
- > Why the fetal loss is so nearly total in the first trimester and so nearly absent in the third is not settled — placental immune maturity, the structure of the trophoblast at different gestations, and simple duration of exposure before delivery all plausibly contribute and have not been separated.

### liver cancer

`liver-cancer` · `FND-D-0058` · curable · 6 holes

- Every scalar is `src: recall` or `src: reasoning`, and the strata fractions are estimates that differ substantially by region — the early-stage fraction is far higher where surveillance programmes function and far lower elsewhere.
- The rising share of MASH-associated HCC arising **without cirrhosis** is the part of this record most likely to change, and it undermines the surveillance strategy the whole `window` block rests on.
- Intrahepatic cholangiocarcinoma is a different cancer counted in some liver cancer figures and not others; this record describes hepatocellular carcinoma and the burden numbers may include both.
- `access: 0.30` conflates things that behave completely differently — a six-monthly ultrasound, an interventional radiology suite, an expensive antibody, and **a donated organ that cannot be bought.**
- **THIS RECORD ASSUMES HCC ARRIVES AT THE END OF A ROAD, AND THERE IS A DOCUMENTED ROUTE THAT SKIPS IT.** Everything here — the `window` block, the surveillance blocker, the strata — rests on cancer arising in a liver already damaged by hepatitis, alcohol or metabolic disease, accumulating mutations over years. A 2026 mouse study activated YAP1 in a few otherwise normal hepatocytes and produced carcinoma with **no mutation in any canonical driver gene in about half the tumours**, by DNA demethylation switching oncogenes on instead (Kosaka et al., Communications Biology 9:1198, 2026, doi:10.1038/s42003-026-10882-w, read 2026-11-03). The human end of it is Fontan-associated liver disease, where the same signature is raised and where HCC is already noted to carry fewer driver mutations than usual. If a mutation-free route exists at any scale in people, it lands on the part of this record already flagged as most likely to change: the share of HCC arising outside cirrhosis, in a population nobody is surveilling. **No scalar here is altered on a mouse model** — it is recorded because the record's whole strategy is built on the road it skips. Logged against `growth-control` (FND-O-0015), which holds the same citation from the mechanism side.
- Hepatitis B, cirrhosis and alcohol use disorder are all queued and unwritten, and all three are upstream of this record. Rating this before them is a consequence of working through a cancer list rather than a causal one.

### low back pain

`low-back-pain` · `FND-D-0010` · unsolved · 3 holes

- This should probably not be one record. Splitting the specific causes out and leaving an explicitly residual bucket would let the register state how much of the world's leading disability sits in a bucket labelled "non-specific" — which is arguably the single most useful number the whole project could produce.
- Why acute pain becomes chronic in some people is the substantive question, and central sensitisation is a description of the phenomenon rather than a mechanism for it.
- A high `access` figure attached to predominantly low-value care means the field cannot currently distinguish "treated" from "helped".

### lung cancer

`lung-cancer` · `FND-D-0050` · curable · 5 holes

- Every scalar is `src: recall` or `src: reasoning`, and the strata fractions in particular are approximate and shift by region — the driver-mutation share is much higher in East Asian populations than the 0.15 recorded here.
- `efficacy: 0.35` is the least defensible number in this record and says so. Oncology has no agreed numerator, and response rate, progression-free survival, five-year survival and overall survival give materially different answers about the same drugs. See gaps.md #95.
- Whether small cell and non-small cell lung cancer should be one record is genuinely doubtful. They share an organ and an exposure and differ in cell of origin, natural history, and every element of capability. Splitting them would be defensible and would also lose the comparison.
- The screening figures are drawn from trials in specific high-risk populations, and the eligibility criteria that define "high risk" are a threshold somebody chose — gaps.md #90 applies here as squarely as it does to hypertension.
- Lung cancer in never-smokers is treated here as a hole in the mechanism witness. It may deserve its own record.

### systemic lupus erythematosus

`lupus` · `FND-D-0155` · managed · 5 holes

- > **THE DISPARITY IS THE LARGEST FACT ABOUT THIS DISEASE AND THE SCHEMA CANNOT HOLD IT.** One in 250 African-American women against one in 3,500 women in the UK, with more nephritis, more end-stage kidney disease and higher mortality in the same populations. `strata` exist for sub-populations with different **capability** — stage I versus stage IV breast cancer — and this is not that: it is the same disease occurring, and progressing, at different rates in different people. This is **gaps.md #136** (*the pathway performs differently depending on who presents*) and it extends it: #136's instances are about the clinical encounter — who gets referred, examined, believed. **Here the difference is upstream of any encounter.** The `disparity:` note #136 proposes would record it and nothing would derive from it.
- > **Classification criteria are being used as diagnostic criteria**, and the record rates `diagnostic: clinical` for that reason. Nothing in the schema marks an entity whose definition was built for a different purpose; #172 marks the adjacent case where the defining criterion is a surrogate.
- > **The damage index cannot separate disease damage from treatment damage**, so `toll.incidence` and `residue.incidence` are partitioned by reasoning rather than measured. They are the two softest numbers in the record and they are the two the record most wants to be right.
- > `untreated` survival is reconstructed from pre-1950 series and is marked in the field.
- > **Whether the CAR-T evidence should move `intervention` is the open question** and it is a rating decision, not a fact. See `moved` 2022.

### Lyme disease

`lyme-disease` · `FND-D-0204` · curable · 7 holes

- > **POST-TREATMENT LYME DISEASE SYNDROME PROBABLY WANTS ITS OWN RECORD, WITH `contested: true`, AND MONDO ALREADY HAS THE TERM** (`MONDO:0700280`). This record rates Lyme disease — an infection that is cured — and carries PTLDS only in `residue`, which understates it: those patients are disabled, their condition has no established mechanism, no effective treatment, and the most organised patient community in infectious disease. **Splitting would put the settled half and the contested half in the right places**, and would let the contested record sit beside `me-cfs`, which it resembles. Doing it is Jeremy's call; the argument against is that two records with one name invites exactly the conflation the split is meant to prevent.
- > **NO AUTHORITATIVE NATIONAL CASE ESTIMATE IS PINNED DOWN AND THE `incidence` FIGURE IS THIS RECORD'S OWN ARITHMETIC** from the source's counts. Widely quoted US figures in the hundreds of thousands per year derive from several different methods — claims data, laboratory testing volumes, surveillance reporting — that are not interchangeable, and none was verified here. **This is the weakest sourced claim in the file.**
- > **WHY LYMErix WAS WITHDRAWN IS NOT SOURCED AND IS NOT ASSERTED.** A licensed human vaccine for a disease with no vaccine is a remarkable fact and the reasons matter: if it was withdrawn on commercial grounds after advocacy about unproven harms, that is a `policy` blocker of the exact kind the `standing` axis exists to test, and it would be among the register's most important findings. **If it was withdrawn for a real safety signal, the opposite.** Nothing here distinguishes them and a plausible story was not written down. **This is the highest-value unresolved item in the record.**
- > **THE VLA15 LITERATURE CONTAINS A RETRACTION.** `10.1177/25151355261476385` retracts `10.1177/25151355251387927`, a paper on VLA15 safety and immunogenicity. The booster paper cited above is clean and separate. Recorded because a vaccine candidate's evidence base having a retraction in it is something anybody relying on this record should know.
- > **FOUR COINFECTING ORGANISMS ARE NAMED IN THE OPPOSING LITERATURE AND THE REGISTER HOLDS NONE OF THEM.** *Babesia*, *Anaplasma*, *Ehrlichia*, *Bartonella*. Whatever the merits of the coinfection argument, the register cannot evaluate it while babesiosis, anaplasmosis and ehrlichiosis are absent — **this record is the first tick-borne entry in 203 and the route needs more than one.**
- > **`residue.incidence: 0.1` IS THE MOST CONTESTED NUMBER HERE AND VARIES BY AN ORDER OF MAGNITUDE IN THE LITERATURE** depending on whether the denominator is laboratory-confirmed infection or self-reported diagnosis, and on whether a control group is used. It drives `residue_terms` and therefore the quadrant.
- > **NO `strata`, AND GEOGRAPHY IS THE OBVIOUS SPLIT.** European Lyme borreliosis differs from North American — different *Borrelia* genospecies, more neuroborreliosis and borrelial lymphocytoma, less arthritis — and the record rates a blend. `erythema migrans`-only disease and disseminated disease are a second split with different `efficacy`.

### lymphatic filariasis

`lymphatic-filariasis` · `FND-D-0028` · managed · 6 holes

- Why chronic disease develops in a minority of the infected, and why it takes the form it does. This is the prognostic gap and it is what makes treating everyone the only available policy.
- How large the hydrocele backlog actually is and what clearing it would cost. The intervention is a known, cheap operation and the denominator is an estimate.
- Whether morbidity management delivered at scale changes long-run outcomes as much as the small studies suggest. It is cheap enough that it is done anyway, which is not the same as being measured.
- What co-endemicity ultimately costs the elimination effort, given that the better regimen cannot be used across much of Africa.
- The strata fractions are reasoned from the commonly cited 25 million hydrocele and 15-17 million lymphoedema figures against a historical infected population, not measured, and the three groups are not cleanly disjoint.
- Written from model recall. The two-population structure, the hydrocelectomy and the co-endemicity constraint are the parts most likely right; every number is the part most likely wrong.

### age-related macular degeneration

`macular-degeneration` · `FND-D-0186` · managed · 12 holes

- > **THE RATING CALLS, ALL OF THEM OPEN.** `mechanism: partial` could be `established` if the complement arrow plus the drug confirmation is taken as sufficient and the unexplained ARMS2/HTRA1 locus is treated as detail; drafted `partial` because the thing that blinds people is the downstream half and that half is argued. The geographic-atrophy stratum's `disease-modifying` could be `none`. `efficacy: 0.25` and `access: 0.35` are both `reasoning`, and `residue.incidence: 0.85` is a judgement from acuity curves rather than a reported figure.
- > **THIS RECORD CONTRADICTS `records-queue.md`, WHICH CALLED AMD "TWO DISEASES IN ONE NAME".** Drafted as one disease with three strata, on the ground that a complement inhibitor given for the dry form produces the wet form in 6.6% of eyes within a year — a conversion you cannot get between two separate diseases. **The counter-argument is real and should be heard**: the two late forms have different genetics in their tails, different treatments, opposite regional distributions, and the two records would each be internally coherent where this one is not. If the split is taken, this record should be withdrawn rather than kept as a parent, because the parent-covers-child double-count that `migraine-with-aura` created a day ago is now a known failure mode.
- > **`intervention: suppressive` DESCRIBES 4.5% OF THIS RECORD'S POPULATION.** 92% have early or intermediate disease and the honest stratum rating for them is `intervention: none`. The record therefore reports, at the top, a capability that almost nobody in it has — the same complaint `non-hodgkin-lymphoma` makes about averaging over sixty diseases, arriving here from the opposite direction: not heterogeneous treatments, but one treatment and a vast untreated majority.
- > **`window` HOLDS ONE OF TWO WINDOWS.** The slow one (years, intermediate AMD, almost nothing to offer) and the fast one (weeks, neovascular conversion, an excellent treatment) are both real, run at different timescales, and have opposite problems. The block holds the slow one and `caught_in_time: 0.25` is reasoned against it. **Nothing in the schema can express two windows**, and this is at least the second record to want it.
- > **STRATA FRACTIONS ARE PARTLY CITED AND PARTLY INVENTED, AND THE INVENTED PART IS REGIONALLY WRONG EVERYWHERE.** The 92/8 early-versus-late split is the meta-analysis's own numbers normalised to sum to 1. The 0.045/0.035 neovascular-versus-atrophic split inside late disease is `reasoning`, and the true ratio **inverts between Europe and East Asia.** A single global number is wrong for every region it is applied to.
- > **THE EIGHT-FOLD ETHNIC GRADIENT IS IN `burden.note` AND NOWHERE A QUERY CAN REACH IT.** Geographic atrophy at 1.11% in Europeans against 0.14% in Africans is among the largest ancestry differences in any record here, and `prevalence` is one scalar.
- > **FIFTH ZERO-DEATH RECORD, AND THE QUEUE'S FIRST INSTRUCTION IS STILL NOT DONE.** `records-queue.md` says to wire up `ylds` *before writing more records*, because `knowledge_gap` and `delivery_gap` return `None` without `deaths`. This record was written anyway. It carries 196 million people and is invisible to both gap metrics, which makes it evidence for the instruction rather than an exception to it.
- > **`ongoing: high` IS THE BINDING CONSTRAINT AND THE SCHEMA STILL CANNOT SAY SO.** The queue predicted this and the record confirms it: the benefit of anti-VEGF is a function of injection count, so the limit on the benefit is clinic capacity. `ongoing` is one word among four values and is read as a description of what the patient endures. **There is no field for "this treatment works and its delivery volume is the limit"** — the complaint `type-1-diabetes`, `heds` and `pku` each make a version of.
- > **PHOTOBIOMODULATION IS RECORDED HERE AND DELIBERATELY NOT AS A CAPABILITY.** A 2026 cost-effectiveness model built on LIGHTSITE III reports a base-case ICER of $73,910 per QALY driven primarily by a **71.7% relative reduction in incident geographic atrophy at 24 months**, with a modelled five-year national budget impact of $25.0 billion at 20% uptake. If that reduction is real it would be the largest effect anywhere in this record and would move `prevention`. **It is one trial, the modelling paper has already drawn a published Comment, and the register does not promote a capability from a cost-effectiveness analysis of a single trial.** Left as a hole on purpose. The same applies to oral gildeuretinol, which missed its primary endpoint (13.4% growth reduction, P = 0.075) and reported a nominal 4.4-letter low-luminance acuity difference on a secondary.
- > **BOTH `knowledge` BLOCKERS CARRY `scale: null`, AND THAT IS A DECISION RATHER THAN AN OMISSION.** Drafts of each carried an invented order-of-magnitude price and `check.py` asked the right question of both — *is it really a knowledge blocker with a price?* Removed, following `presbyopia`, whose knowledge blocker is `null` for the same reason: nobody has published a cost for finding out how to replace a photoreceptor, and a plausible number in a numeric field is read as a measurement. **The `who-progresses` one is the arguable half** — a biomarker programme has a definable cost in a way that regenerating retina does not — and it is left `null` for consistency, not conviction.
- > **THE DERIVED OUTPUT SUGGESTS A `diagnosis` BLOCKER AND THIS RECORD DELIBERATELY DOES NOT HAVE ONE.** `check.py` reads the `window` block and concludes *the toll is the price of missing it, so `diagnosis` is the cheap lever*. The inference is sound and the conclusion is wrong here, and the reason is the most depressing sentence in the record: **nobody screens for early AMD because there is almost nothing to offer the people it would find.** Detection is cheap, available and objective — an OCT takes minutes. The obstacle is not finding the disease, it is that finding it buys a supplement with a hazard ratio of 0.90. If the `who-progresses` blocker ever cleared, this record would need a `diagnosis` blocker the same day. Recorded here rather than claimed as a blocker, because a derivation pointing at a field is not evidence that the field should be filled.
- > **NO FULL TEXTS WERE READ.** Every figure in this record comes from an abstract retrieved through Europe PMC on 2026-11-30 and checked for retractions and corrections. Three citations carry a *Comment in* flag, which is ordinary scientific correspondence and not a correction, and in at least one case the comment is specifically about the photobiomodulation cost-effectiveness model quoted above.

### malaria

`malaria` · `FND-D-0069` · curable · 6 holes

- > **Every scalar here is `recall` or `reasoning` against a body of data that is unusually good.** The WHO World Malaria Report is annual, detailed and public, and this record does not cite it. That is a defect of this pass, not of the evidence base, and it is more embarrassing here than in most records.
- > The strata fractions divide falciparum from vivax on a global count that is itself modelled, and the severe-malaria fraction is a facility-based figure applied to a denominator of estimated infections.
- > **`efficacy: 0.93` blends three strata with different denominators** — cure of an episode, survival of severe disease, and radical cure of a relapsing infection. Those are not the same quantity and averaging them is a convenience.
- > Vivax and falciparum arguably want separate records: different parasite biology, different geography, different drug, different test, different definition of cure, and the only thing they clearly share is the mosquito. They are merged here and the merge is visible everywhere in the file.
- > **The residue figure is the most consequential number in the record and the least measurable.** A quarter of cerebral malaria survivors with persistent deficit is reasonably established; the developmental cost of repeated uncomplicated infection across a childhood is real, large, and has no figure at all.
- > Malaria in pregnancy places permanent harm in a **second person**, and the `residue` field is scoped to the patient (gaps.md #130's shape, unrecorded here).

### Marburg virus disease

`marburg` · `FND-D-0046` · unsolved · 5 holes

- Every scalar is `src: recall` or `src: reasoning`, and the denominators are so small that ordinary sampling variation swamps them. A single outbreak of two hundred people would move the case fatality, the sequelae rate and the survivor count all at once.
- `efficacy: 0.60` is confounded and says so. The outbreak that most supports it also deployed unlicensed candidate therapeutics under protocol, so supportive care cannot be cleanly credited.
- The residue block is carried substantially from Ebola because Marburg's own evidence base is roughly three hundred people, most of them observed before 1980.
- Recent outbreak details — Equatorial Guinea and Tanzania in 2023, Rwanda in 2024 — are the parts of this record most likely to be wrong in specifics, and the Rwandan case fatality in particular is stated as a range on purpose.
- Whether Marburg and Ebola should be one record or two remains genuinely open, and this file is the argument for two: **their ratings differ, and the difference is the finding.**

### metabolic dysfunction-associated steatotic liver disease

`masld` · `FND-D-0207` · partial · 7 holes

- > **NO `strata`, AND THIS IS THE RECORD IN THE CORPUS THAT MOST NEEDS THEM.** Steatosis without inflammation, MASH, and MASH with advanced fibrosis have different prognoses, different treatments and different residues, and they are rated here as one entity covering 32% of adults. **Every scalar in this file is an average over populations whose risks differ by orders of magnitude.** The fractions by stage were not sourced. Until they are, `residue.incidence: 0.05` is carrying the entire public-health argument on a reasoned estimate.
- > **`residue: catastrophic` AND `severity` WITHOUT A DENOMINATOR.** The residue is catastrophic for a few percent and absent for most, and the axis reports one word. `SCHEMA.md` separates `severity` from `incidence` precisely so a rare catastrophe is not averaged into a common nuisance — **and here the two fields together still cannot say that the catastrophe and the nuisance are the same disease at different stages.**
- > **RESMETIROM'S APPROVAL IS ACCELERATED AND THE OUTCOME EVIDENCE IS ABSENT.** The endpoint was histological. Whether MASH resolution on biopsy translates into fewer decompensations, transplants and cancers is the question, and it is unanswered. **A register that rated this `disease-modifying` without saying so would be accepting a surrogate** — which is the error `sleep-apnoea` was written to expose, where an 87% reduction in the defining index produced no change in events.
- > **THE EFFECTIVE INTERVENTIONS BELONG TO OTHER RECORDS' LADDERS.** Ten percent weight loss and bariatric surgery outperform the only approved drug, and both are filed under `obesity`. So `intervention` here rates the weakest effective option and `efficacy` is held down to compensate — **a workaround for the schema having no way to say "treat the upstream record."** `diabetic-retinopathy` and `chronic-kidney-disease` have the same problem.
- > **CARDIOVASCULAR DEATH IS REPORTEDLY THE COMMONEST CAUSE OF DEATH IN THIS POPULATION AND IS NOT COUNTED HERE.** Nor are the hepatic deaths, which belong to `cirrhosis` and `liver-cancer`. **So the disease with the largest prevalence in the register has no mortality figure at all**, and the claim is not that it is harmless but that the register cannot attribute it.
- > **THE 2023 RENAMING CHANGED THE DEFINITION AS WELL AS THE NAME, AND THE PREVALENCE FIGURE PREDATES IT.** The 32% is a NAFLD estimate. MASLD requires a positive cardiometabolic criterion rather than the absence of alcohol, and the populations are similar but not identical. **Quoting a pre-2023 prevalence for a post-2023 entity is an inconsistency this record carries knowingly** and should be corrected when a MASLD-defined estimate is sourced.
- > **ENGINEERED LIVE BIOTHERAPEUTICS ARE ARRIVING AT THIS INDICATION AND THE REGISTER HAS NO VOCABULARY FOR THEM.** A 2026 *Cell* pair reports an engineered probiotic, MEc30-SBG, producing stercobilinogen in situ and ameliorating MASH in two mouse models after a single gavage (`10.1016/j.cell.2026.11.007`), acting through a metabolite that selectively enriches *Parabacteroides distasonis* via a bacterial sigma factor (`10.1016/j.cell.2026.11.008`). **Mouse data, a four-link causal chain, and no effect sizes in the abstracts** — recorded as a hole and deliberately not as a `candidate-untested` blocker, because the register should not promote a mouse result to a candidate on a press cycle. **Zero other records mention engineered bacteria**; `microbiome-control` (`FND-O-0018`) is the obstacle it would attach to.

### obstetric haemorrhage

`maternal-haemorrhage` · `FND-D-0073` · curable · 6 holes

- > **This record is obstetric haemorrhage, not maternal mortality**, and the register has no record for the latter. Hypertensive disorders of pregnancy, maternal sepsis, obstructed labour, unsafe abortion and obstetric fistula are all absent, and several have quite different shapes — pre-eclampsia in particular is the register's real *two patients, one body* case, since the only definitive treatment is delivering the baby.
- > **The maternal near-miss population is roughly twenty times the death count and appears nowhere.** Over a million women a year survive an event that nearly killed them, some with permanent injury, and the register has no field for a survived catastrophe (gaps.md #156).
- > The strata fractions are the conventional teaching proportions and are close to folklore in their precision; the accreta share in particular is rising and setting-dependent.
- > `access: 0.45` averages uterotonic availability, which is high, against blood availability, which is very low, over strata that need them unequally. The coagulopathy stratum's real access figure is far below the record's.
- > **The degraded-oxytocin problem has no number in this file.** Studies of uterotonic quality in hot climates have found substantial proportions failing assay, which would mean a share of women recorded as having received prophylaxis did not, and the register has no way to record an intervention that was delivered and did not work.
- > Every scalar is `recall` or `reasoning`, against a field — maternal health — with unusually good measurement infrastructure that this pass did not consult.

### mast cell activation syndrome

`mcas` · `FND-D-0021` · managed · 6 holes

- Which criteria set is right, which is upstream of every other question here and of every number in this file.
- Why mast cells are hyperreactive in the idiopathic form, after clonal disease and hereditary alpha-tryptasemia are excluded.
- What fraction of what is currently diagnosed as MCAS is hereditary alpha-tryptasemia, which is common, genetically defined, and was only described in the last decade. This is the most likely route by which the idiopathic group shrinks.
- `efficacy: 0.9` is circular and should not be read as evidence. The true denominator — everyone with mast-cell-mediated symptoms, responsive or not — is not the denominator the criteria produce.
- The prevalence claims at the high end of the consensus-2 range have not, so far as the author is aware, been reproduced by independent groups applying the same criteria. Recorded as a thing to check rather than as a refutation.
- Written from model recall. The structure of the dispute and the "20% plus 2" tryptase rule are the parts most likely right; every number is the part most likely wrong.

### myalgic encephalomyelitis / chronic fatigue syndrome

`me-cfs` · `FND-D-0009` · unsolved · 3 holes

- Whether it is one condition or several with a shared presentation. Everything downstream depends on this and it is completely open.
- No biomarker, therefore no way to assemble a comparable cohort, therefore trials that cannot be pooled. The methodological hole is upstream of the biological one.
- Long COVID's relationship to ME/CFS is the most likely route to a mechanism and to funding, precisely because it supplies a dated exposure and a prospective cohort.

### measles

`measles` · `FND-D-0049` · preventable · 5 holes

- Every scalar is `src: recall` or `src: reasoning`. The case figure in particular is a modelled estimate an order of magnitude above confirmed reports, and the deaths figure is moving.
- The `moved` entry dated 2020 assigns a single date to a process that has run from roughly 2019 to the present and has several causes — pandemic disruption, hesitancy, conflict, and funding. The date marks where the direction changed, not a discrete event.
- `efficacy: 0.50` is a construct describing mortality averted by supportive care, and it is dominated by vitamin A in deficient populations. In a well-nourished child it means something quite different.
- Immune amnesia's magnitude is an active research question and the range of reported estimates is wide. That measles causes prolonged immunosuppression is not in doubt; how much of childhood infectious mortality it accounts for is.
- Rubella and mumps share the vaccine and are not in this register. Rubella in particular has a distinct and severe burden — congenital rubella syndrome — and is eliminated in many places by the same two doses counted here.

### melanoma

`melanoma` · `FND-D-0054` · curable · 5 holes

- Every scalar is `src: recall` or `src: reasoning`. The overdiagnosis fraction is genuinely unknown and estimates vary widely, which means `efficacy: 0.80` and the thin-stratum's 0.95 are both inflated by an amount nobody can state.
- The metastatic stratum's five-year figure comes from trials in populations selected for fitness and largely conducted in high-income countries — gaps.md
- Whether the plateau represents cure is the record's central uncertainty and is stated as such rather than resolved.
- Acral and mucosal melanoma are treated here as one stratum and are probably two or more different diseases; the register has too little to separate them.
- Non-melanoma skin cancer — basal and squamous cell carcinoma — is vastly more common, rarely fatal, and absent from this register. It shares the exposure and almost nothing else.

### mesothelioma

`mesothelioma` · `FND-D-0107` · partial · 6 holes

- > **The register counts the sentinel and not the harm.** Asbestos kills more people through lung cancer than through mesothelioma, and those deaths are indistinguishable inside `lung-cancer`. Total asbestos-attributable mortality is several times this record's figure and appears nowhere (gaps.md #160).
- > **`prevention: prophylaxis` is a trade regulation with a forty-year lag**, and the axis is scoped to what protects a patient. No clinician is involved at any point (gaps.md #87, #207), and the effect appears two decades after the act — a timescale no other record here has.
- > **A fourth `moved` entry recording a toll reduction that moves no derived figure** (2024, surgery withdrawn), after three in the two head-and-neck records. `terms` reads `toll.severity`, the severe cases persist, and gaps.md #183 remains unbuilt.
- > **`caught_in_time: 0.0` with a known, identifiable high-risk population.** There is nothing worth offering people known to have been exposed, which is an unusual and honest position — and the field records it as a failure rather than as a finding.
- > **The compensation process has no home.** A disease with an attributable cause and a legal defendant imposes a documentary and evidential burden on dying patients and their families that is genuinely part of the illness, and the schema has no field for it.
- > Burden is `recall` and is a known undercount of unknown size — diagnosis requires histopathology, and incidence is rising fastest where surveillance does not exist. Both survival values are `sourceable`.

### Migraine

`migraine` · `FND-D-0134` · managed · 6 holes

- > **`efficacy: 0.5` IS AN AVERAGE OVER TWO POPULATIONS THAT SHOULD PROBABLY BE SEPARATE RECORDS.** Episodic migraine in a diagnosed patient with a triptan is close to a solved problem; chronic migraine with medication overuse is not. They are held here as strata, which is better than one number, and a future pass may find the split large enough to justify two entries — the same question `glaucoma` raises about open-angle and angle-closure.
- > **THE GENDER DIMENSION IS RECORDED CAREFULLY AND IS PROBABLY UNDER-STATED.** A three-to-one female predominance in a condition with no objective test, historically characterised as psychological, is a setup for systematic under-treatment, and the under-diagnosis figures are consistent with it. The register files this as a `diagnosis` blocker rather than a claim about clinicians' motives, because the first is checkable and the second is not. **That framing choice is itself arguable** and a reader who thinks the register is dodging the point has a case.
- > **THE VALPROATE HARM HAS NOWHERE TO GO, FOR THE SECOND TIME IN THREE RECORDS.** `retinopathy-of-prematurity` records infant deaths caused by a prevention; this records congenital malformation caused by a treatment given to the mother. Both are harms to a person who is not the patient, both are real and dated, and **the schema has no field for either.** Two independent instances in one week is the threshold this corpus normally uses to justify a field.
- > **NO `residue` BLOCK, AND THE OMISSION IS DELIBERATE BUT NOT CONFIDENT.** Migraine leaves no lesion that anybody can point to; the disability is the recurring attack, which the schema puts in `ongoing`. White matter hyperintensities are commoner in migraine with aura and their clinical significance is genuinely unknown. If they turn out to matter, this record needs a residue block and the derived `restored` value changes.
- > **EVERY NUMBER IS `recall` OR `reasoning`.** The billion-person prevalence, the three-to-one sex ratio, the fifty-per-cent responder endpoint and the one-third two-hour pain freedom figure all carry the record's argument and none is cited. The 1990, 1991, 2010 and 2018 dates in `moved` are the most checkable claims here and are the natural target for `source_moved.py`.
- > Written from model recall. The mechanism shift, the CGRP story, medication overuse headache and the diagnostic criteria are the parts most likely right; every number is the part most likely wrong.

### migraine with aura

`migraine-with-aura` · `FND-D-0185` · managed · 10 holes

- > **THE REGISTER NOW DOUBLE-COUNTS THESE PATIENTS AND I HAVE NOT FIXED IT.** `migraine` (FND-D-0134) lists *migraine with aura* in its `also:` and claims the full burden. This record claims twenty to thirty per cent of those same people. **Adding a subtype record did not subtract anything from the parent**, so the register's prevalence now over-counts by this record's size. `type-1-diabetes` / `type-2-diabetes` / `neonatal-diabetes` avoid this by partitioning cleanly; `hepatitis-b` / `hepatitis-c` are different viruses. **This is the first subtype split in the register where the parent still covers the child**, and the clean fixes — amend `migraine`'s burden, or add a `subtype_of` relation the schema does not have — are both Jeremy's.
- > **WHETHER THIS SHOULD BE A RECORD AT ALL IS THE LIVE QUESTION, HENCE `contested: true`.** Every classification in use treats aura as a subtype of one disease, and most of this file's blockers, access figures and ongoing burden are `migraine`'s with a different cover. **The case for splitting is three things the parent cannot say**: that stroke risk doubles with aura and not without it, that the best migraine drug's effect on aura was unknown until 2026 and is still uncontrolled, and that aura without headache is not a headache disorder. **The alternative is better and the schema cannot do it.** `migraine` should have strata on **two** dimensions — frequency (episodic/chronic, which it has) **crossed with** aura (which it does not) — and `strata` is a flat list. Its own hole 1 already asks for the frequency split and reaches for `glaucoma` as precedent. **Four cells, not two lists.** If the schema grows that, this record should probably be withdrawn.
- > **`intervention: suppressive` RESTS ON EIGHTY PATIENTS WITH NO CONTROL GROUP.** Single-centre, single-arm, open-label, and the study's own exploratory analysis found the largest reductions in those who started with the most aura days — regression to the mean has exactly that signature. `symptomatic` is defensible and the axis is the most likely thing in this file to be wrong. **Jeremy's call**, and the same shape as `kleine-levin-syndrome`'s lithium rating one record earlier.
- > **THE STROKE NUMBER IS AN ADMINISTRATIVE-CLAIMS ASSOCIATION AND THE RECORD LEANS ITS WHOLE WEIGHT ON IT.** ICD-10 codes, patients already admitted to hospital, ninety days, one country, 2016–2019. It is large, adjusted and internally controlled, and it is not a cohort of outpatients, not randomised, and not a mechanism. The authors note that *"modest associations emerged in sensitivity analyses"* for the groups that showed nothing in the primary analysis — **so the clean separation this record is built on is cleanest in the analysis the authors chose to lead with.** One study. No independent replication of this specific three-way comparison is cited because none was found.
- > **`burden.prevalence` INHERITS AN UNCITED NUMBER.** The 20–30% aura fraction is cited; the migraine prevalence it multiplies is carried from `migraine`, whose hole 5 says **every number in that record is `recall` or `reasoning`**. So 0.0225 is a cited fraction of an uncited base. Stated here rather than laundered into a clean-looking figure.
- > **EVERY STRATUM FRACTION IS REASONED, AND THE THIRD ONE IS A BAG.** 0.70 / 0.20 / 0.10 is judgement from the clinical literature, not measurement. And the third stratum holds two different things — prolonged aura and aura without headache — because each is too small to stand alone and the register has no way to mark a stratum as *heterogeneous on purpose*.
- > **THE SCHEMA CANNOT SAY THAT ONE RECORD'S RESIDUE IS ANOTHER RECORD.** The lasting harm here is ischaemic stroke, and `stroke` is FND-D-00xx in this same register with its own axes, toll and blockers. The relation *this disease causes that disease* does not exist — no field, no obstacle, no link — so the strokes are described in prose in `residue` and the two records sit side by side not knowing about each other. Related to, but not the same as, the missing `same_question_as` of gaps.md #258; this one is causal, not epistemic. **Sixth distinct relation the register has wanted.**
- > **THE RETRACTION CHECK MISSED A CORRECTION, AND THAT IS A FINDING ABOUT THE METHOD RATHER THAN ABOUT THIS DISEASE.** Europe PMC's `commentCorrectionList` returned **no flags** for `10.1097/aog.0000000000006335`, while `10.1097/aog.0000000000006409` — *"Modernizing the Analysis of Migraine With Aura, Oral Contraceptives, and Risk of Stroke: **Correction**"* — exists as its own indexed article. The correction was found by a title search, not by the check that is supposed to catch it. **Every citation in this register is screened by that field**, so the screen has a known blind spot, and it belongs in Louis's design. Neither paper had a readable abstract, so nothing from either is cited.
- > **NO MONDO ID.** 41 of 185 records. Migraine with aura certainly has one, and so does the parent, which is also `unresolved`.
- > **NO `window` BLOCK, AND THERE IS AN ARGUMENT FOR ONE.** The third stratum turns on a time-critical decision: prolonged aura mimics ischaemia, and a patient in an emergency department is either thrombolysed or not within hours. That is capability changing with timing, which is what a window is. **It is left out because nobody has characterised the outcomes** — the 2026 systematic review on prolonged aura found exactly that — and a window block with no `caught_in_time` value would be a guess dressed as a field.

### mitochondrial disease

`mitochondrial-disease` · `FND-D-0201` · preventable · 7 holes

- > **`prevention: prophylaxis` IS THE RATING MOST LIKELY TO BE WRONG, AND THE REASON IS A MISSING RUNG RATHER THAN A MISJUDGED ONE.** Preventing transmission is not preventing disease in a person: the individual who would have been affected is not protected, they are not conceived. `SCHEMA.md`'s own exemplar for the rung is PKU, where the same person is caught and spared. **The axis needs a value for reproductive prevention**, and this is the first record that forces it. Until then the derived `capability: preventable` is accurate on the ladder and misleading in plain words.
- > **NO `deaths` FIGURE AND NO SOURCED ONE EXISTS HERE.** Mortality is attributed to the failing organ, so it lands in other records or nowhere. The severe infantile forms are the lethal ones and the prevalence source covers adults only, which means **the paediatric burden is absent from this record entirely** — a larger omission than the missing mortality figure.
- > **NO `strata`, AND THIS RECORD WANTS THEM AS BADLY AS ANY IN THE REGISTER.** The honest division is mtDNA against nuclear, because **it determines whether the only effective intervention is available at all**: mitochondrial donation cannot touch a nuclear gene. mtDNA is roughly seven of eight adult cases by the figures above, but those two figures count different things (carriers against overt disease) so they do not give a partition, and the fractions were not invented. Paediatric against adult onset is a second split with an entirely different prognosis.
- > **WHY UNIPARENTAL INHERITANCE IS NEAR-UNIVERSAL IS AN OPEN QUESTION THAT NOTHING IN THIS PROJECT CAN HOLD, AND IT MAY NOT BELONG.** `10.1126/science.aei0263` answered a piece of the *how* and explicitly not the *why*; the prevailing account — that uniparental inheritance limits the spread of harmful mutations — is a theory and is quoted as one. **By Engpass's own rule the question does not qualify as an obstacle**, because nothing clinical is held up by not knowing it: `Engpass/README.md` records that `questions/` was renamed `obstacles/` precisely because *"most of these are not questions"*. Filed here as a hole on the record it is nearest to, which is the honest place for a question with no consequence attached yet.
- > **MITOCHONDRIAL DONATION'S LONG-TERM RISK IS CARRIED BY SOMEBODY THE SCHEMA CANNOT RATE.** Residual heteroplasmy ran from undetectable to 16% in the eight infants, so replacement is incomplete and later expansion of a mutant population is not excluded. The children are young. `toll` rates the patient's burden; **this risk belongs to a person created by the intervention**, and `self-harm`'s third-party residue finding is the same missing field arriving from a different direction.
- > **TISSUE HETEROPLASMY CANNOT BE MEASURED WHERE IT MATTERS.** Blood correlates poorly with brain, heart and muscle, and the informative tissue is the one that cannot be sampled. This is why `prognostic` is `partial` despite a definitive genetic diagnosis, and it is a measurement problem rather than a knowledge one.
- > **THE "MITOCHONDRIAL COCKTAIL" IS PRESCRIBED WIDELY AND IS NOT SUPPORTED.** CoQ10, riboflavin, creatine and relatives are given to a large share of patients without convincing evidence of effect on the disease. **Third record to hit this**: `bells-palsy` has aciclovir, `low-back-pain` has opioids and imaging, and the register still has no way to record *a treatment in common use that the evidence does not support*.

### MRSA infection

`mrsa` · `FND-D-0067` · curable · 5 holes

- **The burden figures are the softest in the bacterial block.** Attributable and associated death estimates differ several-fold and answer different questions; skin and soft tissue infections are essentially uncounted; and surveillance exists in a minority of countries.
- The strata fractions are a reasoned composite and shift enormously between a community setting dominated by abscesses and a tertiary hospital dominated by line infections and prostheses.
- The proportion of MRSA's excess mortality over MSSA that is attributable to vancomycin rather than to the organism is genuinely contested; this record states it as a substantial contributor rather than a quantified one.
- `amr-infection` is a held record and this is a specific instance of it, with no way to say so. **Engpass's obstacle register is the natural home for that link and it does not exist yet.**
- Community-associated and hospital-associated MRSA arguably deserve separate records, and merging them is why the note above has to explain that the headline fell while a component rose.

### multiple symmetric lipomatosis with partial lipodystrophy

`msl-partial-lipodystrophy` · `FND-D-0165` · unsolved · 5 holes

- > **THE PARENT-TERM PROBLEM, AND IT IS THE SECOND INSTANCE IN FIVE DAYS.** MONDO:1060153 is a *child* of MONDO:0007908, which the sibling record carries — so that record's term formally includes this record's patients. `al-amyloidosis` hit the same thing on 2026-11-10 (MONDO:0019438 includes the localized form it excludes). Nordstern is a flat list of separately rateable entities and Mondo is a hierarchy, and splitting a record by mechanism makes the parent over-cover by exactly the child. **Two instances is this corpus's bar.** The minimal move is a scope field — *this record is the parent term minus these slugs* — which `check.py` could then verify is a partition rather than a hope.
- > **`intervention: symptomatic` is the rating call and it is set by a regulatory sentence.** Metreleptin corrected a measured deficiency in one patient with mechanism-matched results. The label excludes partial lipodystrophy by name. Rated on demonstration, flagged here because the alternative reading — that the best-demonstrated intervention for this disease is leptin replacement and the register should say so — is defensible. **Jeremy's call.**
- > **There is no `survival` block and the omission is weaker than the sibling's.** That record's subjects mostly do not die of it. These patients have severe insulin resistance, diabetes, hepatic steatosis and — in the 2026 case — coronary artery disease at 67 with a family history of premature heart disease. **A lipodystrophy's mortality runs through its metabolic complications**, which are in other records, and nothing here can say that a disease kills by making another disease worse.
- > **No `residue` block, because the schema forbids one.** `SCHEMA.md` rejects a residue on a record with no capability, and a `symptomatic` record has none. So the permanent neuropathy, the established diabetes and the lipoatrophy itself — all of which persist through everything that is done — have nowhere to be recorded. **The rule is right in general and produces a hole here**, and it is the same hole from the other side as the sibling record's lethal tail.
- > Prevalence is a placeholder with `src: unknown`, and this record's missing patients are inside the sibling record's case series. See `burden.note` and the `burden-unknown` obstacle.

### multisystemic smooth muscle dysfunction syndrome

`msmds` · `FND-D-0018` · unsolved · 6 holes

- Prevalence is unknown rather than unverified, and the register currently has no way to say so. The value in `burden` is a placeholder; see gaps.md #33.
- Whether prophylactic aortic surgery extends life IN THIS SYNDROME is unknown. It is assumed from Marfan syndrome and other aortopathies, and the assumption is load-bearing for the `symptomatic` rating being argued above.
- Whether beta blockers or angiotensin receptor blockers do anything here is unknown, and they are prescribed anyway. This is a futile-treatment shape that the register's flag cannot see, because `predictive: n/a` excludes it.
- Natural history, survival and the distribution of first events come from case reports and small series, so every figure is ascertainment-biased toward the severe. Nothing quantitative in this record should be trusted.
- The organ-by-organ heterogeneity has no home in the schema. `strata` cannot hold it, because organ systems do not partition a population — every patient has all of them. See gaps.md #34.
- This record was written from model recall of the clinical literature and has not been checked against a primary source. The residue name, the inheritance mechanism and the phenotype list are the parts most likely to be right; every number is the part most likely to be wrong.

### multiple sclerosis

`multiple-sclerosis` · `FND-D-0086` · managed · 6 holes

- > **`intervention: suppressive` departs from the queue's expectation and from common framing**, which calls MS drugs "disease-modifying therapies" as a matter of nomenclature. The file argues it in `witness.intervention` rather than asserting it. A reader who weights progression-independent disability more heavily would rate `disease-modifying` and would be defensible.
- > **The strata are stages of one course, not a partition of people.** Most people with relapsing MS eventually transition to secondary progressive disease, so the fractions are a snapshot of a cohort in motion and the whole purpose of treatment is to prevent the transition (gaps.md #111).
- > **`deaths: 2.2e4` will misrank this record in every view the register has**, and the disability that constitutes the actual burden has no field (gaps.md
- > `residue: 0.35` is falling year on year in treated cohorts and the record stores one undated value — the same problem `moved` exists to solve, applied to a field that has no `moved`.
- > **Fatigue and cognitive impairment are the symptoms patients rank as worst, have no effective treatment, and appear in no field here** — not `toll`, not `residue`, not `ongoing`.
- > Every scalar is `recall` or `reasoning`, in a field with large, well-reported randomised trials and good international registries.

### multiple symmetric lipomatosis

`multiple-symmetric-lipomatosis` · `FND-D-0164` · unsolved · 5 holes

- > **THE SCHEMA QUESTION THIS PAIR OF RECORDS FORCES, AND IT IS NOT ABOUT EITHER DISEASE.** Mondo is a **hierarchy**: MONDO:1060153 is a *child* of MONDO:0007908, so the term on this record formally includes the patients in `msl-partial-lipodystrophy`. Nordstern is a **flat list of separately rateable entities**, and splitting by mechanism means the parent record over-covers by exactly the child. `al-amyloidosis` hit the identical problem five days earlier and flagged it the same way — the parent term there (MONDO:0019438) includes the localized form that record excludes. **Two instances, which is this corpus's bar.** The minimal move is a field saying *this record is scoped to the parent term minus these slugs*, which nothing in `SCHEMA.md` can currently say and which `check.py` could then verify is a partition rather than a guess.
- > **`prevention: risk-reduction` rests on an association and no trial.** Every source recommends alcohol cessation; none measures what it does to recurrence or to progression. If the honest rating is `none`, the argument is that `risk-reduction` should require evidence of risk *reduction* rather than a plausible inverse of a risk factor. **Flagged as a rating call.**
- > **Prevalence is a placeholder with `src: unknown`** and the only epidemiological source is a review of case reports. See `burden.note` and the `burden-unknown` obstacle.
- > **There is no `survival` block and that is a claim.** The syndrome is described as benign and mostly is, and the counter-examples are real: airway compromise requiring urgent staged resection, and a 2024 case of malignant transformation to liposarcoma with hepatic metastasis and death — with only three such cases found in the literature. **A benign disease with a documented lethal tail has nowhere in this schema to say so**, because `survival` would need a denominator nobody has.
- > **The burden is appearance, stigma and often dependence, and none of the three has a field.** The clinical literature names "clinical, esthetic, and psychiatric repercussions" in the same breath; patients present for how they look. The register measures benefit as course alteration (gaps.md #98) and carries no instrument for a disfiguring condition's social cost — the same hole `lupus`'s disparity note and the carer-burden gap sit in.

### Multiple system atrophy

`multiple-system-atrophy` · `FND-D-0142` · unsolved · 5 holes

- > **THE BURDEN FIGURES ARE THE WEAKEST PART AND THE DEATHS FIGURE IS ALMOST CERTAINLY NOT COUNTED ANYWHERE.** MSA deaths are certified as aspiration pneumonia, sudden death or Parkinson's disease. The estimate here is derived from a recalled prevalence and a recalled median survival, which is two guesses multiplied — the same objection this register makes about inventing a YLD, applied to its own arithmetic. **Treat the deaths value as an order of magnitude and nothing more.**
- > **THE HORIZON IS A CHOICE AND IT DECIDES THE BUCKET.** At five years this record's survival is around half and it lands in `ends-it-later`; at fifteen it is near zero and it lands in `ends-it`. Fifteen was chosen because the disease is uniformly fatal and a horizon that hides that is uninformative — `huntington`'s argument. But it is a judgement made by the author of the record, and **a reader should know that the bucket here turns on a declared field rather than on a fact.**
- > **THE DIAGNOSTIC DELAY HAS NOWHERE TO LIVE.** Years of being told this is Parkinson's costs nothing in survival and a great deal in how somebody spends the years they have. The register can record a delay that costs treatment (`endometriosis`, `uterine-fibroids`) and has no way to record one that costs only planning. Second instance of a nearby gap — `endometriosis` logged that a *test getting less invasive* had nowhere to go — and both are about the schema treating measurement purely as an input to treatment.
- > **`toll: minor` READS AS GOOD NEWS AND IS NOT.** It is minor because the treatments are minor. A record where nothing is done to you scores well on an axis measuring what is done to you, and the derived `terms: clean` that follows is actively misleading beside a disease that kills everybody within a decade. The bucket rule now overrides this correctly — v4 reads survival first — but the `terms` verdict is still printed and still says *clean*.
- > Written from model recall. The oligodendroglial inclusions, the poor levodopa response as a diagnostic criterion, the autonomic failure and the survival range are the parts most likely right; every number is the part most likely wrong.

### myasthenia gravis

`myasthenia-gravis` · `FND-D-0188` · managed · 7 holes

- > **WHY THE THYMUS.** Thymectomy benefits non-thymomatous AChR-positive generalised myasthenia gravis — the MGTX randomised trial is the evidence, and this file has read its correspondence rather than the trial (PMID 27959593 comments on PMID 27509100). **An operation adopted empirically in the 1930s was validated by randomised trial in 2016 and still has no mechanism.** It is the clearest instance in this record of a working intervention whose mechanism is absent while the disease's own mechanism is complete.
- > **WHAT STARTS IT.** No trigger, no exposure, no sequence of events. The mechanism is complete downstream of the autoantibody and empty upstream of it.
- > **REGAIN MISSED ITS PRIMARY ENDPOINT AND THE DRUG WAS APPROVED.** `p=0·0698`. This record does not take a position on whether that approval was correct, and it will not describe the complement class as mechanism-vindicated while its first pivotal trial reads that way. The later complement inhibitors' trials were not read here.
- > **SERONEGATIVE MYASTHENIA GRAVIS IS PARTLY AN ARTEFACT OF THE ASSAY.** About 6% are antibody-negative on standard testing and a substantial share of those are positive on cell-based assays. So the category is a statement about the test as much as about the patient, and `residual: false` is a judgement that the entity is well defined even though a slice of it is defined by a negative result.
- > **NO `strata`, AND THE RECORD WANTS THEM.** Capability genuinely differs by antibody subtype — complement inhibition is not expected to work in MuSK disease, on the mechanistic grounds in the `measurement` witness — and by ocular versus generalised disease. The fractions exist in the literature (~85/7-8/1-3/6) but as prevalence shares rather than fraction-of-diagnoses, and the efficacy figures per stratum were not located. Inventing them to satisfy the schema is the failure this register exists to refuse.
- > **`efficacy` IS ONE TRIAL'S RESPONDER RATE STANDING IN FOR AN AXIS.** MG-ADL response is a symptom-scale threshold, not remission, and ADAPT's population was 77% AChR-positive. The number is defensible as a best case and should not be read as the fraction of all patients who do well.
- > **THE AXIS CANNOT RECORD HOW THE MECHANISM WAS ESTABLISHED**, which is this record's reason for existing and a complaint about the schema rather than about the disease. See the header.

### mycetoma

`mycetoma` · `FND-D-0030` · curable · 7 holes

- The burden. There is no reliable global figure, and the number in this file is a placeholder that should not be computed with.
- Which form a given patient has, in the field. This is the record's central problem and it is a diagnostic capability question rather than a knowledge question.
- Why so few of the enormous exposed population develop the disease. Host susceptibility is suspected to matter and is not established.
- Whether footwear distribution prevents it. Obvious, cheap, and untested.
- The strata fractions vary enormously by region — eumycetoma dominates in Sudan, actinomycetoma in Mexico — so a single global split is close to meaningless and is given only because the schema requires one.
- The author is not confident of the outcome of the first randomised trial in eumycetoma and has deliberately not stated one. Treat any efficacy figure here as reasoning from case series.
- Written from model recall. The two-cause structure, the treatment split and the 2016 NTD listing are the parts most likely right; every number is the part most likely wrong.

### Mycoplasma genitalium infection

`mycoplasma-genitalium` · `FND-D-0122` · curable · 7 holes

- > **There is no Mondo term for this organism's infection.** The ontology holds five veterinary *Mycoplasma* species and two human syndromes and not this one, so the record points at the genus. Sixth instance of gaps.md #227 and the most extreme — a pathogen with fifty percent macrolide resistance and no address.
- > **The natural history is the hole, and every rating here depends on it.** If the reproductive associations are causal, `residue: minor` is badly wrong and the screening recommendation is harming women. If they are confounding, the record is close to right and the main cost of this organism is the antibiotics spent on it. **Nobody can currently say**, and the register is rating a disease whose importance is unresolved.
- > Prevalence is reasoned from a handful of surveys taken since the test existed, in populations that are not representative. The figure could be wrong by a factor of two in either direction.
- > `mechanism: partial` is doing unusual work: the *organism* is exceptionally well characterised — it is the minimal-genome model organism — and the *disease* is not. The axis conflates those, and this is the clearest record in the corpus where they come apart.
- > The claim that chlamydia treatment drove macrolide resistance is well-supported and is **an inference from timing, ecology and mechanism rather than a controlled demonstration**, which no design could have provided.
- > **`overtreatment_risk` does not fire on this record and it should.** The derivation requires real capability, `prognostic: none`, and a `costly`/`harsh` toll. The first two hold exactly — nobody can say who needed treating — and the toll is `minor`, because a course of antibiotics does the patient little harm. **The price of overtreating here is paid in resistance, by people who are not yet infected**, which is the externality gaps.md #51, `acute-bronchitis` fails the same flag for the same reason. **Two records now where the register's overtreatment guard is blind precisely because the harm is not the patient's.**
- Written from model recall. The resistance prevalence, resistance-guided therapy, the absence of a cell wall and the diagnostic timeline are the parts most likely right; every number is the part most likely wrong.

### narcolepsy type 1

`narcolepsy-type-1` · `FND-D-0160` · managed · 5 holes

- > **THE `established` RATING DEPENDS ON WHERE THE ENTITY IS CUT, AND THE SCHEMA CANNOT EXPRESS THAT.** The chain from hypocretin loss to the phenotype is complete and was tested by replacement. The chain from whatever provokes the immunity to the dead neuron is not. Because the entity is *defined* by the deficiency, the open part sits upstream of the record's own subject, and `mechanism` has one value for both. A stricter reading rates `partial`. **Flagged, not settled** — gaps.md #257.
- > **`efficacy: 0.85` is a trial result for a drug that may not be prescribable.** The schema asks for best-demonstrated and this is honestly that, but the register has NOT checked approval or availability in any jurisdiction, and a reader could take the number for a description of care. The `regulatory` blocker says so and is `alleged` for that reason.
- > **No `deaths` and no `ylds`, on a disease that kills people on roads and whose entire burden is disability.** The deaths are certified as traffic injury; GBD publishes no narcolepsy cause. So this record contributes nothing to `knowledge_gap` or `delivery_gap` and is invisible in every burden-weighted view, which is the non-mortality complaint from `records-queue.md` arriving in a record that also has a mechanism, a drug and a trial.
- > **Nobody has properly tested whether the neurons can be saved.** The window exists for weeks to months; immunotherapy at onset has been tried in case reports and never in an adequate trial. The reason is structural rather than scientific — by the time the diagnosis is secure the window has shut, so the trial would have to enrol on suspicion. That is a real design problem and it is not an excuse for the absence of an answer.
- > **Mondo's label is not this record's name.** `MONDO:0016158` is *narcolepsy-cataplexy syndrome*, and its own definition notes it is also known as narcolepsy type 1 and is distinct from the hereditary form `MONDO:0008062`. The identifier is right and the register's name is the clinically current one; the mismatch is recorded here rather than resolved by renaming the record.

### nasopharyngeal carcinoma

`nasopharyngeal-carcinoma` · `FND-D-0103` · curable · 6 holes

- > **The screening result is a stage shift against a historical cohort, not a randomised mortality benefit**, and this record is the one most likely to be quoted in support of multi-cancer early detection. Every field states the limitation; no field can *carry* it, because `measurement` has no place to record the strength of the evidence behind a rating.
- > **A third `moved` entry that reduces a toll without moving any derived figure** (2009, IMRT), after `head-neck-cancer`'s 1991 and 2011. Three entries in two records, all invisible to `terms` and `reach` (gaps.md #183).
- > **`access: 0.40` averages Hong Kong and rural Algeria**, which is gaps.md #52 in its purest form — the gap that now has five citing records and no field.
- > **The largest prevention effect in this record had no programme behind it.** Incidence fell because diets changed. No actor, no budget, no evaluation, and nothing in the schema that can hold it (gaps.md #87).
- > **The missing EBV vaccine is scored nowhere.** `prevention: risk-reduction` describes what exists; the register cannot say that a prophylactic vaccine would move this record, `multiple-sclerosis`, several lymphomas and infectious mononucleosis at once — which is exactly the calculation Engpass exists to make and there is no obstacle record for it.
- > Burden and both efficacy figures are `recall` or `reasoning`. The endemic cancer registries — Hong Kong, Guangdong, Singapore — are long-running and good, and none is cited.

### neonatal conditions

`neonatal-conditions` · `FND-D-0072` · curable · 6 holes

- > **THE STILLBIRTHS ARE NOT IN THE BURDEN FIGURE AND THE RECORD CANNOT PUT THEM THERE.** Roughly 1.9 million a year, prevented by the same antenatal and intrapartum care as the deaths that are counted, and invisible to every metric used to prioritise that care (gaps.md #156).
- > **This is four or five entities in a trench coat.** Preterm birth, intrapartum hypoxia, neonatal infection and congenital anomaly share a denominator and an age band and almost nothing else — different mechanisms, different interventions, different windows, different residues. GBD groups them and this record follows, which is the strongest `strata`-should-be-records case in the corpus so far.
- > `efficacy: 0.95` describes a neonatal intensive care unit and is therefore a statement about roughly the same population that `access: 0.35` says cannot reach one. The pair is close to circular and the strata carry the honest numbers.
- > **Gestational age is unknown or wrong for a large fraction of the pregnancies in this record**, and it is the variable that everything else depends on. The register has no way to record that an input to a rating is systematically mismeasured.
- > The residue figure is drawn almost entirely from high-income follow-up cohorts of babies who received intensive care. The neurodevelopmental outcome of surviving extreme prematurity without it is barely studied.
- > Maternal outcomes are absent. The mother is a patient in every one of these events, receives some of the interventions, and appears nowhere — `maternal-haemorrhage` is queued and will have the mirror-image problem.

### Neonatal diabetes mellitus

`neonatal-diabetes` · `FND-D-0162` · managed · 5 holes

- > **THE REGISTER HAS NO AXIS FOR "SAME SURVIVAL, TRANSFORMED LIFE", AND THIS IS THE RECORD THAT PROVES IT.** The 2006 transfer is one of the most complete mechanism-to-treatment stories in modern medicine, and the axes record it as a move within `efficacy` plus a notch in `ongoing`. Nothing says *these people stopped injecting four times a day*. `heds`, `pku`, `type-1-diabetes` and `macular-degeneration` all carry a version of this complaint and none of them states it as cleanly, because in all of those the treatment burden is the status quo rather than something that was lifted. **This is two instances short of nothing and one instance of the sharpest possible form.**
- > **The strata fractions are reasoning and they are the weakest numbers here.** Published series disagree substantially: KATP mutations are quoted at 38% of one 1,020-patient series diagnosed under six months and at over half of permanent cases in other reviews, and the permanent-to-transient split depends on the cohort's referral route. The four fractions are internally consistent and externally soft.
- > **`prevalence` is an estimate of a population, not a count of a diagnosis**, because an unknown number of these patients are recorded as type 1 diabetes and counted in that record. The register has no way to say *this entity's members are filed under another entity* — the mirror of `atrial-fibrillation`'s complaint that its residue lives in `stroke` (gaps.md #160), arriving from the diagnostic side.
- > **`deaths` is close to fabricated and is flagged rather than omitted.** There is no mortality series for neonatal diabetes as an entity; the number is reasoning about insulin access in infancy. It should be sourced or dropped, and the register's rule is that `unrated` is never `unsolved`.
- > **Whether this should be one record or two is genuinely unsettled.** Transient 6q24 disease and permanent KATP disease share an age at onset and a diagnostic pathway and almost nothing else — different genetics, different course, different answer to "is it solved". They are held together here because the clinical act that matters is the same gene panel ordered on the same infant. `epilepsy` makes the same compromise and says so.

### neuromyelitis optica spectrum disorder

`nmosd` · `FND-D-0197` · managed · 6 holes

- > **THE PREVALENCE FIGURE IS `src: recall` AND AN ORDER OF MAGNITUDE**, and the ancestry gradient — commoner in East Asian and African populations, the inverse of multiple sclerosis — makes a single global figure genuinely difficult. It is also the gradient that matters most for access, since the populations with the highest prevalence have the least availability of cell-based assay and of the approved drugs.
- > **THE `survival` BLOCK IS THE WEAKEST IN THIS RECORD AND POSSIBLY IN TODAY'S SET.** Both values are `reasoning`, and `untreated` reconstructs a natural history that became unobservable the moment the antibody test existed. It is kept because omitting it would hide the magnitude of what changed.
- > **MOG ANTIBODY DISEASE WAS CARVED OUT OF THIS RECORD AND IS NOT A RECORD.** Part of the seronegative group turned out to be a separate antibody-defined disease with a different course and treatment response. **So this entity has been split twice — out of multiple sclerosis, then again** — and the register holds neither the parent's child nor the child's child.
- > **THE IATROGENIC SHARE OF THE RESIDUE CANNOT BE SEPARATED.** Some permanent deficit in this population was caused by multiple sclerosis therapies given before the correct diagnosis, which worsen NMOSD. `residue` holds what the disease took; it cannot hold *what the wrong treatment took*, and gaps.md has no field for harm caused by correct treatment of a misdiagnosis.
- > **ONLY ONE OF THREE APPROVED DRUGS WAS READ.** Satralizumab's and inebilizumab's randomised evidence is named and not rated. The `efficacy` figure rests on PREVENT alone, in 143 patients, in a trial stopped early after 23 of 24 prespecified events — which the abstract states and which is worth knowing before quoting the hazard ratio.
- > **SEROPOSITIVE AND SERONEGATIVE DISEASE ARE NOT STRATA AND PROBABLY SHOULD BE.** All three approved drugs were trialled in AQP4-positive patients. The seronegative group has no approved therapy and a less certain mechanism, and the record's axes describe the positive group.

### noma

`noma` · `FND-D-0041` · curable · 5 holes

- How many children get noma, and how many die of it. The figure in circulation dates from 1998, derives from survivors, and is widely regarded as unreliable. Everything else in this record inherits that uncertainty.
- What makes a malnourished child with acute necrotising gingivitis cross into noma. It is the only question whose answer would let treatment be aimed within the days available.
- How many survivors are living with the sequelae. They are hidden, by families and by stigma, and are not in any register.
- Whether the disease is genuinely confined to the settings where it is reported, or is simply not recognised elsewhere. It has been described wherever extreme malnutrition occurs.
- Written from model recall. The polymicrobial aetiology, the malnutrition dependency, the days-long window, the ~90% untreated case fatality and the December 2023 NTD listing are the parts most likely right; every number is the part most likely wrong, and the burden figures should not be quoted at all.

### non-Hodgkin lymphoma

`non-hodgkin-lymphoma` · `FND-D-0057` · curable · 5 holes

- Every number is an average over sixty diseases and the record says so repeatedly. `efficacy: 0.55` in particular describes nobody.
- The strata fractions are approximate, differ by region — T-cell lymphomas are a considerably larger share in parts of Asia — and shift with each WHO reclassification.
- Chronic lymphocytic leukaemia is counted with NHL in some classifications and separately in others; it is excluded here, which changes the indolent fraction materially.
- Hodgkin lymphoma is not in this register, which is awkward given that this record is named after its absence. It is highly curable and structurally very different.
- Epstein-Barr virus and malaria are both required to explain endemic Burkitt lymphoma and neither is a record here. Hepatitis B is upstream of the rituximab reactivation risk and is queued and unwritten.

### non-typhoidal salmonellosis

`non-typhoidal-salmonellosis` · `FND-D-0153` · curable · 4 holes

- > **The case count and the death count describe different diseases and the record cannot reconcile them.** Strata carry the split, but every derived quantity that multiplies a record-level `efficacy` by a record-level burden — `reach`, `knowledge_gap`, `delivery_gap` — is computing across two populations that share nothing but an organism. This record should probably be two records, and the register has no way to express that they are the same thing.
- > **How much of iNTS is foodborne is genuinely unknown.** If ST313 is largely transmitted person-to-person, then the record's single largest mortality figure does not belong to the foodborne audit that produced the record. Nobody has settled the transmission route of the invasive African disease, and the control strategy depends entirely on the answer.
- > `untreated` survival is reconstructed rather than measured, and is marked in the field.
- > **Whether `intervention: curative` is the right record-level rating is arguable.** It is true of the 1% and false of the 99%, where the rating is `symptomatic` and the course is unaltered because it does not need altering. The modal patient rule says `symptomatic`; the mortality says `curative`. The record takes `curative` and flags the choice. **This is a judgement call and it changes the derived capability from `unsolved` to `curable`.**

### obesity

`obesity` · `FND-D-0085` · managed · 6 holes

- > **THE STRATA FRACTIONS ARE THE WEAKEST NUMBERS IN THE FILE AND THE SPLIT IS ONE YEAR OLD.** The 2025 Commission defined clinical and preclinical obesity and did not quantify them, and published estimates of "metabolically healthy obesity" — a narrower concept — range from about a tenth to about two fifths depending on definition. The 44/55 split here is a reasoned placeholder for a partition nobody has measured.
- > **`kind: disease` is asserted and the record's own `contested` witness argues it is only half true.** Under the Commission's framework the preclinical stratum is not a disease, which is gaps.md #179's problem showing through the one field that cannot express it.
- > **`intervention: none` for preclinical obesity will read as neglect and is the Commission's position**, not the register's editorialising. It means no disease treatment is indicated by default, not that nothing should be done.
- > `access: 0.08` describes pharmacotherapy and surgery. Behavioural programmes reach more people and produce 5-10% loss that is mostly regained, so counting them would raise the number and lower what it means.
- > **The deaths figure is entirely attributed and entirely double-counted** against `ischaemic-heart-disease`, `stroke`, `type-2-diabetes`, `chronic-kidney-disease`, `cirrhosis` and the cancers (gaps.md #147, #160).
- > Every scalar is `recall` or `reasoning`, against a field with very large recent randomised trials whose numbers are public.

### Obstetric fistula

`obstetric-fistula` · `FND-D-0136` · curable · 7 holes

- > **`residue.incidence: 0.6` IS THE LEAST DEFENSIBLE FIGURE IN THIS FILE AND THE ARGUMENT LEANS ON IT.** It bundles residual incontinence after successful closure, the wider obstructed labour injury complex, and social consequences that outlast repair — three things measured differently, by different people, in different studies, and the social component is barely quantified anywhere. **Recorded as one number because the schema has one field, which is itself the finding.**
- > **THE PREVALENCE IS MARKED `src: unknown` AND THAT IS THE HONEST RATING.** Estimates span 500,000 to 2 million. The reason is structural rather than methodological: an untreated woman has usually been expelled from her household and is absent from every sampling frame that surveys use. `burden- unknown` is cited below and this is close to its purest instance — **the social consequence of the disease is what makes the disease uncountable.**
- > **THE 1935 `moved:` ENTRY IS FALSE FOR MOST OF THE WORLD AND IS RECORDED ANYWAY.** The register's axes describe a global capability, and this one changed only where obstetric services existed. Leaving it out would claim the disease is unpreventable, which is worse. **But it is the clearest case in the corpus of a global axis concealing a distributional fact**, and it is an argument for the register eventually carrying a per-setting rating rather than a single one.
- > **`prevention: prophylaxis` FOR A SURGICAL SERVICE IS A STRETCH.** Every other `prophylaxis` rating in the register is a vaccine or a drug. Rating an operating theatre as prophylaxis is defensible on the axis's own wording and it does make this record incomparable with the others on that axis in a way a reader will not notice.
- > **THE SIMS HISTORY IS RECORDED FROM RECALL AND IS THE MOST CONSEQUENTIAL UNSOURCED CLAIM IN THIS REGISTER.** The names, the absence of anaesthesia, the number of operations and the enslaved status of the women are all consistently reported and none is cited here. A claim of this weight should carry a citation before it appears on any public page, and it currently does not.
- > **A FAILED REPAIR REDUCES THE CHANCE OF A LATER ONE, AND `toll` CANNOT SAY SO.** The field measures what a successful treatment costs. Here an unsuccessful treatment imposes a permanent cost — scarring — on the patient's future prospects. Third instance this month of a harm the schema cannot hold, after `retinopathy-of-prematurity` and `migraine`.
- > Written from model recall. The mechanism, the prevention, the social consequences and the closure-versus-continence distinction are the parts most likely right; every number is the part most likely wrong.

### onchocerciasis

`onchocerciasis` · `FND-D-0027` · managed · 6 holes

- Whether onchocerciasis causes epilepsy and nodding syndrome. The epidemiological association is strong and the mechanism is unproven, and the answer would materially change this disease's burden.
- Whether a deployable macrofilaricide is achievable. Everything about the duration and cost of control follows from the answer.
- How much onchocercal skin disease there is and what it costs. It is the dominant morbidity, it is not blindness, and it is consistently underweighted.
- What Loa loa co-endemicity ultimately costs the elimination effort. The districts where treatment is restricted are the districts where the disease persists.
- The strata fractions are reasoned from the geography of Loa co-endemicity, not measured.
- Written from model recall. The microfilaricide-not-macrofilaricide distinction, the Wolbachia route and the Loa loa contraindication are the parts most likely right; every number is the part most likely wrong.

### opioid use disorder

`opioid-use-disorder` · `FND-D-0198` · managed · 7 holes

- > **THE `ylds` VALUE IS A DALY FIGURE AND IS MARKED `src: unknown`.** It is in the file so the gap is visible and so `ylds_ingest.py` has something to overwrite. DALYs contain mortality; `knowledge_yld`'s docstring forbids the mixture. **This is the one place in the register where a field is knowingly populated with the wrong quantity**, and it should be the first thing the GBD export corrects.
- > **`access: 0.1` IS THE LEAST DEFENSIBLE NUMBER IN THIS FILE.** No sourced global coverage figure for opioid agonist treatment was located. The estimate drives `reach`, and `reach` is what makes this record's argument, so the argument rests on a reasoned number. A sourced coverage figure would be the single most valuable addition here.
- > **THE DEATHS FIGURE IS A FLOOR AND THE REGISTER CANNOT SAY HOW FAR BELOW.** Overdose is attributed here; injection-acquired `hiv`, `hepatitis-c`, endocarditis and `sepsis` are attributed elsewhere. gaps.md #100's structure exactly, in a larger population.
- > **THE ONE HARM THIS RECORD CANNOT ATTRIBUTE IS THE ONE THAT CREATED IT.** A patient who develops this disorder from a prescription written for `low-back-pain` is a `toll` of that record and a case of this one, and no field connects them. Of the four cause-in/condition-out findings, this is the only one where the cause is iatrogenic, and the schema has no cross-record link for *treatment of A produced B*.
- > **NO `strata`, AND THE POPULATIONS DIFFER MORE HERE THAN IN MOST RECORDS.** Prescription-origin and illicit-origin disorder, injection and non-injection use, and fentanyl-era and heroin-era exposure differ in overdose risk by large factors. The fractions were not located.
- > **ALCOHOL USE DISORDER IS THE MISSING SIBLING AND IS LARGER.** The register now holds one substance use disorder out of a category that carries a substantial share of global DALYs, and holds it because its treatment is unusually well evidenced rather than because it is the biggest.
- > **`mechanism: partial` MAY BE GENEROUS OR HARSH DEPENDING ON THE QUESTION ASKED.** The pharmacology of dependence is as well established as anything in this register. Why a given exposed person becomes dependent is not. One axis, two very different states of knowledge — the Craver support/completeness problem from `../Werdenfaltung/references.md`, arriving for the fifth time.

### osteoarthritis

`osteoarthritis` · `FND-D-0096` · curable · 6 holes

- > **The `curative` rating is earned by two joints and the record has four strata.** Hip and knee can be replaced; hands, feet, ankles and the spine cannot, and that is roughly forty percent of the prevalence rating `symptomatic`. This is gaps.md #34's third instance — **capability varies by joint inside a single patient**, exactly as it varies by organ in `msmds`.
- > **The prosthesis has a service life and no field holds it** (gaps.md #202). Whether the operation is `curative` depends on the patient's age at surgery, and no axis in this register is a function of age.
- > **The treatment window has a lower bound rather than an upper one** (gaps.md #203), and `window` is built entirely to express lateness.
- > `deaths: 0` is an accounting choice here rather than a fact — NSAID bleeds, opioid deaths and inactivity-mediated cardiovascular mortality are real and are all attributed elsewhere. gaps.md #182 and #160 together.
- > **The record's largest modifiable cause is another record** (`obesity`), the most promising recent intervention is that record's drug, and nothing in the schema connects them (gaps.md #160).
- > Every scalar is `recall` or `reasoning`. The joint registries are among the best outcome datasets in medicine, they are public, and none of them is cited here — which is the most embarrassing instance of gaps.md #48 in the corpus, because the data exist and are good.

### osteoporosis

`osteoporosis` · `FND-D-0101` · managed · 6 holes

- > **Two population-scale therapeutic retreats driven by the salience of a harm rather than its size** (gaps.md #212), eight years apart, in one disease. `toll` records severity and incidence and has no field for attributability or vividness — which is what actually determined whether this treatment was used.
- > **gaps.md #179 named this record before it existed** — *"osteoporosis (not held) | bone density | fracture"* — and every problem it predicted holds: `efficacy` units are strained, `deaths` reads zero, and the outcome is another entity.
- > **The diagnostic threshold identifies a minority of the people who will fracture**, because there are more osteopenic people than osteoporotic ones. The test is objective, accurate, and aimed at the smaller half of its own problem.
- > **One first-line drug must be stopped after five years and another must never be stopped**, and the record carries one `ongoing` rating and no field for a treatment whose withdrawal is worse than never starting.
- > **The largest preventable slice is iatrogenic and belongs to four other records** — glucocorticoids prescribed in `asthma`, `copd`, `rheumatoid-arthritis` and `crohns` (gaps.md #160).
- > Every scalar is `recall` or `reasoning`. The prescribing collapse this record rests on is documented in published pharmacoepidemiology with real numbers, and none of it is cited.

### osteosarcoma

`osteosarcoma` · `FND-D-0178` · curable · 6 holes

- > **THE PAIR OF RECORDS SAYS SOMETHING NEITHER SAYS ALONE AND THE REGISTER CANNOT STATE IT.** `ewing-sarcoma` has one driver, a quiet genome and an undruggable target. This record has no driver, a shattered genome and no target to look for. **Both plateaued at the same time, in the same patients, treated by the same cooperative groups, with the same class of drug.** That convergence is an argument that neither the genome nor the target is the binding constraint — and Engpass has no relation for *these two records make one argument*, which is gaps.md #258's missing `same_question_as` arriving from a second direction.
- > **`prognostic: partial` MISDESCRIBES THE SITUATION AND I COULD NOT FIX IT IN THE SCHEMA.** Histological necrosis after neoadjuvant chemotherapy predicts death well, is measured in every patient, and cannot be acted on — intensifying therapy for poor responders was tested and did not work. The enum has `good`, `partial` and `none`, all of which read as degrees of success. **There is no value for "the measurement works and the action does not exist",** which is also `ischaemic-heart-disease`'s situation with coronary calcium and `cellulitis`'s with recurrence risk. Three records now.
- > **ALMOST EVERY NUMBER IN THIS RECORD IS `recall` AND THE TWO CITED FACTS ARE BOTH NEGATIVE.** Incidence, the survival figures, the stage split, the stratum fractions and the toll incidence are all recalled from clinical knowledge; what is cited is the SEER statement that nothing changed and the genomic statement that there is no driver. **A record whose sourced content is entirely about absence should be read with that in mind**, and the deaths figure is arithmetic on two recalled inputs.
- > **THE SEER ABSTRACT APPEARS TO CONTRADICT ITSELF AND I DID NOT RESOLVE IT.** The same abstract contains a clause reading that five-year relative survival *"has steadily increased over time"* and the sentence quoted in the 2022 `moved` entry saying survival has *"remained relatively unchanged over recent decades."* The first is probably about a longer window or a particular age group and the second about recent decades, but the full text was not read. **The quoted sentence is verbatim and the interpretation around it may be wrong.**
- > **CISPLATIN OTOTOXICITY IS A DISEASE IN THIS REGISTER AND A FOOTNOTE IN THIS RECORD.** `hearing-loss` is rated separately, carries its own blockers, and is one of the register's clearest `tissue-repair` instances. Here its commonest childhood iatrogenic cause is one clause inside a `toll` block. **The register has no relation for "the treatment for this record causes that record"**, and the gene-editing pass, `childhood-all` and `ewing-sarcoma` all have the same problem with secondary malignancy. This is the fourth instance and it is the one with a named, counted, preventable mechanism — sodium thiosulfate reduces it and is not universally used.
- > **THE THIRD STRATUM POOLS THREE POPULATIONS THAT FAIL FOR DIFFERENT REASONS**: metastatic disease (biology), axial primaries (surgical impossibility), and the elderly secondary peak (cannot tolerate the regimen). They were lumped because the register's strata are a flat partition and splitting them would have produced three strata of a few percent each. **The elderly Paget's and post-radiation group is arguably a different disease and might deserve its own record.**

### pancreatic cancer

`pancreatic-cancer` · `FND-D-0060` · curable · 5 holes

- Every scalar is `src: recall` or `src: reasoning`, and the strata fractions are estimates. The resectable fraction in particular varies with how aggressively borderline disease is explored.
- **The early-dissemination hypothesis is the most consequential uncertainty in this file.** It is supported by sequencing and modelling rather than settled, and if it is wrong then early detection is worth far more than this record implies. If it is right, it is worth considerably less.
- `efficacy: 0.15` is the lowest cancer figure in the register and it still flatters the disease, because it counts durable benefit in the metastatic strata generously.
- Pancreatic neuroendocrine tumours are a different disease with far better outcomes, share the MONDO identifier used here, and are excluded from every number in this record.
- Type 1 and type 2 diabetes are both queued and unwritten, and both are entangled with this record in opposite directions: diabetes is a risk factor, new-onset diabetes is an early sign, and post-surgical diabetes is a consequence of the cure.

### Parkinson's disease

`parkinsons` · `FND-D-0087` · unsolved · 9 holes

- > **No `residue` block, because there is no cure and therefore no "afterwards".** Everything the disease takes it keeps, and the register files that under the disease continuing rather than under residue — the same shape as `alzheimers`.
- > **`caught_in_time: 0.05` will be misread and the file says so.** It is near zero because no disease-modifying intervention exists, not because the prodromal population cannot be identified — it can, better than in almost any other record here (gaps.md #185).
- > The strata are stages of one course rather than a partition of people, so the fractions are a snapshot of a cohort in motion (gaps.md #111) — the third record running with this problem after `multiple-sclerosis` and `hepatitis-b`.
- > **Diagnostic accuracy of around 80-90% means roughly one record in eight describes somebody with a different disease** — multiple system atrophy, progressive supranuclear palsy, dementia with Lewy bodies — and those have worse prognoses and no levodopa response. Every scalar here is contaminated by that and the schema has no way to carry diagnostic uncertainty into a rating.
- > **Dementia affects the majority of people who live long enough with Parkinson's and is barely represented here.** It is arguably the outcome patients and families fear most, it is untreatable, and it sits between this record and `alzheimers` with no field connecting them.
- > Every scalar is `recall` or `reasoning`.
- > **WHAT THE EXPRESSION OF CONCERN ON EXENATIDE-PD3 IS ABOUT IS NOT KNOWN HERE.** `closed[0].standing: disputed` rests on the notice existing — confirmed through Europe PMC's linked records for `10.1016/s0140-6736(24)02808-3` — and **the notice text itself could not be read**: the Lancet returned HTTP 403 and PubMed a cookie gate on 2026-12-01. So the register cannot say whether the concern touches the primary outcome or only conduct at one of the six sites, and those have opposite implications for whether the avenue is actually closed. This is a paywall hole in the sense `Laufbild/PROCESS.md` means it: named, dated, and on the list to read when journal access exists.
- > **The numbers in `closed[0]` come from two places and only one is the `src`.** The design and the 194 randomised are quoted from the trial's own abstract. The effect size (0.92; 95% CI -1.56 to 3.39; p=0.47), the phase 2 ~3.5-point difference and the LIXIPARK figures were read in the abstract of a 2026 review, `10.3389/fnagi.2026.1969490`; the 9% against 11% serious adverse events came from secondary reporting. **No primary trial paper was read in full for any of them.** Stated so that a reader checking the entry knows which claims are one remove from the source.
- > **Five more dead candidates sit in this record's prose and are not in `closed`**: selegiline, coenzyme Q10, creatine, isradipine and inosine, plus alpha-synuclein antibodies missing their primary endpoints. Each needs its own citation and its own retraction check before it gets an entry, and writing them from this file's existing prose would be exactly the guess the register forbids. The gap is deliberate and this is the record of it.

### Patau syndrome

`patau-syndrome` · `FND-D-0169` · unsolved · 10 holes

- > **`intervention: symptomatic` VERSUS `disease-modifying` IS THE RECORD'S FIRST AND LARGEST CALL, AND IT IS JEREMY'S.** `symptomatic` is drafted on the grounds that the syndrome's course is untouched and only a correctable exit is closed, consistent with `tay-sachs` and with the #35 reading. `disease- modifying` is defensible on the grounds that going from a median of 12.5 days to years is not a symptom being masked. **The consequence is not cosmetic: `symptomatic` derives `capability: unsolved` and the engineering-problem quadrant; `disease-modifying` derives `partial`.**
- > **`access: 0.25` IS NOT MEASURING ACCESS, AND THIS IS THE RECORD'S SHARPEST SCHEMA FINDING.** The field means *the fraction who can get it*. Here most of the shortfall is that intervention was never offered, or was offered and declined — 69.9% of families at one centre with a dedicated palliative programme chose comfort care, after counselling, deliberately. **The register codes an informed refusal and an unavailable operating theatre as the same number**, and then multiplies it into `reach` as though both were failures of delivery. No other record in the corpus has this problem at this scale, and `adherence` is not the answer because nobody here is failing to comply with anything.
- > **THE `gain` OF 0.37 IS ONE OF THE LARGEST IN THE REGISTER AND IT MAY BE MOSTLY SELECTION.** A child must survive to a median of 92 days to be operated on, so the operated cohort is pre-selected for surviving. Every figure in `survival.treated`, `axes.efficacy` and the 2025 `moved` entry inherits that. The study that would settle it is a randomised trial of cardiac surgery in trisomy 13, which will not be run.
- > **gaps.md #34 HAS A THIRD RECORD.** The heart is operable and the brain is not, in the same child, and capability therefore differs by organ within one patient. `msmds` forced the gap, `usher-syndrome` made it a shape, and this is the third — which is enough that *"resist adding an `organs:` block until a second record forces it"* is now a settled question rather than an open one.
- > **`contested: false` IS CORRECT AND MISLEADING.** The flag asks whether the entity's existence or definition is disputed, and trisomy 13's is not. What is disputed — bitterly, in the literature and in clinics and between families and doctors — is the response: whether to resuscitate, whether to operate, whether survival with profound disability is a benefit, and whose judgement counts. `hearing-loss` needed the flag to mean *a population disputes that this is a pathology*. This record needs it to mean *everyone agrees what it is and nobody agrees what to do*, and one boolean cannot hold both.
- > **NO `strata`, AND MOSAIC TRISOMY 13 IS THE REASON TO WANT THEM.** Mosaic and partial trisomy have a markedly milder and more variable phenotype with much longer survival, which is a genuine difference in capability and would make this record span the ladder. It is omitted because the population fraction is not something this pass could source, and inventing one to make ⧉ fire would be exactly the move this register exists to refuse.
- > **THE PREVALENCE FIGURE IS A GUESS ON A GUESS.** Nobody counts the living population of a condition most of whose members die in infancy. Birth registries count births; nothing follows survivors. Every derived quantity that multiplies by burden inherits that.
- > **NO `residue`, DELIBERATELY**, on `rheumatic-heart-disease`'s precedent: the disability *is* the entity, not something it left behind in somebody who was treated. A residue has to be what remains after the thing the record is about has been dealt with, and nothing here deals with it.
- > **THE KNOWLEDGE BLOCKER BELOW IS UNTAGGED AND PROBABLY NAMES A MISSING OBSTACLE.** *Can a whole extra chromosome be removed from, or silenced in, every cell of a person?* is a capability question with at least one other candidate record behind it — there is no Down syndrome entry yet — and no Engpass obstacle covers it. `function-restoration` is about a function that is gone; this is the opposite.
- > **THIS IS THE REGISTER'S FIRST ANEUPLOIDY AND IT IS THE LETHAL ONE.** There is no Down syndrome record, which affects far more people, is not lethal, and would rate completely differently on every axis. Writing the fatal trisomy first is a selection effect in the corpus, not a judgement about importance, and it should be corrected before anything is concluded about how the register handles chromosomal disorders.

### penile cancer

`penile-cancer` · `FND-D-0124` · curable · 5 holes

- > **The strata are missing and the record needs them.** HPV-positive and HPV-negative penile cancer differ in prognosis; early organ-preserved disease and advanced amputated disease differ in everything. The record rates a global modal patient and describes neither well.
- > The `toll` incidence of 0.55 is the least defensible number here and swings enormously with stage at presentation and with whether a specialist centre is reachable. It is reasoned for a global population, not measured.
- > **The delay figure is real and poorly quantified.** Studies report median presentation delays from several months to over a year, in small series from varied settings, and the mechanism — shame, and fear of the operation — is documented qualitatively rather than measured.
- HPV status does not currently change management despite an apparent prognostic difference, and no de-escalation work of the kind `head-neck-cancer` is doing has been attempted.
- Written from model recall. The dual aetiology, organ preservation, sentinel node biopsy and the centralisation effect are the parts most likely right; every number is the part most likely wrong.

### Periodontitis

`periodontitis` · `FND-D-0172` · managed · 9 holes

- > **`efficacy: 0.70` AVERAGES THREE NUMBERS THAT MEASURE DIFFERENT THINGS, AND THE REGISTER HAS ONE AXIS.** Pocket closure at the site level is roughly 26–62% depending on depth. Patients reaching the guideline's stated endpoint at every site are a minority. Tooth retention over thirty years under ideal maintenance is near-total. **These are not degrees of the same success; they are three different definitions of what the treatment is for**, and the field uses the first for trials, the second for guidelines and the third for patients. A second instance of the problem `peripheral-nerve-injury` raised about sensory and motor recovery.
- > **THE STRATA ARE 480 SRI LANKAN MALE TEA PLANTATION WORKERS, EXAMINED BETWEEN 1970 AND 1985.** They are the best natural history this disease has and they are a single-sex, single-occupation, single-cohort, virtually-caries-free population that no ethics committee would permit anybody to assemble now. **The fractions 8/81/11 are a result, not a global estimate**, and applying them to a billion people in 2026 is an extrapolation the record makes with its eyes open.
- > **`deaths: 0.0` AND A YLD FIGURE WITH A FIVEFOLD UNCERTAINTY INTERVAL.** In any mortality-weighted ranking this record is invisible; in a YLD-weighted ranking it is present with an error bar that spans 2.77 to 14.11 million. **That is the third record in a week whose conclusion was limited by burden measurement rather than by biology** — the gene-editing pass could not weigh a modality because the records it helps lack burden figures, and `eosinophilic-oesophagitis` has no YLD at all. The pattern now deserves its own gaps.md entry rather than three separate mentions.
- > **THE SYSTEMIC ASSOCIATIONS ARE EITHER MOST OF THIS DISEASE'S BURDEN OR NONE OF IT, AND ONE TRIAL SET POINTS IN ONE DIRECTION.** The Cochrane HbA1c result is interventional, replicated across 35 trials and moderate-certainty. Cardiovascular disease, adverse pregnancy outcomes and rheumatoid arthritis are associations with plausible mechanisms and no comparable interventional evidence. If they are causal, this record's burden is understated by an unknown and possibly large factor; if they are confounded by smoking, deprivation and diabetes, it is not. **The register cannot hold "this disease's burden may be mostly in other rows" and that is what this record needs to say.**
- > **TWO OBSTACLES WERE DELIBERATELY NOT TAGGED AND THE REASONS DIFFER.** `tissue-repair` (FND-O-0002) is a genuine fit — the residue here is destroyed bone and attachment that does not return, which is that obstacle's exact subject — and it is left for Jeremy because it is a rating decision. `microbiome-control` (FND-O-0018) is also a genuine fit and was left for a second reason: **it was under discussion in the same session this record was written**, and tagging it here would have been this record supplying a citation to an argument made an hour earlier.
- > **`access: 0.08` IS MINE AND THE SOURCE SUPPORTS THE DIRECTION, NOT THE MAGNITUDE.** WHO states that *"Only a small percentage of the global population is covered by essential oral health services"* and that oral care *"requires high out-of-pocket expenditures"*, with three in four affected people in low- and middle-income countries. **None of that is a number.** The figure also conflates two different failures — no dentist, and a dentist whose work is not covered — which the register cannot separate.
- > **THE TREATMENT IS PARTLY A BEHAVIOUR AND THE REGISTER HAS NO WAY TO SAY SO.** Axelsson's result is inseparable from patients performing mechanical plaque control daily for thirty years in a single private practice with scheduled recall. `efficacy` was designed for interventions done to a patient, `access` for whether they can obtain one, and `adherence` is a blocker kind rather than an axis. **A disease whose principal therapy is an action the patient takes twice a day does not fit the schema**, and the 0.70 silently includes an adherence assumption that no other record in the corpus has to make.
- > **`diagnostic: objective` HIDES A READER-VARIANCE PROBLEM.** The measurement is a ruler and the classification built on it was reproduced correctly by general dentists in 53.6% of cases. The register rates whether a test exists; it has no field for whether the people using it agree. This is `ki67-measures-what`'s complaint from the opposite end — there the number is reliable and its meaning is unclear; here the meaning is clear and the number depends on who takes it.
- > **NO MONDO IDENTIFIER WAS ASSIGNED.** Left `unresolved` rather than guessed. `mondo_sync.py` should resolve it, and the choice matters in the way `prion-disease`'s did: there are distinct Mondo terms for periodontitis, chronic periodontitis and aggressive periodontitis, and this record is the family.

### Peripheral nerve injury

`peripheral-nerve-injury` · `FND-D-0170` · partial · 10 holes

- > **THE REGISTER HAS NO CATEGORY FOR AN INJURY, AND THIS IS THE FIRST ONE.** `kind` admits `disease`, `syndrome` and `complaint`. A nerve cut by a pane of glass is none of the three. It is filed as `disease` because that is the least wrong, and the consequence is visible in the file: `prevention` is rated on seatbelts and machine guards, `burden` has no incidence because trauma registries are not disease registries, and `mechanism: established` describes a healing response rather than a pathogenesis. **Whether the register wants a fourth `kind` is Jeremy's call and it should not be taken on one record** — the usher-syndrome precedent is that one example is a curiosity and two are a shape. The second example, if it comes, is probably spinal cord injury or burns.
- > **THE 12–18 MONTH DEADLINE IS THE MOST LOAD-BEARING NUMBER IN THIS RECORD AND THE SOURCE SAYS IT IS NOT EVIDENCED.** Quoted in full because the hedge matters as much as the figure: *"There is an accepted window period of 12–18 months for muscle reinnervation to occur in order to achieve functional recovery before irreversible motor end plate degeneration occurs. Although there is no definite evidence to support this and the senior author has personally seen regeneration as late as 26 months after injury and reconstruction."* So the window everybody plans around is a convention with a counter-example from the author stating it. And the mechanism it names — end plate degeneration — is contradicted two paragraphs later in the same review. **The arithmetic in `window` is therefore exactly as good as a number nobody has established**, and if the real deadline is 26 months the distance threshold moves from roughly 500 mm to roughly 800 mm, which is most of the difference between a lost hand and a recovered one.
- > **"FASTER" MAY BE THE WRONG QUESTION, AND THE RECORD SHOULD SAY SO BEFORE `Engpass` ASKS IT.** There are three numbers in the inequality — the distance, the rate, and the deadline — and only one of them has been attacked seriously. Nerve transfer shortens the **distance** and is the only thing that has worked in sixty years. Electrical stimulation of the muscle and the 2024 result in which NANOG expression restored denervated muscle in mice attack the **deadline**. Nobody has moved the **rate**. It is possible that the rate is the one of the three that is physically fixed — growth cone advance is limited by the axonal transport of cytoskeletal protein from a cell body that may be a metre away — in which case this record's framing is right and the obstacle is real. It is also possible that the rate is simply the one nobody has had a tool for, which is the same ambiguity `function-restoration` names about its own asymmetry.
- > **NO INCIDENCE, AND THE REGISTER SHOULD FEEL THAT.** A record whose entire argument is a calculation cannot say how many people the calculation applies to. The prevalence figure is US-only and is the kind of round number that circulates in review introductions without a traceable denominator. If this record is ever used to rank anything, the ranking will be wrong, and `know-gap` and `deliv-gap` are both null here for the same reason.
- > **THE EFFICACY FIGURE IS A SURVIVORSHIP FIGURE AND THE RECORD IS RATED ON IT.** *"Less than half of patients who undergo nerve repair"* counts people who got an operation. The proximal injuries this record is most concerned with frequently get no nerve repair at all, because the arithmetic has already decided — so they are not in the denominator, and 0.45 therefore **overstates** what medicine achieves across all nerve injuries. The direction of the bias is known and its size is not.
- > **SENSORY AND MOTOR ARE AVERAGED TOGETHER AND SHOULD NOT BE.** The cited figure is *"motor or sensory function"*. They have different deadlines — the review says the sensory timeframe is *"longer but not infinite"* — different targets, and different consequences: a numb fingertip and a paralysed hand are not commensurable, and one axis cannot hold both. The usher-syndrome record hit the same wall with two organs and gaps.md #34 is the open question; this is a second instance of it in a different coordinate.
- > **CHRONIC NEUROPATHY IS NOT HERE AND THAT IS A SCOPE DECISION, NOT AN OVERSIGHT.** Diabetic, chemotherapy-induced, compressive and inflammatory neuropathies are different diseases with a different mechanism, a different window and a different prevention — `type-2-diabetes` and `varicella-zoster` already carry some of that. This record is about a nerve that was cut or crushed at a moment in time. A reader arriving at "nerve damage" wanting diabetic neuropathy will not find it, and the register has no entry for it.
- > **SYNKINESIS IS RATED NOWHERE.** Recovering movement without control is the characteristic bad outcome of facial nerve repair and the schema has no field for it: it is not weakness, not pain, and not a failure to reinnervate — the axons arrived at the wrong addresses. It is recorded in `residue.what` as prose and contributes nothing to any number, which means the register currently rates a face that moves wrongly the same as a face that moves.
- > **THE STRATUM FRACTIONS RECONCILE WITH THE SOURCED NUMBER AND THAT IS NOT EVIDENCE.** 0.70×0.60 + 0.22×0.10 + 0.08×0.35 = 0.47 against a cited 0.45, which reads as a decomposition confirmed by its total. It is not: the fractions and the per-stratum efficacies were all judged by someone who already knew the total, so agreement was available by construction and arriving at it means only that no arithmetic blunder was made. **Three judged numbers were fitted to one sourced one.** The split is the record's central claim and the only part of it with a citation is the sum.
- > **THE MOTIVATING EXAMPLE IS NOT IN THE FILE, DELIBERATELY.** This record was prompted by an account of a named living photographer who broke an arm as a child and never regained full use of the hand. It is a textbook-perfect illustration of the window and it is **not written into a public register**: the medical history of an identifiable living person, taken from conversation rather than from a source, is not something this corpus should publish. The arithmetic stands without him.

### phenylketonuria

`pku` · `FND-D-0003` · managed · 3 holes

- Why phenylalanine is neurotoxic in the specific way it is remains less settled than the metabolic chain above it.
- Whether adult brain is harmed by relaxed control, and how much, is genuinely unsettled and determines whether `ongoing: high` is necessary or merely traditional.
- Gene therapy or genome editing would move `intervention` to `curative` and `ongoing` to `none`; nothing else would.

### pleomorphic adenoma of the salivary gland

`pleomorphic-adenoma` · `FND-D-0015` · curable · 3 holes

- Permanent facial palsy rates vary widely across series and depend on definition, follow-up length and how revision cases are counted; the figure here is a rough central estimate and needs a real source.
- Whether extracapsular dissection genuinely lowers nerve morbidity without raising recurrence, versus selecting easier tumours, is contested.
- What drives malignant transformation, and whether the risk-by-duration figures reflect biology or ascertainment, is unresolved.

### polycythaemia vera

`polycythaemia-vera` · `FND-D-0145` · managed · 8 holes

- Every scalar here is `reasoning` or `recall`. Incidence and prevalence are registry rates from Europe and North America extrapolated to the world. There is no `deaths` figure; I do not know of a global one, and did not check whether GBD reports PV separately.
- The trial results (ECLAP, CYTO-PV, RESPONSE, the Polycythemia Vera Study Group) and the cohort figures (thrombosis at diagnosis, median survival) are from memory and have not been read against the papers for this record.
- ECLAP in 2004 and CYTO-PV in 2013 are narrated in the `intervention` witness and have no `moved` entry. Each plausibly moved `efficacy`; I had no defensible "from" value and did not invent one.
- Rusfertide's regulatory status is not checked. A phase 3 trial was reported positive in 2025; whether it has since been approved anywhere is not something this record knows.
- `predictive: none` and `mechanism: established` are the two ratings with a stated case for the neighbouring value; both arguments are in the witnesses.
- `efficacy` rates the suppressed consequence. If the register's question is whether the disease is held, progression to myelofibrosis (of the order of one in ten over fifteen years) and acute leukaemia (a few percent) is the part the number is kindest to.
- Post-PV myelofibrosis and blast-phase disease are not strata here. They are where a minority of patients go, not groups distinguishable at diagnosis, and the register has no myelofibrosis record for them to point at.
- Essential thrombocythaemia and primary myelofibrosis share the mutation and are not in the register.

### postural orthostatic tachycardia syndrome

`pots` · `FND-D-0020` · managed · 7 holes

- Whether POTS is one condition, four, or a physiological finding that several diseases produce. Everything downstream depends on it, including why the trials are thin — see the evidence blocker.
- Whether deconditioning is cause or consequence, which decides whether the `suppressive` rating above is right or two rungs too generous.
- Whether the reported adrenergic and muscarinic autoantibodies are pathogenic, epiphenomenal, or assay artefacts. The most likely route to a mechanism and the least settled.
- The 30 bpm threshold's specificity. A convention that healthy young people can meet, doing duty as a diagnostic boundary.
- `efficacy: 0.5` and `access: 0.4` are reasoning over a heterogeneous population, not measurements. Reach 0.2 should be read as an argument, not a finding.
- Long COVID's relationship to POTS is the field's best prospective opportunity and its biggest confounder, and this record does not attempt to separate the two.
- Written from model recall. The diagnostic criterion and the subtype structure are the parts most likely right; every number is the part most likely wrong.

### presbyopia

`presbyopia` · `FND-D-0166` · managed · 7 holes

- > **THE RATING CALL: `suppressive` or `symptomatic`, and it binds two records together.** Drafted `suppressive` to match `refractive-error`, which rates spectacles the same way. The case for `symptomatic` is that the correction substitutes for a lost function without touching the process — the lens goes on stiffening under the glasses — and that `suppressive` should mean the disease is held rather than worked around. **Whatever is decided has to be applied to both records**, because it is the same piece of glass.
- > **AND THE SPLIT LEAVES A SYNONYM IN THE WRONG PLACE.** `presbyopia` is still in `refractive-error`'s `also:` list, where it was the only route to it. Now that this record exists a search for the word is ambiguous. **Proposed, not done**, because `also:` holds *the words people actually search for* and editing another record's taxonomy is the owner's call.
- > **`prevalence` reports a demographic fact as an epidemiological one.** Penetrance over 50 is effectively complete; 25% is the fraction of the world old enough. The register has no field for *everybody gets this*, and this is the record that most needs one.
- > **The economic burden has nowhere to go.** Hundreds of billions of dollars of lost productivity, concentrated in working-age adults in countries where up to 94% of cases are uncorrected. `burden` holds prevalence, deaths and DALYs, and a condition whose cost is other people's output is invisible.
- > **There is no `window`, and the absence is a claim.** Almost every age-related record here has one — catch it early and the answer changes. Here it does not: correction works as well at 70 as at 45, and nothing applied early slows the lens. **An age-related condition with no window at all is rare enough to be worth noticing**, and it follows from the treatment being a substitution rather than an intervention.
- > **THIS RECORD DERIVES `restored`, AND IT SHOULD NOT.** `residue.incidence` here is **1.0** — every corrected presbyope has permanently lost dynamic accommodation, without exception — and the derivation still reads `restored` because it is computed from `severity` alone and `minor` on both sides means nothing permanent. The schema's own precedent says `minor` should still derive `restored` (`h-pylori-ulcer`'s residual gastric risk), and that is right there, where the residue is minor **and uncommon**. Here it is minor **and universal**, and the two produce the same word. `restored` is a claim about the patient and it is being made from a field that cannot see how many patients. **Minimal move: let the derivation read `incidence` as well as `severity`**, or say explicitly that it does not.
- > A 2026 review proposes that the loss of cyclic ciliary-muscle engagement at presbyopia contributes to deteriorating aqueous outflow and so to open-angle glaucoma risk, which rises steeply across the presbyopic decades. **Recorded as a hypothesis and nothing more** — its own authors grade it as a threshold-lowering modifier in susceptible eyes, not a cause. If it held, it would be an instance of one age-related loss generating another disease, and the register has no way to express that either.

### prion disease

`prion-disease` · `FND-D-0106` · unsolved · 6 holes

- > **`toll: none` and `survival: terminal` in the same record**, and any view that treats a clean toll as good news will read this as reassuring. `als` came close at `toll: minor`; this is the pure case, and it is a property of having no treatment rather than of having a gentle one.
- > **`predictive: n/a` here means "there is nothing to select between" and in `hepatitis-c` it means "the question was abolished by a treatment that works in everyone".** Same value, opposite situations, and `n/a` reads as benign.
- > **`mechanism: established` with `intervention: none` is the strongest statement of gaps.md #193 and #198 in the corpus**, and unlike `duchenne` or `cystic-fibrosis` there is no delivery problem to blame — antisense reaches the brain. The obstacle is timing.
- > **The subclinical reservoir is unresolved and unquantifiable.** Appendix surveys suggest roughly one in two thousand may carry abnormal prion protein, with unknown lifetime risk and unknown transmissibility. The register has no way to record a burden figure that might be four orders of magnitude larger than the clinical one, or might be nothing.
- > **Burden is `reasoning` rather than `recall`** — extrapolated from surveillance in the countries that do it, and prion disease is under-ascertained everywhere else. `src: unknown` would arguably be more honest for the global figure.
- > **The genetic stratum has a presymptomatic window that is real, identifiable and unused**, and `caught_in_time: 0.0` records that correctly while making the record look worse than the science is.

### prostate cancer

`prostate-cancer` · `FND-D-0051` · curable · 5 holes

- Every scalar is `src: recall` or `src: reasoning`. The overdiagnosis estimate in particular is genuinely uncertain — published ranges span from about a fifth to about a half of screen-detected cancers, and the answer depends on assumptions about lead time that cannot be observed directly.
- `efficacy: 0.75` is inflated by overdiagnosis and cannot be cleanly corrected. Comparing it to any other record's efficacy is meaningless.
- The strata fractions describe a screened, high-income population. Where PSA testing is uncommon the metastatic-at-diagnosis fraction is far larger and the low-risk fraction far smaller, which inverts the whole record.
- The register records nothing about the roughly two-fold mortality difference in men of African ancestry, or about the fact that the trials underpinning screening policy under-enrolled them. See gaps.md #113.
- Whether Grade Group 1 disease should be called cancer is an open question with real consequences for every number in this file, including the denominator of `deaths` and the meaning of `caught_in_time`.

### psoriasis

`psoriasis` · `FND-D-0195` · managed · 6 holes

- > **THE PREVALENCE FIGURE IS `src: recall` AND IS AN ORDER OF MAGNITUDE.** In a disease affecting tens of millions of people, the register cannot source its own denominator. The ancestry gradient makes a single global number genuinely hard rather than merely unlocated.
- > **`efficacy: 0.75` IS NOT THE SOURCED NUMBER.** The sourced figure is 30.3% achieving *no symptoms at all* on a stringent patient-reported scale. The 0.75 refers to major clearance on lesion-area measures, which is `reasoning`. The record states both because quoting only the second would flatter and quoting only the first would mislead.
- > **PSORIATIC ARTHRITIS IS NOT A RECORD AND SHOULD BE.** It affects a substantial minority of psoriasis patients, destroys joints permanently, is often diagnosed late, and shares the drugs. Holding psoriasis without it is holding the visible half of a two-organ disease.
- > **NOTHING IS AIMED AT CURE AND THE RECORD DOES NOT CALL THAT IRRATIONAL.** Skin-resident memory T cells are the identified reason the disease returns on withdrawal, and no programme targets them. Indefinite suppression is effective and remunerative; that is an observation about incentives, not an accusation.
- > **SEVERITY SCORING IS INSENSITIVE WHERE THE DRUGS NOW OPERATE.** PASI was built to distinguish bad from very bad and is being used to distinguish clear from nearly clear, and it weights by area in a disease whose worst sites are small. `diagnostic: clinical` is a statement about this, not about diagnostic difficulty.
- > **THE GENITAL, SCALP AND PALMOPLANTAR DISEASE PROBLEM HAS NO FIELD.** A patient with 2% body surface area involved at the palms may be more disabled than one with 20% on the trunk, and no axis in this schema can say so.

### rabies

`rabies` · `FND-D-0037` · preventable · 5 holes

- Whether any intervention could work after symptom onset. Every attempt has failed and the reason is understood only in outline.
- Why incubation varies from days to years. It determines how much time prophylaxis has and nothing predicts it for an individual.
- How many of the twenty-nine million people given prophylaxis each year were genuinely exposed. Nobody knows, because the question is about an animal that is usually gone, and the number bounds how much of that spending is avoidable.
- How the true death toll compares to the commonly cited figure. Rabies deaths in rural Asia and Africa frequently occur at home and are not recorded; the 59,000 figure is modelled.
- Written from model recall. The axonal transport mechanism, the ~100% prophylaxis efficacy, the 70% dog vaccination threshold and the Zero by 30 target are the parts most likely right; every number is the part most likely wrong.

### Uncorrected refractive error

`refractive-error` · `FND-D-0133` · managed · 6 holes

- > **THE ANGER IN THIS FILE IS DOING WORK AND SHOULD BE WATCHED.** The facts — largest treatable cause of vision impairment, seven-hundred-year-old fix, highest efficacy in the register, coverage around a third — are individually defensible and collectively rhetorical. **A record that reads as an indictment is a record that has stopped investigating**, and the register's own rule about not drifting into advocacy applies here more than anywhere else in the corpus. The counter-case is stated in the blockers: refraction is a *skill*, not a product, and skills are the hardest thing in this register to distribute.
- > **THE PREVALENCE FIGURE COMBINES TWO VERY DIFFERENT THINGS AND MAY NOT SURVIVE SCRUTINY.** Roughly 120 million with distance impairment and 800-plus million with uncorrected presbyopia are added into one number here. A 50-year-old who cannot read a menu and a child who cannot see the board are both counted, and their impairments are not comparable. **A future pass should probably split this record into distance and near**, which would also let the two get different `access` figures, since near-vision coverage is far worse.
- > **`efficacy: 0.98` IS THE HIGHEST VALUE IN THE REGISTER AND IT IS ARGUABLY A CATEGORY ERROR.** Every other efficacy figure describes altering the course of a disease process. This one describes the instantaneous optical correction of a refractive state. They are not the same kind of number and the axis silently treats them as comparable — the same objection `gaps.md` logs about `efficacy` throughout, appearing here in its sharpest form.
- > **THE MYOPIA EPIDEMIC MAY DESERVE ITS OWN RECORD.** Uncorrected refractive error is a delivery failure with nothing unknown in it. Rising myopia incidence is an unexplained generational change in a biological parameter, with a growing blinding tail that spectacles do not address. Rating them together produces a `mechanism: established` that is true of the optics and false of the epidemic.
- > **THE ECONOMIC EVIDENCE IS QUOTED FROM RECALL AND IS THE MOST PERSUASIVE THING HERE.** Trials distributing reading glasses to presbyopic workers in South Asia reported measurable increases in productivity and earnings. If that result holds, this is among the highest-return interventions in global health and the case for it is economic rather than medical. It is stated here without citation and it should not be repeated outside this file until it is sourced.
- > Written from model recall. The mechanism, the amblyopia critical period, the outdoor-time finding and the direction of the myopia trend are the parts most likely right; every number is the part most likely wrong.

### renal cell carcinoma

`renal-cell-carcinoma` · `FND-D-0063` · curable · 5 holes

- Every scalar is `src: recall` or `src: reasoning`. The strata fractions describe a population with good imaging access and shift substantially where incidental detection is rarer — the metastatic-at-diagnosis fraction is far higher.
- The share of small renal masses that are benign, and the share of malignant ones that would never progress, are both genuinely uncertain and are the numbers on which the whole overdiagnosis argument turns.
- Non-clear-cell RCC is at least four diseases treated here as one stratum, each individually too rare to have its own evidence.
- Chronic kidney disease, obesity and hypertension are all queued and all entangled with this record — as causes, and in CKD's case as a consequence of the cure.
- Wilms tumour is a different childhood disease sharing the organ and is excluded.

### Retinopathy of prematurity

`retinopathy-of-prematurity` · `FND-D-0132` · curable · 6 holes

- > **THE SIXTEEN-TO-ONE EXCHANGE HAS NOWHERE TO LIVE IN THIS SCHEMA, AND IT IS THE MOST IMPORTANT FACT IN THE FILE.** `toll` records what the cure takes from the patient. There is no field for **what a prevention took from a different patient** — the infants who died when oxygen was restricted to save the sight of others. It sits in `moved` (1973) and in prose, and any derived view of this record silently omits it. This is the strongest argument the corpus has produced for a `trade_off` or `harm_displaced` field, and it is not the only case: the oxygen-saturation trials reproduced the same exchange in the 2010s.
- > **THE 1973 FIGURE IS QUOTED FROM RECALL AND IS DOING MORE WORK THAN ANY OTHER NUMBER HERE.** Cross's calculation was a retrospective estimate over national mortality data, not a trial result, and it has been both cited for fifty years and argued with. If the true exchange was 3:1 rather than 16:1 the story is different in tone though not in kind. **It is checkable in an afternoon and it is not checked**, which makes it the best candidate in the register for `source_moved.py`.
- > **THE THIRD EPIDEMIC IS A REGRESSION AND `moved:` CANNOT RECORD IT.** ROP incidence and blindness are rising across a set of middle-income countries because neonatal survival improved faster than screening. That is a real, dated, directional change in the world, and the field it belongs in holds `{axis, from, to}` for a *capability* — which has not moved. **All 219 `moved:` entries in this register encode progress**, and this record is the second thing this month to press on whether the field should be able to run backwards. See gaps.md.
- > **THE INCIDENCE FIGURES ARE THE WORST KIND OF UNCERTAIN — THEY DEPEND ON THE THING BEING MEASURED.** Estimates of infants blinded annually span 12,000 to 32,000, and the spread exists because an unscreened infant who goes blind is frequently never attributed to ROP. **The countries with the largest burden are the ones least able to count it**, which is `burden-unknown` in its purest form and is cited below.
- > **`efficacy: 0.85` DESCRIBES ONLY INFANTS REACHED IN TIME** and therefore flatters the disease considerably, since `access` and `caught_in_time` are where the harm actually is. Two records in a row now (`glaucoma`, this one) where the axis measures the treated and the story is about the untreated.
- > Written from model recall. The two-phase mechanism, the three epidemics, the 48-to-72-hour treatment expectation and the trial names are the parts most likely right; every number is the part most likely wrong.

### rhabdomyosarcoma

`rhabdomyosarcoma` · `FND-D-0179` · curable · 5 holes

- > **THE REGISTER CANNOT RATE A DISFIGUREMENT AND THIS IS THE RECORD THAT PROVES IT.** `toll.severity` is one enum value for the whole disease; `toll.incidence` is one fraction; and the thing this disease does to a third of its survivors is a face that grows wrong for twenty years. There is no field for *what kind* of permanent harm, no way to say that the harm is visible, and no disability weight anywhere in the burden machinery for craniofacial deformity in a cured child. **A record can read `curable`, `costly`, toll `major` and still not convey the thing that actually happened**, which is the register's single biggest expressive failure found so far.
- > **THE BEST TREATMENT AND THE WORST TOLL ARE SEPARATED BY GEOGRAPHY, AND `access` CANNOT SAY SO.** Proton therapy and highly conformal radiotherapy materially reduce the craniofacial and neurocognitive consequences of treating a parameningeal tumour, and they exist in a few dozen centres. The register's `access` axis measures whether a patient gets an effective treatment, and by that measure a child irradiated conventionally was treated. **There is no axis for the quality of the local therapy, which in this disease is the main determinant of the outcome that survivors live with.**
- > **ALMOST EVERY NUMBER HERE IS RECALL AND THE CITED ONES ARE A RANGE.** The survival anchors come from a workshop report quoting 90% and 20-30% without an interval or a cohort; the head-and-neck fraction from a review; the sixteen-year maxillofacial case from a single case report, which is the weakest evidence tier in this record and is used only to make a point about follow-up length. Incidence, stratum fractions, and every toll number are recalled. **No primary cooperative-group trial report was read in full.**
- > **`prognostic: good` IS THE FIRST IN THE SARCOMA SET AND IT MAY BE TOO GENEROUS.** The risk groups predict populations well and individuals poorly — a child in the intermediate group has roughly a two-in-three chance and nothing says which. Against `osteosarcoma`'s `partial` and `ewing-sarcoma`'s `partial` it is the right ordering; as an absolute statement it inherits the problem `who-progresses` describes.
- > **THE RECORD ASSERTS TWO DISEASES AND RATES THEM AS ONE.** Fusion-positive and fusion-negative rhabdomyosarcoma differ in driver, prognosis and probably cell of origin, and the modern literature treats them as separate entities. They are one record here because `strata` can carry the split and because the treatment architecture is shared. **If the register ever splits them, this record is the forcing case** — and the same question applies to `ewing-sarcoma` and the *CIC*- and *BCOR*-rearranged tumours, which are explicitly not Ewing and have nowhere to live.

### rheumatic heart disease

`rheumatic-heart-disease` · `FND-D-0013` · partial · 3 holes

- Host susceptibility: no way to identify the minority who will develop rheumatic fever, so prophylaxis cannot be targeted.
- Whether echo screening of asymptomatic children improves outcomes, rather than merely finding disease earlier, is not settled.
- How much of the historical decline in rich countries was medical rather than housing and crowding is genuinely uncertain, and it matters for what to prioritise now.

### rheumatoid arthritis

`rheumatoid-arthritis` · `FND-D-0093` · managed · 6 holes

- > **`mechanism: partial` could be argued either way and the choice moves the record's quadrant.** The effector mechanism is validated by five drug classes that work; the initiating event is unknown. Rating on the first would give `established`; the file rates on the second, which is what `mechanism` is supposed to describe (gaps.md #135).
- > **The mortality that matters is cardiovascular and is filed elsewhere.** Chronic inflammation accelerates atherosclerosis, and this record's excess deaths are in `ischaemic-heart-disease` and `stroke` (gaps.md #160).
- > **The clinical picture has changed within one professional lifetime and the record stores one snapshot.** Joint surgery rates for rheumatoid arthritis have fallen substantially and the classic deformities are becoming uncommon where treatment reaches. `residue: 0.25` is a falling number recorded as a level (gaps.md #91).
- > The strata are response tiers rather than a biological partition, and the difficult-to-treat category mixes genuinely refractory inflammation with accumulated damage and with comorbidity — three different problems under one label.
- > **`access: 0.35` averages a methotrexate question and a biologics question that differ by four orders of magnitude in cost.** A third of patients need only the cheap drug and a specialist to prescribe it.
- > Every scalar is `recall` or `reasoning`, in a field with large randomised trials and good national registries.

### Road traffic injuries

`road-injuries` · `FND-D-0175` · curable · 9 holes

- > **`kind: disease` IS WRONG AND IT IS THE SECOND TIME.** `KINDS` is {disease, syndrome, complaint}. A road traffic injury is an event with an external cause, and so is `peripheral-nerve-injury`, which hit this four days ago and flagged it. **Two records now carry a kind the schema does not have, and the register holds `burns` and `snakebite` under the same fiction.** The fix is a fourth value — `injury`, or `exposure` to also cover the risk-factor records that strain `kind` from the other direction — and it should be decided before a fifth record inherits the problem.
- > **`intervention: curative` WITH 1.16 MILLION DEATHS A YEAR IS THE RATING TO CHALLENGE.** It is defensible — a survivable injury treated in time is genuinely cured — and it will read as absurd in any view that sorts by capability, placing this record alongside `cataract` and `typhoid`. **That is arguably the register working as designed**, since the whole point of separating capability from reach is to show where the gap is. It is recorded as a hole because a reader will think it is an error.
- > **THE SURVIVAL AXIS RESTS ON A 1998 THREE-CITY COMPARISON AND NOTHING BETTER WAS FOUND.** Kumasi 63%, Monterrey 55%, Seattle 35% case fatality at ISS 9 or more. The cities were representatives rather than samples, the income tiers have since shifted, and **it is a between-system comparison standing in for a treated-versus-untreated contrast that nobody will ever run.** A modern multi-country equivalent is the single most valuable thing anybody could measure against this record.
- > **THE NON-FATAL BURDEN IS A RANGE OF 20 TO 50 MILLION, WHICH IS NOT A MEASUREMENT.** Every disability figure in this record — `residue.incidence`, the whole YLD half of the disease — is built on a denominator with a factor-of-2.5 uncertainty, while the deaths are quoted to three significant figures. **The register's usual complaint is inverted here: the dying are counted and the surviving are not.**
- > **NO STRATA, AND THIS RECORD NEEDS THEM MORE THAN MOST.** More than half of deaths are vulnerable road users, and a pedestrian, a motorcyclist and a belted car occupant have different injuries, different preventive levers and different outcomes. *"More than half"* is not a partition and no sourced fractions were found, so the block is absent rather than invented — but the record is averaging over populations whose interventions barely overlap.
- > **`prevention: risk-reduction` IS NOW DEMONSTRABLY TOO COARSE AND THIS RECORD IS THE PROOF.** A helmet reducing death risk more than six-fold and a school-based anxiety programme with decaying small effects carry the same value. Three records written this week sit at opposite ends of it. **The enum needs an intermediate value or `prevention` needs a magnitude field**, and until then any ranking by prevention axis is uninformative.
- > **THE 1970 MOVE RECORDS A KIND OF PROGRESS NEITHER REGISTER CAN EXPRESS.** The Haddon matrix discovered nothing. It described an existing problem in terms that made the countermeasures obvious, and it is plausibly responsible for more lives saved than any drug in this corpus. **Nordstern's `moved` axes and Engpass's `kinds` both assume progress comes from finding something out**, and this is the clearest case of progress by reframing.
- > **NO OBSTACLE TAGS, THE FOURTH RECORD IN A ROW.** `tissue-repair` (FND-O-0002) fits the brain and spinal cord blocker squarely. The untagged run — `dental-caries`, `anxiety-disorders` and this, plus `periodontitis` with one tag — is now a backlog rather than restraint, and it would be worth one pass over the five records written this week to settle the tags together rather than deferring each in turn.
- > **NO MONDO IDENTIFIER, AND THIS ONE MAY NOT HAVE A GOOD ANSWER.** Mondo is a disease ontology and this is an external cause of injury, which lives in ICD's V-chapter rather than in a disease ontology at all. **The record may be permanently unresolvable by `resolve_mondo.py`**, which is a reason to list it in `mondo.md` alongside the other principled failures rather than leaving it in the backlog.

### sarcopenia

`sarcopenia` · `FND-D-0156` · partial · 4 holes

- > **WHETHER `intervention: disease-modifying` OR `suppressive` IS A LIVE JUDGEMENT AND IT CHANGES THE DERIVED CAPABILITY.** The parity argument says `suppressive`: `osteoporosis` is rated that way, the underlying loss continues there too, its drugs must also be taken indefinitely, and function is largely maintained while treatment continues. The argument for `disease-modifying`, which this record takes, is that osteoporosis's agents have randomised evidence against the hard outcome — fracture — and resistance training's evidence against disability, falls and mortality is weaker than its evidence on strength. **Flagged rather than settled.**
- > **`ylds: null` is a hole and a deliberate one.** The disability this causes is real and is counted elsewhere, under falls, fractures and frailty, so the register cannot size the entity without double-counting something. That is gaps.md #160's containment problem arriving in a record whose whole burden is disability.
- > **Nobody has counted GLP-1-associated muscle loss.** The secondary stratum's fraction is reasoning, and the live clinical question — how many of the people now losing 7% of lean mass will meet sarcopenia criteria, and whether it matters functionally — has a protocol and no data. If that number is large, this record's burden and its stratum fractions are both wrong.
- > **The register has no way to say that an entity's prevalence is a property of its threshold.** `contested: true` records that the definition is disputed and carries no number. The Danish 31.9%-against-12.0% comparison is the sharpest fact in this record and it lives in a prose note where nothing can read it. **This is #172's neighbourhood** — an entity defined by a number — and it is a different case: not a surrogate the treatments bypass, but a **cut-off that creates and destroys the disease**.

### scabies

`scabies` · `FND-D-0038` · curable · 6 holes

- How much acute rheumatic fever and rheumatic heart disease is attributable to streptococcal SKIN infection rather than throat infection, and therefore how much of that burden a scabies programme would prevent. Actively researched, not settled, and the most consequential open question in this record.
- What determines who develops crusted scabies. It is the transmission engine and nothing identifies the people at risk before they become one.
- Whether reported reduced susceptibility to permethrin and ivermectin represents real resistance. Without a test of cure or susceptibility testing, it cannot be distinguished from reinfestation.
- How much scabies there is. Prevalence estimates span 200 to 400 million and rest on surveys in a small number of settings; the disease is under-recognised in exactly the institutional settings in wealthy countries where it is commonest.
- How much people actually suffer from itch, in units any funder uses. The standard disability weights are low and the clinical experience is not.
- Written from model recall. The hypersensitivity mechanism, the crusted scabies mite burden, the Fiji MDA results and the 2017 NTD listing are the parts most likely right; every number is the part most likely wrong.

### schistosomiasis

`schistosomiasis` · `FND-D-0025` · curable · 6 holes

- Whether reduced praziquantel susceptibility in some settings is emerging resistance. Nobody can tell, because a strategy that does not diagnose cannot measure cure, which is the surveillance the question requires.
- Which infected child develops severe disease decades later. Nothing predicts it, and it is the question that would let treatment be aimed.
- The true mortality, which is disputed by more than tenfold and turns on attributing late renal, hepatic and oncological deaths to an old infection.
- How much female genital schistosomiasis there is, and how much HIV acquisition it accounts for. Both are large, both are estimates, and neither record in this register can hold the interaction (gaps.md #55).
- Whether the vaccine candidates in trials will produce anything. Forty years of one drug makes this the most consequential open question in the record.
- Written from model recall. The life cycle, the egg-driven pathology and the single-drug dependency are the parts most likely right; every number is the part most likely wrong.

### schizophrenia

`schizophrenia` · `FND-D-0088` · managed · 6 holes

- > **`mechanism: partial` places this record in `known & treatable`, alongside hepatitis C and lung cancer, and that is generous.** The rating rests partly on knowing how antipsychotics work rather than on knowing how schizophrenia works — precisely the distinction gaps.md #135 says the axis cannot make. A stricter reading would rate `correlates` and file it beside `bipolar` in `empirical luck`.
- > **`deaths: 3.0e4` is nearly meaningless and the mortality that matters is elsewhere.** A fifteen-to-twenty-year reduction in life expectancy, mostly cardiovascular, recorded in other records (gaps.md #186, #160).
- > **`efficacy: 0.55` measures the wrong outcome and says so.** It describes control of positive symptoms and relapse prevention. Negative symptoms and cognitive impairment determine function and respond to nothing, so a record reading "efficacy 0.55" describes a treatment that works well against something other than what disables the patient.
- > The strata are outcome bands rather than a biological partition, their boundaries move with how recovery is defined, and **the good-outcome stratum is systematically under-observed** because people who recover leave services.
- > **Compulsory treatment is a routine part of care in this record and appears in no field** (gaps.md #187). Neither does the substantial share of this population in prisons and homeless shelters, which is a consequence of deinstitutionalisation rather than of the illness.
- > Every scalar is `recall` or `reasoning`, and outcome heterogeneity here is wider than in most records, so each is an average over a genuinely bimodal population.

### self-harm and suicide

`self-harm` · `FND-D-0200` · partial · 8 holes

- > **DOES THE GENETIC SIGNAL SURVIVE ADJUSTMENT FOR PSYCHIATRIC ILLNESS? THE RECORD CANNOT SAY.** `10.1038/s41588-026-02789-3` is paywalled and only its abstract was read. The abstract reports genetic correlations of 0.70-0.88 *between its own suicidality phenotypes* and says nothing about conditioning on `depression`, `bipolar` or `schizophrenia`. Given that an earlier analysis saw SNP heritability of attempt fall from 0.05 to 0.02 on exactly that adjustment, **this is the question that determines whether the paper is about suicide at all**, and it is unanswered here. Reading the methods is the single highest-value thing anybody could do for this record.
- > **`kind: disease` IS WRONG AND IS USED FOR WANT OF A VALUE.** This is an act and an outcome, not a disease, a syndrome or a presentation. The precedent is `road-injuries`, the register's other external cause of death, which is also filed `kind: disease` with `mondo: unresolved`. **Two records now sit in a category none of the three available values describes**, and `falls` — named in this morning's gap list and appearing in 74 records as a consequence of other things — would be the third. `SCHEMA.md` says rating the mechanism of a `complaint` is a category error; rating the mechanism of an *act* is a different category error with no flag for it.
- > **`mondo: unresolved` AND IT SHOULD STAY THAT WAY UNLESS SOMETHING REAL IS FOUND.** Mondo is an ontology of diseases and this is not one. Forcing a behavioural or psychiatric term in to satisfy a field would be worse than the honest `unresolved`, which 41 other records already carry.
- > **`intervention: disease-modifying` IS THE RATING MOST LIKELY TO BE WRONG.** It rests on lithium's consistent direction and clozapine's indication. If the lithium confidence interval (0.15-1.00, six events against sixteen) is taken at face value and clozapine's evidence is as inconsistent as the 2025 literature says, `symptomatic` is defensible — and that would move `capability` and the quadrant. **This is the rating to argue with first.**
- > **NO RUNG FOR POPULATION PREVENTION WITH A MEASURED MORTALITY EFFECT.** Means restriction averted 8,353 deaths in one country over eight years and sits on the same rung as advice to exercise. `celiac-disease` argued for a sixth `intervention` rung for avoidance; this record argues for the equivalent on `prevention`, and the two complaints should probably be resolved together.
- > **NO `strata`, AND THIS RECORD WANTS THEM MORE THAN MOST.** Method determines lethality, and therefore determines `caught_in_time`, `residue` and the entire effect of means restriction: firearm, hanging, pesticide, pack-limited paracetamol and fall from height are not one population. The sex asymmetry runs in opposite directions for death and for attempt. **The fractions were not sourced and were not invented.**
- > **THE RESIDUE FALLS ON PEOPLE WHO ARE NOT THE PATIENT.** Bereavement by suicide raises the risk of the same outcome in relatives, so this record's harm propagates into other records' populations. Nothing in the schema represents a residue borne by a third party.
- > **THE BURDEN SOURCE CARRIES AN UNREAD ERRATUM** (PMID 40738549 against `10.1016/s2468-2667(25)00006-4`). What it corrects is unknown. Also no `ylds`: GBD's cause is named *Self-harm*, so this record is mappable and the figure should come from the export.

### sepsis

`sepsis` · `FND-D-0070` · curable · 6 holes

- > **`contested: true` carries three separate arguments under one boolean** — what sepsis is, how fast to treat it, and whether it is one entity. See `witness.contested`; gaps.md #6.
- > **The burden figure is the largest in the register and is entirely double-counted** — see `burden.note`. Do not add it to any total.
- > The strata are severity bands because severity is observable. **The strata that would matter are the endotypes**, which are a research finding and not available at any bedside, so the partition that explains the trial graveyard cannot be used to write the record (gaps.md #64).
- > **`toll` and `residue` are reported separately and cannot actually be separated here**, because the counterfactual to treatment is death. Both incidence figures are estimates over an unmeasurable boundary (gaps.md #152).
- > `efficacy: 0.80` is survival to discharge with full critical care, which is not what most of the world's patients receive and is not recovery either. Two different overstatements pointing in the same direction.
- > Every scalar is `recall` or `reasoning` against a literature that is large, contentious, and mostly from high-income intensive care units — describing a disease 85% of whose deaths happen elsewhere.

### sickle cell disease

`sickle-cell` · `FND-D-0006` · curable · 3 holes

- Durability of gene-therapy benefit beyond the current follow-up is unknown, as is the long-term malignancy risk from myeloablative conditioning.
- Whether any curative approach can be delivered without transplant infrastructure — an in vivo editing route — is the question that decides whether `access` ever moves.
- Why clinical severity varies so widely among patients with identical genotypes is still not fully explained.

### obstructive sleep apnoea

`sleep-apnoea` · `FND-D-0202` · managed · 7 holes

- > **THE CENTRAL AMBIGUITY, AND IT IS A CAUSAL-INFERENCE PROBLEM RATHER THAN A MISSING EXPERIMENT.** The same meta-analysis reports HR 1.01 by intention to treat and HR 0.69 in the adherent. **An on-treatment analysis of an adherence-limited treatment is the hardest inference in clinical epidemiology**: patients who use CPAP for six hours differ from those who use it for one in almost every way that predicts cardiovascular outcome — comorbidity, deprivation, depression, conscientiousness, partner support. A marginal structural model adjusts for measured confounders and cannot adjust for the unmeasured ones, and **healthy-adherer bias is known to produce hazard ratios of roughly this size for placebo adherence.** So the honest statement is that **CPAP may work and be undelivered, or may not work, and the available evidence is consistent with both.** This record rates `efficacy: 0.6` as a compromise and that scalar should be read as an admission rather than a measurement. **It is the single most consequential unresolved question in this file.**
- > **`efficacy` AND `access` ARE NOT INDEPENDENT HERE AND THE SCHEMA ASSUMES THEY ARE.** `efficacy` is defined as what the treatment does when given; `access` as whether it reaches the patient. CPAP reaches the patient and is worn for a third of the night, so the quantity the trials measured is neither. **No other record in the corpus has this structure**, and `reach` — their product — is therefore measuring something subtly different here than elsewhere.
- > **THE AHI MAY BE THE WRONG ENDPOINT AND EVERY TRIAL WAS POWERED ON IT.** It counts events without weighting duration, desaturation depth or arousal. If hypoxic burden is the harmful quantity, then a treatment selected and titrated to minimise AHI was optimised against the wrong target, and the outcome trials tested the wrong hypothesis rather than refuting the right one. **Nothing in this register's `measurement` axes can express "the test is accurate and measures the wrong thing"** — `diagnostic: objective` reads as a strength.
- > **NO `strata`, AND THE ENDOTYPE LITERATURE SAYS THERE SHOULD BE.** Patients separate by anatomy, dilator muscle responsiveness, arousal threshold and loop gain, and those predict differential response. A sleepy patient and an asymptomatic patient with the same AHI are also different records in every way that matters — **SAVE deliberately excluded severely sleepy patients**, which means the trial that defines this record's `efficacy` was run in the group least likely to benefit symptomatically. The fractions were not located.
- > **`residue: minor` IS PROBABLY TOO KIND AND IS CHOSEN FOR A STATED REASON.** If untreated OSA causes vascular damage the rating should be `catastrophic`. The record declines to assert that because asserting it would contradict the trial evidence it is built on. **A register that rated the residue on the conventional belief would be using this record to smuggle in the chain its own `mechanism` rating says is unproven.**
- > **PREVENTION AND TREATMENT ARE THE SAME DRUG AND THE SCHEMA SEPARATES THEM.** Weight loss is the prevention lever and tirzepatide is now a treatment; `SCHEMA.md` states the two axes are independent. Related to `obesity`'s own record, and nothing links them.
- > **CENTRAL SLEEP APNOEA IS NOT IN THIS RECORD.** A different mechanism — absent respiratory drive rather than a blocked airway — with different treatment and a well-documented harm from one of them. It belongs in its own record or in `strata`, and is excluded here rather than silently folded in.

### smallpox

`smallpox` · `FND-D-0048` · curable · 5 holes

- The survivor count is an order-of-magnitude guess. Nobody maintains a register of people who had smallpox, and the last of them were infected nearly fifty years ago.
- `efficacy: 0.85` describes a patient who does not exist and has never existed. It is a projection, it has never been tested, and the one adjacent human trial of the licensed antiviral was disappointing.
- The mpox link — that ending routine vaccination left an immunity gap orthopoxviruses are now exploiting — is widely argued and hard to quantify against the other changes of the last fifty years. It is stated here as a contributing cause and not a sole one. Mpox is not in this register and should be.
- Whether the remaining live stocks should be destroyed is a live policy question this record deliberately does not take a side on, beyond observing that the last death from this disease was caused by a laboratory.
- The vaccine-toll figures that decided the end of routine vaccination are not given numerically here, and they are the numbers that would matter most for gaps.md #105.

### snakebite envenoming

`snakebite` · `FND-D-0012` · curable · 2 holes

- Incidence and mortality are poorly measured because most deaths occur at home and never enter a health system; published ranges are wide and the true burden is probably understated.
- Whether recombinant antivenoms can match polyclonal plasma across the breadth of species is unproven.

### soft tissue sarcoma

`soft-tissue-sarcoma` · `FND-D-0181` · curable · 6 holes

- > **THIS RECORD SHOULD GET SMALLER AND THE REGISTER CANNOT REPRESENT THAT.** `gist` left this category in 1998 and is now a separate record with a separate rating. Synovial sarcoma has its own approved therapy; epithelioid sarcoma has its own drug; liposarcoma and leiomyosarcoma have theirs. **Each of those is a candidate record, and when one is written this record's ratings become averages over an even more residual remainder.** There is no field saying *this entity is a parent of those*, no way to mark a record as a bucket whose members are leaving, and no mechanism to recompute the averages when they do. gaps.md #256's selection-effect finding about the mental-health bucket is the same problem in another specialty.
- > **`diagnostic: objective` IS TRUE OF THE TEST AND FALSE OF THE PRACTICE.** Expert review changes the sarcoma diagnosis in a substantial minority of referred cases, among seventy to eighty entities many pathologists will see once. The enum has no value for *the test is objective and the answer is frequently wrong*, which is a third distinct diagnostic failure mode after `cellulitis` (no test exists) and `osteosarcoma` (the test works and the action does not). **Three records have now wanted a diagnostic axis the schema does not have.**
- > **EVERY NUMBER EXCEPT TWO IS `recall`.** Incidence, deaths, all stratum fractions, all survival figures, the median survival in advanced disease and the doxorubicin response rate are from clinical knowledge. The two cited facts are the synovial sarcoma response rate and the R1 margin frequency. **The olaratumab story, which this record leans on hard as an argument about evidence, is told from recall and not from either trial report** — the effect size, the approval and the withdrawal are stated from memory and should be verified before this record is relied on.
- > **THE 43.2% RESPONSE QUOTE IS TRUNCATED IN THE SOURCE AS RETRIEVED.** The abstract text returned the confidence interval as "(95% confidence interval, 28." and the quote is reproduced as retrieved rather than silently completed. The duration-of-response figure is likewise cut off at "6." in the source and is stated in the prose as "about six months" from that fragment, which is an inference.
- > **THE CATEGORY'S AVERAGE SURVIVAL IS A STATEMENT ABOUT ITS MIX, NOT ABOUT ITS BIOLOGY.** Well-differentiated liposarcoma barely kills; angiosarcoma barely spares. The 0.60 efficacy figure and the 0.60 treated-survival figure are averages over populations with nothing clinically in common, and every derived value in the register — reach, delivery, capability — inherits that. **For a bucket record those derived numbers may be actively misleading rather than merely imprecise**, and the register has no way to mark a value as an average over incommensurable groups.
- > **RETROPERITONEAL SARCOMA IS ARGUABLY A DIFFERENT DISEASE AND IS INSIDE THE SECOND STRATUM.** It presents large because there is room to grow, cannot be resected with a true margin because of the organs it sits against, and kills by local recurrence rather than by metastasis — the opposite failure mode from limb sarcoma. It is lumped here for the same reason `osteosarcoma`'s third stratum pools three populations: the register's strata are a flat partition and splitting would produce fragments.

### soil-transmitted helminthiasis

`soil-transmitted-helminths` · `FND-D-0029` · curable · 6 holes

- Whether mass deworming produces measurable health or developmental benefit. This is the record's central question, it is disputed by serious people on both sides, and it has stayed open through decades and hundreds of millions of doses.
- Whether light and moderate infection causes the morbidity attributed to it, or whether both are consequences of the conditions that produce worms. This is the same question seen from the mechanism side.
- The species mix in treated populations, which determines what a deworming round actually achieves and is never measured because nobody diagnoses.
- Whether benzimidazole efficacy is declining under sustained mass administration. Unmeasurable for the same reason.
- `efficacy: 0.70` is parasitological and is not what a reader will take it for. The clinical figure it would need in order to mean what people assume is the disputed number.
- Written from model recall. The species-specific cure rates, the transmission routes and the shape of the evidence controversy are the parts most likely right; every number is the part most likely wrong.

### spinal muscular atrophy

`spinal-muscular-atrophy` · `FND-D-0091` · managed · 6 holes

- > **`intervention: suppressive` is a compromise and the file says why.** Two drugs are clearly suppressive; the gene therapy is a single irreversible dose that fits no rung, and rating the record by its majority obscures the property that most distinguishes it (gaps.md #192).
- > **`efficacy: 0.70` is a statement about screening rather than about pharmacology.** Presymptomatic treatment approaches 0.9 and symptomatic treatment is far lower; the record-level figure is a weighted average over a population whose composition depends on which countries screen newborns.
- > **Every number here is in rapid motion.** Prevalence is rising because children who would have died are surviving; `residue` is falling wherever screening exists; the strata proportions will shift as presymptomatic treatment spreads. The register stores an undated snapshot of a record mid-transformation (gaps.md #91).
- > **Durability of gene therapy beyond several years is unproven** and cannot be proven for decades. The AAV genome is episomal; motor neurons do not divide, which argues for persistence, and there is no long-run evidence either way (gaps.md #191).
- > **Whether to treat asymptomatic infants with four or more *SMN2* copies is unresolved**, and the trial that would settle it would take decades. The record treats them as part of the mild strata without taking a position.
- > Every scalar is `recall` or `reasoning`. The trial evidence here is recent, small, and unusually well documented, and none of it is cited.

### stroke

`stroke` · `FND-D-0043` · partial · 5 holes

- Every scalar is `src: recall` or `src: reasoning`, and the strata fractions in particular vary substantially by region — the haemorrhagic share is considerably higher in East Asia and in low-income settings than the global figure used here.
- `efficacy: 0.50` is a construct and a poor one. It averages a stratum where thrombectomy produces one of the largest effect sizes in medicine with a stratum where nothing works, and the result describes no actual patient. The strata carry the honest numbers; the record-level figure exists because the schema requires one.
- What counts as a good outcome is genuinely contested in severe stroke, so `efficacy` is not merely uncertain but ill-defined. See gaps.md #95.
- The boundary with ischaemic heart disease is arbitrary. They share atherosclerosis, most risk factors, and nearly all of prevention. Two records is a choice made because clinical medicine made it, and a mechanism-first register might have one.
- Transient ischaemic attack is not recorded and probably should be: it is the warning shot, the highest-yield prevention opportunity in the disease, and a distinct measurement problem since it is defined by symptoms that have already resolved.

### strongyloidiasis

`strongyloidiasis` · `FND-D-0167` · curable · 9 holes

- WHETHER `mechanism` SHOULD READ `established` OR `partial` — the record's central rating call and Jeremy's to make. The hyperinfection chain is solid; the chain from ordinary chronic infection to the morbidity attributed to it is the same unresolved question that holds FND-D-0029 at `partial`. Rating this one `established` and that one `partial` is defensible and is not obviously right.
- `access: 0.10` is `src: reasoning` and is the softest load-bearing number in the file. What would settle it is the fraction of the 613.9 million living in districts receiving ivermectin-containing mass drug administration in a given year, which is published in pieces by programme and country and has not been assembled here.
- How many people die of this. There is no GBD cause, the deaths are coded to the sepsis that followed, and until that changes every statement about this disease's mortality is a case-series extrapolation.
- The denominator and the numerator for hyperinfection both. `strata[1].fraction` is a placeholder and is marked as one.
- Whether the >60% case fatality is still true under modern intensive care and early ivermectin, or whether it is a figure carried forward from series assembled when the diagnosis was made at autopsy.
- Zoonotic transmission. Dogs carry S. stercoralis and whether they maintain human infection is unsettled, which matters because a zoonotic reservoir would make elimination by mass drug administration impossible and nobody has designed the programme around that possibility.
- THE REGISTER CANNOT SAY "NOBODY HAS THIS NUMBER" BY OMISSION, and this record omits `deaths`. A missing `deaths` field means "mortality is not the question" on presbyopia and "mortality is the question and is uncounted" here, and nothing distinguishes them. The alternative — a flagged placeholder, as `msmds` and `noma` use — fails the opposite way by looking like data. The schema wants a third thing: a field that is present, carries no value, and says why.
- THE WINDOW/TOLL DERIVATION CANNOT SEE THIS RECORD. `check.py` flags records where the toll is the price of having missed the window, because earlier diagnosis then converts a mutilating cure into a clean one — the cheapest wins in the register. Here the price of missing the window is a case fatality above sixty percent, the toll is `none`, and the flag stays silent on the record whose entire argument is that a serology test before steroids is the cheapest win available. The derivation reads toll and should read toll OR survival.
- Written from a 2026-11-16 literature pass plus model recall. The five citations are verified; the Loa loa interaction, the autoinfection mechanism, the HTLV-1 association and the sanitation argument are recall.

### syphilis

`syphilis` · `FND-D-0116` · curable · 6 holes

- > Adult mortality is poorly attributed and the `deaths` figure is dominated by the congenital stratum for that reason. **An aortic aneurysm rupturing three decades after an unnoticed infection is not certified as syphilis**, so the tertiary contribution is systematically invisible in exactly the way gaps.md
- > **The untreated survival figure rests partly on the Tuskegee study**, and the record states this rather than laundering the provenance. The Oslo cohort is retrospective and ethically unremarkable; Tuskegee was prospective and obtained its data by withholding a known cure for twenty-five years. Both are cited in the literature; only one should be cited without comment.
- The strata fractions are reasoned from the shape of reported case distributions and vary enormously by setting — the early-disease fraction is much higher where screening is good, which is a fact about surveillance rather than about biology.
- > `predictive: n/a` is claimed on the grounds that one drug cures everybody. **If penicillin resistance ever appeared this rating would invert overnight**, and it is worth recording that the register's confidence here rests on eight decades of a negative result rather than on any understood barrier to resistance.
- > Doxycycline post-exposure prophylaxis is recent, effective and its resistance consequences are genuinely unknown. **The register is recording an intervention whose second-order cost may land on a different record** (`gonorrhoea`, `amr-infection`) — a shape it has no way to express.
- Written from model recall. The absence of penicillin resistance, the congenital rise, the Tuskegee history and the serological algorithm are the parts most likely right; every number is the part most likely wrong.

### taeniasis and cysticercosis

`taeniasis-cysticercosis` · `FND-D-0039` · curable · 6 holes

- How much of the world's epilepsy is caused by neurocysticercosis. The figure quoted for endemic areas is around a third, and it determines whether this record is a moderate problem or one of the largest preventable neurological burdens there is.
- Who will have a dangerous inflammatory response to anticysticidal therapy. Nothing predicts it, and the answer decides who should be treated at all.
- What makes calcified lesions episodically epileptogenic years after the parasite is dead. This is the residue, and it is not understood.
- How many asymptomatic tapeworm carriers there are. They are the entire reservoir and by definition nobody presents.
- Whether the pig vaccine plus oxfendazole, deployed at scale, would interrupt transmission on its own. Demonstrated in trials, not at national scale.
- Written from model recall. The two-disease life cycle, the faecal-oral route for cysticercosis, the treatment-induced inflammation and the existence of a pig vaccine are the parts most likely right; every number is the part most likely wrong.

### Tay-Sachs disease

`tay-sachs` · `FND-D-0143` · unsolved · 6 holes

- > **THE `prevention` AXIS IS BEING ASKED A QUESTION IT WAS NOT BUILT FOR, AND THE ANSWER MATTERS BEYOND THIS RECORD.** Carrier screening prevents affected births rather than preventing disease in a person. Rated `risk-reduction` because it is the least wrong value; `prophylaxis` would be false and `none` would erase the single most effective intervention this disease has ever had. **A dedicated value would need to be designed carefully rather than added for tidiness**, because the category spans consensual community programmes and coercive population genetics, and a register that scored them identically would be saying something it does not mean. Logged for `gaps.md`; not resolved here.
- > **`predictive: none` IS THE SAME CATEGORY ERROR `dipg` LOGS, AND THIS IS THE SECOND INSTANCE.** Nothing works, so there is no selection question to fail at. `n/a` is reserved for a question abolished by a good-enough treatment. Two records now need a value for **a question abolished by having nothing to choose between**, which is the corpus's two-instance threshold.
- > **A TEST THAT WORKS PERFECTLY AND BUYS NOTHING CLINICAL HAS NOWHERE TO LIVE EITHER.** `measurement` exists to ask whether medicine can tell in time. Here it can tell before birth and it makes no difference to the child. The benefits that are real — ending a diagnostic odyssey, letting a family plan, informing later reproductive decisions — are not clinical outcomes and the schema records none of them. Related to `multiple-system-atrophy`'s complaint that a diagnostic delay costing only planning is invisible: **both are the schema treating measurement solely as an input to treatment.**
- > **THE INCIDENCE FIGURE IS A GLOBAL AVERAGE OVER A DISEASE THAT HAS NO GLOBAL RATE.** Founder effects make it population-specific across three orders of magnitude, and screening has since removed most of the high-incidence numerator, so the number describes neither the historical disease nor the present one. It should not be quoted.
- > **THE JUVENILE AND ADULT FORMS ARE NOT RATED HERE AND ARGUABLY SHOULD BE SEPARATE RECORDS.** Late-onset *HEXA* deficiency runs a slow course with normal or near-normal lifespan and a quite different clinical problem. This record rates the infantile form only, which is what the name is usually taken to mean, and the elision is the `strata` question the register flags ⧉ elsewhere.
- > Written from model recall. The enzymology, the cherry-red spot, the clinical course, the failure of enzyme replacement to cross the blood-brain barrier and the direction and rough size of the screening effect are the parts most likely right; every number is the part most likely wrong.

### testicular cancer

`testicular-cancer` · `FND-D-0182` · curable · 9 holes

- > **`mechanism: partial` IS THE RECORD'S CENTRAL CLAIM AND IT IS A JUDGEMENT CALL THAT COULD GO EITHER WAY.** The case for `established`: the cell of origin, the precursor lesion, the fetal timing and the i12p signature are all solid, which is more than most cancer records can say. The case for `partial`, which I took: there is no driver, and the mechanism of its curability — the single most consequential fact about the disease — is supported and not settled. **A reader could reasonably say the register is penalising a disease for having been cured before it was understood.** Jeremy's call.
- > **THE PLATINUM-REFRACTORY STRATUM IS NOT A PARTITION AND I PUT IT IN ANYWAY.** Those men are already counted in the three metastatic strata; this stratum sorts by what happened after treatment rather than by how they presented, so the five fractions sum to one only by convention. `ewing-sarcoma` has the same defect for the same reason. **The register has no way to express a stratum that is a downstream state rather than a presenting group**, and the alternative here was a record in which nobody dies.
- > **THE ⧉ FLAG WILL FIRE AND THIS IS THE SIXTH RECORD IN THREE DAYS.** Four strata resolve `curative` and the refractory stratum is `suppressive`. The record-level rating is `curative` on the strength of ninety-seven percent of patients, which is more defensible than in `cellulitis`, `ewing-sarcoma` or `gist` and is the same malformation.
- > **`toll` AND `residue` DAMAGE THE SAME ORGAN AND NOTHING CAN APPORTION IT.** About half of men have impaired semen quality before treatment, so subfertility in a survivor is some unmeasurable mixture of the fetal lesion that caused the tumour, the orchiectomy and the cisplatin. **`residue. incidence: 0.45` is the least defensible number in this file** and I have said so in the field itself rather than quietly rounding it.
- > **THE REGISTER NOW HAS CISPLATIN TOXICITY IN SEVEN RECORDS AND NO RELATION FOR IT.** `hearing-loss` is a disease in this register that this record's treatment causes, and `hearing-loss` names cisplatin without naming a single record that administers it. Add `childhood-all`, `osteosarcoma`, `head-neck-cancer`, `nasopharyngeal-carcinoma`, `bladder-cancer`. gaps.md inflicts it; **this is its sixth arrival and the first where an approved remedy exists and is indicated for the wrong population.**
- > **ACCESS IS 0.65 AND THE EVIDENCE FOR IT IS A CORRELATION COEFFICIENT.** The MIR/HDI figure of ρ = −0.897 is the strongest delivery evidence in any record here, and it is an ecological correlation across 185 countries, not a measure of how many men reach treatment. The components I reasoned from — pathology, repeat imaging, supportive care, centre volume — are not separately measured anywhere I could find.
- > **THE DEATH COUNT MAY BE THE MOST UNDERSTATED IN THE REGISTER AND IN A DIRECTION THAT FLATTERS MEDICINE.** A young man in a low-registration setting who dies of an undiagnosed retroperitoneal mass is not counted as testicular cancer, and the measured incidence in those countries is lowest where the MIR is worst. **Both halves of the burden block are biased the same way.**
- > **NO CITATION FOR THE CENTRAL HISTORICAL CLAIM.** That no new agent has reached this disease since etoposide entered the regimen in the mid-1980s is stated from clinical knowledge, not retrieved. It is the record's thesis and it is `recall`. **It should be verified against a regulatory approval list before this record is quoted on it**, because if it is wrong the record's argument changes shape.
- > **CHILDHOOD AND EXTRAGONADAL GERM CELL TUMOURS ARE NOT IN THIS RECORD.** Paediatric germ cell tumours, mediastinal primaries — which carry the worst prognosis of any presentation and are in the IGCCCG poor-risk group by definition — ovarian germ cell tumours, and intracranial germinomas are the same biology in different places with different outcomes. The register holds the testis and calls it the disease.

### thoracic aortic aneurysm

`thoracic-aortic-aneurysm` · `FND-D-0158` · curable · 8 holes

- > **WHETHER THE RECORD-LEVEL `intervention` SHOULD BE `suppressive` RATHER THAN `curative` IS A LIVE JUDGEMENT AND IT CHANGES THE DERIVED CAPABILITY.** The case for `suppressive`: the entity is a diseased aorta and the operation replaces a segment of one; every repair is followed by lifelong surveillance; the heritable stratum takes a drug indefinitely and comes back for more surgery; and in the stratum where the mechanism is actually understood, nobody is cured. The case for `curative`, taken here: the modal patient has one segment replaced once and dies of something else thirty years later, which is what `curative` means everywhere else in this register. **Flagged rather than settled**, as in `sarcopenia`.
- > **The same `sourceable`-tier problem as the abdominal record, and it is the cost of a decision this register made.** GBD publishes one *aortic aneurysm* cause; the 1/3 share used here is `reasoning`; the two records sum to the published total by construction. gaps.md #255.
- > **The derived `overtreatment risk` flag does not fire on the record that contains the single best demonstration of overtreatment risk in the corpus.** 59% of type A dissections occur below the threshold at which prophylactic surgery is offered — so the operations being done at the threshold are, by arithmetic, being done substantially on aortas that were not going to be the ones that tore. The flag needs `prognostic: none` and the honest rating is `partial`. gaps.md #254.
- > **Prevention by not transmitting has nowhere to go, and this is the second instance of a complaint `cystic-fibrosis` already filed.** For a family with a known FBN1 or TGFBR2 variant, preimplantation genetic testing prevents the disease outright and completely. `prevention: risk-reduction` is the field that holds it, the same field that holds advice about blood pressure. #159's shape, noted at `cystic-fibrosis` as *"prevention of a birth rather than of a disease"*, arriving in an adult-onset cardiovascular record.
- > **The true 30-day survival of all acute type A dissections is unknown**, because the registry denominators begin at the hospital door and an unknown share of these deaths are certified as myocardial infarction. The `survival` block states the registry figure and says so. Nothing in the register can hold *"this is the best available number and it is biased in a known direction by a known amount nobody has measured."*
- > **THE BORROWED IDENTIFIER IS RIGHT AND THE DEFINITION ATTACHED TO IT IS WRONG, WHICH IS A FAILURE MODE THE POLICY DID NOT ANTICIPATE.** `MONDO:0005396` is the correct term for this entity by label, and Mondo defines it as *"An aneurysm formed in the wall of the proximal portion of the descending aorta proceeding from the arch of the aorta"* — which is a **descending** thoracic aneurysm, not the entity, and excludes the root and ascending aorta where most of this record's disease and all of its surgery live. The parent term `MONDO:0005160` *aortic aneurysm* carries the same sentence with the word *"ruptured"* added, so the ontology's general term for aortic aneurysm is defined as a ruptured descending thoracic one. Checked 2026-11-10 against the snapshot `mondo_sync.py` stores. `SCHEMA.md` says identifiers are borrowed because a parallel namespace would buy nothing but a mapping burden, and `resolve_mondo.py` prints Mondo's own definition beside every proposal **so that review is verification rather than trust**. That guard works for the wrong-term case. It has no answer for a right term whose definition is wrong, because the register stores the id and not the definition — so nothing downstream can ever notice.
- > **Neither aneurysm record's Mondo term carries an `ICD10WHO` xref.** `MONDO:0005350` and `MONDO:0005396` map to DOID, EFO, MeSH, SCTID, UMLS and an ICD-11 foundation entity, and not to the one flavour `icd-coverage.md` identifies as joining to the WHO Mortality Database. So these two records sit in the 19-record group with no usable mortality join key, which is the mechanical half of the apportionment problem above.
- > **The stratum fractions are reasoning.** The heritable share is usually given as roughly a fifth on family history, which undercounts — sequencing finds pathogenic variants in people with no known family history, and the fraction has risen every time somebody sequenced a larger cohort. If it is really a third, the record's `intervention` should probably move.

### thyroid cancer

`thyroid-cancer` · `FND-D-0061` · curable · 5 holes

- Every scalar is `src: recall` or `src: reasoning`. The incidence figure in particular is a moving measurement of screening intensity rather than of disease, and the strata fractions shift with it — the low-risk fraction is far larger in heavily screened populations.
- `efficacy: 0.95` is the highest in the register and is inflated by overdiagnosis to an unknown degree. It cannot be compared with any other record's efficacy figure.
- The Korean incidence and mortality figures are the record's evidential backbone and are stated from recall; they are among the most-cited numbers in the overdiagnosis literature and should be sourced first in any verification pass.
- Anaplastic and medullary carcinoma are arguably separate diseases sharing an organ, in the same way small cell and non-small cell lung cancer are. Keeping them here preserves the contrast and loses precision.
- The NIFTP reclassification's effect on incidence is real and its size is disputed, and the register cannot represent a definitional change at all.

### tinnitus

`tinnitus` · `FND-D-0187` · unsolved · 7 holes

- **The percept cannot be measured, and everything else follows from that.** Every endpoint cited in this record is a questionnaire about distress. A mechanism for tinnitus cannot be falsified against a questionnaire, and a drug for tinnitus cannot be endpointed on one either.
- **`mechanism: correlates` versus `partial` is the rating most likely to be wrong**, and it turns on whether central gain counts as an assembled chain with a named hole. This record says it does not. That is arguable.
- **No `strata`, and the record probably needs them.** Capability genuinely differs by severity: Lenire's indication is a Tinnitus Handicap Inventory score of 38 or higher, and TENT-A3's benefit appears only in the moderate-or-worse group. The fractions that would make a `strata` block legal — how the 740 million divide by severity — were not located, and inventing them to satisfy the schema is the failure this register exists to refuse. The published split that does exist (14.4% any, 2.3% severe) is a prevalence ratio over different denominators, not a fraction-of-diagnoses.
- **`efficacy` is anchored on two measurements that do not commute** — a standardised mean difference from a low-certainty meta-analysis and a responder rate from a single-arm trial in a severity-restricted subgroup. The number is a placeholder for a judgement, not a synthesis.
- **Whether sleep is involved in consolidation is open and the evidence located is thin.** A 2026 bioRxiv preprint (`10.64898/2026.06.01.729258`, Milinski and colleagues, awaiting peer review) reports that 8 mice kept awake for six hours after noise exposure showed fewer behavioural signs of tinnitus than 6 mice allowed to sleep, and proposes non-REM plasticity as a route by which sleep helps tinnitus take hold. **Fourteen mice, a preprint, no effect sizes, and the headline claim is the authors' proposed mechanism rather than a measured result.** It is recorded here as an open question and is deliberately not cited as evidence for any axis. The register should not move on it.
- **Rated as one entity, and pulsatile tinnitus is not the same object.** A pulsatile, heartbeat-synchronous sound is frequently a vascular lesion with a findable cause and sometimes a definitive treatment. It is folded into this record because the burden figures fold it in, and that is an error of convenience inherited from the source.
- **`residual: true` is a judgement call.** Primary tinnitus is defined by the exclusion of a findable cause, which matches `idiopathic-pulmonary-fibrosis`'s stated rule. It also makes this the sixth residual record and the second that is also a `complaint`, and `check.py` will warn that it has no strata.

### toxoplasmosis

`toxoplasmosis` · `FND-D-0114` · partial · 7 holes

- > **`survival` is deliberately not rated, and the reason is gaps.md #226.** The only informative population is cerebral toxoplasmosis — uniformly fatal untreated, largely controllable treated. Rating that would make this the **fourth** record scored on a named severe subpopulation, after `asthma`, `hypertension` and `coccidioidomycosis`, and #226 logged three as enough to need a rule that does not yet exist. **Declining to add the fourth instance is respecting that gap rather than widening it**; the figures belong in the stratum until the rule is written.
- > The strata fractions are the shape of the natural history expressed as fractions of infection, and **congenital toxoplasmosis does not really belong on that denominator** — it is a fraction of pregnancies with primary infection, not of infections. The schema requires one denominator per record and this entity has several.
- > The congenital treatment efficacy figure is the least secure number here. **France and Austria screen every pregnancy; the United Kingdom and United States do not** — the same literature, opposite policies — and meta-analysis has found the evidence for benefit weak rather than absent. The record states a figure because the schema demands one.
- > Seroprevalence varies more than almost any figure in the register — roughly 10% to above 60% between countries — so a single global prevalence is a weighted guess over populations with very different exposures.
- > **The psychiatric association is real as a correlation and unestablished as a cause**, and it is filed as a `disputed` blocker rather than in the witness, so the register is not seen to be endorsing it.
- Ocular disease incidence, and the fraction of infections that eventually cause it, are poorly measured outside a few cohorts; the Brazilian figures are much higher and strain differences are the usual explanation.
- Written from model recall. The life cycle, the cyst's untreatability, the gestational-timing paradox and the pyrimethamine price event are the parts most likely right; every number is the part most likely wrong.

### trachoma

`trachoma` · `FND-D-0036` · curable · 6 holes

- Whether conjunctival scarring continues to progress after chlamydial infection has been eliminated from a district, and if so what drives it. The programme's success is what raised the question and the answer decides whether A alone can finish the job.
- Why some infected children scar and others do not.
- What predicts recurrence after trichiasis surgery. Recurrence is the field's most persistent quality problem and nothing identifies who is at risk.
- How large the off-target child-mortality benefit of mass azithromycin really is outside the highest-mortality settings, and how it trades against the macrolide resistance the same programme selects for. Both effects are documented and neither is in this record's arithmetic.
- The strata fractions are reasoned from the ~1.5 million trichiasis backlog against the population in districts requiring intervention, not measured.
- Written from model recall. The SAFE strategy, the fly-faeces transmission route, the grading system and the MORDOR result are the parts most likely right; every number is the part most likely wrong.

### trichomoniasis

`trichomoniasis` · `FND-D-0121` · curable · 6 holes

- > **The burden figure is the least secure headline number in the register.** There is no surveillance to assemble it from, the estimate is modelled from scattered prevalence surveys, and **every historical survey used wet-mount microscopy, which misses roughly half of cases** — so the error has a known direction and an unknown size.
- > **The preterm-birth association and the failed trial are both real and the register cannot reconcile them.** The record rates `residue` conservatively on the strength of the negative trial, which may be the wrong call if the trial's harm signal was an artefact. Nothing here should be read as establishing that trichomoniasis is harmless in pregnancy.
- > **The HIV interaction is the largest claimed harm and is held in another record's currency.** If treating trichomoniasis meaningfully reduced HIV acquisition it would be among the cheaper HIV interventions available; the trials that would show it have not been done at adequate scale, and the register has no way to express a harm that accrues to a different entity.
- > The racial disparity in reported prevalence in the United States is very large — roughly an order of magnitude between Black and white women in several surveys — and is not explained by reported sexual behaviour. It is recorded here because omitting it would be a choice, and the register has no field for a disparity that is documented and unexplained.
- Metronidazole resistance prevalence is poorly characterised because susceptibility testing is performed almost nowhere; the few-percent figure comes from reference laboratories testing selected isolates.
- Written from model recall. The 2017 dosing trial, the 2001 pregnancy trial, the hydrogenosome mechanism and the absence of notifiability are the parts most likely right; every number is the part most likely wrong.

### tuberculosis

`tuberculosis` · `FND-D-0023` · curable · 9 holes

- What constitutes immune protection. No correlate of protection means vaccine candidates cannot be triaged short of full efficacy trials, which is why one century has produced one vaccine.
- What latency physically is, and what predicts progression from it. This governs whether treating two billion people is a sane policy or a very large mistake.
- Whether BCG's latitude-dependent efficacy is explained by environmental mycobacteria, strain variation, or something else. Unresolved for decades.
- How much post-tuberculosis lung disease there is and what it costs. Widely acknowledged, poorly quantified, and entirely absent from this record's numbers.
- The strata fractions are reasoned from the commonly cited proportions of resistant and HIV-associated disease among NOTIFIED cases; undiagnosed cases are not in that denominator and are unlikely to be distributed the same way.
- `access: 0.72` is the load-bearing number and the least firm. It is built from the roughly three million annually undiagnosed against the estimated incidence, and it treats notification as equivalent to treatment.
- Written from model recall. The regimens, the 1882 and 1952 and 1966 and 2012 dates, and the shape of the resistance problem are the parts most likely right; every number is the part most likely wrong.
- > **THE RECORD-LEVEL SCALARS CANNOT SEE THIS RECORD'S BIGGEST RECENT EVENT.** MDR/RR-TB is five percent of notified cases, so transforming it moves `efficacy` from 0.83 to 0.85. The strata carry the truth and the record-level figure is a weighted average that structurally under-reports progress in small severe strata — which is where progress usually happens, because that is where the unmet need and the trial incentive are (gaps.md #151).
- > **The four-month regimen and BPaLM rollout are both partial**, so every efficacy figure in this file is a rollout average rather than a ceiling, and the gap between them is a delivery number nobody reports.

### type 1 diabetes

`type-1-diabetes` · `FND-D-0079` · managed · 6 holes

- > **NO `strata` BLOCK, AND THE REASON IS A FINDING.** The stratification that determines outcomes in this disease is **by technology**: automated insulin delivery, versus pump plus continuous monitoring, versus injections plus fingersticks, versus injections and no way to measure at all. That is an access tier, and SCHEMA.md correctly forbids access tiers as strata. The biological staging (Stage 1/2/3) is legitimate and describes a population that is more than 90% unidentified because nobody screens. **So the honest partition is forbidden and the permitted partition is unobservable.**
- > `efficacy: 0.75` describes control achievable with automated delivery, and `access: 0.40` describes a population most of whom will never see it. The pair is close to circular, as in `alzheimers`.
- > **`toll` and `efficacy` are coupled here and the schema stores them as independent.** Fear of hypoglycaemia causes deliberate hyperglycaemia causes complications. The treatment's harm produces the disease's harm.
- > The "missing people" figure — roughly 3.9 million — is a modelled prevalence deficit, not a count, and it is the most useful number in the record. Nothing in the schema can hold it.
- > Latent autoimmune diabetes in adults sits on a boundary with type 2 diabetes, is frequently misdiagnosed as it, and is folded into this record without comment.
- > Every scalar is `recall` or `reasoning`. Type 1 diabetes has unusually good registry data in several countries and none of it is cited here.

### type 2 diabetes

`type-2-diabetes` · `FND-D-0080` · curable · 6 holes

- > **`intervention: curative` is the most contestable rating in the register and `witness.intervention` argues both sides.** A reasonable reader could rate `suppressive` and would then be asserting something a randomised trial has refuted.
- > **`access: 0.10` describes access to remission programmes and metabolic surgery, not to metformin.** Hundreds of millions of people receive glucose-lowering therapy; almost nobody is offered the intervention that could end the disease. The record therefore derives a very low reach while most patients are under active treatment, which is the axes working as designed and reads wrongly at a glance — the same artefact as `alzheimers`.
- > **The deaths figure is an attribution, and the deaths themselves are counted in other records** — `ischaemic-heart-disease`, `stroke`, and the queued `chronic-kidney-disease` (gaps.md #160).
- > **The strata are stages rather than a partition of kinds.** The partition that may matter — the five metabolic clusters — is a research finding unavailable in any clinic, and a substantial part of the field argues that "type 2 diabetes" is a residual category rather than a disease.
- > **"Prediabetes" is excluded from every number here and its definition varies between bodies**, with the wider one labelling over a billion people. Whether those people belong in this record is exactly gaps.md #90 and the file does not resolve it.
- > Every scalar is `recall` or `reasoning`, against one of the best-evidenced fields in medicine.

### typhoid fever

`typhoid` · `FND-D-0066` · curable · 5 holes

- Every scalar is `src: recall` or `src: reasoning`, and the case estimate spans roughly two-fold between modelling groups because **the diagnostic that would settle it is the thing that does not work.**
- The resistance strata fractions are a global composite of a picture that differs enormously by country — extensively drug-resistant typhoid is a large share of cases in parts of Pakistan and essentially absent elsewhere.
- Paratyphoid fever is a substantial and growing share of enteric fever, is not covered by the conjugate vaccine, and is excluded from every number here.
- The relationship between over-the-counter antibiotic availability and resistance emergence is well argued and hard to quantify, and this record states it as a contributor rather than a measured cause.
- `amr-infection` is a held record, `cholera` and `soil-transmitted-helminths` share the sanitation intervention, and **none of the three links exist.**

### ulcerative colitis

`ulcerative-colitis` · `FND-D-0196` · curable · 6 holes

- > **BOTH BURDEN FIGURES ARE RECALL OR ABSENT.** Prevalence is an order of magnitude with `src: recall`, and there is no `deaths` field. For a disease with millions of patients and a rising global incidence, the register cannot source its own denominator — the same failure as `psoriasis`, written the same day.
- > **THE RISING INCIDENCE IS THE MOST IMPORTANT FACT AND HAS NO FIELD.** A disease that was rare outside the industrialised West within living memory is now appearing wherever economies industrialise. That is a strong environmental signal with a time course, and `moved:` records changes in *ratings* rather than in *the disease*.
- > **`intervention: curative` IS TRUE AND WILL BE MISREAD.** The cure is removal of the colon. The record puts the price in `toll` at `catastrophic` and derives `terms: harsh`, which is the schema working as designed — but a reader scanning for `curable` will see a solved disease.
- > **THE BOUNDARY WITH `crohns` IS SOMETIMES UNDRAWABLE**, and the consequences of getting it wrong are permanent: a pouch built for ulcerative colitis in a patient who turns out to have Crohn's frequently fails. Inflammatory bowel disease unclassified is a real category and is not a record.
- > **NO `strata`, AND THE RECORD NEEDS THEM.** Proctitis, left-sided colitis and extensive colitis differ in treatment, in colectomy risk and in cancer surveillance requirement — they are genuinely different capability populations. The fractions were not located.
- > **SMOKING AND APPENDICECTOMY PROTECT AND CANNOT BE RECOMMENDED.** Two robust protective associations that are therapeutically unusable, which is `parkinsons`' situation exactly and is the second instance in the register.

### Usher syndrome

`usher-syndrome` · `FND-D-0168` · unsolved · 10 holes

- > **`intervention: symptomatic` IS THE RECORD'S FIRST AND LARGEST JUDGEMENT CALL, AND IT IS JEREMY'S.** `suppressive` is defensible: `hearing-loss` rates the same devices `suppressive`, and the cochlear implant evidence here is stronger than the evidence in the parent record. `symptomatic` is defensible: the person is going blind and `suppressive` promises near-normal life. The consequence is not cosmetic — `symptomatic` derives `capability: unsolved` and puts this in the **engineering problem** quadrant beside Huntington's, while `suppressive` derives `managed`. **One rung, and the register says either "nothing alters the course" or "held".** Neither is true of this patient.
- > **gaps.md #34 NOW HAS ITS SECOND RECORD AND SAID THAT MAKES IT A SHAPE.** The question it parked — whether to add an `organs:` block — is now live, and this record is a better test than MSMDS because the split is binary and the two answers are maximally far apart. The minimum viable version is a per-organ override of `intervention`, `efficacy` and `mechanism`, shaped like `strata` but **not** summing to 1, because organs are not a partition of patients. The flag that would fall out of it — this record spans the ladder *within* a patient — has no counterpart today: **⧉ fires only on strata, so it cannot fire here, and this is the record it was describing.**
- > **`efficacy: 0.70` IS A NUMBER ABOUT THE EAR IN A FIELD THAT CLAIMS TO BE ABOUT THE PATIENT.** Rated against the hearing intervention it is defensible and arguably low. Rated against the syndrome the record is named for it is badly wrong, because nothing available touches the retina in anybody. The schema has one `efficacy` and no way to declare which question it answered. This is `cystic-fibrosis`'s *"a genotype frequency wearing a response rate's clothing"* in a second disguise.
- > **THE MOST PERMANENT FACT ABOUT THIS DISEASE HAS NO FIELD.** Photoreceptors and hair cells do not regenerate. `residue` is the obvious home and `check.py` is right to exclude it: a residue cannot mean damage from a disease that is still doing it, and the retina is still doing it. So the loss sits in `window` and in a blocker, and the field built for *"what the disease already took"* cannot hold the clearest instance of it in the register, because the taking has not finished. Compare `tissue-repair`'s own line that ten records describe damage that is permanent **by assumption**.
- > **`caught_in_time: 0.30` ANSWERS ONE OF TWO CLOCKS.** The ear's is months; the eye's is decades and is mostly still open at diagnosis. A single fraction cannot carry a conjunction of two timings that differ by a factor of thirty, and the convention this record used — report the worse one — is the same flattening the `intervention` rating performs, in a second field.
- > **`predictive: n/a` IS CONTESTED BY A SOURCE IN THIS FILE.** The cohort finding that every implanted patient benefited supports `n/a`; a 2024 review reporting that *PCDH15* variants influence cochlear implant outcome quality supports `partial`. The register cannot hold both, and the deeper point survives either way: the genotype already names the drug for every investigational retinal therapy, and the drugs do not exist. **Perfect predictive measurement, nothing to predict.**
- > **WHETHER TO TAG `function-restoration` (FND-O-0020) IS JEREMY'S CALL AND THE RECORD DELIBERATELY DOES NOT.** Usher is a loss-of-function disease and the two live programmes split precisely along that obstacle's line: the antisense oligonucleotide **refuses** the restoration problem — edit the message, accept a shorter protein — in the same way CFTR modulators and substrate removal do, while the dual-vector gene therapy attempts restoration head-on and is in humans now. That obstacle currently has no Nordstern record citing it, so a tag here would convert it from top-down to derived. **It is not tagged, because the obstacle was written in this workspace and tagging it would be the register citing itself.**
- > **THE MONDO TERM IS THE SYNDROME AND THE ONTOLOGY CARVES FINER.** MONDO:0019501 is Usher syndrome; types 1, 2 and 3 and most individual genes have their own Mondo terms. This record is written at the syndrome level because that is where the clinical entity and the burden figure live. It is gaps.md #255's problem inverted — carving **coarser** than the ontology rather than finer — and the consequence is the same: a `sourceable` field whose source is not shaped like the record.
- > **THE PREVALENCE IS A FOURFOLD RANGE AND THE VALUE IS ITS MIDDLE.** 4 to 17 per 100,000 is not a measurement, it is a spread of measurements taken in populations with different ascertainment. The low end is what registries find; the high end is what genetic screening finds. Every derived quantity in this record that multiplies by burden inherits that fourfold uncertainty silently.
- > Every scalar in `axes`, `toll`, `residue` and `window` is `reasoning`. The citations in this file support mechanism, standard of care and trial status, and **not one of them touches a rating** — which is the third tier working as designed and worth saying out loud on a record this heavily cited.

### uterine corpus cancer

`uterine-cancer` · `FND-D-0064` · curable · 5 holes

- Every scalar is `src: recall` or `src: reasoning`. The strata fractions describe a high-income population; the non-endometrioid share is larger where diagnosis is later.
- The mortality disparity in Black women is well documented and its decomposition between histology, stage, treatment and pathway is not settled. The record states the components without weighting them.
- Uterine sarcomas — leiomyosarcoma and the rest — are a different disease sharing the organ, are excluded here, and behave far worse.
- **Obesity, type 2 diabetes and ovarian cancer are all absent from this register and all belong beside this record** — two as causes and one as the contrast case that makes the window argument.
- The MONDO term used is `uterine corpus cancer`, which is the right scope; a reader looking for `endometrial cancer` will find a narrower sibling term.

### Uterine fibroids

`uterine-fibroids` · `FND-D-0139` · curable · 6 holes

- > **`toll.severity` IS A PROPERTY OF THE PATIENT'S LIFE STAGE HERE, NOT OF THE TREATMENT, AND THE SCHEMA HAS NO FIELD FOR THAT.** Hysterectomy at twenty-nine before children and at forty-eight after them is the same operation with two different severities — `catastrophic` and `major` — and one value is stored. `strata` cannot hold it, because strata divide a disease by its own severity and this divides a population by age and intention. **This is the second record to hit it** — `benign-prostatic-hyperplasia` logs the same complaint about retrograde ejaculation at fifty-two versus seventy-eight — which puts it at the corpus's two-instance threshold for a schema change. Candidate for `gaps.md`.
- > **THE RACIAL DISPARITY IS THE LARGEST UNEXPLAINED EFFECT IN THIS RECORD AND IT IS CARRIED IN PROSE.** Black women have higher incidence, earlier onset, larger and more numerous fibroids, more severe symptoms and more hysterectomies. The register has no field for a disparity of effect, so it appears here as a sentence in `witness.mechanism` and in a blocker, and it cannot be queried, counted or compared against the same pattern elsewhere. **`migraine` and `endometriosis` recorded a gender dimension the schema could not hold; this is the same absence along a different axis**, and the two together are the argument for a `disparity` field.
- > **THE PREVALENCE FIGURE IS A THRESHOLD DECISION, NOT A MEASUREMENT** — the same hole `benign-prostatic-hyperplasia` logs. Imaging finds fibroids in most women; the record counts the symptomatic minority; where that line sits was chosen. Do not quote the number.
- > **`efficacy: 0.9` IS TRUE AND MISLEADING AND THE RECORD CANNOT FIX IT.** The figure is carried by an operation that cures by removing the organ, so the axis reports near-success for a disease whose central problem is that the successful treatment is unacceptable to a large share of the women who have it. **A high efficacy with a high toll is a different object from a high efficacy with a low one**, and `reach` — which multiplies efficacy by access — does not know that.
- > **THE CITATION OF `growth-control` IS NOT INDEPENDENT EVIDENCE.** Written on the same day, by the same author, in response to that obstacle's holes naming fibroids as a missing test case. Declared in all three records and in the obstacle.
- > Written from model recall. The MED12 and HMGA2 drivers, the hormone dependence, the direction of the racial disparity and the mechanism of every treatment are the parts most likely right; every fraction, and the hysterectomy count, are the parts most likely wrong.

### uveal melanoma

`uveal-melanoma` · `FND-D-0144` · curable · 6 holes

- Every scalar is `src: recall` or `src: reasoning`. The incidence and death figures are registry extrapolations; GBD has no line for the disease, so the `sourceable` tier promises more than any source can deliver here.
- The `untreated` survival figure has no cohort behind it and is stated as a reasoning from COMS rather than a measurement; it is the register's least defensible untreated number.
- The two strata are a simplification of a continuous risk landscape (disomy-3/EIF1AX, SF3B1, monosomy-3/BAP1, plus size and ciliary body involvement); the 0.55/0.45 split is a recalled approximation of the class 1/class 2 proportions.
- Whether early local treatment prevents any metastasis at all is a live dispute in the field and the record takes the conservative side (no survival window); if the other side is right, `caught_in_time` and a `diagnosis` blocker would both need rewriting.
- Tebentafusp's benefit in non-European populations, where HLA-A*02:01 is less common and the disease rarer, is essentially unstudied.
- Conjunctival melanoma — a surface tumour of the eye that behaves like cutaneous melanoma and responds to checkpoint blockade — is a different disease and is deliberately not in this record.

### vaginal cancer

`vaginal-cancer` · `FND-D-0126` · curable · 5 holes

- > **The entity is partly a residual category.** Tumours involving the cervix are assigned to `cervical-cancer`; disease after hysterectomy for cervical neoplasia may be classified as recurrence or as a second primary. The incidence figure is what survives those rules, and comparisons across registries are unreliable for that reason.
- > The DES-exposed cohort is aging out and the clear cell adenocarcinoma story is now largely historical. It is retained because **it is the register's only instance of a cancer caused by a prescribed medicine acting across a generation**, and the schema has no field for that at all.
- > Whether and for how long to survey the vaginal vault after hysterectomy for cervical neoplasia is genuinely unsettled, and it is the only place where early detection of this cancer is plausible.
- Vaginal stenosis after radiotherapy is common, partially preventable by dilator use, and adherence is poor for reasons that have been described repeatedly and addressed rarely.
- Written from model recall. The HPV fraction, the DES history, the anatomical constraint on surgery and the brachytherapy dependence are the parts most likely right; every number is the part most likely wrong.

### varicella zoster infection

`varicella-zoster` · `FND-D-0127` · preventable · 6 holes

- > **The two strata arguably want two records**, and they are held together because the exogenous boosting hypothesis is a claim about the relationship between them. If that question is ever settled the argument for one record weakens considerably.
- > The incidence split between varicella and zoster is a global reasoned estimate over populations with completely different vaccination histories. **In a universally vaccinated country the varicella stratum is close to empty and this record describes a different disease.**
- > Postherpetic neuralgia has **its own Mondo term** (`MONDO:0041052`) and is carried here as a stratum. It is a chronic pain condition in its own right, and the register holds `low-back-pain` as a record on similar grounds.
- > `efficacy: 0.40` blends an antiviral that works on the acute illness with drugs that barely work on the chronic pain. **Two very different numbers, and the schema requires one** — the same complaint `non-hodgkin-lymphoma` makes about a meaningless average.
- > **This record names ageing as the mechanism**, which sixteen age-related records in gaps.md #241 did not. It is a genuine counter-example and it is also a special case: immunosenescence here has a single measurable consequence, whereas in Alzheimer's or osteoarthritis "ageing" would be a label rather than a mechanism.
- Written from model recall. The latency compartment, the two vaccine generations and the recombinant vaccine's performance in the very old are the parts most likely right; every number is the part most likely wrong.

### visceral leishmaniasis

`visceral-leishmaniasis` · `FND-D-0024` · curable · 7 holes

- Why East African disease responds less well to liposomal amphotericin B. The region's whole treatment strategy rests on the answer and it is unsettled.
- What determines who develops PKDL. This is the question that decides whether transmission continues, and nothing predicts it.
- How much PKDL there is. Reported incidence ranges from a few percent to over half depending on region and on how hard anyone looked, and the people with it do not present.
- No test of cure, and rK39 cannot become one — it detects antibody and stays positive for years.
- The `deaths` figure is the weakest number in this record. Mortality tracks whoever is not reached, and that denominator is the thing not known.
- The strata fractions are reasoned from the reported shift of burden toward East Africa, not measured. Reporting is incomplete in exactly the places where the fraction matters most.
- Written from model recall. The single-dose regimen, the Bangladesh elimination validation and PKDL's role as a reservoir are the parts most likely right; every number is the part most likely wrong.

### vulvar cancer

`vulvar-cancer` · `FND-D-0125` · curable · 5 holes

- > **This record should probably be two.** The HPV-driven and HPV-independent diseases differ in age, precursor, molecular profile, prognosis and what prevents them. They are not held as `strata` here because the register would then need stratum-level prevention, which the schema does not carry — and the result is a record whose single `prevention` rating describes forty percent of it.
- > Lichen sclerosus has no record of its own and is a common, treatable, frequently-missed condition affecting a substantial number of women independently of cancer risk. It appears here only as a precursor.
- The HPV-attributable fraction varies between series and by region; forty percent is a central estimate over a range.
- > `diagnostic: clinical` is rated on what happens rather than on what is possible. A biopsy is definitive and trivial; the rating reflects that the working diagnosis is frequently made — wrongly — by empirical treatment for thrush.
- Written from model recall. The dual aetiology, the lichen sclerosus association and the surgical de-escalation are the parts most likely right; every number is the part most likely wrong.

### Wilson's disease

`wilsons-disease` · `FND-D-0161` · managed · 5 holes

- > **THE PREVALENCE DISCREPANCY IS UNRESOLVED AND IT CHANGES WHAT THE DISEASE IS.** Genetic prevalence from `ATP7B` sequencing runs several times the clinical figure. If those people have undiagnosed disease, this record's `burden` is a large underestimate and the `diagnosis` blocker is the biggest thing in it. If penetrance is incomplete, then a pathogenic genotype is not the disease and the register is carrying a Mendelian assumption that the sequencing broke. Nothing here can hold *"the entity's size depends on whether a genotype counts"*, which is #172's neighbourhood arriving from genetics rather than from a surrogate.
- > **`prevention: prophylaxis` is rated on a population of siblings.** Family screening after an index case genuinely prevents the phenotype outright — the PKU standard — but **there is no newborn or population screening programme for Wilson's disease anywhere**, despite a treatable, presymptomatically detectable, otherwise fatal condition being the textbook case for one. So the rating is true of everyone it reaches and reaches almost nobody, and the register has no way to say that about `prevention`: there is no coverage figure anywhere in the schema (gaps.md #109).
- > **Nothing predicts paradoxical neurological worsening on chelation**, and the field changed its first-line drug rather than find the predictor. That is a defensible clinical response and it leaves a measurement gap unclosed: a patient who is going to be made permanently worse is identified by being made permanently worse.
- > **The strata fractions and the `deaths` figure are reasoning.** Presenting phenotype proportions vary substantially between published series and with the age of the cohort, and the mortality figure is dominated by the undiagnosed, who by construction are not counted as this disease.
- > **`moved` carries no citations.** Four dated entries, all `src: recall`, spanning 1912 to 1993 — the oldest chronology in the mental-health bucket and the least sourced. The primary literature is findable and was not fetched; `source_moved.py` exists for exactly this.

### yaws

`yaws` · `FND-D-0034` · curable · 5 holes

- How much latent infection exists in a treated community, and what governs relapse from it. This is the question that decides whether eradication is achievable, and it has been open since the 1950s.
- Whether the azithromycin resistance documented in Papua New Guinea after mass treatment will spread. Penicillin remains the fallback, so this is a warning rather than a failure.
- How many cases there actually are. Reported figures come from countries running active surveys; the rest report nothing and are not therefore free of it.
- What proportion of reactive serology in adults in endemic areas is yaws and what proportion is syphilis. The tests cannot distinguish them, and the answer matters for certification.
- Written from model recall. The 1952-64 campaign and its abandonment, the 2012 single-dose azithromycin result and the latency problem are the parts most likely right; every number is the part most likely wrong, and the `moved` figures especially so.

