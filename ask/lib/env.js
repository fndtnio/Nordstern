/* A .env reader, because Node 20.0 has neither --env-file (20.6) nor
   process.loadEnvFile (21). Six lines is cheaper than a dependency for
   a file of the form KEY=value. An already-set variable always wins, so
   `ANTHROPIC_API_KEY=... node server.js` overrides the file. */
"use strict";
const fs = require("node:fs");

function loadEnv(file) {
  let text;
  try { text = fs.readFileSync(file, "utf8"); } catch { return false; }
  for (const line of text.split(/\r?\n/)) {
    const m = /^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/.exec(line);
    if (!m || /^\s*#/.test(line)) continue;
    let v = m[2].trim();
    if (/^(["']).*\1$/.test(v)) v = v.slice(1, -1);
    if (!(m[1] in process.env)) process.env[m[1]] = v;
  }
  return true;
}

module.exports = { loadEnv };
