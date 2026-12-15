// Lint tests for the CLI: the committed example, usage errors. Run: `npm test`.
import assert from 'node:assert/strict';
import { after, describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import { assertFinding, lint, removeTrees, tree } from './helpers.mjs';
import { spec } from './fixtures.mjs';

after(removeTrees);

const EXAMPLE = fileURLToPath(new URL('../../examples/', import.meta.url));

describe('committed example', () => {
  it('lints clean, with no findings', () => {
    const res = lint(EXAMPLE, ['docs/specs']);
    assert.equal(res.code, 0);
    assert.deepEqual(res.findings, []);
    assert.match(res.summary, /^0 error\(s\), 0 warning\(s\), 0 report\(s\)$/);
  });
});

describe('--summary', () => {
  it('hides report lines and keeps the counts', () => {
    const root = tree({ 'docs/specs/example.md': spec() });
    const normal = lint(root, ['docs/specs']);
    assertFinding(normal, 'report', 'requirement `redline.submit` has no covers: test');
    const res = lint(root, ['docs/specs', '--summary']);
    assert.equal(res.code, 0);
    assert.deepEqual(res.findings, []);
    assert.match(res.summary, /^0 error\(s\), 0 warning\(s\), 1 report\(s\)$/);
  });
});

describe('usage', () => {
  it('no arguments exits 2', () => {
    const res = lint(tree({}), []);
    assert.equal(res.code, 2);
    assert.match(res.stderr, /no spec path given/);
  });

  it('a missing path exits 2', () => {
    const res = lint(tree({}), ['docs/nope']);
    assert.equal(res.code, 2);
    assert.match(res.stderr, /no such path: docs\/nope/);
  });
});
