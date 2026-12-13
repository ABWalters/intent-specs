// Tests for scripts/release.mjs: pin and version checks and rewrites in temp repo trees.
// Run: `npm test`.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { after, describe, it } from 'node:test';

const RELEASE = fileURLToPath(new URL('../release.mjs', import.meta.url));
const roots = [];
after(() => {
  for (const root of roots) rmSync(root, { recursive: true, force: true });
});

const pin = (v) => `github:ABWalters/intent-specs#v${v}`;
// A SKILL.md with a metadata version and a pin in its install command.
const skill = (version, pinVersion = version) =>
  `---\nname: x\nmetadata:\n  version: "${version}"\n---\n\nnpx -y -p ${pin(pinVersion)} lint\n`;
const market = (version) =>
  JSON.stringify({ name: 'x', metadata: { description: 'd', version } }, null, 2) + '\n';

// Writes { 'relative/path': text } under a fresh temp root; package.json gets `version`.
function repo(version, files) {
  const root = mkdtempSync(join(tmpdir(), 'release-'));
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

// Every target in a consistent tree at `v`.
const synced = (v) => ({
  'skills/intent-specs/SKILL.md': skill(v),
  'skills/intent-flows/SKILL.md': skill(v),
  '.claude-plugin/marketplace.json': market(v),
});

describe('--check', () => {
  it('passes when every pin and version matches the package version', () => {
    const root = repo('0.1.0', synced('0.1.0'));
    assert.equal(release(root, ['--check', '--strict']).code, 0);
  });

  it('reports stale pins and writes nothing', () => {
    const text = `See ${pin('0.0.9')}\n`;
    const root = repo('0.1.0', { ...synced('0.1.0'), 'README.md': text });
    const res = release(root, ['--check']);
    assert.equal(res.code, 1);
    assert.match(res.out, /README\.md: stale pin/);
    assert.equal(read(root, 'README.md'), text);
  });

  it('fails on a stale SKILL.md metadata version', () => {
    const root = repo('0.1.0', { ...synced('0.1.0'), 'skills/intent-flows/SKILL.md': skill('0.0.9', '0.1.0') });
    const res = release(root, ['--check']);
    assert.equal(res.code, 1);
    assert.match(res.out, /skills\/intent-flows\/SKILL\.md: version is 0\.0\.9/);
  });

  it('fails on a stale marketplace version', () => {
    const root = repo('0.1.0', { ...synced('0.1.0'), '.claude-plugin/marketplace.json': market('0.0.9') });
    const res = release(root, ['--check']);
    assert.equal(res.code, 1);
    assert.match(res.out, /marketplace\.json: version is 0\.0\.9/);
  });

  it('a missing or pin-less SKILL.md fails only with --strict', () => {
    const root = repo('0.1.0', { 'skills/intent-specs/SKILL.md': 'no pin here\n' });
    assert.equal(release(root, ['--check']).code, 0);
    const res = release(root, ['--check', '--strict']);
    assert.equal(res.code, 1);
    assert.match(res.err, /no .* pin in skills\/intent-specs\/SKILL\.md/);
    assert.match(res.err, /missing skills\/intent-flows\/SKILL\.md/);
  });

  it('a missing marketplace manifest or version field fails only with --strict', () => {
    const root = repo('0.1.0', { ...synced('0.1.0'), '.claude-plugin/marketplace.json': '{}\n' });
    assert.equal(release(root, ['--check']).code, 0);
    const res = release(root, ['--check', '--strict']);
    assert.equal(res.code, 1);
    assert.match(res.err, /no version field in \.claude-plugin\/marketplace\.json/);
  });
});

describe('rewrite', () => {
  it('moves every pin to the package version and keeps trailing punctuation', () => {
    const root = repo('0.2.0', {
      ...synced('0.1.0'),
      'README.md': `A ${pin('0.1.0')}. B ${pin('0.1.0')}\n`,
      'docs/guide.md': `C ${pin('0.1.0')}\n`,
    });
    assert.equal(release(root).code, 0);
    assert.equal(read(root, 'README.md'), `A ${pin('0.2.0')}. B ${pin('0.2.0')}\n`);
    assert.equal(read(root, 'docs/guide.md'), `C ${pin('0.2.0')}\n`);
    assert.equal(release(root, ['--check', '--strict']).code, 0);
  });

  it('keeps the -p form of the npx command when it rewrites a pin', () => {
    const root = repo('0.2.0', { ...synced('0.1.0'), 'README.md': `npx -y -p ${pin('0.1.0')} lint\n` });
    assert.equal(release(root).code, 0);
    assert.equal(read(root, 'README.md'), `npx -y -p ${pin('0.2.0')} lint\n`);
  });

  it('sets the SKILL.md metadata versions and the marketplace version', () => {
    const root = repo('0.2.0', synced('0.1.0'));
    assert.equal(release(root).code, 0);
    assert.equal(read(root, 'skills/intent-specs/SKILL.md'), skill('0.2.0', '0.2.0'));
    assert.equal(read(root, 'skills/intent-flows/SKILL.md'), skill('0.2.0', '0.2.0'));
    assert.equal(read(root, '.claude-plugin/marketplace.json'), market('0.2.0'));
    assert.equal(release(root, ['--check', '--strict']).code, 0);
  });

  it('rejects an unknown argument with exit 2', () => {
    const root = repo('0.1.0', {});
    assert.equal(release(root, ['--nope']).code, 2);
  });
});
