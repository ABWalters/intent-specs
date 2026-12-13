// Rules for one flows file: every `[area.slug]` cites a real requirement, the reference-link
// footer is exact, and steps with no citation are reported as coverage gaps.
import { dirname, relative, sep } from 'node:path';
import { ID_RE, parseHeadings, scanFences, splitLines } from './markdown.mjs';

const DEF = /^\[([^\]]+)\]:\s*(\S+)\s*$/;
const CITE = /\[([a-z0-9][a-z0-9.-]*)\](?![(:[])/g;
const STEP = /^\s*\d+\.\s+\S/;
const ITEM = /^\s*(?:\d+\.|[-*+])\s/;
const STEP_SECTIONS = /^(main success scenario|extensions)$/i;

const posix = (p) => p.split(sep).join('/');

function citations(text) {
  const found = [];
  for (const m of text.replace(/`[^`]*`/g, '').matchAll(CITE)) {
    if (ID_RE.test(m[1])) found.push(m[1]);
  }
  return found;
}

// Steps are numbered items under Main success scenario or Extensions. A step is the item's
// own line plus its continuation lines.
function stepRanges(lines, heads, skip) {
  const steps = [];
  for (const h of heads.filter((x) => x.level === 3 && STEP_SECTIONS.test(x.text))) {
    const end = heads.find((x) => x.i > h.i && x.level <= 3)?.i ?? lines.length;
    for (let i = h.i + 1; i < end; i++) {
      if (skip.has(i) || !STEP.test(lines[i])) continue;
      let to = i + 1;
      while (to < end && lines[to].trim() !== '' && !ITEM.test(lines[to])) to++;
      steps.push({ from: i, to });
    }
  }
  return steps;
}

// Footer: the ID-shaped reference definitions. They are owned by the tool and rewritten as a
// block at the end of the file.
function rewriteFooter(lines, footerLines, expected) {
  const body = lines.filter((_, i) => !footerLines.has(i));
  while (body.length && body.at(-1).trim() === '') body.pop();
  const sorted = [...expected].sort(([a], [b]) => (a < b ? -1 : 1));
  const defs = sorted.map(([id, url]) => `[${id}]: ${url}`);
  return `${[...body, ...(defs.length ? ['', ...defs] : [])].join('\n')}\n`;
}

export function lintFlow(file, text, ids) {
  const lines = splitLines(text);
  const fences = scanFences(lines);
  const heads = parseHeadings(lines, fences);
  const findings = [];
  const add = (i, level, msg, fixable = false) => {
    findings.push({ file, line: i + 1, level, msg, fixable });
  };

  // Markdown uses the first definition of an ID, so that one is checked; later ones are extra.
  const defs = new Map();
  const extra = [];
  const footerLines = new Set();
  lines.forEach((t, i) => {
    const m = fences.inside.has(i) ? null : t.match(DEF);
    if (m && ID_RE.test(m[1])) {
      if (defs.has(m[1])) extra.push({ id: m[1], i });
      else defs.set(m[1], { url: m[2], i });
      footerLines.add(i);
    }
  });
  for (const { id, i } of extra) {
    add(i, 'error', `duplicate footer link for [${id}] (run --fix)`, true);
  }

  const cited = new Map();
  lines.forEach((t, i) => {
    if (fences.inside.has(i) || footerLines.has(i)) return;
    for (const id of citations(t)) {
      if (!cited.has(id)) cited.set(id, i);
    }
  });

  const expected = new Map();
  for (const [id, i] of cited) {
    const req = ids.get(id);
    if (!req) {
      add(i, 'error', `dangling reference [${id}] (no requirement has this ID)`);
      continue;
    }
    const target = relative(dirname(file), req.file);
    expected.set(id, `${posix(target)}#${req.slug}`);
  }
  for (const [id, url] of expected) {
    const def = defs.get(id);
    if (!def) add(cited.get(id), 'error', `missing footer link for [${id}] (run --fix)`, true);
    else if (def.url !== url) {
      add(def.i, 'error', `stale footer link for [${id}]: expected ${url} (run --fix)`, true);
    }
  }
  for (const [id, def] of defs) {
    if (!expected.has(id)) {
      add(def.i, 'error', `footer link for [${id}] is not cited (run --fix)`, true);
    }
  }

  const steps = stepRanges(lines, heads, fences.inside);
  const reports = steps
    .filter((s) => {
      const own = lines.slice(s.from, s.to).filter((_, k) => !fences.inside.has(s.from + k));
      return citations(own.join('\n')).length === 0;
    })
    .map((s) => {
      const msg = `unlinked step: ${lines[s.from].trim()}`;
      return { file, line: s.from + 1, level: 'report', msg };
    });

  return { findings, reports, fixed: rewriteFooter(lines, footerLines, expected) };
}
