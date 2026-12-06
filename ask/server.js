#!/usr/bin/env node
/* =====================================================================
 * The server. Serves the Nordstern directory as static files — so
 * /web/query.html, the readings and every existing page keep working
 * untouched — and adds three endpoints.
 *
 *   GET  /                the ask page
 *   GET  /api/meta        what loaded, from where, and whether a key is set
 *   POST /api/ask         { question } -> { answer, trace, usage }
 *   POST /api/tool        { tool, input } -> the raw tool result, no model
 *
 * IT STARTS WITHOUT A KEY, on purpose. The register loads, every page
 * works, /api/tool works, and the ask box tells you it is disabled and
 * why. A backend that refuses to boot without a secret cannot be
 * explored before you decide to pay for it.
 *
 * LOCAL BY DEFAULT. It binds 127.0.0.1 and has no auth, no rate limit and
 * no cost ceiling beyond NORDSTERN_MAX_STEPS. Putting it on a public
 * address would hand strangers your API key's balance; that is a different
 * program and it should be written as one.
 * ===================================================================== */
"use strict";

const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { loadEnv } = require("./lib/env.js");

loadEnv(path.join(__dirname, ".env"));

const { load, ROOT } = require("./lib/register.js");
const T = require("./lib/tools.js");
const { resolveStatic, typeOf } = require("./lib/static.js");

const PORT = Number(process.env.PORT || 8010);
const HOST = process.env.HOST || "127.0.0.1";
const PUBLIC = path.join(__dirname, "public");

const reg = load();

function send(res, code, body, type = "application/json; charset=utf-8") {
  const buf = Buffer.isBuffer(body) ? body : Buffer.from(typeof body === "string" ? body : JSON.stringify(body));
  res.writeHead(code, { "content-type": type, "content-length": buf.length,
                        "cache-control": "no-store" });
  res.end(buf);
}

function readBody(req, cap = 1 << 16) {
  return new Promise((resolve, reject) => {
    let n = 0; const parts = [];
    req.on("data", c => { n += c.length; if (n > cap) reject(new Error("body too large")); else parts.push(c); });
    req.on("end", () => resolve(Buffer.concat(parts).toString("utf8")));
    req.on("error", reject);
  });
}

const meta = () => ({
  records: reg.counts,
  source: reg.source,
  fresh: reg.fresh,
  artifact_count: reg.artifact_count,
  stale_artifact: reg.artifact_count != null && reg.artifact_count !== reg.counts.all,
  fell_back_because: reg.fell_back_because,
  register_errors: reg.errors.length,
  register_warnings: reg.warnings.length,
  model: process.env.NORDSTERN_MODEL || "claude-opus-5-5",
  effort: process.env.NORDSTERN_EFFORT || "medium",
  max_steps: Number(process.env.NORDSTERN_MAX_STEPS || 12),
  api_key: !!process.env.ANTHROPIC_API_KEY,
  tools: T ? ["query", "aggregate", "record", "prose_grep", "schema"] : [],
});

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (req.method === "GET" && url.pathname === "/api/meta") return send(res, 200, meta());

  if (req.method === "POST" && url.pathname === "/api/tool") {
    try {
      const { tool, input } = JSON.parse(await readBody(req) || "{}");
      const fn = T[tool];
      if (!fn) return send(res, 400, { errors: [`no tool \`${tool}\``] });
      return send(res, 200, fn(reg, input || {}));
    } catch (e) { return send(res, 400, { errors: [String(e.message || e)] }); }
  }

  if (req.method === "POST" && url.pathname === "/api/ask") {
    let question;
    try { ({ question } = JSON.parse(await readBody(req) || "{}")); }
    catch (e) { return send(res, 400, { error: `bad JSON: ${e.message}` }); }
    if (!question || !String(question).trim()) return send(res, 400, { error: "no question" });
    if (!process.env.ANTHROPIC_API_KEY) {
      return send(res, 503, { error: "no ANTHROPIC_API_KEY on the server. Put one in Nordstern/ask/.env and restart." });
    }
    const t0 = Date.now();
    try {
      const { ask } = require("./lib/agent.js");
      const out = await ask(reg, String(question).slice(0, 2000));
      return send(res, 200, { ...out, ms: Date.now() - t0 });
    } catch (e) {
      /* Most specific first. A 401 is a wrong key, a 429 is a rate limit,
         a 5xx is theirs and retryable — telling them apart is the whole
         value of catching at all. */
      const name = e && e.constructor && e.constructor.name;
      const status = e && e.status;
      let hint = null;
      if (status === 401 || name === "AuthenticationError") hint = "the API key was rejected";
      else if (status === 404 || name === "NotFoundError") hint = `no such model: ${meta().model}`;
      else if (status === 429 || name === "RateLimitError") hint = "rate limited — wait and retry";
      else if (status >= 500) hint = "the API returned a server error — retryable";
      else if (name === "APIConnectionError") hint = "could not reach the API — check the network";
      console.error(`[ask] ${name || "error"}${status ? " " + status : ""}: ${e.message}`);
      return send(res, 502, { error: e.message, kind: name || "error", status, hint,
                              ms: Date.now() - t0 });
    }
  }

  if (req.method !== "GET" && req.method !== "HEAD") return send(res, 405, { error: "method not allowed" });

  const file = resolveStatic(url.pathname, [PUBLIC, ROOT]);
  if (!file) return send(res, 404, `not found: ${url.pathname}\n`, "text/plain; charset=utf-8");
  return send(res, 200, fs.readFileSync(file), typeOf(file));
});

server.listen(PORT, HOST, () => {
  const m = meta();
  console.log(`\nNordstern ask   http://${HOST}:${PORT}/`);
  console.log(`  register      ${m.records.all} records · ${m.source}`);
  if (m.stale_artifact)
    console.log(`  ⚠ artifact    web/data.js has ${m.artifact_count} — the static pages are behind.` +
                `\n                Run \`python3 check.py --build\` yourself: it also writes a dated snapshot.`);
  if (m.register_errors) console.log(`  ⚠ errors      ${m.register_errors} in the register`);
  console.log(`  model         ${m.model} · effort ${m.effort} · ≤${m.max_steps} tool rounds`);
  console.log(`  api key       ${m.api_key ? "present" : "ABSENT — the ask box is disabled, everything else works"}`);
  console.log(`  static        http://${HOST}:${PORT}/web/query.html  (the existing tool, untouched)\n`);
});
