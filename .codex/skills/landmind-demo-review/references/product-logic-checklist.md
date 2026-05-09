# Product Logic Checklist

## Goal

Check whether the LandMind Demo product logic is actually working from the user’s perspective.

Do not only inspect whether code functions exist. Verify visible behavior.

## Required Checks

## Anti-misjudgment Rule

Do not conclude a visible product issue from static HTML alone.

For every user-visible behavior, check:
- initial HTML state
- initialization script execution
- event listeners
- DOM update functions
- final user-visible state after the expected action

If static HTML contains old or broad placeholder content but JavaScript replaces it during initialization or interaction, label it as static placeholder content, not a confirmed product issue.

If the page cannot be run, state that the conclusion is based on static event-chain reasoning and avoid absolute claims about what the user definitely sees.

### Step1 recommendation focus chain

When checking Step1 recommendation focus buttons, verify this exact chain before judging:
- detectScenarioFromSummary()
- updateFocusBySummary()
- renderFocusOptionsForScenario()
- focusOptions current actual buttons
- selected buttons after save / generate

Record whether each state is:
- code presence
- initial HTML
- initialized visible state
- post-save visible state
- post-generate visible state

### Step 1: Summary and settings

Check:
- Editing summary and saving triggers scenario detection.
- Current scenario is visible or clearly implied.
- Recommendation reason updates.
- Recommendation focus buttons update.
- Generate button re-detects latest summary before rendering Step2.

### Step 2: Core judgment

Check:
- Core issue candidates match current scenario.
- Core contradiction candidates match current scenario.
- Stage design goal is generated from selected issues and current scenario.
- Confirmed summaries match actual selected content.
- Returning to Step1 and regenerating clears stale states.

### Step 3: Mapping

Check:
- Mapping cards come from current scenario.
- Only selected Step2 issues are shown or selected.
- No old scenario mapping remains.
- Unmapped issues have clear boundary copy.

### Step 4: Result package

Check:
- Priority issue list comes from selected Step2 issues.
- Mapping table comes from selected Step3 mappings.
- Design goals match current scenario.
- Strategy list matches current scenario.
- Report text matches current scenario.
- No unrelated theme residue appears.

## Must-run scenarios

Use:
- Pet-friendly
- Child-friendly
- Elderly-friendly

See references/test-cases.md.
