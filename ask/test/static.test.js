/* =====================================================================
 * What the server will and will not hand out.
 *
 * The static root is the whole Nordstern directory, which is what keeps
 * /web/query.html working — and is also why this file exists. Every case
 * below is a file that really is inside the root and really must not be
 * served. These are the tests that would catch a refactor that widened
 * the root or dropped the deny list.
 * ===================================================================== */
"use strict";
const { test } = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const fs = require("node:fs");

const { resolveStatic, denied, typeOf } = require("../lib/static.js");
const ROOT = path.resolve(__dirname, "..", "..");       // Nordstern/
const PUBLIC = path.resolve(__dirname, "..", "public");
const R = p => resolveStatic(p, [PUBLIC, ROOT]);

test("the ask page is served from public/", () => {
  assert.equal(R("/"), path.join(PUBLIC, "index.html"));
  assert.equal(R("/index.html"), path.join(PUBLIC, "index.html"));
});

test("the existing static pages still resolve, untouched", () => {
  for (const f of ["web/query.html", "web/query.js", "web/index.html", "web/engpass.html"]) {
    assert.equal(R("/" + f), path.join(ROOT, f), f);
  }
});

test("THE API KEY IS NOT SERVABLE, by any spelling", () => {
  for (const p of ["/ask/.env", "/ask/../ask/.env", "/./ask/.env", "//ask/.env",
                   "/web/../ask/.env", "/ASK/.env".toLowerCase()]) {
    assert.equal(R(p), null, `served ${p}`);
  }
});

test("this directory is not servable at all — not the prompt, not the loop", () => {
  for (const p of ["/ask/lib/agent.js", "/ask/server.js", "/ask/package.json",
                   "/ask/node_modules/@anthropic-ai/sdk/package.json"]) {
    assert.equal(R(p), null, `served ${p}`);
  }
});

test("the gitignored working notes are not servable", () => {
  assert.equal(R("/private/README.md"), null);
  assert.equal(R("/private"), null);
});

test("dotted paths are refused", () => {
  for (const p of ["/.git/config", "/.gitignore", "/.DS_Store", "/web/.hidden"]) {
    assert.equal(R(p), null, `served ${p}`);
  }
});

test("escaping the root is refused even when the file exists", () => {
  assert.equal(R("/../../README.md"), null);
  assert.equal(R("/../Engpass/README.md"), null, "the root is Nordstern, not Hamburg");
});

test("a malformed percent-escape is not a file", () => {
  assert.equal(R("/%"), null);
  assert.equal(R("/%zz"), null);
});

test("a directory is never served as a file", () => {
  assert.equal(R("/web"), null);
  assert.equal(R("/entities"), null);
});

test("a path that is simply absent returns null, not a throw", () => {
  assert.equal(R("/web/nope.html"), null);
});

test("`denied` is about the path, not the filesystem", () => {
  assert.equal(denied("ask/.env"), true);
  assert.equal(denied("private/anything"), true);
  assert.equal(denied("web/query.html"), false);
});

test("content types cover what the pages actually load", () => {
  assert.match(typeOf("x.html"), /text\/html/);
  assert.match(typeOf("x.js"), /javascript/);
  assert.match(typeOf("x.json"), /json/);
  assert.equal(typeOf("x.bin"), "application/octet-stream");
});

/* A guard on the guard: if someone adds an entities/*.yaml route later,
   this is the test that will ask whether the YAML should be public. It is
   not a secret — the repo is public — but serving it from here would mean
   two sources of the same record, and the artifact is the published one. */
test("the YAML sources are reachable (public repo) — stated, not assumed", () => {
  const one = fs.readdirSync(path.join(ROOT, "entities"))[0];
  assert.equal(R("/entities/" + one), path.join(ROOT, "entities", one));
});
