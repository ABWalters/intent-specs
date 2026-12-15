// Rules for one spec file. Errors are a superset of what the format needs to stay checkable;
// warnings cover prose rules OpenSpec and mdschema do not check.
import {
  ID_RE,
  githubSlug,
  parseHeadings,
  scanFences,
  splitLines,
  stripClosing,
} from './markdown.mjs';
import { implementationHints } from './hints.mjs';

export const WARN_LINES = 300;
export const MAX_LINES = 500;
const MAX_STATEMENT = 500;
const MAX_NAME = 50;
const TRIGGER_BOLD = /(?:\*\*|__)(?:WHEN|GIVEN):?(?:\*\*|__)/i;
const TRIGGER_BARE = /\b(?:WHEN|GIVEN)\b/;
const OUTCOME_BOLD = /(?:\*\*|__)THEN:?(?:\*\*|__)/i;
const OUTCOME_BARE = /\bTHEN\b/;
const METADATA = /^\*\*[^*]+\*\*:/;

const normName = (s) => stripClosing(s).toLowerCase();

// Trimmed, non-blank, non-fenced lines. `**ID**:` metadata is set aside
// unless nothing else remains.
function statementOf(lines, from, to, inside) {
  const captured = [];
  const metadata = [];
  for (let i = from; i < to; i++) {
    const t = lines[i].trim();
    if (inside.has(i) || t === '') continue;
    (METADATA.test(t) ? metadata : captured).push(t);
  }
  return (captured.length ? captured : metadata).join('\n');
}

function missingSteps(lines, from, to, inside) {
  let trigger = false;
  let outcome = false;
  for (let i = from; i < to; i++) {
    if (inside.has(i)) continue;
    if (TRIGGER_BOLD.test(lines[i]) || TRIGGER_BARE.test(lines[i])) trigger = true;
    if (OUTCOME_BOLD.test(lines[i]) || OUTCOME_BARE.test(lines[i])) outcome = true;
  }
  const parts = [];
  if (!trigger) parts.push('a WHEN or GIVEN step');
  if (!outcome) parts.push('a THEN step');
  return parts.join(' and ');
}

// `Requirement: Name \`area.slug\`` -> { name, id }. The ID is the trailing code span.
export function parseRequirementHeading(text) {
  const rest = stripClosing(text.replace(/^Requirement:\s*/i, ''));
  const m = rest.match(/^(.*?)\s*`([^`]*)`$/);
  return m ? { name: m[1], id: m[2] } : { name: rest, id: null };
}

function scenarioFindings(ctx, heads, h, end) {
  const { lines, fences, add, warn } = ctx;
  const names = new Map();
  let counted = 0;
  for (const s of heads.filter((x) => x.level === 4 && x.i > h.i && x.i < end)) {
    const bodyEnd = heads.find((x) => x.i > s.i && x.level <= 4)?.i ?? lines.length;
    if (lines.slice(s.i + 1, bodyEnd).join('\n').trim() === '') continue;
    counted++;
    const labeled = /^Scenario:/i.test(s.text);
    const sname = stripClosing(labeled ? s.text.replace(/^Scenario:\s*/i, '') : s.text);
    const key = normName(sname);
    if (names.has(key)) {
      const first = names.get(key) + 1;
      warn(s.i, `duplicate scenario name "${sname}" in this requirement (first at line ${first})`);
    } else {
      names.set(key, s.i);
    }
    const missing = missingSteps(lines, s.i + 1, bodyEnd, fences.inside);
    if (missing && labeled) add(s.i, 'error', `scenario "${sname}" needs ${missing}`);
    else if (missing) {
      const msg = `heading "${sname}" is not a scenario: it needs ${missing} (or label it ` +
        '`#### Scenario: <name>` and add the steps)';
      add(s.i, 'error', msg);
    }
  }
  return counted;
}

function headingFindings(ctx, h, reqNames, requirements) {
  const { add, warn, file } = ctx;
  const { name, id } = parseRequirementHeading(h.text);
  if (id === null) {
    add(h.i, 'error', 'requirement heading has no ID (end it with a code span like `area.slug`)');
  } else if (!ID_RE.test(id)) {
    const hint = 'use lowercase area.slug, e.g. `redline.submit`';
    add(h.i, 'error', `malformed requirement ID \`${id}\` (${hint})`);
  } else {
    requirements.push({ id, name, file, line: h.i + 1, slug: githubSlug(h.text) });
  }
  const key = normName(name);
  if (reqNames.has(key)) {
    const first = reqNames.get(key) + 1;
    add(h.i, 'error', `duplicate requirement name "${name}" (first at line ${first})`);
  } else {
    reqNames.set(key, h.i);
  }
  if (name.length > MAX_NAME) {
    warn(h.i, `requirement name is ${name.length} characters (over ${MAX_NAME})`);
  }
  return name;
}

function requirementFindings(ctx, heads, h, reqNames, requirements) {
  const { lines, fences, add, warn } = ctx;
  const name = headingFindings(ctx, h, reqNames, requirements);
  const end = heads.find((x) => x.i > h.i && x.level <= 3)?.i ?? lines.length;
  const stmtEnd = heads.find((x) => x.i > h.i)?.i ?? lines.length;
  const statement = statementOf(lines, h.i + 1, stmtEnd, fences.inside);
  if (statement.length === 0) add(h.i, 'error', 'requirement has no statement');
  if (statement.length > MAX_STATEMENT) {
    const size = `${statement.length} characters (max ${MAX_STATEMENT})`;
    add(h.i, 'error', `requirement statement is ${size}`);
  }
  const modals = statement.match(/\b(SHALL|MUST)\b/g)?.length ?? 0;
  if (modals === 0) add(h.i, 'error', 'requirement has no SHALL or MUST');
  if (modals > 1) {
    add(h.i, 'error', `split compound requirement (${modals} SHALL/MUST in one statement)`);
  }
  implementationHints(lines, h.i + 1, end, fences, warn);
  if (scenarioFindings(ctx, heads, h, end) === 0) {
    add(h.i, 'error', `requirement "${name}" has no scenario`);
  }
}

export function lintSpec(file, text) {
  const lines = splitLines(text);
  const fences = scanFences(lines);
  const heads = parseHeadings(lines, fences);
  const findings = [];
  const add = (i, level, msg) => findings.push({ file, line: i + 1, level, msg });
  const warn = (i, msg) => add(i, 'warning', msg);
  const ctx = { file, lines, fences, add, warn };
  const requirements = [];

  if (lines.length > MAX_LINES) {
    add(0, 'error', `file has ${lines.length} lines (over ${MAX_LINES}); split it into area files`);
  } else if (lines.length > WARN_LINES) {
    warn(0, `file has ${lines.length} lines (over ${WARN_LINES}); consider splitting it by area`);
  }
  if (!heads.some((h) => h.level === 2 && h.text === 'Purpose')) {
    add(0, 'error', 'missing ## Purpose');
  }
  const reqs = heads.filter((h) => h.level === 3 && /^Requirement:/i.test(h.text));
  if (reqs.length === 0) add(0, 'error', 'spec has no requirements');

  const reqNames = new Map();
  for (const h of reqs) requirementFindings(ctx, heads, h, reqNames, requirements);
  return { findings, requirements };
}
