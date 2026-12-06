/* =====================================================================
 * Which files on disk this server will hand out, and which it will not.
 *
 * Its own file because it is the one part of the server with a security
 * property worth a test. The static root is Nordstern itself — so that
 * /web/query.html, the readings and every existing page keep working
 * untouched — and that means this process can also see `ask/.env`, the
 * gitignored `private/` working notes, and `.git`. Being bound to
 * localhost is not a reason to leave those reachable: one fetch() from
 * any page open in the browser would do it.
 * ===================================================================== */
"use strict";
const fs = require("node:fs");
const path = require("node:path");

const DENY = [
  /(^|[\\/])\.[^\\/]/,                       // anything dotted: .env, .git, .DS_Store
  /(^|[\\/])ask([\\/]|$)/,                   // this directory: the key, the prompt, the loop
  /(^|[\\/])private([\\/]|$)/,               // the gitignored working notes
  /(^|[\\/])node_modules([\\/]|$)/,
];

const TYPES = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8", ".json": "application/json; charset=utf-8",
  ".csv": "text/csv; charset=utf-8", ".md": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml", ".png": "image/png", ".ico": "image/x-icon", ".woff2": "font/woff2",
};

function denied(rel) { return DENY.some(re => re.test(rel)); }

/* Resolve inside one of the given roots and nowhere else. The startsWith
   check after resolve() is what stops `/../../.env`; `denied` is what stops
   the paths that are inside a root and still none of a reader's business. */
function resolveStatic(urlPath, roots) {
  let rel;
  try { rel = decodeURIComponent(String(urlPath).replace(/^\/+/, "")); }
  catch { return null; }                      // a malformed %-escape is not a file
  if (!rel) rel = "index.html";
  if (denied(rel)) return null;
  for (const base of roots) {
    const p = path.resolve(base, rel);
    if (!p.startsWith(base + path.sep) && p !== base) continue;
    if (denied(path.relative(base, p))) return null;
    try { if (fs.statSync(p).isFile()) return p; } catch { /* try the next root */ }
  }
  return null;
}

const typeOf = file => TYPES[path.extname(file)] || "application/octet-stream";

module.exports = { resolveStatic, denied, typeOf, DENY };
