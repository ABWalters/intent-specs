// Finds `covers: area.slug` comments in test files.
import { readFileSync, readdirSync } from 'node:fs';
import { basename, join, relative, sep } from 'node:path';
import { ID_RE } from './markdown.mjs';

// Default test files, matched by name suffix: `x.test.ts`, `x.spec.js`, `x_test.go`, `test_x.py`.
const TEST_NAME = /\.(test|spec)\.[^.]+$|_test\.[^.]+$|^test_.+\.py$/;
const SKIP_DIRS = new Set(['node_modules', 'dist', 'build', 'target', '__pycache__', 'venv']);
const COVERS = /\bcovers:\s*([A-Za-z0-9][\w.-]*(?:\s*,\s*[A-Za-z0-9][\w.-]*)*)/g;

export function isTestFile(name) {
  return TEST_NAME.test(name);
}

// A `--tests` prefix: a file, or a directory that holds every file below it. Relative to the root.
export function underPath(rel, prefix) {
  const p = prefix.replace(/^\.\/|\/+$/g, '');
  return p === '' || p === '.' || rel === p || rel.startsWith(`${p}/`);
}

function* walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || SKIP_DIRS.has(entry.name)) continue;
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(path);
    else if (entry.isFile()) yield path;
  }
}

// With no `paths`, test files are matched by name; with them, every file under a path counts.
// Markdown files never count as tests.
function isScanned(rel, paths) {
  if (rel.endsWith('.md')) return false;
  if (paths.length) return paths.some((p) => underPath(rel, p));
  return isTestFile(basename(rel));
}

// -> [{ id, file, line, malformed }]
export function scanCovers(root, paths = []) {
  const found = [];
  for (const file of walk(root)) {
    const rel = relative(root, file).split(sep).join('/');
    if (!isScanned(rel, paths)) continue;
    readFileSync(file, 'utf8').split('\n').forEach((text, i) => {
      for (const m of text.matchAll(COVERS)) {
        for (const raw of m[1].split(',')) {
          const id = raw.trim().replace(/[.-]+$/, '');
          if (!id.includes('.')) continue;
          found.push({ id, file: rel, line: i + 1, malformed: !ID_RE.test(id) });
        }
      }
    });
  }
  return found;
}
