/* =====================================================================
 * The five tools the agent is allowed to run against the register.
 *
 * PURE. Records in, JSON out. No HTTP, no API key, no model — which is the
 * point: `node ask.js --tool …` exercises every one of these with no
 * Anthropic account at all, and test/tools.test.js asserts them against the
 * real register. If an answer is wrong, the tool call is in the trace and
 * can be re-run by hand.
 *
 * THREE RULES THESE TOOLS KEEP, and they are the reason this is not just a
 * SQL endpoint:
 *
 * 1. THE QUERY LANGUAGE IS THE ONLY FILTER SEMANTICS. `query.js` already
 *    parses `capability:curable reach:<0.5`, reads its enum domains off the
 *    data, and answers a typo with a diagnostic instead of zero rows. A
 *    second filter language here would drift from the one the page uses, and
 *    then two honest answers to the same question would disagree.
 *
 * 2. EVERY ANSWER IS REPLAYABLE. Anything `query` returns carries the query
 *    string and a `/web/query.html?q=…` link, so a number can be checked in
 *    the tool Jeremy already has rather than taken on trust.
 *
 * 3. A TEXT SEARCH SAYS SO. `prose_grep` is how questions like "how many
 *    diseases come down to one mutation" get answered, because that is not a
 *    field — and every result it returns carries a caveat saying the register
 *    has no such column. A prose hit is evidence about wording, not a count
 *    of the world.
 * ===================================================================== */
"use strict";

const MAX_ROWS = 200;        // a tool result is context; it is not a data dump
const MAX_GREP = 25;
const SNIPPET = 180;

/* ---- where the prose actually lives --------------------------------
 * Named groups, because "search the record" is not a thing a reader means.
 * `units` is in here on purpose: in this register the units string is where
 * the reasoning behind a number is kept, and excluding it would hide the
 * most argued-over text in the file. */
const PROSE = {
  "witness.mechanism":    r => [r.witness && r.witness.mechanism],
  "witness.intervention": r => [r.witness && r.witness.intervention],
  "witness.prevention":   r => [r.witness && r.witness.prevention],
  "witness.ongoing":      r => [r.witness && r.witness.ongoing],
  "measurement.witness":  r => [r.measurement && r.measurement.witness],
  "survival.witness":     r => [r.survival && r.survival.witness],
  "toll.what":            r => [r.toll && r.toll.what],
  "residue.what":         r => [r.residue && r.residue.what],
  "window.what":          r => [r.window && r.window.what, r.window && r.window.closes_on],
  "holes":                r => r.holes || [],
  "blockers":             r => (r.blockers || []).flatMap(b => [b.what, b.blocks]),
  "moved":                r => (r.moved || []).flatMap(m => [m.what, m.why].filter(Boolean)),
  "burden.note":          r => [r.burden && r.burden.note],
  "units":                r => scalarUnits(r),
};

function scalarUnits(r) {
  const out = [];
  const walk = o => {
    if (!o || typeof o !== "object") return;
    if (typeof o.units === "string" && "value" in o) out.push(o.units);
    for (const v of Object.values(o)) if (v && typeof v === "object") walk(v);
  };
  walk({ burden: r.burden, survival: r.survival, axes: r.axes,
         toll: r.toll, residue: r.residue, window: r.window });
  return out;
}

const PROSE_FIELDS = Object.keys(PROSE);

/* ---- helpers -------------------------------------------------------- */

const replay = q => "/web/query.html?q=" + encodeURIComponent(q || "");

function fieldSpec(reg, name) {
  const key = reg.Q.ALIASES[name] || name;
  return { key, spec: reg.Q.FIELDS[key] };
}

/* A record's value for a registry field, always as an array (the registry's
   own `some` convention — a record with three blockers has three kinds). */
function valuesOf(spec, rec) {
  let v;
  try { v = spec.get(rec); } catch { return []; }
  if (v == null) return [];
  return Array.isArray(v) ? v.filter(x => x != null) : [v];
}

function snippet(text, re) {
  const m = re.exec(text);
  if (!m) return null;
  const at = m.index, half = Math.floor(SNIPPET / 2);
  const from = Math.max(0, at - half), to = Math.min(text.length, at + m[0].length + half);
  return (from > 0 ? "…" : "") + text.slice(from, to).replace(/\s+/g, " ").trim() +
         (to < text.length ? "…" : "");
}

/* ---- 1. schema ------------------------------------------------------ */

function schema(reg) {
  const fields = {};
  for (const [name, spec] of Object.entries(reg.Q.FIELDS)) {
    const f = { type: spec.type };
    if (spec.help) f.help = spec.help;
    if (spec.derived) f.derived = true;
    if (spec.type === "enum" && reg.domains[name]) f.values = [...reg.domains[name]].sort();
    fields[name] = f;
  }
  return {
    records: reg.counts,
    source: reg.source,
    grammar: [
      "query := term*   (space between terms = AND)",
      "term  := ['-'] field ':' value   |   ['-'] word   |   ['-'] \"phrase\"",
      "value := atom | '(' atom (OR atom)* ')' | ('>'|'>='|'<'|'<='|'=') number",
      "number may be written 100k, 2.3M, 1B",
      "An enum field matches exactly; a text field matches as a substring.",
      "An array field (blocker.kind, tag, strata.*) means SOME element matches,",
      "so -blocker.kind:cost means NO blocker is a cost blocker.",
      "There is no cross-term OR and no parentheses across fields.",
    ].join("\n"),
    aliases: reg.Q.ALIASES,
    fields,
    prose_fields: PROSE_FIELDS,
    partition_warning:
      "`bucket` is a partition — every record has exactly one, so bucket counts sum " +
      "to the register. `tag` is NOT: a record carries several or none, so tag counts " +
      "must never be summed or presented as shares of the register.",
  };
}

/* ---- 2. query ------------------------------------------------------- */

function query(reg, { q = "", limit = 50, fields = [] } = {}) {
  const res = reg.Q.run(reg.records, q, reg.domains);

  /* THE PAGE AND THE AGENT NEED OPPOSITE THINGS HERE. When a term is bad the
     language drops that term, reports a diagnostic and returns the rest —
     right for a human mid-typing, who sees the message above the table. An
     agent sees a `count` and an `errors` array and has every incentive to
     read the count, which is now the count of a DIFFERENT query. So on any
     error this returns no count and no rows: the diagnostic is the result. */
  if (res.errors.length) {
    return {
      query: q, count: null, rows: [], errors: res.errors,
      refused: "This query did not run. One or more terms are invalid, and the " +
               "language would have silently dropped them and answered a different " +
               "question. Fix the term using the hint and call query again. Do not " +
               "report a number from this call.",
    };
  }

  const n = Math.min(Math.max(1, limit | 0), MAX_ROWS);
  const rows = res.records.slice(0, n).map(rec => {
    const row = { slug: rec.slug };
    for (const name of fields) {
      const { key, spec } = fieldSpec(reg, name);
      if (!spec) { row[name] = "NO SUCH FIELD"; continue; }
      const v = valuesOf(spec, rec);
      row[key] = v.length === 0 ? null : (v.length === 1 ? v[0] : v);
    }
    return row;
  });
  return {
    query: q,
    count: res.records.length,
    of: reg.records.length,
    returned: rows.length,
    truncated: res.records.length > rows.length,
    errors: [],
    rows,
    replay: replay(q),
  };
}

/* ---- 3. aggregate --------------------------------------------------- */

function aggregate(reg, { q = "", group_by, metric = null, op = "count", limit = 60 } = {}) {
  const res = reg.Q.run(reg.records, q, reg.domains);
  if (res.errors.length) return { query: q, errors: res.errors, groups: [] };

  const g = fieldSpec(reg, group_by);
  if (!g.spec) {
    return { errors: [`aggregate: no field \`${group_by}\`. Call schema() for the list.`], groups: [] };
  }
  let m = null;
  if (metric) {
    m = fieldSpec(reg, metric);
    if (!m.spec) return { errors: [`aggregate: no field \`${metric}\``], groups: [] };
    if (m.spec.type !== "num") return { errors: [`aggregate: \`${metric}\` is ${m.spec.type}, not numeric`], groups: [] };
  }

  const buckets = new Map();
  let multi = 0, missing = 0;
  for (const rec of res.records) {
    const keys = valuesOf(g.spec, rec);
    if (keys.length === 0) { missing++; continue; }
    if (keys.length > 1) multi++;
    for (const k of new Set(keys.map(String))) {
      if (!buckets.has(k)) buckets.set(k, { value: k, records: [], nums: [] });
      const b = buckets.get(k);
      b.records.push(rec.slug);
      if (m) for (const x of valuesOf(m.spec, rec)) if (typeof x === "number") b.nums.push(x);
    }
  }

  const reduce = nums => {
    if (!nums.length) return null;
    const s = nums.reduce((a, b) => a + b, 0);
    if (op === "sum") return s;
    if (op === "mean") return s / nums.length;
    if (op === "min") return Math.min(...nums);
    if (op === "max") return Math.max(...nums);
    return nums.length;
  };

  const groups = [...buckets.values()]
    .map(b => ({
      value: b.value,
      count: b.records.length,
      ...(m ? { [`${op}_${metric}`]: reduce(b.nums), measured_on: b.nums.length } : {}),
      replay: replay((q ? q + " " : "") + `${g.key}:${/\s/.test(b.value) ? `"${b.value}"` : b.value}`),
    }))
    .sort((a, b) => (m ? (b[`${op}_${metric}`] ?? -Infinity) - (a[`${op}_${metric}`] ?? -Infinity)
                      : b.count - a.count))
    .slice(0, limit);

  const notes = [];
  if (multi) notes.push(
    `${multi} of the ${res.records.length} matched records carry more than one \`${g.key}\` ` +
    `value, so the group counts sum to MORE than the record count. This is not a partition.`);
  if (missing) notes.push(`${missing} matched records have no \`${g.key}\` value and are in no group.`);
  if (g.key === "tag") notes.push(
    "`tag` is explicitly not a partition — see the register's own warning. Do not total these " +
    "or present them as shares.");
  if (m) notes.push(
    `\`${metric}\` is absent on some records; \`measured_on\` says how many values each ` +
    `${op} was actually computed from.`);

  return { query: q, matched: res.records.length, of: reg.records.length,
           group_by: g.key, groups, notes, replay: replay(q) };
}

/* ---- 4. record ------------------------------------------------------ */

function record(reg, { slug, fields = [], max_chars = 2500 } = {}) {
  const rec = reg.records.find(r => r.slug === slug || r.id === slug);
  if (!rec) {
    const near = reg.records.map(r => r.slug).filter(s => s.includes(String(slug).slice(0, 5)));
    return { errors: [`no record \`${slug}\`${near.length ? `. Did you mean: ${near.slice(0, 5).join(", ")}` : ""}`] };
  }
  /* A whole record is six hundred lines of argued prose. Handing one back
     whole would spend the context window on a single disease and teach the
     agent to summarise instead of to count. Fields are required. */
  if (!fields.length) {
    return {
      slug: rec.slug, id: rec.id, name: rec.name,
      errors: ["record() needs `fields`. A whole record is far too long to return."],
      available: { registry_fields: "see schema()", prose_fields: PROSE_FIELDS },
    };
  }
  const out = { slug: rec.slug, id: rec.id, name: rec.name, fields: {} };
  for (const name of fields) {
    if (PROSE[name]) {
      const texts = PROSE[name](rec).filter(t => typeof t === "string" && t.trim());
      out.fields[name] = texts.map(t => t.length > max_chars ? t.slice(0, max_chars) + " …[truncated]" : t);
      continue;
    }
    const { key, spec } = fieldSpec(reg, name);
    if (!spec) { out.fields[name] = "NO SUCH FIELD — call schema()"; continue; }
    const v = valuesOf(spec, rec);
    out.fields[key] = v.length === 0 ? null : (v.length === 1 ? v[0] : v);
  }
  return out;
}

/* ---- 5. prose_grep -------------------------------------------------- */

function prose_grep(reg, { pattern, q = "", fields = PROSE_FIELDS, limit = MAX_GREP,
                           flags = "i" } = {}) {
  let re;
  try { re = new RegExp(pattern, flags.includes("g") ? flags : flags); }
  catch (e) { return { errors: [`bad regular expression: ${e.message}`] }; }

  const scope = reg.Q.run(reg.records, q, reg.domains);
  if (scope.errors.length) return { errors: scope.errors };

  const bad = fields.filter(f => !PROSE[f]);
  if (bad.length) return { errors: [`no prose field(s): ${bad.join(", ")}. Available: ${PROSE_FIELDS.join(", ")}`] };

  const hits = [];
  for (const rec of scope.records) {
    const where = [];
    for (const f of fields) {
      for (const text of PROSE[f](rec)) {
        if (typeof text !== "string") continue;
        re.lastIndex = 0;
        const s = snippet(text, new RegExp(re.source, re.flags.replace("g", "")));
        if (s) { where.push({ field: f, snippet: s }); break; }
      }
    }
    if (where.length) hits.push({ slug: rec.slug, name: rec.name, matched_in: where.slice(0, 3) });
  }

  return {
    pattern, scope: q || "(the whole register)",
    matched: hits.length, searched: scope.records.length, of: reg.records.length,
    returned: Math.min(hits.length, limit),
    hits: hits.slice(0, limit),
    caveat:
      "THIS IS A TEXT SEARCH OVER PROSE, NOT A FIELD. The register has no column for " +
      "what this pattern is looking for. A hit means a record's prose happens to use " +
      "these words; a miss means it does not use them, NOT that the thing is untrue of " +
      "that disease. Report the number as 'N records whose prose says …', give the " +
      "pattern, and say the count is a lower bound.",
  };
}

module.exports = { schema, query, aggregate, record, prose_grep, PROSE_FIELDS, MAX_ROWS };
