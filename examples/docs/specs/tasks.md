# Tasks Specification

## Purpose

The to-do list keeps track of active and completed tasks.

## Requirements

### Requirement: Complete a task `tasks.complete`

When the user marks a task complete, the to-do list SHALL move it from Active to Completed
without deleting it.

#### Scenario: Complete an active task

- **GIVEN** "Buy milk" in Active
- **WHEN** the user marks it complete
- **THEN** it no longer appears in Active
- **AND** it appears in Completed

### Requirement: Reopen a task `tasks.reopen`

When the user reopens a task, the to-do list SHALL move it from Completed back to Active.

#### Scenario: Reopen a completed task

- **GIVEN** "Buy milk" in Completed
- **WHEN** the user reopens it
- **THEN** it no longer appears in Completed
- **AND** it appears in Active

### Requirement: Return to the Active list after completing `tasks.after-complete`

When the user completes a task, the to-do list SHALL show the Active list.

#### Scenario: Complete one of two tasks

- **GIVEN** "Buy milk" and "Call Sam" in Active
- **WHEN** the user completes "Buy milk"
- **THEN** the Active list is shown
- **AND** it lists "Call Sam" and not "Buy milk"

### Requirement: Keep completed tasks `tasks.keep-completed`

The to-do list SHALL keep a completed task until the user deletes it.

#### Scenario: Never removed automatically

- **GIVEN** "Buy milk" was completed 90 days ago
- **WHEN** the user opens Completed
- **THEN** "Buy milk" appears in Completed

### Requirement: Delete a task `tasks.delete`

When the user deletes a task, the to-do list SHALL remove it from the list for good.

#### Scenario: Delete a completed task

- **GIVEN** "Buy milk" in Completed
- **WHEN** the user deletes it
- **THEN** it appears in neither Active nor Completed
- **AND** the user cannot reopen it

### Requirement: Place a reopened task `tasks.reopen-position`

When the user reopens a task, the to-do list SHALL put it at the top of the Active list.

#### Scenario: Reopen into a busy list

- **GIVEN** "Call Sam" and "Pay rent" in Active
- **AND** "Buy milk" in Completed
- **WHEN** the user reopens "Buy milk"
- **THEN** the first task in Active is "Buy milk"
