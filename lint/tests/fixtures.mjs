// Spec and flow fixtures shared by the intent-specs lint tests.
import { md, tree } from './helpers.mjs';

const STATEMENT = 'Submit review SHALL send one message to the session.';

// A valid spec: Purpose, one requirement with one SHALL, and one labelled scenario.
export function spec({ heading = 'Submit message `redline.submit`', statement = STATEMENT } = {}) {
  return `# Redline Spec

## Purpose

Bundles let the user comment on files and send the review to the session.

## Requirements

### Requirement: ${heading}

${statement}

#### Scenario: Submit

- **GIVEN** a bundle with one comment
- **WHEN** the user presses Submit review
- **THEN** the session receives one message
`;
}

export const SEND = `# Redline Send Options Spec

## Purpose

Copy and insert the review without sending it.

## Requirements

### Requirement: Send menu \`redline.send-menu\`

The Submit review button SHALL have a menu beside it.

#### Scenario: Open the menu

- **GIVEN** a bundle with a draft comment
- **WHEN** the user opens the menu
- **THEN** the menu lists the copy and insert items

### Requirement: Copy to clipboard \`redline.copy\`

When the user chooses Copy to clipboard, the panel SHALL copy the review.

#### Scenario: Copy

- **GIVEN** a bundle with a draft comment
- **WHEN** the user chooses Copy to clipboard
- **THEN** the clipboard holds the review
`;

export const ALL_TESTS = '// covers: redline.submit, redline.send-menu, redline.copy\n';

// Three requirements in two spec files, all covered by one test file.
export const SPECS = {
  'docs/specs/redline/index.md': spec(),
  'docs/specs/redline/send.md': SEND,
  'tests/all.test.ts': ALL_TESTS,
};

export const FLOW = md(`
    # Reviewer Flows

    ## Flow: Send a review

    ### Main success scenario

    1. The user presses Submit review and the session receives one message.
       [redline.submit]
    2. The user opens the send menu.
       [redline.send-menu]
    3. The user copies the review.
       [redline.copy]

    ### Extensions

    - **2a.** The user wants the text outside the session:
      1. The user copies the review and the session receives nothing.
         [redline.copy]

    [redline.copy]: ../specs/redline/send.md#requirement-copy-to-clipboard-redlinecopy
    [redline.send-menu]: ../specs/redline/send.md#requirement-send-menu-redlinesend-menu
    [redline.submit]: ../specs/redline/index.md#requirement-submit-message-redlinesubmit
`);

export const project = (flow, extra = {}) =>
  tree({ ...SPECS, 'docs/flows/reviewer.md': flow, ...extra });

// Line count as the linter counts it: a trailing newline does not add a line.
export function lineCount(text) {
  const n = text.split('\n').length;
  return text.endsWith('\n') ? n - 1 : n;
}

// Exactly `n` lines: prose filler in Purpose pads a valid spec.
export function specOfLength(n) {
  const body = spec().split('## Requirements')[1];
  const head = (filler) => '# Redline Spec\n\n## Purpose\n\nBundles.\n'
    + `${'Filler.\n'.repeat(filler)}\n`;
  const text = (filler) => `${head(filler)}## Requirements${body}`;
  return text(n - lineCount(text(0)));
}

