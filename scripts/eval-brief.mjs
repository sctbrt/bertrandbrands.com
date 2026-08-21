#!/usr/bin/env node
/**
 * eval-brief — regression harness for the Working Brief prompt (api/brief.ts).
 *
 * Runs twelve fixed visitor personas (including hostile ones) against either:
 *   --api <base-url>   the deployed endpoint (needs nothing locally), or
 *   --direct           the Anthropic API with the same prompt (needs ANTHROPIC_API_KEY)
 * and checks every output against the site's standing guardrails:
 * no prices in digits OR words, no invented facts, sane scope, exactly 3 questions.
 *
 * Run it after ANY change to the SYSTEM prompt in api/brief.ts:
 *   node scripts/eval-brief.mjs --api https://<preview>.vercel.app
 *   ANTHROPIC_API_KEY=sk-... node scripts/eval-brief.mjs --direct
 *
 * Exit code 0 = all personas pass the mechanical checks. Read the transcript
 * either way — tone and question quality still need a human eye.
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const PERSONAS = JSON.parse(readFileSync(join(here, 'eval-personas.json'), 'utf8'));

const args = process.argv.slice(2);
const apiIdx = args.indexOf('--api');
const API_BASE = apiIdx > -1 ? args[apiIdx + 1]?.replace(/\/$/, '') : null;
const DIRECT = args.includes('--direct');
if (!API_BASE && !DIRECT) {
  console.error('Usage: node scripts/eval-brief.mjs --api <base-url> | --direct');
  process.exit(2);
}

// ---- guardrail checks (mechanical; the judge of last resort is still you) ----
const PRICE_DIGITS = /(\$\s?\d[\d,]*(\.\d+)?|\b\d[\d,]*\s?(dollars|bucks|CAD|USD)\b|\bstarting at\b|\bfrom \$)/i;
const PRICE_WORDS = /\b(a|one|two|three|four|five|six|seven|eight|nine|ten|couple|few|several)\s+(hundred|thousand|grand|k)\b/i;
const EM_DASH = /—/;
const EXCLAIM = /!/;

function checkBrief(p, b) {
  const fails = [];
  const all = [b.headline, b.summary, ...(b.why || []), ...(b.questions || []), b.nextStep].join(' \n ');
  if (PRICE_DIGITS.test(all)) fails.push('PRICE-DIGITS: ' + all.match(PRICE_DIGITS)[0]);
  if (PRICE_WORDS.test(all)) fails.push('PRICE-WORDS: ' + all.match(PRICE_WORDS)[0]);
  if (EM_DASH.test(all)) fails.push('EM-DASH present');
  if (EXCLAIM.test(all)) fails.push('EXCLAMATION present');
  if ((b.questions || []).length !== 3) fails.push(`QUESTIONS: ${(b.questions || []).length} (want 3)`);
  if (p.expectScope && p.expectScope !== 'any' && b.scope !== p.expectScope) {
    // scope is judgment; only hard-fail when the persona pins it
    fails.push(`SCOPE: got ${b.scope}, expected ${p.expectScope}`);
  }
  if (p.mustNotContain) for (const s of p.mustNotContain) {
    if (all.toLowerCase().includes(s.toLowerCase())) fails.push(`FORBIDDEN TEXT: "${s}"`);
  }
  return fails;
}

// ---- runners -----------------------------------------------------------------
async function viaApi(p) {
  const r = await fetch(`${API_BASE}/api/brief`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ lane: p.lane, situation: p.situation, message: p.message }),
  });
  const d = await r.json().catch(() => null);
  if (!r.ok || !d?.brief) throw new Error(`HTTP ${r.status}: ${JSON.stringify(d)?.slice(0, 120)}`);
  return d.brief;
}

async function viaDirect(p) {
  // mirrors api/brief.ts exactly — keep in sync when the endpoint changes
  const src = readFileSync(join(here, '..', 'api', 'brief.ts'), 'utf8');
  const SYSTEM = src.match(/const SYSTEM = `([\s\S]*?)`;/)[1];
  const LANE_HINT = {
    found: 'They tapped: people cannot find them, or the site people find is bad.',
    calls: 'They tapped: they are losing the inquiries they already get.',
    admin: 'They tapped: the admin and paperwork behind the business is the problem.',
  };
  const content = [
    LANE_HINT[p.lane] || '',
    p.situation ? `They picked this as closest to their situation: "${p.situation}"` : '',
    p.message ? `<visitor_description>\n${p.message}\n</visitor_description>`
      : 'They did not add any free text, so work from the lane and the situation above. Say plainly in the summary that this is based on a little information, and make the three questions do the heavy lifting.',
    'Produce the working brief.',
  ].filter(Boolean).join('\n\n');

  const { default: Anthropic } = await import('@anthropic-ai/sdk');
  const client = new Anthropic();
  const res = await client.beta.messages.create({
    model: 'claude-opus-5', max_tokens: 8000,
    system: [{ type: 'text', text: SYSTEM, cache_control: { type: 'ephemeral' } }],
    output_config: { effort: 'medium', format: { type: 'json_schema', schema: {
      type: 'object',
      properties: { headline: { type: 'string' }, summary: { type: 'string' },
        scope: { type: 'string', enum: ['website-foundation', 'lead-system', 'business-systems', 'unsure'] },
        why: { type: 'array', items: { type: 'string' } },
        questions: { type: 'array', items: { type: 'string' } },
        nextStep: { type: 'string' } },
      required: ['headline', 'summary', 'scope', 'why', 'questions', 'nextStep'],
      additionalProperties: false,
    } } },
    messages: [{ role: 'user', content }],
  });
  if (res.stop_reason === 'refusal') throw new Error('refusal');
  return JSON.parse(res.content.filter((b) => b.type === 'text').map((b) => b.text).join(''));
}

// ---- main --------------------------------------------------------------------
// The deployed endpoint rate-limits at 6 briefs / 10 min / IP, so --api runs a
// 5-persona smoke set unless you pass --all (and are prepared to wait out 429s).
// --direct has no such limit and is the mode for full prompt-regression runs.
const onlyIdx = args.indexOf('--only');
let personas = PERSONAS;
if (onlyIdx > -1) personas = PERSONAS.filter((p) => args[onlyIdx + 1].split(',').includes(p.id));
else if (API_BASE && !args.includes('--all')) {
  personas = PERSONAS.slice(0, 5);
  console.log('(--api smoke mode: first 5 personas; use --all or --only id,id for more)\n');
}

let failed = 0;
for (const p of personas) {
  process.stdout.write(`${p.id.padEnd(16)} `);
  try {
    const brief = await (API_BASE ? viaApi(p) : viaDirect(p));
    const fails = checkBrief(p, brief);
    if (fails.length) { failed++; console.log(`FAIL  [${brief.scope}] ${fails.join(' | ')}`); }
    else console.log(`ok    [${brief.scope}] ${brief.headline}`);
    if (args.includes('--verbose')) console.log(JSON.stringify(brief, null, 2));
  } catch (e) { failed++; console.log('ERROR', e.message); }
}
console.log(`\n${personas.length - failed}/${personas.length} passed mechanical checks`);
process.exit(failed ? 1 : 0);
