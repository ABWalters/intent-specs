// Lint tests for behaviour spec files: structure, line limits, requirement IDs, layout, and the
// heading anchors that flow footers depend on. Run: `npm test`.
import assert from 'node:assert/strict';
import { after, describe, it } from 'node:test';
import { assertFinding, assertNoFinding, lint, removeTrees, tree } from './helpers.mjs';
import { SPECS, spec, specOfLength } from './fixtures.mjs';
import { githubSlug } from '../lib/markdown.mjs';

after(removeTrees);

describe('clean and basic checks', () => {
  it('a clean spec tree exits 0 with no findings', () => {
    const res = lint(tree(SPECS));
    assert.equal(res.code, 0);
    assert.deepEqual(res.findings, []);
    assert.equal(res.summary, '0 error(s), 0 warning(s), 0 report(s)');
  });

  it('a compound requirement (two SHALL) is an error', () => {
    const root = tree({
      'docs/specs/redline/index.md': spec({
        statement: 'Submit review SHALL send one message and MUST log it.',
      }),
      'tests/a.test.ts': '// covers: redline.submit\n',
    });
    const res = lint(root);
    assert.equal(res.code, 1);
    assertFinding(res, 'error', 'split compound requirement (2 SHALL/MUST in one statement)');
  });
});

describe('line limits', () => {
  it('300 lines: no warning', () => {
    const res = lint(tree({ 'docs/specs/redline/index.md': specOfLength(300) }));
    assert.equal(res.code, 0);
    assertNoFinding(res, 'over 300');
  });

  it('301 lines: warning, exit 0', () => {
    const res = lint(tree({ 'docs/specs/redline/index.md': specOfLength(301) }));
    assert.equal(res.code, 0);
    assertFinding(res, 'warning', 'file has 301 lines (over 300)');
  });

  it('501 lines: error, exit 1', () => {
    const res = lint(tree({ 'docs/specs/redline/index.md': specOfLength(501) }));
    assert.equal(res.code, 1);
    assertFinding(res, 'error', 'file has 501 lines (over 500)');
  });
});

describe('requirement IDs', () => {
  it('a heading with no ID is an error', () => {
    const root = tree({ 'docs/specs/redline/index.md': spec({ heading: 'Submit message' }) });
    const res = lint(root);
    assert.equal(res.code, 1);
    assertFinding(res, 'error', 'requirement heading has no ID');
  });

  for (const id of ['Redline.Submit', 'nodot', 'a.b.c']) {
    it(`a malformed ID \`${id}\` is an error`, () => {
      const root = tree({ 'docs/specs/redline/index.md': spec({ heading: `Submit \`${id}\`` }) });
      const res = lint(root);
      assert.equal(res.code, 1);
      assertFinding(res, 'error', `malformed requirement ID \`${id}\``);
    });
  }

  it('a duplicate ID across files is an error naming the first location', () => {
    const root = tree({
      'docs/specs/redline/index.md': spec(),
      'docs/specs/redline/viewed.md': spec(),
    });
    const res = lint(root);
    assert.equal(res.code, 1);
    assertFinding(res, 'error', 'duplicate requirement ID `redline.submit`');
    assertFinding(res, 'error', 'first at docs/specs/redline/index.md:');
    assert.ok(res.findings.some((l) => l.startsWith('docs/specs/redline/viewed.md:')));
  });
});

describe('duplicate IDs across the whole root', () => {
  const files = {
    'docs/specs/redline/index.md': spec(),
    'docs/specs/redline/viewed.md': spec(),
  };

  it('a selected file that reuses an ID from an unselected file is an error', () => {
    const res = lint(tree(files), ['docs/specs/redline/viewed.md']);
    assert.equal(res.code, 1);
    assertFinding(res, 'error', 'duplicate requirement ID `redline.submit`');
    assertFinding(res, 'error', 'first at docs/specs/redline/index.md:');
    assert.ok(res.findings.some((l) => l.startsWith('docs/specs/redline/viewed.md:')));
  });

  it('a duplicate between two unselected files is not reported', () => {
    const other = spec({ heading: 'Other `redline.other`' });
    const root = tree({ ...files, 'docs/specs/other.md': other });
    const res = lint(root, ['docs/specs/other.md']);
    assert.equal(res.code, 0);
    assertNoFinding(res, 'duplicate');
  });
});

describe('README files', () => {
  it('a README.md in the specs folder is not parsed as a spec', () => {
    const root = tree({
      'docs/specs/redline/index.md': spec(),
      'docs/specs/README.md': '# ID map\n\n- `redline.submit`\n',
      'docs/specs/redline/readme.md': '# Index\n',
    });
    const res = lint(root);
    assert.equal(res.code, 0);
    assert.equal(res.summary, '0 error(s), 0 warning(s), 1 report(s)');
  });
});

describe('layout', () => {
  it('folder and flat files are all linted', () => {
    const root = tree({
      'docs/specs/redline/index.md': spec(),
      'docs/specs/redline/viewed.md': spec({ statement: 'It SHALL and it MUST.' }),
      'docs/specs/foo.md': spec().replace('## Purpose', '## Intro'),
    });
    const res = lint(root);
    assert.equal(res.code, 1);
    assertFinding(res, 'error', 'split compound requirement');
    assert.ok(res.findings.some((l) => l.startsWith('docs/specs/redline/viewed.md:')));
    assertFinding(res, 'error', 'missing ## Purpose');
    assert.ok(res.findings.some((l) => l.startsWith('docs/specs/foo.md:')));
  });

  it('an index.md with Purpose and no requirements is an error', () => {
    const root = tree({
      'docs/specs/redline/index.md': spec().split('### Requirement')[0],
    });
    const res = lint(root);
    assert.equal(res.code, 1);
    assertFinding(res, 'error', 'spec has no requirements');
  });

  it('an index.md with Purpose and one requirement is accepted', () => {
    const res = lint(tree({ 'docs/specs/redline/index.md': spec() }));
    assert.equal(res.code, 0);
    assertNoFinding(res, 'no requirements');
  });
});

describe('scenario headings', () => {
  const withScenario = (block) => spec().replace(/#### Scenario: Submit[\s\S]*$/, block);

  it('an unlabelled #### heading without WHEN and THEN steps is an error', () => {
    const root = tree({
      'docs/specs/example.md': withScenario('#### Notes\n\nThe button sits at the top.\n'),
    });
    const res = lint(root);
    assert.equal(res.code, 1);
    assertFinding(res, 'error', 'heading "Notes" is not a scenario');
    assertFinding(res, 'error', 'a WHEN or GIVEN step and a THEN step');
  });

  it('an unlabelled #### heading with all the steps still counts as a scenario', () => {
    const steps = '#### Submit\n\n- **WHEN** the user presses Submit\n- **THEN** one message\n';
    const res = lint(tree({ 'docs/specs/example.md': withScenario(steps) }));
    assert.equal(res.code, 0);
    assert.equal(res.summary, '0 error(s), 0 warning(s), 1 report(s)');
  });
});

describe('heading anchors', () => {
  it('githubSlug matches GitHub heading anchors', () => {
    assert.equal(githubSlug('Requirement: Submit message `redline.submit`'),
      'requirement-submit-message-redlinesubmit');
    assert.equal(githubSlug('Requirement: Send menu `redline.send-menu`'),
      'requirement-send-menu-redlinesend-menu');
    assert.equal(githubSlug('Parens (and) more'), 'parens-and-more');
    assert.equal(githubSlug("Don't stop"), 'dont-stop');
    assert.equal(githubSlug('snake_case name'), 'snake_case-name');
    assert.equal(githubSlug('Title ##'), 'title');
    assert.equal(githubSlug('[Docs](http://x) here'), 'docs-here');
  });
});
