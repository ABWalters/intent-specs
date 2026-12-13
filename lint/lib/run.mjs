// Runs every check over a specs tree and its flows and tests. Returns findings; the caller
// prints them and picks the exit code.
import { readFileSync, writeFileSync } from 'node:fs';
import { scanCovers } from './covers.mjs';
import { defaultFlowDirs, flowFiles, specFiles, specTreeFiles } from './files.mjs';
import { lintFlow } from './flows.mjs';
import { lintSpec } from './spec.mjs';

function collectSpecs(specArgs) {
  const findings = [];
  const ids = new Map();
  for (const file of specFiles(specArgs)) {
    const result = lintSpec(file, readFileSync(file, 'utf8'));
    findings.push(...result.findings);
    for (const req of result.requirements) {
      const first = ids.get(req.id);
      if (first) {
        const msg = `duplicate requirement ID \`${req.id}\` (first at ${first.file}:${first.line})`;
        findings.push({ file: req.file, line: req.line, level: 'error', msg });
      } else {
        ids.set(req.id, req);
      }
    }
  }
  return { findings, ids };
}

function lintFlows(dirs, ids, fix) {
  const findings = [];
  for (const file of flowFiles(dirs)) {
    const text = readFileSync(file, 'utf8');
    const result = lintFlow(file, text, ids);
    const stale = result.findings.some((f) => f.fixable);
    if (fix && stale) {
      writeFileSync(file, result.fixed);
      findings.push({ file, line: 1, level: 'fixed', msg: 'rewrote the reference-link footer' });
    }
    findings.push(...result.findings.filter((f) => !(fix && f.fixable)), ...result.reports);
  }
  return findings;
}

// Requirements across the whole root, so refs to other specs resolve. The selected files win
// on a shared ID, so their own locations are used for footer links.
function treeIds(root, selected) {
  const ids = new Map();
  for (const file of specTreeFiles(root)) {
    for (const req of lintSpec(file, readFileSync(file, 'utf8')).requirements) {
      if (!ids.has(req.id)) ids.set(req.id, req);
    }
  }
  for (const [id, req] of selected) ids.set(id, req);
  return ids;
}

// Dangling checks use every ID; the no-covering-test report is scoped to the selected files.
function lintTests(root, paths, { all, selected }) {
  const findings = [];
  const covered = new Set();
  for (const hit of scanCovers(root, paths)) {
    if (hit.malformed) {
      findings.push({ ...hit, level: 'error', msg: `malformed covers ID \`${hit.id}\`` });
    } else if (!all.has(hit.id)) {
      const msg = `dangling covers: ${hit.id} (no requirement has this ID)`;
      findings.push({ ...hit, level: 'error', msg });
    } else {
      covered.add(hit.id);
    }
  }
  for (const req of selected.values()) {
    if (!covered.has(req.id)) {
      const msg = `requirement \`${req.id}\` has no covers: test`;
      findings.push({ file: req.file, line: req.line, level: 'report', msg });
    }
  }
  return findings;
}

export function lintTree({ specArgs, flowDirs, testPaths, root, fix }) {
  const specs = collectSpecs(specArgs);
  const all = treeIds(root, specs.ids);
  const dirs = flowDirs.length ? flowDirs : defaultFlowDirs(specArgs);
  return [
    ...specs.findings,
    ...lintFlows(dirs, all, fix),
    ...lintTests(root, testPaths, { all, selected: specs.ids }),
  ];
}
