// Tests for scripts/release.mjs: pin checks and rewrites in temp repo trees. Run: `npm test`.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { after, describe, it } from 'node:test';

const RELEASE = fileURLToPath(new URL('../release.mjs', import.meta.url));
const roots = [];
after(() => {
  for (const root of roots) rmSync(root, { recursive: true, force: true });
});

const pin = (v) => `github:ABWalters/intent-specs#v${v}`;

// Writes { 'relative/path': text } under a fresh temp root; package.json gets `version`.
function repo(version, files) {
  mkdirSync('/tmp/opencode', { recursive: true });
  const root = mkdtempSync('/tmp/opencode/release-');
  roots.push(root);
  const all = { 'package.json': JSON.stringify({ version }), ...files };
  for (const [path, text] of Object.entries(all)) {
    mkdirSync(dirname(join(root, path)), { recursive: true });
    writeFileSync(join(root, path), text);
  }
  return root;
}

function release(root, args = []) {
  const r = spawnSync(process.execPath, [RELEASE, '--root', root, ...args], { encoding: 'utf8' });
  return { code: r.status, out: r.stdout, err: r.stderr };
}

const read = (root, path) => readFileSync(join(root, path), 'utf8');

describe('--check', () => {
  it('passes when every pin matches the package version', () => {
    const root = repo('0.1.0', {
      'skills/intent-specs/SKILL.md': `Install ${pin('0.1.0')}\n`,
      'skills/intent-flows/SKILL.md': `Install ${pin('0.1.0')}\n`,
    });
    assert.equal(release(root, ['--check', '--strict']).code, 0);
  });

  it('reports stale pins and writes nothing', () => {
    const text = `See ${pin('0.0.9')}\n`;
    const root = repo('0.1.0', { 'README.md': text });
    const res = release(root, ['--check']);
    assert.equal(res.code, 1);
    assert.match(res.out, /README\.md: stale pin/);
    assert.equal(read(root, 'README.md'), text);
  });

  it('a missing or pin-less SKILL.md fails only with --strict', () => {
    const root = repo('0.1.0', { 'skills/intent-specs/SKILL.md': 'no pin here\n' });
    assert.equal(release(root, ['--check']).code, 0);
    const res = release(root, ['--check', '--strict']);
    assert.equal(res.code, 1);
    assert.match(res.err, /no .* pin in skills\/intent-specs\/SKILL\.md/);
    assert.match(res.err, /missing skills\/intent-flows\/SKILL\.md/);
  });
});

describe('rewrite', () => {
  it('moves every pin to the package version and keeps trailing punctuation', () => {
    const root = repo('0.2.0', {
      'README.md': `A ${pin('0.1.0')}. B ${pin('0.1.0')}\n`,
      'docs/guide.md': `C ${pin('0.1.0')}\n`,
    });
    assert.equal(release(root).code, 0);
    assert.equal(read(root, 'README.md'), `A ${pin('0.2.0')}. B ${pin('0.2.0')}\n`);
    assert.equal(read(root, 'docs/guide.md'), `C ${pin('0.2.0')}\n`);
    assert.equal(release(root, ['--check']).code, 0);
  });

  it('rejects an unknown argument with exit 2', () => {
    const root = repo('0.1.0', {});
    assert.equal(release(root, ['--nope']).code, 2);
  });
});
