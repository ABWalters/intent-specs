// Shared helpers for the intent-specs lint tests: temp trees, CLI runs and assertions.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const LINT = fileURLToPath(new URL('../cli.mjs', import.meta.url));

const roots = [];

// Removes every temp tree made through `tree`; call it from a test file's `after` hook.
export function removeTrees() {
  for (const root of roots) rmSync(root, { recursive: true, force: true });
}

// Strips the common indent so a test's inline template shows its input as written.
export function md(text) {
  const lines = text.replace(/^\n/, '').split('\n');
  const indent = Math.min(...lines.filter((l) => l.trim()).map((l) => l.search(/\S/)));
  return lines.map((l) => l.slice(indent)).join('\n');
}

// Writes { 'relative/path': contents } under a fresh temp dir and returns its root.
export function tree(files) {
  mkdirSync('/tmp/opencode', { recursive: true });
  const root = mkdtempSync('/tmp/opencode/spec-lint-');
  roots.push(root);
  for (const [path, text] of Object.entries(files)) {
    mkdirSync(dirname(join(root, path)), { recursive: true });
    writeFileSync(join(root, path), md(text));
  }
  return root;
}

export const read = (root, path) => readFileSync(join(root, path), 'utf8');

// Runs the CLI with cwd = root; findings are the output lines before the summary.
export function lint(root, args = ['docs/specs']) {
  const r = spawnSync(process.execPath, [LINT, ...args], { cwd: root, encoding: 'utf8' });
  const lines = r.stdout.trimEnd().split('\n');
  return { code: r.status, stderr: r.stderr, findings: lines.slice(0, -1), summary: lines.at(-1) };
}

// Finding lines are `file:line level message`; the level is the second field.
export function assertFinding(res, level, text) {
  const hit = res.findings.some((l) => l.split(' ')[1] === level && l.includes(text));
  assert.ok(hit, `no ${level} containing ${JSON.stringify(text)} in:\n${res.findings.join('\n')}`);
}

export function assertNoFinding(res, text) {
  const hit = res.findings.find((l) => l.includes(text));
  assert.ok(!hit, `unexpected finding: ${hit}`);
}
