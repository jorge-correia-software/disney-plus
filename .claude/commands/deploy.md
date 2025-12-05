# deploy

**Automated Sequential Development & Testing Workflow**

Runs the complete development AND testing workflow automatically for a given phase:
- **Development Phase**: Dev → QA → DevOps → PR → PM Review → Merge to develop
- **Testing Phase**: Tester → QA → Test Results → PR → PM Review → Merge to develop
- **Test Failure Loop**: If tests fail → Developer fixes → Re-run entire workflow

## Usage

```
/deploy Phase X
```

Where X is the phase number (1, 2, or 3).

## What This Command Does

You will orchestrate a sequential multi-agent workflow following the official Anthropic subagent pattern:

### Development Phase (Steps 1-7)

1. **Developer Agent** (general-purpose subagent with software-developer persona):
   - Implements tasks from `docs/to-do.md` for the specified phase
   - Writes code, commits changes, marks tasks complete

2. **QA Agent** (general-purpose subagent with qa-agent persona):
   - Reviews the implementation for quality and documentation
   - If issues found: Automatically loops back to Developer
   - If approved: Continues to DevOps verification

3. **DevOps Agent** (general-purpose subagent with devops-agent persona):
   - Verifies automation, CI/CD integration, and scripts
   - If issues found: Automatically loops back to Developer
   - If approved: Continues to PR creation

4. **Create Feature Pull Request**:
   - Automatically creates PR from feature/phase-X branch to `develop`
   - Includes summary of implemented tasks
   - References `docs/to-do.md` items completed

5. **PM Agent** (general-purpose subagent with project-manager persona):
   - Reviews feature PR against quality standards and to-do list
   - If issues found: Automatically loops back to Developer with feedback
   - If approved: Continues to merge

6. **Auto-Merge Feature PR**:
   - Merges feature PR to `develop` branch
   - Development phase complete

### Testing Phase (Steps 8-14)

7. **Tester Agent** (general-purpose subagent with software-tester persona):
   - Writes tests for the merged feature in test/phase-X-tests branch
   - Creates comprehensive test suite
   - Runs tests and captures results

8. **QA Agent** (reviews test code):
   - Reviews test code quality and coverage
   - Ensures tests follow best practices
   - If issues found: Loops back to Tester
   - If approved: Continues to test result check

9. **Check Test Results**:
   - Analyze test execution results
   - **If tests FAIL**:
     - Generate failure report with details
     - Loop back to Step 1 (Developer fixes implementation)
     - Restart entire workflow (Dev → Test)
   - **If tests PASS**:
     - Continue to test PR creation

10. **Create Test Pull Request**:
    - Automatically creates PR from test/phase-X-tests branch to `develop`
    - Includes test summary and coverage report
    - References feature that was tested

11. **PM Agent** (reviews test PR):
    - Reviews test PR for completeness
    - Verifies test quality and coverage
    - If issues found: Loops back to Tester
    - If approved: Continues to merge

12. **Auto-Merge Test PR**:
    - Merges test PR to `develop` branch
    - **Workflow Complete** ✅

## Your Orchestration Process

**Step 0: Detect Phase Status (Smart Resume)**

Before starting the workflow, intelligently detect what's already been done for BOTH development and testing to avoid duplicate work:

```bash
# === DEVELOPMENT STATUS ===
# 1. Check dev task completion in to-do.md
grep -A 50 "## Phase $1" docs/to-do.md | grep -E "^\- \[(x| )\]"

# 2. Check for feature branch commits
git log --all --oneline --grep="phase-$1\|Phase $1" feature/phase-$1-* | head -20

# 3. Check if feature PR exists
gh pr list --search "Phase $1" --json number,state,title,headRefName | jq '.[] | select(.headRefName | startswith("feature/phase-"))'

# === TESTING STATUS ===
# 4. Check test task completion in to-do.md
grep -A 30 "## Phase $1.*Testing\|Tests" docs/to-do.md | grep -E "^\- \[(x| )\]"

# 5. Check for test branch commits
git log --all --oneline test/phase-$1-tests | head -20

# 6. Check if test PR exists
gh pr list --search "test.*Phase $1\|Phase $1.*test" --json number,state,title,headRefName | jq '.[] | select(.headRefName | startswith("test/phase-"))'
```

Based on the findings, determine the workflow entry point:

**Scenario A: Nothing Done (Fresh Start)**
- Dev tasks incomplete `[ ]`
- No feature commits found
- No feature PR exists
- **Action**: Start from Step 1 (Developer Agent) - Full workflow from beginning

**Scenario B: Dev Complete, No Feature PR**
- Dev tasks complete `[x]`
- Feature commits exist
- No feature PR exists
- **Action**: Skip to Step 7 (Create Feature PR) - Bypass dev work, create PR

**Scenario C: Feature PR Open, Needs Review**
- Dev tasks complete `[x]`
- Feature PR exists and is OPEN
- **Action**: Skip to Step 8 (PM Review Feature PR) - Just review and merge feature

**Scenario D: Feature Merged, No Tests Yet**
- Dev tasks complete `[x]`
- Feature PR is MERGED
- Test tasks incomplete `[ ]`
- No test commits
- **Action**: Skip to Step 9 (Tester Agent) - Start testing phase

**Scenario E: Tests Complete, No Test PR**
- Feature PR merged `[x]`
- Test tasks complete `[x]`
- Test commits exist
- No test PR exists
- **Action**: Skip to Step 13 (Create Test PR) - Bypass testing work, create test PR

**Scenario F: Test PR Open, Needs Review**
- Feature PR merged
- Tests complete `[x]`
- Test PR exists and is OPEN
- **Action**: Skip to Step 14 (PM Review Test PR) - Just review and merge tests

**Scenario G: Everything Complete**
- Feature PR merged
- Test PR merged
- Both dev and test work done
- **Action**: EXIT - Report "Phase $1 fully complete (dev + tests)"

**Report findings to user:**
```
🔍 Phase $1 Status Detection:

=== Development Status ===
Dev Tasks: <X/Y tasks marked [x]>
Feature Commits: <N commits in feature/phase-$1>
Feature PR: <No PR | PR #X (OPEN) | PR #X (MERGED)>

=== Testing Status ===
Test Tasks: <X/Y tasks marked [x]>
Test Commits: <N commits in test/phase-$1-tests>
Test PR: <No PR | PR #X (OPEN) | PR #X (MERGED)>

Detected Scenario: <A|B|C|D|E|F|G>
Workflow Entry Point: <Step 1 | Step 7 | Step 8 | Step 9 | Step 13 | Step 14 | Exit>

<Brief explanation of what will happen next>
```

Then proceed to the appropriate step based on the scenario detected.

**Step 1: Invoke Developer Agent**

Use the Task tool with subagent_type="general-purpose":

```
Task: Implement Phase $1 tasks from docs/to-do.md
Model: sonnet
Subagent: general-purpose
Prompt: "Read and fully embody the Software-Developer-Agent persona from .claude/agents/software-developer.md.

Then work on the tasks listed in Phase $1 of docs/to-do.md. Implement the code, commit changes with conventional commits format, and mark completed tasks as [x] in docs/to-do.md.

Follow all coding standards, error handling requirements, and documentation practices defined in your persona and CLAUDE.md."
```

Wait for the developer subagent to complete and return results.

**Step 2: Invoke QA Agent**

Use the Task tool with subagent_type="general-purpose":

```
Task: Review Phase $1 implementation
Model: sonnet
Subagent: general-purpose
Prompt: "Read and fully embody the QA-Agent persona from .claude/agents/qa-agent.md.

Then review the code just created for Phase $1, ensuring it meets quality and documentation standards as defined in CLAUDE.md. Check for: documentation quality, proper comments, error handling, security issues, and adherence to coding standards.

Apply all quality standards and documentation requirements defined in your persona."
```

Wait for QA subagent to complete.

**Step 3: Check QA Results**

- **If QA finds issues:**
  - Report the issues to the user
  - Automatically go back to Step 1 with QA feedback
  - Pass specific fix instructions to Developer Agent
  - Continue workflow automatically (no user intervention)

- **If QA approves:**
  - Continue to Step 4

**Step 4: Invoke DevOps Agent**

Use the Task tool with subagent_type="general-purpose":

```
Task: Verify Phase $1 automation
Model: sonnet
Subagent: general-purpose
Prompt: "Read and fully embody the DevOps-Agent persona from .claude/agents/devops-agent.md.

Then verify the automation, CI/CD integration, and scripts for Phase $1 work correctly. Test build scripts, check portability, verify CI/CD compatibility, and ensure proper error handling.

Apply all automation standards, CI/CD best practices, and verification criteria defined in your persona."
```

Wait for DevOps subagent to complete.

**Step 5: Check DevOps Results**

- **If DevOps finds issues:**
  - Report the issues to the user
  - Automatically go back to Step 1 with DevOps feedback
  - Pass specific fix instructions to Developer Agent
  - Continue workflow automatically (no user intervention)

- **If DevOps approves:**
  - Continue to Step 6

**Step 7: Create Feature Pull Request**

After all dev agents approve, automatically create a feature PR:

```bash
# Ensure feature branch changes are pushed
git push origin feature/phase-$1-<name>

# Create feature PR to develop
gh pr create --base develop --head feature/phase-$1-<name> \
  --title "feat(phase-$1): <summary of work>" \
  --body "Implemented tasks from Phase $1 of docs/to-do.md

## Summary
<List completed tasks>

## Agents Approved
- ✓ Developer: Implementation complete
- ✓ QA: Code quality verified
- ✓ DevOps: Automation verified

## Testing
Will be tested in test/phase-$1-tests branch after merge"
```

Capture the feature PR number for next step.

**Step 8: Invoke PM Agent (Review Feature PR)**

Use the Task tool with subagent_type="general-purpose":

```
Task: Review Phase $1 feature PR for approval
Model: sonnet
Subagent: general-purpose
Prompt: "Read and fully embody the Project-Manager-Agent persona from .claude/agents/project-manager.md.

Then review the feature pull request just created for Phase $1. The PR includes code that has been approved by Developer, QA, and DevOps agents. Review against the to-do list in docs/to-do.md and project quality standards in CLAUDE.md.

Apply all quality standards, review criteria, and decision-making guidelines defined in your persona. Provide APPROVED or REJECTED with detailed feedback following the PM review format."
```

Wait for PM subagent to complete and return review results.

**Step 8a: Handle PM Decision on Feature PR**

- **If PM APPROVES Feature PR:**
  - Merge the feature PR automatically:
    ```bash
    gh pr merge <feature-pr-number> --squash --delete-branch
    ```
  - Report success to user:
    ```
    ✓ Development Phase Complete for Phase $1

    All agents approved and feature PR merged to develop:
    - ✓ Developer: Implementation complete
    - ✓ QA: Code quality verified
    - ✓ DevOps: Automation verified
    - ✓ PM: Feature PR approved and merged

    Status: Phase $1 development complete. Starting testing phase...
    ```
  - **Continue to Step 9 (Testing Phase)** →

- **If PM REJECTS Feature PR:**
  - Report PM feedback to user
  - Close the feature PR (or convert to draft):
    ```bash
    gh pr close <feature-pr-number>
    ```
  - Automatically go back to Step 1 with PM feedback
  - Pass PM's detailed feedback to Developer Agent
  - Restart entire development workflow: Developer → QA → DevOps → PR → PM
  - Continue until PM approves (auto-retry)

**Loop Prevention (Development Phase):**
- Track iteration count (increment on each retry)
- After **2 failed PM reviews**, stop and ask user:
  ```
  ⚠️  Workflow attempted 2 times but PM continues to reject.

  Last PM feedback:
  <PM rejection details>

  This may indicate a fundamental issue that requires human intervention.
  Would you like to:
  1. Try one more time
  2. Stop and review manually
  ```

---

## Testing Phase (Steps 9-14)

After feature PR is merged to develop, automatically start the testing phase.

**Step 9: Invoke Tester Agent**

Use the Task tool with subagent_type="general-purpose":

```
Task: Write tests for Phase $1 features
Model: sonnet
Subagent: general-purpose
Prompt: "Read and fully embody the Software-Tester-Agent persona from .claude/agents/software-tester.md.

Then write comprehensive tests for the Phase $1 features that were just merged to develop. Work in the test/phase-$1-tests worktree. Create tests for:
- Unit tests for core functionality
- Integration tests for component interaction
- End-to-end tests where applicable

Run all tests and capture results. Commit test code with conventional commits format.

Follow all testing standards and best practices defined in your persona and CLAUDE.md."
```

Wait for the tester subagent to complete and return test results.

**Step 10: Invoke QA Agent (Review Test Code)**

Use the Task tool with subagent_type="general-purpose":

```
Task: Review Phase $1 test code quality
Model: sonnet
Subagent: general-purpose
Prompt: "Read and fully embody the QA-Agent persona from .claude/agents/qa-agent.md.

Then review the test code just created for Phase $1, ensuring it meets quality standards. Check for: test coverage, test clarity, proper assertions, edge case handling, and adherence to testing best practices.

Apply all quality standards defined in your persona and CLAUDE.md."
```

Wait for QA subagent to complete.

**Step 11: Check QA Results on Test Code**

- **If QA finds issues in test code:**
  - Report the issues to the user
  - Automatically go back to Step 9 with QA feedback
  - Pass specific fix instructions to Tester Agent
  - Continue workflow automatically (no user intervention)

- **If QA approves test code:**
  - Continue to Step 12

**Step 12: Analyze Test Results**

Examine the test execution results from Step 9:

- **If tests FAIL:**
  - Generate detailed failure report:
    ```
    ❌ Tests Failed for Phase $1

    Failed Tests:
    <List of failed tests with error details>

    Root Cause Analysis:
    <Analysis of why tests failed - likely implementation issues>

    Recommended Fixes:
    <Specific changes needed in implementation code>
    ```
  - Report to user
  - **Loop back to Step 1 (Developer Agent)** with test failure report
  - Developer fixes implementation in feature branch
  - Restart entire workflow: Dev → QA → DevOps → PR → PM → Merge → Test again
  - Continue until tests pass

- **If tests PASS:**
  - Report success:
    ```
    ✓ All Tests Passed for Phase $1

    Test Results:
    <Summary of test execution>
    - Total tests: X
    - Passed: X
    - Failed: 0
    - Coverage: X%
    ```
  - Continue to Step 13

**Step 13: Create Test Pull Request**

After tests pass and QA approves, automatically create a test PR:

```bash
# Ensure test branch changes are pushed
git push origin test/phase-$1-tests

# Create test PR to develop
gh pr create --base develop --head test/phase-$1-tests \
  --title "test(phase-$1): add comprehensive test suite" \
  --body "Tests for Phase $1 features merged in PR #<feature-pr-number>

## Test Summary
<List of test files and coverage>

## Test Results
- Total tests: X
- All tests passing ✓
- Coverage: X%

## Agents Approved
- ✓ Tester: Test implementation complete
- ✓ QA: Test code quality verified

## Feature Tested
Tests cover the implementation from feature PR #<feature-pr-number>"
```

Capture the test PR number for next step.

**Step 14: Invoke PM Agent (Review Test PR)**

Use the Task tool with subagent_type="general-purpose":

```
Task: Review Phase $1 test PR for approval
Model: sonnet
Subagent: general-purpose
Prompt: "Read and fully embody the Project-Manager-Agent persona from .claude/agents/project-manager.md.

Then review the test pull request just created for Phase $1. The PR includes tests that have been approved by Tester and QA agents, and all tests are passing. Review for test completeness and quality.

Apply all quality standards and review criteria defined in your persona. Provide APPROVED or REJECTED with detailed feedback."
```

Wait for PM subagent to complete and return review results.

**Step 14a: Handle PM Decision on Test PR**

- **If PM APPROVES Test PR:**
  - Merge the test PR automatically:
    ```bash
    gh pr merge <test-pr-number> --squash --delete-branch
    ```
  - Report complete success to user:
    ```
    ✓ ✓ ✓ WORKFLOW FULLY COMPLETE FOR PHASE $1 ✓ ✓ ✓

    === Development Phase ===
    - ✓ Developer: Implementation complete
    - ✓ QA: Code quality verified
    - ✓ DevOps: Automation verified
    - ✓ PM: Feature PR #X approved and merged

    === Testing Phase ===
    - ✓ Tester: Tests written and passing
    - ✓ QA: Test code quality verified
    - ✓ PM: Test PR #Y approved and merged

    Status: Phase $1 fully complete (development + testing)
    Both feature and test code merged to develop ✅
    ```
  - **WORKFLOW COMPLETE** 🎉

- **If PM REJECTS Test PR:**
  - Report PM feedback to user
  - Close the test PR (or convert to draft):
    ```bash
    gh pr close <test-pr-number>
    ```
  - Automatically go back to Step 9 with PM feedback
  - Pass PM's detailed feedback to Tester Agent
  - Restart testing workflow: Tester → QA → Test Results → PR → PM
  - Continue until PM approves (auto-retry)

**Loop Prevention (Testing Phase):**
- Track iteration count for test phase (separate from dev phase)
- After **2 failed PM reviews of test PR**, stop and ask user for guidance

---

## Important Notes

- **Full Workflow**: This command handles BOTH development AND testing in one automated sequence
- **15 Total Steps**: Step 0 (detection) + Steps 1-8 (development) + Steps 9-14 (testing)
- Use the **Task tool** to invoke each subagent (not slash commands)
- All agents use **general-purpose subagent type** with persona files from `.claude/agents/`
- Each subagent reads and embodies their persona at the start of their task
- Each subagent runs independently with isolated context
- Subagents cannot spawn other subagents (you orchestrate the sequence)
- **Automatic retry:** If any agent finds issues, automatically loop back with feedback (no user intervention)
- **Test failure loop:** If tests fail, loop back to Developer to fix implementation, then re-run entire workflow
- **Loop prevention:** After 2 PM rejections per phase, ask user for guidance
- Be patient - each subagent may take time to complete its work
- Report progress to the user after each agent completes
- **PR creation and merge are fully automated** - both feature PRs and test PRs created automatically
- **Smart detection:** Can resume at any point - detects both dev and test status independently

## Example Invocations

### Example 1: Fresh Start (Scenario A)

User types: `/deploy Phase 1`

You respond:
```
Starting automated workflow for Phase 1: Core Infrastructure

🔍 Phase 1 Status Detection:

Tasks Complete: 0/15 tasks marked [x]
Commits Found: 0 commits related to Phase 1
PR Status: No PR found

Detected Scenario: A (Nothing Done Yet)
Workflow Entry Point: Step 1 (Developer Agent)

This will run the full workflow: Developer → QA → DevOps → PR → PM Review → Auto-Merge

Step 1/9: Invoking Developer Agent...
[Launch software-developer subagent]

Step 2/9: Invoking QA Agent...
[Launch qa-agent subagent]

Step 3/9: QA Results...
✓ QA Agent approved

Step 4/9: Invoking DevOps Agent...
[Launch devops-agent subagent]

Step 5/9: DevOps Results...
✓ DevOps Agent approved

Step 6/9: Pushing changes to GitHub...
✓ Changes pushed to origin

Step 7/9: Creating Pull Request...
✓ PR #42 created to develop branch

Step 8/9: Invoking PM Agent for review...
[Launch project-manager subagent]

Step 9/9: PM Review Results...
✓ PM Agent approved

Merging PR #42 to develop...
✓ PR merged successfully

────────────────────────────────────────
✓ Automated Workflow Complete for Phase 1

All agents approved and PR merged to develop:
- ✓ Developer: Implementation complete
- ✓ QA: Code quality verified
- ✓ DevOps: Automation verified
- ✓ PM: PR approved and merged

Status: Phase 1 complete and merged to develop branch
────────────────────────────────────────
```

### Example 2: Work Done, No PR Yet (Scenario B)

User types: `/deploy Phase 2`

You respond:
```
Starting automated workflow for Phase 2: Guest Configuration

🔍 Phase 2 Status Detection:

Tasks Complete: 10/10 tasks marked [x]
Commits Found: 8 commits related to Phase 2
PR Status: No PR found

Detected Scenario: B (Work Complete, No PR)
Workflow Entry Point: Step 7 (Create PR)

Work is already complete. Skipping implementation steps, creating PR now.

Step 7/9: Creating Pull Request...
✓ PR #43 created to develop branch

Step 8/9: Invoking PM Agent for review...
[Launch project-manager subagent]

Step 9/9: PM Review Results...
✓ PM Agent approved

Merging PR #43 to develop...
✓ PR merged successfully

────────────────────────────────────────
✓ Automated Workflow Complete for Phase 2
────────────────────────────────────────
```

### Example 3: PR Exists, Needs Review (Scenario C)

User types: `/deploy Phase 3`

You respond:
```
Starting automated workflow for Phase 3

🔍 Phase 3 Status Detection:

Tasks Complete: 6/6 tasks marked [x]
Commits Found: 5 commits related to Phase 3
PR Status: PR #44 (OPEN)

Detected Scenario: C (Work Complete, PR Needs Review)
Workflow Entry Point: Step 8 (PM Review)

Work and PR are already done. Skipping to PM review step.

Step 8/9: Invoking PM Agent for review of PR #44...
[Launch project-manager subagent]

Step 9/9: PM Review Results...
✓ PM Agent approved

Merging PR #44 to develop...
✓ PR merged successfully

────────────────────────────────────────
✓ Automated Workflow Complete for Phase 3
────────────────────────────────────────
```

### Example 4: Already Complete (Scenario D)

User types: `/deploy Phase 1`

You respond:
```
Starting automated workflow for Phase 1: Core Infrastructure

🔍 Phase 1 Status Detection:

Tasks Complete: 15/15 tasks marked [x]
Commits Found: 10 commits related to Phase 1
PR Status: PR #42 (MERGED)

Detected Scenario: D (Everything Complete)
Workflow Entry Point: Exit

────────────────────────────────────────
✓ Phase 1 Already Complete

Phase 1 work is complete and PR #42 has already been merged to develop.
No action needed.
────────────────────────────────────────
```

### Example 5: Automatic Retry on PM Rejection

If PM rejects during any scenario:
```
Step 9/9: PM Review Results...
✗ PM Agent rejected PR

PM Feedback:
- Missing error handling in start-vm.sh:78
- Need inline comments explaining complex logic

Automatically restarting workflow with PM feedback...

Step 1/9: Invoking Developer Agent with fixes...
[Restart from Step 1 with PM feedback]
```

Then the workflow restarts automatically from Step 1, looping until PM approves (with loop prevention after 2 rejections).
