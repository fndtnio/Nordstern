/* =====================================================================
 * The tools, against the real register, with no API key and no network.
 *
 *   node --test test/
 *
 * What is worth protecting here is the SHAPE OF A WRONG ANSWER. An agent
 * that gets a plausible number back from a broken query will report it, and
 * the register will have been made to lie by a typo. So most of these tests
 * are about refusals, caveats and notes rather than about counts — the
 * counts move every time a record is added, and asserting them would make
 * this file a brake on writing records.
 * ===================================================================== */
"use strict";
const { test } = require("node:test");
const assert = require("node:assert/strict");

const reg = require("../lib/register.js").load();
const T = require("../lib/tools.js");

/* ---- the register loaded at all ------------------------------------- */

test("the register loads, and says where from", () => {
  assert.ok(reg.records.length > 100, `only ${reg.records.length} records`);
  assert.match(reg.source, /check\.py|data\.js/);
  assert.equal(reg.counts.all, reg.records.length);
});

test("every record has the derived block the query fields read", () => {
  for (const r of reg.records) {
    assert.ok(r.derived, `${r.slug} has no derived block`);
    assert.ok(r.slug && r.id, "a record without slug or id");
  }
});

/* ---- query ---------------------------------------------------------- */

test("an empty query is the whole register", () => {
  const r = T.query(reg, { q: "" });
  assert.equal(r.count, reg.records.length);
  assert.equal(r.errors.length, 0);
});

test("a filter narrows, and the count is the full match not the page", () => {
  const r = T.query(reg, { q: "kind:syndrome", limit: 3 });
  assert.ok(r.count > 3, "expected more syndromes than the page size");
  assert.equal(r.rows.length, 3);
  assert.equal(r.truncated, true);
});

test("A BAD VALUE REFUSES, and does not hand back a count", () => {
  const r = T.query(reg, { q: "capability:cured" });
  assert.equal(r.count, null, "a failed query must not report a count");
  assert.equal(r.rows.length, 0);
  assert.ok(r.refused, "a failed query must say it did not run");
  assert.equal(r.errors.length, 1);
  assert.match(r.errors[0].hint, /curable/, "the diagnostic should name the valid value");
});

test("requested fields come back under the canonical name", () => {
  const r = T.query(reg, { q: "slug:cystic-fibrosis", fields: ["capability", "reach"] });
  assert.equal(r.count, 1);
  assert.equal(r.rows[0].slug, "cystic-fibrosis");
  assert.ok("capability" in r.rows[0] && "reach" in r.rows[0]);
});

test("an unknown field is named as such rather than silently dropped", () => {
  const r = T.query(reg, { q: "", fields: ["nonsense"], limit: 1 });
  assert.equal(r.rows[0].nonsense, "NO SUCH FIELD");
});

test("the row cap holds even when asked for more", () => {
  const r = T.query(reg, { q: "", limit: 9999 });
  assert.ok(r.rows.length <= T.MAX_ROWS);
});

/* ---- aggregate ------------------------------------------------------ */

test("a partition's groups sum to the matched records", () => {
  const r = T.aggregate(reg, { group_by: "capability" });
  const total = r.groups.reduce((a, g) => a + g.count, 0);
  assert.equal(total, r.matched);
  assert.equal(r.notes.length, 0, "a partition should raise no note");
});

test("AN ARRAY FIELD WARNS THAT ITS GROUPS DO NOT SUM", () => {
  const r = T.aggregate(reg, { group_by: "blocker.kind" });
  const total = r.groups.reduce((a, g) => a + g.count, 0);
  assert.ok(total > r.matched, "blocker kinds should double-count by construction");
  assert.ok(r.notes.some(n => /more than one/.test(n)), "the double-count must be stated");
});

test("`tag` carries the register's own not-a-partition warning", () => {
  const r = T.aggregate(reg, { group_by: "tag" });
  assert.ok(r.notes.some(n => /not a partition/.test(n)));
});

test("a numeric metric reports how many values it was computed from", () => {
  const r = T.aggregate(reg, { group_by: "capability", metric: "deaths", op: "sum" });
  for (const g of r.groups) assert.ok(typeof g.measured_on === "number");
  assert.ok(r.notes.some(n => /measured_on/.test(n)));
});

test("a non-numeric metric is refused", () => {
  const r = T.aggregate(reg, { group_by: "capability", metric: "kind", op: "sum" });
  assert.ok(r.errors[0].includes("not numeric"));
});

test("aggregate refuses a broken filter rather than grouping everything", () => {
  const r = T.aggregate(reg, { q: "capability:cured", group_by: "kind" });
  assert.ok(r.errors.length);
  assert.equal(r.groups.length, 0);
});

/* ---- record --------------------------------------------------------- */

test("a whole record is refused; fields are required", () => {
  const r = T.record(reg, { slug: "cystic-fibrosis" });
  assert.ok(r.errors[0].includes("needs `fields`"));
});

test("a prose field comes back as text, a registry field as a value", () => {
  const r = T.record(reg, { slug: "cystic-fibrosis", fields: ["witness.mechanism", "reach"] });
  assert.ok(Array.isArray(r.fields["witness.mechanism"]));
  assert.ok(r.fields["witness.mechanism"][0].length > 50);
  assert.equal(typeof r.fields.reach, "number");
});

test("prose is truncated to the asked length", () => {
  const r = T.record(reg, { slug: "cystic-fibrosis", fields: ["witness.mechanism"], max_chars: 100 });
  assert.ok(r.fields["witness.mechanism"][0].length < 130);
  assert.match(r.fields["witness.mechanism"][0], /truncated/);
});

test("an unknown slug suggests near misses instead of returning nothing", () => {
  const r = T.record(reg, { slug: "cystic-fibrosi" });
  assert.ok(r.errors[0].includes("cystic-fibrosis"));
});

test("a record can be fetched by its permanent id", () => {
  const byId = T.record(reg, { slug: reg.records[0].id, fields: ["kind"] });
  assert.equal(byId.slug, reg.records[0].slug);
});

/* ---- prose_grep ----------------------------------------------------- */

test("EVERY prose search carries the not-a-field caveat", () => {
  const r = T.prose_grep(reg, { pattern: "mutation" });
  assert.ok(r.caveat.includes("NOT A FIELD"));
  assert.ok(r.caveat.includes("lower bound"));
  assert.ok(r.matched > 0);
});

test("a prose search can be scoped by a query", () => {
  const all = T.prose_grep(reg, { pattern: "mutation" });
  const some = T.prose_grep(reg, { pattern: "mutation", q: "kind:syndrome" });
  assert.ok(some.searched < all.searched);
  assert.ok(some.matched <= all.matched);
});

test("hits name the field they were found in", () => {
  const r = T.prose_grep(reg, { pattern: "single gene", limit: 5 });
  for (const h of r.hits) {
    assert.ok(h.matched_in.length);
    assert.ok(T.PROSE_FIELDS.includes(h.matched_in[0].field));
  }
});

test("a bad regular expression is reported, not thrown", () => {
  const r = T.prose_grep(reg, { pattern: "([unclosed" });
  assert.ok(r.errors[0].includes("bad regular expression"));
});

test("an unknown prose field names the real ones", () => {
  const r = T.prose_grep(reg, { pattern: "x", fields: ["witness.everything"] });
  assert.ok(r.errors[0].includes("witness.mechanism"));
});

/* ---- schema --------------------------------------------------------- */

test("schema carries the fields, the enum domains and the grammar", () => {
  const s = T.schema(reg);
  assert.ok(s.fields.capability.values.includes("curable"));
  assert.equal(s.fields.capability.derived, true);
  assert.ok(s.grammar.includes("AND"));
  assert.ok(s.partition_warning.includes("tag"));
  assert.ok(s.prose_fields.includes("holes"));
});

test("schema reports the record count and where the data came from", () => {
  const s = T.schema(reg);
  assert.equal(s.records.all, reg.records.length);
  assert.ok(s.source.length > 5);
});
