/* =====================================================================
 * Loading the register, once, for everything else in this directory.
 *
 * TWO SOURCES, AND THE ORDER MATTERS. `check.py --json` reads the YAML and
 * derives on the spot, writes nothing, and therefore cannot be stale.
 * `web/data.js` is the committed build artifact, which is what the static
 * pages read — and it is stale the moment a record is added and `--build`
 * has not been run. This loader prefers the first and reports which one it
 * got, because an answer computed off a stale register is a wrong answer
 * that looks right. The count is printed on the page for the same reason.
 *
 * `--build` is deliberately NOT run from here. It writes today's snapshot,
 * and a snapshot is a register event with a date on it, not a cache warm.
 * ===================================================================== */
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { execFileSync } = require("node:child_process");

const ROOT = path.resolve(__dirname, "..", "..");          // Nordstern/
const Q = require(path.join(ROOT, "web", "query.js"));     // the one query semantics

/* check.py exits 1 when the register has errors but still prints the JSON.
   That is a register we should answer questions about *and* warn about, so
   the non-zero exit is read off the thrown object rather than treated as a
   failure to load. */
function fromCheckPy() {
  let out;
  try {
    out = execFileSync("python3", [path.join(ROOT, "check.py"), "--json"],
                       { cwd: ROOT, encoding: "utf8", maxBuffer: 512 * 1024 * 1024 });
  } catch (e) {
    if (!e.stdout || !e.stdout.trim().startsWith("{")) throw e;
    out = e.stdout;
  }
  const d = JSON.parse(out);
  return {
    records: d.records,
    source: "check.py --json (read from entities/*.yaml just now)",
    fresh: true,
    errors: d.errors || [],
    warnings: d.warnings || [],
  };
}

function fromDataJs() {
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, "web", "data.js"), "utf8"), ctx);
  return {
    records: ctx.window.NORDSTERN.records,
    source: "web/data.js (the committed build artifact — may predate the YAML)",
    fresh: false,
    errors: [],
    warnings: [],
  };
}

function load() {
  let base, why = null;
  try {
    base = fromCheckPy();
  } catch (e) {
    why = e.message.split("\n")[0];
    base = fromDataJs();
  }
  /* What the STATIC pages are showing, for comparison. When this differs
     from the live count, the ask box and query.html are answering off
     different registers, and a reader comparing the two would be right to
     think one of them is broken. The page says which is which. */
  let artifact = null;
  if (base.fresh) {
    try { artifact = fromDataJs().records.length; } catch { /* no artifact yet */ }
  }
  const active = base.records.filter(r => (r.derived || {}).status !== "deprecated");
  return {
    ...base,
    fell_back_because: why,
    artifact_count: artifact,
    domains: Q.domains(base.records),
    counts: { all: base.records.length, active: active.length,
              deprecated: base.records.length - active.length },
    Q,
    ROOT,
  };
}

module.exports = { load, ROOT, Q };
