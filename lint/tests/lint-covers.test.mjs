// Lint tests for `covers: area.slug` comments in test files and the default test-file matching.
// Run: `npm test`.
import assert from 'node:assert/strict';
import { after, describe, it } from 'node:test';
import { assertFinding, assertNoFinding, lint, removeTrees, tree } from './helpers.mjs';
import { SEND, SPECS, spec } from './fixtures.mjs';
import { isTestFile } from '../lib/covers.mjs';

after(removeTrees);

describe('covers', () => {
  const COVERED = {
    'docs/specs/redline/index.md': spec(),
    'tests/a.test.ts': '// covers: redline.submit\n',
  };

  it('a covers comment marks the requirement covered', () => {
    const res = lint(tree(COVERED));
    assert.equal(res.code, 0);
    assertNoFinding(res, 'has no covers');
  });

  it('a requirement with no covers is a report, exit 0', () => {
    const res = lint(tree({ 'docs/specs/redline/index.md': spec() }));
    assert.equal(res.code, 0);
    assertFinding(res, 'report', 'requirement `redline.submit` has no covers: test');
  });

  it('a dangling covers ID is an error', () => {
    const root = tree({ ...COVERED, 'tests/a.test.ts': '// covers: nope.missing\n' });
    const res = lint(root);
    assert.equal(res.code, 1);
    assertFinding(res, 'error', 'dangling covers: nope.missing');
  });

  it('a malformed covers ID is an error', () => {
    const root = tree({ ...COVERED, 'tests/a.test.ts': '// covers: Bad.Id\n' });
    const res = lint(root);
    assert.equal(res.code, 1);
    assertFinding(res, 'error', 'malformed covers ID `Bad.Id`');
  });

  it('a covers ref to another spec file under --root resolves; coverage stays per file', () => {
    const root = tree({
      'docs/specs/redline/index.md': spec(),
      'docs/specs/redline/send.md': SEND,
      'tests/all.test.ts': '// covers: redline.send-menu, redline.copy\n',
    });
    const res = lint(root, ['docs/specs/redline/index.md']);
    assertNoFinding(res, 'dangling covers');
    assertFinding(res, 'report', 'requirement `redline.submit` has no covers: test');
    assertNoFinding(res, 'redline.send-menu` has no covers');
    assertNoFinding(res, 'redline.copy` has no covers');
  });

  it('a comma list covers every ID it names', () => {
    const res = lint(tree(SPECS));
    assertNoFinding(res, 'has no covers');
    const dangling = lint(tree({ ...COVERED, 'tests/a.test.ts': '// covers: a.b, c.d\n' }));
    assertFinding(dangling, 'error', 'dangling covers: a.b');
    assertFinding(dangling, 'error', 'dangling covers: c.d');
  });

  it('--tests picks up a file the defaults miss', () => {
    const files = {
      'docs/specs/redline/index.md': spec(),
      'checks/foo.js': '// covers: redline.submit\n',
    };
    assertFinding(lint(tree(files)), 'report', 'has no covers');
    const res = lint(tree(files), ['docs/specs', '--tests', 'checks/foo.js']);
    assert.equal(res.code, 0);
    assertNoFinding(res, 'has no covers');
  });

  it('--tests takes a directory, and repeats', () => {
    const files = {
      'docs/specs/redline/index.md': spec(),
      'checks/foo.js': '// covers: redline.submit\n',
    };
    const dir = lint(tree(files), ['docs/specs', '--tests', 'checks/']);
    assertNoFinding(dir, 'has no covers');
    const repeat = lint(tree(files), ['docs/specs', '--tests', 'other', '--tests', 'checks']);
    assertNoFinding(repeat, 'has no covers');
  });

  it('a --tests directory does not match a sibling with the same prefix', () => {
    const files = {
      'docs/specs/redline/index.md': spec(),
      'checks-old/foo.js': '// covers: redline.submit\n',
    };
    const res = lint(tree(files), ['docs/specs', '--tests', 'checks']);
    assertFinding(res, 'report', 'has no covers');
  });

  it('.md files and node_modules are never scanned', () => {
    const root = tree({
      ...COVERED,
      'tests/notes.md': '// covers: nope.missing\n',
      'node_modules/pkg/x.test.js': '// covers: nope.missing\n',
      'tests/b.test.js': '// covers: nope.missing\n',
    });
    const res = lint(root, ['docs/specs', '--tests', '.']);
    assertNoFinding(res, 'notes.md');
    assertNoFinding(res, 'node_modules');
    assertFinding(res, 'error', 'dangling covers: nope.missing');
    assert.equal(res.findings.length, 1, res.findings.join('\n'));
    assert.ok(res.findings[0].startsWith('tests/b.test.js:1 error'), res.findings[0]);
  });

  it('default matching is by file name: test and spec suffixes, *_test, test_*.py', () => {
    const names = ['x.test.ts', 'x.spec.js', 'x_test.go', 'test_x.py'];
    for (const name of names) assert.ok(isTestFile(name), name);
    for (const name of ['x.ts', 'testing.ts', 'x_tests.go', 'x.py', 'mytest_x.py', 'test.md']) {
      assert.ok(!isTestFile(name), name);
    }
  });

  it('default matching finds test files in any folder, and skips markdown', () => {
    const root = tree({
      ...COVERED,
      'deep/nested/dir/c.spec.js': '// covers: nope.missing\n',
      'deep/notes.test.md': '// covers: nope.missing\n',
      'deep/helper.ts': '// covers: nope.missing\n',
    });
    const res = lint(root);
    assert.equal(res.findings.length, 1, res.findings.join('\n'));
    assert.ok(res.findings[0].startsWith('deep/nested/dir/c.spec.js:1 error'), res.findings[0]);
  });
});
