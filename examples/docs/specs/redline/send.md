# Redline Send Options Specification

## Purpose

Besides sending a review to the session, the user can copy its text to the clipboard or put it in
the session's prompt box to edit and send themselves. Sending itself is in `index.md`.

## Requirements

### Requirement: Send menu `redline.send-menu`

The Submit review button SHALL have a ▾ menu beside it with the items "Copy to clipboard" and
"Insert into prompt box".

#### Scenario: Open the menu

- **GIVEN** a bundle with a draft comment
- **WHEN** the user presses ▾ beside Submit review
- **THEN** a menu lists "Copy to clipboard" and "Insert into prompt box"
- **AND** Escape or a press outside closes it without doing anything

### Requirement: Button still sends `redline.send-button`

When the user presses Submit review and not the ▾, the button SHALL send the review to the session.

#### Scenario: Press the button itself

- **GIVEN** a bundle with a draft comment
- **WHEN** the user presses Submit review and not the ▾
- **THEN** the review is sent to the session as in "Submit message"

### Requirement: Copy to clipboard `redline.copy`

When the user chooses Copy to clipboard, the panel SHALL put the message that Submit review would
send on the system clipboard, without sending it.

#### Scenario: Copy

- **GIVEN** a bundle with draft comments
- **WHEN** the user chooses Copy to clipboard
- **THEN** the clipboard holds exactly the message Submit review would send now
- **AND** the session receives no message
- **AND** a toast reads "Review copied to clipboard"

#### Scenario: Copy refused

- **GIVEN** the clipboard refuses the copy
- **WHEN** the user chooses Copy to clipboard
- **THEN** the panel shows "Could not copy: <reason>" and no toast

### Requirement: Insert into prompt box `redline.insert`

When the user chooses Insert into prompt box, the panel SHALL add the message that Submit review
would send to the session's prompt box, without sending it.

#### Scenario: Insert

- **GIVEN** a bundle with draft comments and a session with a prompt box
- **WHEN** the user chooses Insert into prompt box
- **THEN** the prompt box holds the same message Submit review would send, added to what it had
- **AND** the session receives no message

#### Scenario: No prompt box

- **GIVEN** a session with no prompt box
- **WHEN** the user chooses Insert into prompt box
- **THEN** the panel shows "Could not insert: this session has no prompt box"

### Requirement: Copy and insert keep the drafts `redline.keep-drafts`

Copy to clipboard and Insert into prompt box SHALL leave every draft comment a draft.

#### Scenario: Copy, then submit

- **GIVEN** a bundle with 2 draft comments, copied to the clipboard
- **WHEN** the user presses Submit review
- **THEN** the same 2 comments are sent, with the same text, and become submitted
