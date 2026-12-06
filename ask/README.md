# ask

A question in English, answered out of the register by an agent that can
filter, group, read a field and search the prose — and can do nothing else.

The static site is untouched. `web/index.html` is still the number,
`web/query.html` is still the tool, and both still open over `file://` with
no server and no dependency. This directory adds a second way in for the
questions the dropdowns and the filter box cannot be made to ask:

> *How many diseases come down to a single mutation?*

## Run it

```sh
cd Nordstern/ask
npm install                    # one dependency: @anthropic-ai/sdk
cp .env.example .env           # then put a real key in it
node server.js                 # http://127.0.0.1:8010/
```

**It starts without a key.** The register loads, every existing page is
served, `/api/tool` works, the tests pass, and the ask box says it is
disabled and why. A backend that will not boot without a secret cannot be
read before you decide to pay for it.

```sh
node --test test/                                  # 39 tests, no key, no network
node ask.js --meta                                 # what loaded, from where
node ask.js --tool aggregate '{"q":"","group_by":"quadrant"}'
node ask.js --tool prose_grep '{"pattern":"single gene","limit":5}'
node ask.js "which diseases are curable but barely delivered?"     # needs the key
```

## What it is made of

```
server.js          http: static + /api/meta + /api/ask + /api/tool
ask.js             the same thing on the command line
lib/register.js    loads the register, and says which copy it got
lib/tools.js       the five tools — pure, no model, no network
lib/agent.js       the loop: question -> tool calls -> answer + trace
lib/static.js      which files the server will hand out, and which it will not
lib/env.js         a .env reader (Node 20.0 has neither --env-file nor loadEnvFile)
public/index.html  the page
test/              tools.test.js, static.test.js
```

## Five decisions, and why

**1. It speaks the register's own query language, not SQL.** `web/query.js`
already parses `capability:curable reach:<0.5`, reads its enum domains off
the data so a new value in a YAML file is queryable with no code change, and
answers a typo with a diagnostic instead of zero rows. A SQL layer here
would have been more expressive and would have been a *second* filter
semantics — and then two honest answers to the same question could disagree.
This directory `require()`s the same file the page loads. It is also why the
backend is Node: the alternative was reimplementing 572 tested lines in
Python.

**2. Every answer carries its working out.** A count comes back with the
query string that produced it and a `/web/query.html?q=…` link, so the
number can be checked in the tool you already have. The page shows the whole
trace by default rather than behind a click, because the trace is the
product.

**3. A broken query returns nothing, not a plausible number.** The query
language's behaviour on a bad term is to drop the term, report a diagnostic
and return the rest — correct for a human mid-typing, who sees the message
above the table. An agent sees a `count` and has every incentive to report
it, and it is now the count of a *different query*. So `query()` refuses:
no count, no rows, the diagnostic as the result, and an instruction not to
report a number from it.

**4. A prose search says that it is one.** Most of the interesting questions
have no column — *one mutation*, *no animal model*, *overdiagnosis*. Those
are answered by `prose_grep`, a regex over the witness text, the holes, the
blockers and the units strings. Every result it returns carries a caveat: a
hit means a record's prose uses those words, a miss means it does not use
them and **not** that the thing is untrue of that disease, and the number is
a lower bound. The register has no `monogenic:` field and the answer must
not pretend otherwise.

**5. It reads the YAML, not the artifact.** `check.py --json` derives on the
spot and writes nothing, so the agent cannot be stale. `web/data.js` is the
fallback. When the two differ the page says so — today the agent sees 169
records and the static pages show 162, because `--build` has not been run.
**`--build` is deliberately not run from here:** it writes a dated snapshot,
and a snapshot is a register event, not a cache warm.

## What the agent is told

The system prompt is in `lib/agent.js` and is short enough to read. The load
bearing part:

> You know a great deal about medicine and you are not being asked about
> medicine. You are being asked about THIS DATASET. Every number, name and
> count in your answer must come from a tool call in this conversation.
> […] "The register has no field for that, and here is the nearest thing it
> does have" is a correct and useful answer.

It also carries the register's own warnings: that `tag` is not a partition
and must never be totalled, and that `efficacy`, `access` and `reach` are
judged ratings rather than measurements and are to be read as a shape.

## The tools

| tool | what it does |
|---|---|
| `query` | filter with the query language; returns the match count, the slugs, chosen fields, and a replay link |
| `aggregate` | group the matches by an enum field; optional `sum`/`mean`/`min`/`max` of a numeric field. Returns `notes` when the groups do not sum to the record count |
| `record` | named fields of one record. `fields` is required — a whole record is six hundred lines |
| `prose_grep` | regex over the prose, scoped by a query, always with the not-a-field caveat |
| `schema` | the full field list with help text, every enum's values, the grammar |

## What this is not

- **Not multi-user and not deployable as written.** It binds `127.0.0.1`,
  has no auth, no per-user rate limit, and no cost ceiling beyond
  `NORDSTERN_MAX_STEPS`. On a public address it would hand strangers your
  API key's balance. That is a different program.
- **Not a writer.** Nothing here can change a record. The register is edited
  by hand, in YAML, as it always was.
- **Not a rater.** It reports what the register says. The ratings are
  Jeremy's.
- **Not free.** Each question is one Anthropic API call per tool round, up
  to `NORDSTERN_MAX_STEPS`. The system prompt is cached, so a second
  question in the same five minutes is much cheaper than the first; the
  trace prints the token counts and what the cache saved.

## Configuration

| variable | default | what it does |
|---|---|---|
| `ANTHROPIC_API_KEY` | — | required for `/api/ask` only |
| `NORDSTERN_MODEL` | `claude-opus-5-5` | |
| `NORDSTERN_EFFORT` | `medium` | `low` · `medium` · `high` · `xhigh` · `max` |
| `NORDSTERN_MAX_STEPS` | `12` | tool rounds before it gives up |
| `PORT` / `HOST` | `8010` / `127.0.0.1` | |

## The one dependency

`@anthropic-ai/sdk`, in this directory's `package.json` and nowhere else.
Nordstern's checker says *"Zero dependencies, like the rest of the family"*
and that remains true of everything that produces the register. This is the
first thing here that is a **server** rather than an artifact, and it takes
the SDK for the retries, the typed errors and the streaming it will need.
`node_modules/`, `package-lock.json` and `.env` are gitignored from inside
this directory, so the root `.gitignore` is unchanged.

## One wart

The register is read once, at boot. Add a record and the answer will not
change until the server is restarted — the loader shells out to `check.py`,
which takes a couple of seconds, and doing that per request would put a
Python process in the path of every question. Restart it; there is nothing
to rebuild.
