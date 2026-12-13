# Redline Specification

## Purpose

Redline bundles let the agent hand the user files, a diff or a pull request to read in the
Redline side panel, so the user can comment inline and send the whole review back to the session
as one message. Copying or inserting a review instead of sending it is in `send.md`.

## Requirements

### Requirement: Submit message `redline.submit`

Submit review SHALL send one message to the session that starts with `# Review: <title>`, then a
source line, then one section per file and one block per comment.

#### Scenario: Two files with comments

- **GIVEN** a `files` bundle titled "Plan" with 2 files and comments on both
- **WHEN** the user presses Submit review
- **THEN** the message starts with `# Review: Plan` and then `files: 2 files`
- **AND** each file has a `## <path>` section, in the order of their first comment
- **AND** the message ends with "Please address each comment above."

#### Scenario: Single line and multi-line comments

- **GIVEN** a comment on one line and a comment on lines 12 to 14
- **WHEN** the user submits
- **THEN** the headings read `### L<n>` and `### L12-14`
- **AND** each comment body follows its code as a block quote
