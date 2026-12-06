#!/usr/bin/env python3
"""Is ageing the developmental programme running on? Count it against the corpus.

    python3 ageing_sweep.py

WHAT THIS IS, AND WHAT IT IS NOT.
---------------------------------
A **judgement pass**, not a derivation. Every other number in this repo is
computed from declared fields; this one is computed from a hand classification
of 166 records into five buckets, and the classification lives in this file as
a literal. `ageing-sweep.md` holds the criteria, the result and the argument.

**The criteria were fixed before the counting ran**, and they are in the md.
That is the only thing standing between this and a confirmation exercise, and
it is worth saying out loud because the hypothesis being tested is the
register owner's.

If this mattered enough to keep, it should stop being a literal in a script and
become a field on each record — `drive:` — so `check.py` could count it and a
reader could argue with one record instead of with a list. It is deliberately
NOT a field yet: one pass is not enough to know the buckets are the right
buckets. See the md's last section.

Classified from each record's own `witness.mechanism` text, not from memory
about the disease.
"""
import re,glob,json
# Classification fixed BEFORE counting. Criteria in ageing-sweep.md.
A1 = """benign-prostatic-hyperplasia presbyopia endometriosis heart-failure chronic-kidney-disease
uterine-cancer prostate-cancer breast-cancer""".split()
A2 = """cml polycythaemia-vera renal-cell-carcinoma thyroid-cancer uveal-melanoma uterine-fibroids
msl-partial-lipodystrophy""".split()
B  = """childhood-all acute-myeloid-leukaemia dipg pleomorphic-adenoma retinopathy-of-prematurity
colorectal-cancer non-hodgkin-lymphoma""".split()
C  = """keloid idiopathic-pulmonary-fibrosis huntington liver-cancer cirrhosis osteoporosis
osteoarthritis abdominal-aortic-aneurysm thoracic-aortic-aneurysm atrial-fibrillation cataract""".split()
Q  = """multiple-symmetric-lipomatosis hypertension alzheimers glaucoma obesity type-2-diabetes
glioblastoma""".split()
BUCKET={}
for s in A1: BUCKET[s]='A1'
for s in A2: BUCKET[s]='A2'
for s in B:  BUCKET[s]='B'
for s in C:  BUCKET[s]='C'
for s in Q:  BUCKET[s]='?'

recs={}
for f in sorted(glob.glob('entities/*.yaml')):
    s=open(f).read()
    slug=re.search(r'^slug:\s*(\S+)',s,re.M).group(1)
    g=lambda p,d='?': (re.search(p,s,re.M).group(1) if re.search(p,s,re.M) else d)
    prev=re.search(r'^burden:\s*\n\s+prevalence:\s*\n\s+value:\s*([0-9.eE+-]+)',s,re.M)
    deaths=re.search(r'^\s+deaths:\s*\n\s+value:\s*([0-9.eE+-]+)',s,re.M)
    recs[slug]=dict(
        slug=slug, kind=g(r'^kind:\s*(\S+)'), mech=g(r'^  mechanism:\s*(\S+)'),
        interv=g(r'^  intervention:\s*(\S+)'),
        prev=float(prev.group(1)) if prev else None,
        deaths=float(deaths.group(1)) if deaths else None,
        growth='growth-control' in s,
        bucket=BUCKET.get(slug,'D'))
assert len(recs)==166, len(recs)
for k in BUCKET:
    assert k in recs, "unknown slug in classification: "+k

from collections import Counter
c=Counter(r['bucket'] for r in recs.values())
print("N = 166")
print("A1 (programme runs on, NO lesion required) :", c['A1'])
print("A2 (a lesion locks a reused programme on)  :", c['A2'])
print("B  (developmental programme re-entered)    :", c['B'])
print("C  (maintenance/repair without termination):", c['C'])
print("?  (shape fits, register cannot assert it) :", c['?'])
print("D  (not this)                              :", c['D'])
tot=c['A1']+c['A2']+c['B']+c['C']
print(f"\nSTRICT (A1+A2+B+C)      : {tot}/166 = {tot/166:.0%}")
print(f"STRICT + ? (upper bound): {tot+c['?']}/166 = {(tot+c['?'])/166:.0%}")
print(f"A1 ALONE (the strong claim): {c['A1']}/166 = {c['A1']/166:.0%}")

print("\n--- intervention mix, by bucket ---")
for b in ['A1','A2','B','C','?','D']:
    sub=[r for r in recs.values() if r['bucket']==b]
    print(f"{b:3} n={len(sub):3}", dict(Counter(r['interv'] for r in sub).most_common()))

print("\n--- growth-control citers, by bucket ---")
gc=[r for r in recs.values() if r['growth']]
print(f"{len(gc)} records cite it:", {r['slug']:r['bucket'] for r in gc})

print("\n--- burden carried by the strict set ---")
strict=[r for r in recs.values() if r['bucket'] in ('A1','A2','B','C')]
sp=sum(r['prev'] for r in strict if r['prev'])
ap=sum(r['prev'] for r in recs.values() if r['prev'])
print(f"prevalence in strict set: {sp:.3g} of {ap:.3g} = {sp/ap:.0%} (records with a prevalence figure)")
sd=sum(r['deaths'] for r in strict if r['deaths'])
ad=sum(r['deaths'] for r in recs.values() if r['deaths'])
print(f"deaths in strict set:     {sd:.3g} of {ad:.3g} = {sd/ad:.0%}")

print("\n--- the strict set, listed ---")
for b in ['A1','A2','B','C']:
    print(f"\n{b}: " + " · ".join(sorted(r['slug'] for r in recs.values() if r['bucket']==b)))
print("\n?: " + " · ".join(sorted(r['slug'] for r in recs.values() if r['bucket']=='?')))
json.dump({k:v['bucket'] for k,v in recs.items()}, open('/tmp/buckets.json','w'))
