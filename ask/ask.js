#!/usr/bin/env node
/* =====================================================================
 * The command line, which exists mostly so the tools can be exercised
 * without an API key.
 *
 *   node ask.js "how many diseases have no champion?"      needs a key
 *   node ask.js --tool query '{"q":"kind:syndrome"}'        needs nothing
 *   node ask.js --tool aggregate '{"q":"","group_by":"quadrant"}'
 *   node ask.js --schema                                   the field list
 * ===================================================================== */
"use strict";
const path = require("node:path");
require("./lib/env.js").loadEnv(path.join(__dirname, ".env"));

const reg = require("./lib/register.js").load();
const T = require("./lib/tools.js");

const argv = process.argv.slice(2);
const out = o => console.log(JSON.stringify(o, null, 2));

async function main() {
  if (!argv.length || argv[0] === "--help") {
    console.log(`Nordstern ask — ${reg.counts.all} records, from ${reg.source}

  node ask.js "<question>"                 ask the agent (needs ANTHROPIC_API_KEY)
  node ask.js --tool <name> '<json>'       run one tool directly (no key needed)
  node ask.js --schema                     the whole field list
  node ask.js --meta                       what loaded, and from where

tools: query · aggregate · record · prose_grep · schema`);
    return 0;
  }

  if (argv[0] === "--meta") {
    out({ ...reg.counts, source: reg.source, fresh: reg.fresh,
          fell_back_because: reg.fell_back_because,
          register_errors: reg.errors.length, register_warnings: reg.warnings.length,
          model: process.env.NORDSTERN_MODEL || "claude-opus-5-5",
          api_key: process.env.ANTHROPIC_API_KEY ? "present" : "absent" });
    return 0;
  }

  if (argv[0] === "--schema") { out(T.schema(reg)); return 0; }

  if (argv[0] === "--tool") {
    const name = argv[1], fn = T[name];
    if (!fn) { console.error(`no tool \`${name}\`. one of: query, aggregate, record, prose_grep, schema`); return 2; }
    let input = {};
    if (argv[2]) {
      try { input = JSON.parse(argv[2]); }
      catch (e) { console.error(`the argument must be JSON: ${e.message}`); return 2; }
    }
    out(fn(reg, input));
    return 0;
  }

  /* the real thing */
  const { ask } = require("./lib/agent.js");
  const res = await ask(reg, argv.join(" "));
  if (res.answer) {
    console.log(res.answer);
    console.log("\n--- how it got there -------------------------------");
    for (const t of res.trace) {
      console.log(`  ${t.tool}(${JSON.stringify(t.input)})` +
                  (t.count !== undefined ? `  → ${t.count}` : "") +
                  (t.refused ? `  → REFUSED` : ""));
      for (const n of t.notes || []) console.log(`      note: ${n}`);
    }
    const u = res.usage;
    console.log(`  ${res.steps} round(s) · ${u.input} in / ${u.output} out` +
                ` · cache ${u.cache_read} read / ${u.cache_write} written · ${res.model}`);
  } else {
    out(res);
    return 1;
  }
  return 0;
}

main().then(c => process.exit(c)).catch(e => { console.error(String(e.message || e)); process.exit(1); });
