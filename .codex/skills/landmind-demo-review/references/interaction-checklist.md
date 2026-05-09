# Interaction Checklist

## Goal

Check whether user operations are understandable, reversible, and correctly update page state.

## Required Checks

### Step1

- Edit summary button enters edit mode.
- Save summary exits edit mode.
- Save summary gives clear feedback.
- Recommendation focus can still be manually adjusted after auto update.
- Generate button uses latest summary and latest settings.

### Step2

- Candidate cards can be selected/unselected.
- Confirm issue button blocks empty selection.
- Core contradiction is single-select.
- Add core issue works.
- Add core contradiction works.
- Modify buttons reopen the correct substep.
- Confirmed summaries match selected content.

### Step3

- Mapping cards can be selected/unselected.
- Confirm mapping blocks empty selection.
- Back button returns to Step2 correctly.
- Changing Step2 and re-entering Step3 refreshes mappings.

### Step4

- Return button goes back to Step3.
- Changing mappings and regenerating updates all Step4 modules.
- Copy issue list copies current issue list.
- Copy goals copies current dynamic goals.
- Copy strategies copies current dynamic strategy list.
- Copy report copies current report text.
- Copy feedback is visible and specific.

## Common failure patterns

- Old selected state remains after changing scenario.
- Step4 shows stale content after returning and modifying.
- Copy buttons copy old static text.
- User-added issue has no clear handling path.
