// Lint tests for the CLI: the committed example, usage errors. Run: `npm test`.
import assert from 'node:assert/strict';
import { after, describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import { assertFinding, lint, removeTrees, tree } from './helpers.mjs';

after(removeTrees);

const EXAMPLE = fileURLToPath(new URL('../../examples/', import.meta.url));

describe('committed example', () => {
  it('lints clean, with the expected reports', () => {
    const res = lint(EXAMPLE, ['docs/specs']);
    assert.equal(res.code, 0);
    assert.match(res.summary, /^0 error\(s\), 0 warning\(s\), 3 report\(s\)$/);
    assertFinding(res, 'report', 'unlinked step: 4. The user is told which comments');
    assertFinding(res, 'report', 'requirement `redline.insert` has no covers: test');
    assertFinding(res, 'report', 'requirement `redline.keep-drafts` has no covers: test');
  });
});

describe('--summary', () => {
  it('hides report lines and keeps the counts', () => {
    const res = lint(EXAMPLE, ['docs/specs', '--summary']);
    assert.equal(res.code, 0);
    assert.deepEqual(res.findings, []);
    assert.match(res.summary, /^0 error\(s\), 0 warning\(s\), 3 report\(s\)$/);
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
