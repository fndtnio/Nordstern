/* =====================================================================
 * The agent loop: a question in, an answer plus its working out.
 *
 * A MANUAL LOOP, NOT THE SDK's TOOL RUNNER, for one reason: the trace is
 * the product. Every tool call and every count has to come back to the page
 * so a reader can see which queries produced the answer and re-run them.
 * The runner would do the looping and hide exactly the thing worth showing.
 *
 * WHAT THE SYSTEM PROMPT IS FOR. The model knows a great deal of medicine
 * and is being asked about a dataset. Those are different questions, and the
 * failure mode this prompt exists to prevent is a fluent answer about
 * diseases that the register does not support. So: every number must come
 * from a tool call in this conversation, a prose search must be labelled as
 * one, and "the register cannot answer that" is a correct answer.
 * ===================================================================== */
"use strict";

const T = require("./tools.js");

/* The SDK is required lazily, and this is deliberate. Everything else in
   this directory — the tools, the tests, `ask.js --tool`, the server's
   static half — works in a fresh clone with no `npm install` and no key.
   A top-level require would break all of that to no purpose. */
function sdk() {
  let mod;
  try { mod = require("@anthropic-ai/sdk"); }
  catch {
    throw new Error("the Anthropic SDK is not installed — run `npm install` in Nordstern/ask");
  }
  return mod.default || mod;
}

const MODEL = process.env.NORDSTERN_MODEL || "claude-opus-5-5";
const EFFORT = process.env.NORDSTERN_EFFORT || "medium";
const MAX_STEPS = Number(process.env.NORDSTERN_MAX_STEPS || 12);

/* ---- the tool schemas the model sees -------------------------------- */

const TOOLS = [
  {
    name: "query",
    description:
      "Filter the register with its own query language and get the matching record count " +
      "plus the matched slugs. THIS IS THE TOOL THAT PRODUCES COUNTS. `count` is the full " +
      "number of matches; `rows` is only the first `limit` of them. If the call comes back " +
      "with `refused`, the query did not run — fix the named term and call again.",
    input_schema: {
      type: "object",
      properties: {
        q: { type: "string", description: "e.g. `capability:curable reach:<0.5` or `-blocker.kind:knowledge`. Empty string = every record." },
        limit: { type: "integer", description: "how many slugs to return (default 50, max 200)" },
        fields: { type: "array", items: { type: "string" }, description: "registry field names to include per row" },
      },
      required: ["q"],
      additionalProperties: false,
    },
    strict: true,
  },
  {
    name: "aggregate",
    description:
      "Group the records matching `q` by an enum field and count them, optionally summing or " +
      "averaging a numeric field per group. Read `notes` before reporting: it says when the " +
      "groups do NOT sum to the record count (any array field, such as blocker.kind or tag).",
    input_schema: {
      type: "object",
      properties: {
        q: { type: "string", description: "the filter to aggregate within; empty string = the whole register" },
        group_by: { type: "string", description: "an enum or text field name" },
        metric: { type: "string", description: "optional numeric field, e.g. deaths, reach, ylds" },
        op: { type: "string", enum: ["count", "sum", "mean", "min", "max"] },
        limit: { type: "integer" },
      },
      required: ["q", "group_by"],
      additionalProperties: false,
    },
    strict: true,
  },
  {
    name: "record",
    description:
      "Read named fields of ONE record. `fields` is required — a whole record is far too long " +
      "to return. Prose fields (witness.mechanism, holes, blockers, units, …) give the argued " +
      "text; registry fields give values.",
    input_schema: {
      type: "object",
      properties: {
        slug: { type: "string", description: "a record slug, or its permanent id such as FND-D-0007" },
        fields: { type: "array", items: { type: "string" } },
        max_chars: { type: "integer", description: "truncate each prose field (default 2500)" },
      },
      required: ["slug", "fields"],
      additionalProperties: false,
    },
    strict: true,
  },
  {
    name: "prose_grep",
    description:
      "Regex search the register's PROSE. Use this for anything the schema has no field for — " +
      "'one mutation', 'overdiagnosis', 'no animal model'. The result is evidence about how " +
      "records are worded, not a census: a miss means the words are absent, not that the thing " +
      "is false of that disease. Always report what it returns as a lower bound and quote the pattern.",
    input_schema: {
      type: "object",
      properties: {
        pattern: { type: "string", description: "a JavaScript regular expression" },
        q: { type: "string", description: "optional query-language filter to search within" },
        fields: { type: "array", items: { type: "string" }, description: "prose field names; default all" },
        limit: { type: "integer" },
      },
      required: ["pattern"],
      additionalProperties: false,
    },
    strict: true,
  },
  {
    name: "schema",
    description:
      "The full field list with help text, every enum's values, the grammar, and the prose " +
      "field names. A compact version is already in your instructions — call this only when " +
      "you need a field's help text or are unsure a value exists.",
    input_schema: { type: "object", properties: {}, required: [], additionalProperties: false },
    strict: true,
  },
];

const RUN = { query: T.query, aggregate: T.aggregate, record: T.record,
              prose_grep: T.prose_grep, schema: T.schema };

/* ---- the compact schema that goes in the prompt --------------------- */

function compactSchema(reg) {
  const lines = [];
  for (const [name, spec] of Object.entries(reg.Q.FIELDS)) {
    const dom = spec.type === "enum" && reg.domains[name]
      ? " = " + [...reg.domains[name]].sort().join(" | ") : "";
    lines.push(`  ${name} (${spec.type}${spec.derived ? ", derived" : ""})${dom}`);
  }
  return lines.join("\n");
}

function systemPrompt(reg) {
  return `You answer questions about the Nordstern register: ${reg.counts.all} records rating what medicine can do about a disease, one record per disease.

Loaded from: ${reg.source}

THE ONE RULE. You know a great deal about medicine and you are not being asked about medicine. You are being asked about THIS DATASET. Every number, name and count in your answer must come from a tool call in this conversation. Never supply a fact about a disease that no tool returned, not even an obviously true one, and never estimate a count you could have queried.

WHEN THE REGISTER CANNOT ANSWER, SAY SO. "The register has no field for that, and here is the nearest thing it does have" is a correct and useful answer. A confident answer the data does not support is the only real failure here.

HOW TO ANSWER
- Lead with the answer in one sentence. Then the working. Keep it short.
- Give the query string beside every number, so the reader can replay it.
- A prose search is not a field. Report it as "N records whose prose says ..." , quote the pattern, and call the figure a lower bound.
- Never total \`tag\` or present tag counts as shares of the register: a record carries several tags or none. \`bucket\` is the partition.
- If a query comes back \`refused\`, it did not run. Fix the term and call again. Do not report a number from it.
- Name records by slug.

WHAT THE NUMBERS ARE WORTH. \`efficacy\` and \`access\` are judged ratings, not measurements, and \`reach\` is their product. The register's own note is that none of its judged scalars are sourced, so they are to be read as a shape and not quoted as precision. Say so when a question leans on them.

THE FIELDS
${compactSchema(reg)}

PROSE FIELDS (for prose_grep and record): ${T.PROSE_FIELDS.join(", ")}

THE GRAMMAR. Terms separated by spaces are ANDed. \`field:value\`; \`-\` negates a whole term; \`(a OR b)\` alternates within one field; numeric fields take \`>\` \`>=\` \`<\` \`<=\` \`=\` and 100k / 2.3M / 1B. A bare word or "quoted phrase" is free text over the record. An enum matches exactly, a text field as a substring. Array fields (blocker.*, tag, strata.*) mean SOME element matches. There is no OR across different fields.`;
}

/* ---- the loop ------------------------------------------------------- */

async function ask(reg, question, opts = {}) {
  const Anthropic = sdk();
  if (!process.env.ANTHROPIC_API_KEY) {
    throw new Error("no ANTHROPIC_API_KEY — put one in Nordstern/ask/.env (see .env.example)");
  }
  const client = new Anthropic();            // reads ANTHROPIC_API_KEY
  const messages = [{ role: "user", content: question }];
  const trace = [];
  let steps = 0, usage = { input: 0, output: 0, cache_read: 0, cache_write: 0 };

  while (steps++ < MAX_STEPS) {
    const res = await client.messages.create({
      model: opts.model || MODEL,
      max_tokens: 16000,
      output_config: { effort: opts.effort || EFFORT },
      system: [{ type: "text", text: systemPrompt(reg),
                 cache_control: { type: "ephemeral" } }],
      tools: TOOLS,
      messages,
    });

    usage.input += res.usage.input_tokens || 0;
    usage.output += res.usage.output_tokens || 0;
    usage.cache_read += res.usage.cache_read_input_tokens || 0;
    usage.cache_write += res.usage.cache_creation_input_tokens || 0;

    /* A safety decline is an HTTP 200 with no usable content. Check before
       reading content, as the API guidance says. */
    if (res.stop_reason === "refusal") {
      return { answer: null, refusal: res.stop_details || { type: "refusal" },
               trace, usage, steps, model: res.model };
    }

    messages.push({ role: "assistant", content: res.content });

    const calls = res.content.filter(b => b.type === "tool_use");
    if (!calls.length) {
      const answer = res.content.filter(b => b.type === "text").map(b => b.text).join("\n").trim();
      return { answer, trace, usage, steps, model: res.model,
               stop_reason: res.stop_reason,
               replay: trace.map(t => t.replay).filter(Boolean) };
    }

    /* Every tool_result for one assistant turn goes back in ONE user
       message — splitting them teaches the model to stop calling in
       parallel. */
    const results = [];
    for (const call of calls) {
      const fn = RUN[call.name];
      let out;
      if (!fn) out = { errors: [`no tool named ${call.name}`] };
      else {
        try { out = fn(reg, call.input || {}); }
        catch (e) { out = { errors: [`${call.name} threw: ${e.message}`] }; }
      }
      trace.push({
        tool: call.name,
        input: call.input,
        count: out.count !== undefined ? out.count : (out.matched !== undefined ? out.matched : undefined),
        refused: out.refused || (out.errors && out.errors.length ? out.errors : undefined),
        notes: out.notes && out.notes.length ? out.notes : undefined,
        replay: out.replay,
      });
      results.push({
        type: "tool_result",
        tool_use_id: call.id,
        content: JSON.stringify(out),
        is_error: !!(out.errors && out.errors.length),
      });
    }
    messages.push({ role: "user", content: results });
  }

  return { answer: null, trace, usage, steps,
           error: `gave up after ${MAX_STEPS} tool rounds without an answer` };
}

module.exports = { ask, TOOLS, MODEL, systemPrompt, compactSchema };
