// Lint tests for flow files: step citations, unlinked-step reports, reference-link footers and
// `--fix`. Run: `npm test`.
import assert from 'node:assert/strict';
import { after, describe, it } from 'node:test';
import {
  assertFinding, assertNoFinding, lint, md, read, removeTrees, tree,
} from './helpers.mjs';
import { FLOW, SPECS, project } from './fixtures.mjs';

after(removeTrees);

describe('flows', () => {
  it('a fully linked flow yields no findings', () => {
    const res = lint(project(FLOW));
    assert.equal(res.code, 0);
    assert.deepEqual(res.findings, []);
  });

  it('a dangling citation is an error', () => {
    const flow = FLOW.replace('   [redline.copy]\n\n', '   [nope.missing]\n\n');
    const res = lint(project(flow));
    assert.equal(res.code, 1);
    assertFinding(res, 'error', 'dangling reference [nope.missing]');
  });

  it('a citation in inline code is ignored, so its step is unlinked', () => {
    const flow = FLOW.replace('   [redline.copy]\n\n', '   `[nope.missing]`\n\n');
    const res = lint(project(flow));
    assert.equal(res.code, 0);
    assertNoFinding(res, 'nope.missing');
    assertFinding(res, 'report', 'unlinked step: 3. The user copies the review.');
  });

  it('a citation in a fenced block is ignored', () => {
    const flow = FLOW.replace(
      '3. The user copies the review.\n   [redline.copy]\n',
      '3. The user copies the review.\n\n```text\n[nope.missing]\n```\n',
    );
    const res = lint(project(flow));
    assert.equal(res.code, 0);
    assertNoFinding(res, 'nope.missing');
    assertFinding(res, 'report', 'unlinked step: 3. The user copies the review.');
  });

  it('unlinked main and sub-steps are reports; bullets and linked steps are not', () => {
    const flow = md(`
      # Reviewer Flows

      ## Flow: Send a review

      ### Main success scenario

      1. The user presses Submit review.
         [redline.submit]
      2. The user is told the review was sent.

      ### Extensions

      - **2a.** The user wants the text outside the session:
        1. The user copies the review and the session receives nothing.

      [redline.submit]: ../specs/redline/index.md#requirement-submit-message-redlinesubmit
    `);
    const res = lint(project(flow));
    assert.equal(res.code, 0);
    assertFinding(res, 'report', 'unlinked step: 2. The user is told the review was sent.');
    assertFinding(res, 'report', 'unlinked step: 1. The user copies the review');
    assertNoFinding(res, 'unlinked step: 1. The user presses');
    assertNoFinding(res, 'unlinked step: - **2a.**');
  });

  it('a step citing on a continuation line counts as linked', () => {
    const res = lint(project(FLOW));
    assertNoFinding(res, 'unlinked step');
  });

  // Known bug: a fence directly under a step (no blank line) counts as its continuation, so a
  // citation inside the fence links the step. The spec says fenced citations are ignored.
  it('a fenced citation directly under a step does not link it', () => {
    const flow = FLOW.replace(
      '3. The user copies the review.\n   [redline.copy]\n',
      '3. The user copies the review.\n```text\n[redline.copy]\n```\n',
    );
    assertFinding(lint(project(flow)), 'report', 'unlinked step: 3.');
  });

  it('--flows reads a flows folder outside the sibling docs/flows', () => {
    const root = tree({
      ...SPECS,
      'other/reviews/reviewer.md': '# Reviewer Flows\n\n[nope.missing]: x\n\n1. A step.\n',
    });
    const res = lint(root, ['docs/specs', '--flows', 'other/reviews']);
    assert.equal(res.code, 1);
    assertFinding(res, 'error', 'footer link for [nope.missing] is not cited');
  });
});

describe('footer', () => {
  const FOOTER = '[redline.copy]: '
    + '../specs/redline/send.md#requirement-copy-to-clipboard-redlinecopy';

  it('a missing footer line is an error', () => {
    const res = lint(project(FLOW.replace(`${FOOTER}\n`, '')));
    assert.equal(res.code, 1);
    assertFinding(res, 'error', 'missing footer link for [redline.copy] (run --fix)');
  });

  it('a wrong URL is an error', () => {
    const res = lint(project(FLOW.replace('requirement-send-menu-redlinesend-menu', 'wrong')));
    assert.equal(res.code, 1);
    assertFinding(res, 'error', 'stale footer link for [redline.send-menu]');
    assertFinding(res, 'error', '../specs/redline/send.md#requirement-send-menu-redlinesend-menu');
  });

  it('an uncited extra footer line is an error', () => {
    const res = lint(project(`${FLOW}[redline.insert]: ../specs/redline/send.md#x\n`));
    assert.equal(res.code, 1);
    assertFinding(res, 'error', 'footer link for [redline.insert] is not cited');
  });

  it('a duplicate footer line is a fixable error; --fix keeps one correct line', () => {
    const root = project(FLOW.replace(`${FOOTER}\n`, `[redline.copy]: wrong.md#x\n${FOOTER}\n`));
    const res = lint(root);
    assert.equal(res.code, 1);
    assertFinding(res, 'error', 'duplicate footer link for [redline.copy] (run --fix)');
    const fixed = lint(root, ['docs/specs', '--fix']);
    assert.equal(fixed.code, 0);
    assertNoFinding(fixed, 'duplicate');
    assert.equal(read(root, 'docs/flows/reviewer.md'), FLOW);
  });

  it('--fix rewrites the footer sorted; a second run changes nothing', () => {
    const before = md(`
      # Reviewer Flows

      ## Flow: Send a review

      ### Main success scenario

      1. The user presses Submit review.
         [redline.submit]
      2. The user copies the review.
         [redline.copy]
      [redline.submit]: wrong.md#x
      [redline.insert]: ../specs/redline/send.md#requirement-insert
    `);
    const after = md(`
      # Reviewer Flows

      ## Flow: Send a review

      ### Main success scenario

      1. The user presses Submit review.
         [redline.submit]
      2. The user copies the review.
         [redline.copy]

      [redline.copy]: ../specs/redline/send.md#requirement-copy-to-clipboard-redlinecopy
      [redline.submit]: ../specs/redline/index.md#requirement-submit-message-redlinesubmit
    `);
    const root = project(before);
    const first = lint(root, ['docs/specs', '--fix']);
    assert.equal(first.code, 0);
    assertFinding(first, 'fixed', 'rewrote the reference-link footer');
    assert.equal(read(root, 'docs/flows/reviewer.md'), after);

    const second = lint(root, ['docs/specs', '--fix']);
    assert.equal(second.code, 0);
    assertNoFinding(second, 'fixed');
    assert.equal(read(root, 'docs/flows/reviewer.md'), after);
  });
});
