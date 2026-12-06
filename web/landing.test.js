/* =====================================================================
 * Nordstern front page tests — run with:  node --test web/
 *
 * index.html is ONE NUMBER with its definition under it. The rules are the
 * dashboard's (see dashboard.test.js): the page owns no derivation, every
 * figure links to the query that produces it, and that query must return that
 * figure. Plus the page's own promise — that the number is a count with a
 * printed definition, and that what it leaves out is said on the page.
 * ===================================================================== */
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const DIR = __dirname;
const Query = require("./query.js");

function boot() {
  const html = fs.readFileSync(path.join(DIR, "index.html"), "utf8");
  const inline = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  assert.equal(inline.length, 1, "expected exactly one inline <script>");
  const els = {};
  const get = id => (els[id] ||= { id, innerHTML: "", textContent: "" });
  ["prov", "body", "series"].forEach(get);
  const sandbox = { window: {}, document: { getElementById: get }, location: { href: "" },
                    encodeURIComponent, decodeURIComponent, JSON, Object, Array, Set, Map, String, Number, Math, RegExp, console };
  sandbox.window = sandbox;
  for (const f of ["banner.js", "slim.js", "snapshots.js", "engpass-snapshots.js"])
    vm.runInContext(fs.readFileSync(path.join(DIR, f), "utf8"), vm.createContext(sandbox));
  vm.runInContext(inline[0][1], sandbox, { filename: "index.html:inline" });
  const rendered = els.prov.innerHTML + els.body.innerHTML + els.series.textContent;
  return { html, rendered, els, snaps: sandbox.window.NORDSTERN_SNAPSHOTS,
           snap: sandbox.window.NORDSTERN_SNAPSHOTS.at(-1), slim: sandbox.window.NORDSTERN_SLIM };
}
function loadRecords() {
  const s = { window: {}, JSON, Object, Array, console }; s.window = s;
  vm.createContext(s);
  vm.runInContext(fs.readFileSync(path.join(DIR, "data.js"), "utf8"), s);
  return s.window.NORDSTERN.records;
}
const text = r => r.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");

test("the front page renders the number from the snapshot, not from itself", () => {
  const { rendered, snap } = boot();
  assert.ok(snap.solved, "the snapshot must carry `solved` — rebuild with check.py --build");
  assert.ok(!/undefined|NaN|\[object Object\]/.test(rendered), "undefined/NaN leaked into the page");
  const p = Math.round(100 * snap.solved.solved / snap.solved.of);
  assert.match(rendered, new RegExp(`<div class="pct">.*?>${p}%<`), `the headline must read ${p}%`);
  assert.match(text(rendered), new RegExp(`${snap.solved.solved} of ${snap.solved.of} diseases rated so far`));
});

test("the definition is printed, in the words check.py holds, and is the same sentence everywhere", () => {
  const { rendered, snap } = boot();
  const t = text(rendered).toLowerCase();
  // the clauses, not the exact string: the page may typeset it, the snapshot holds it plain
  for (const clause of ["medicine can end it", "reaches most of the people who have it", "costs them nothing permanent"]) {
    assert.ok(t.includes(clause), `the page must print the clause "${clause}"`);
    assert.ok(snap.solved.definition.includes(clause), `the snapshot's definition must carry "${clause}"`);
  }
});

test("every figure links to a query, and the query returns that figure", () => {
  const { rendered } = boot();
  const recs = loadRecords();
  const figures = [...rendered.matchAll(/data-count="records" data-q="([^"]+)">([\d,]+)</g)];
  assert.ok(figures.length >= 11, `found only ${figures.length} record-count figures (expected the number, 3 steps, 7 states)`);
  const bad = [];
  for (const [, rawQ, rawN] of figures) {
    const q = rawQ.replace(/&quot;/g, '"').replace(/&gt;/g, ">").replace(/&lt;/g, "<").replace(/&amp;/g, "&");
    const res = Query.run(recs, q);
    if (res.errors && res.errors.length) { bad.push(`"${q}" → ${JSON.stringify(res.errors)}`); continue; }
    if (res.records.length !== Number(rawN.replace(/,/g, ""))) bad.push(`"${q}" shows ${rawN}, returns ${res.records.length}`);
    // and the figure's own link must carry that same query
    assert.ok(rendered.includes(`query.html?q=${encodeURIComponent(q)}`), `no link for "${q}"`);
  }
  assert.deepEqual(bad, [], "a figure disagrees with its own query:\n  " + bad.join("\n  "));
});

test("the staircase is nested and the headline is its last step", () => {
  const { snap } = boot();
  const v = snap.solved;
  assert.ok(v.of >= v.can_end && v.can_end >= v.reaches_most && v.reaches_most >= v.solved, "each step must sit inside the last");
  assert.ok(v.solved > 0, "the register claims nothing is solved — if that is true the page should say so, not show 0%");
});

test("the solved diseases are named, and they are exactly slim's step-3 records", () => {
  const { rendered, slim, snap } = boot();
  const done = slim.filter(r => r.solved_step === 3).map(r => r.name).sort();
  assert.equal(done.length, snap.solved.solved, "slim.js and the snapshot disagree about how many are solved");
  const chips = [...rendered.matchAll(/<a class="chip" [^>]*>([^<]+)</g)].map(m => m[1].trim()).sort();
  // joined: `slim` comes from a vm realm, so its arrays fail strict deep-equality on prototype alone
  assert.equal(chips.join(" | "), done.join(" | "));
});

test("the page says what the number leaves out", () => {
  const { rendered } = boot();
  const t = text(rendered);
  assert.match(t, /counts diseases, not people/);
  assert.match(t, /rated so far, not medicine/);
  assert.match(t, /pass that step by assumption/, "the prevention gap must be stated, not hidden");
  assert.match(t, /is a line drawn at 60%/, "the reach floor must be visible as a choice");
});

test("the front page computes no derivation of its own", () => {
  const { html } = boot();
  const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
  for (const name of ["capability", "delivery", "reach", "terms", "solved", "solved_step", "can_end", "reaches_most", "bucket"]) {
    assert.ok(!new RegExp(`(function|const|let|var)\\s+${name}\\s*[=(]`).test(script),
      `index.html defines its own ${name}() — check.py owns that derivation`);
  }
  assert.ok(/src="slim\.js"/.test(html) && !/src="data\.js"/.test(html), "the front page reads slim.js, not the 2 MB payload");
  assert.ok(/src="banner\.js"/.test(html), "the front page must carry the provenance banner");
});

test("the eight states still partition the register on the front page", () => {
  const { rendered, snap } = boot();
  const counts = [...rendered.matchAll(/data-q="bucket:[a-z-]+">(\d+)</g)].map(m => Number(m[1]));
  assert.equal(counts.length, 8);
  assert.equal(counts.reduce((a, b) => a + b, 0), snap.records.active);
});

test("the series line is honest about whether the number has a past", () => {
  const { els, snap, snaps } = boot();
  const t = els.series.textContent;
  const withSolved = snaps.filter(s => s.solved);
  if (withSolved.length <= 1) assert.match(t, /first frozen on \d{4}-\d{2}-\d{2}/);
  else assert.match(t, new RegExp(`is ${Math.round(100 * snap.solved.solved / snap.solved.of)}% \\(`));
});
