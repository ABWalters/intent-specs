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
