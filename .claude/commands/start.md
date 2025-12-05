# start

**Bootstrap any project for multi-agent development workflow.**

This command transforms your project into a fully-configured agentic development environment with worktrees, branches, and VS Code windows ready for parallel agent-driven development.

## Prerequisites

Before running this command:
1. You must be in the root of a git repository
2. A `docs/to-do.md` file must exist with phase headers (see format below)
3. Optionally: `gh` CLI for GitHub branch creation, `code` for VS Code

## What This Command Does

1. **Discovers** project structure, tech stack, and existing patterns
2. **Installs Cypress** for agent vision (if not already installed)
3. **Validates** prerequisites (git repo, to-do.md exists)
4. **Parses** `## Phase X: Name` headers from `docs/to-do.md`
5. **Creates** worktree directory structure adjacent to project
6. **Creates** `develop` branch and worktree for integration
7. **Creates** `feature/phase-X-slug` branches + worktrees for each phase
8. **Creates** `test/phase-X-tests` branches + worktrees (auto-paired with features)
9. **Pushes** branches to GitHub (if `gh` authenticated)
10. **Opens** VS Code windows for all worktrees
11. **Prints** instructions for running `/deploy Phase N`

## Required to-do.md Format

Your `docs/to-do.md` must contain phase headers in this format:

```markdown
## Phase 0: Foundation
- [x] Setup project structure
- [x] Initialize git repository

## Phase 1: Core Features
- [ ] Implement main functionality
- [ ] Add configuration system

## Phase 2: Integration
- [ ] Connect external APIs
- [ ] Add authentication
```

**Rules:**
- Headers must match pattern: `## Phase N: Name`
- Phase numbers must be integers (0, 1, 2, etc.)
- Phase names become branch slugs (e.g., "Core Features" → "core-features")

---

## Your Orchestration Process

Follow these steps exactly to bootstrap the project:

### Step 0: Full Project Discovery

**IMPORTANT:** Before doing anything else, fully explore and understand the project.

#### 0.1 Read Project Instructions

Check if CLAUDE.md exists and read it:

```bash
ls CLAUDE.md
```

If found, read it completely to understand:
- Project overview and architecture
- Development conventions
- Code organization expectations
- Any special requirements

#### 0.2 Scan Project Structure

Get a comprehensive view of the project:

```bash
# List top-level contents
ls -la

# Get full directory tree (limit depth for large projects)
tree -L 3 --dirsfirst -I 'node_modules|.git|vendor|__pycache__|dist|build|.next|.nuxt' 2>/dev/null || find . -type d -maxdepth 3 | head -50
```

#### 0.3 Identify Tech Stack

Check for dependency/config files to determine the tech stack:

```bash
# Check for various dependency files
ls package.json composer.json requirements.txt pyproject.toml go.mod Cargo.toml Gemfile pom.xml build.gradle 2>/dev/null
```

For each file found:
- **package.json** → Read to identify: Node.js, React, Vue, Next.js, Angular, Svelte, etc.
- **composer.json** → Read to identify: PHP, Laravel, Symfony, etc.
- **requirements.txt / pyproject.toml** → Python, Django, FastAPI, Flask, etc.
- **go.mod** → Go
- **Cargo.toml** → Rust
- **Gemfile** → Ruby, Rails
- **pom.xml / build.gradle** → Java, Spring, etc.

Read the detected dependency files to understand frameworks and libraries in use.

#### 0.4 Read Documentation

Scan and read documentation files:

```bash
# List docs folder
ls docs/ 2>/dev/null

# Find README files
ls README.md README.rst readme.md 2>/dev/null
```

Read any found documentation to understand:
- Project purpose
- Architecture decisions
- Setup instructions
- Any existing conventions

#### 0.5 Explore Source Code Patterns

Identify source directories and read sample files:

```bash
# Find common source directories
ls -d src/ app/ lib/ pkg/ internal/ components/ pages/ 2>/dev/null
```

For identified source directories, read a few key files to understand:
- Code organization patterns
- Naming conventions
- Import/module patterns
- Entry points (main.*, index.*, app.*, etc.)

#### 0.6 Report Discovery Findings

Print a comprehensive summary of what was discovered:

```
==============================================================
  PROJECT DISCOVERY - FULL EXPLORATION
==============================================================

Project: {PROJECT_NAME}

Tech Stack:
  - Language: {detected from dependency files}
  - Framework: {identified from dependencies}
  - Package Manager: {npm/yarn/composer/pip/cargo/etc.}

Project Structure:
  {folder}/    - {description based on contents}
  {folder}/    - {description}
  ...

Key Patterns Identified:
  - {code patterns found}
  - {naming conventions}
  - {architecture style: MVC, modular, monolith, etc.}

CLAUDE.md: {Found - summary | Not found}

Documentation Found:
  - {list of docs read}

==============================================================
  PROCEEDING TO SETUP
==============================================================

Now setting up Cypress vision and validating prerequisites...
```

---

### Step 0.7: Setup Cypress for Agent Vision

After discovering the project, check if Cypress is installed. If not, install and configure it so all agents have visual verification capabilities from the start.

#### Check for Existing Cypress Installation

```bash
# Check if cypress is in package.json devDependencies
CYPRESS_INSTALLED=false
if [ -f "package.json" ]; then
    grep -q '"cypress"' package.json && CYPRESS_INSTALLED=true
fi

# Also check if cypress folder exists with config
[ -d "cypress" ] && [ -f "cypress.config.js" ] && CYPRESS_FOLDER=true || CYPRESS_FOLDER=false
```

#### If Cypress is Already Installed

If `CYPRESS_INSTALLED=true` or `CYPRESS_FOLDER=true`, report and continue:

```
Cypress Vision Setup:
  Status: ALREADY INSTALLED
  Agents have visual verification capabilities.
```

#### If Cypress is NOT Installed

Perform the following setup:

**1. Create package.json if needed:**

```bash
if [ ! -f "package.json" ]; then
    npm init -y
    echo "[CREATED] package.json"
fi
```

**2. Install Cypress:**

```bash
npm install cypress --save-dev
echo "[INSTALLED] Cypress"
```

**3. Create cypress.config.js:**

Write this content to `cypress.config.js`:

```javascript
const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    baseUrl: 'http://localhost:3000',
    viewportWidth: 1280,
    viewportHeight: 720,
    screenshotOnRunFailure: true,
    screenshotsFolder: 'cypress/screenshots',
    video: false,
    videosFolder: 'cypress/videos',
    downloadsFolder: 'cypress/downloads',
    specPattern: 'cypress/e2e/**/*.cy.{js,jsx,ts,tsx}',
    supportFile: 'cypress/support/e2e.js',
    defaultCommandTimeout: 10000,
    pageLoadTimeout: 30000,
    retries: { runMode: 2, openMode: 0 },
    setupNodeEvents(on, config) {
      // Node event listeners here if needed
    },
  },
})
```

**4. Create cypress/support/commands.js:**

Create the file with these Claude custom commands:

```javascript
// Custom Commands for Claude Code
// These commands provide visibility into Claude's actions in the Cypress runner UI.

// Logging Commands
Cypress.Commands.add('claudeLog', (message) => {
  cy.log(`🤖 ${message}`)
})

Cypress.Commands.add('claudeStep', (step, description) => {
  cy.log(`📋 Step ${step}: ${description}`)
})

Cypress.Commands.add('claudeVerify', (message) => {
  cy.log(`✅ Verify: ${message}`)
})

// Screenshot Commands
Cypress.Commands.add('claudeScreenshot', (name, options = {}) => {
  const defaultOptions = { capture: 'viewport', overwrite: true }
  cy.screenshot(`claude-${name}`, { ...defaultOptions, ...options })
})

Cypress.Commands.add('claudeScreenshotFullPage', (name) => {
  cy.screenshot(`claude-${name}-full`, { capture: 'fullPage', overwrite: true })
})

// Text/Data Extraction Commands
Cypress.Commands.add('claudeGetText', (selector, label = 'Text') => {
  cy.get(selector).first().invoke('text').then((text) => {
    cy.log(`📝 ${label}: ${text.trim()}`)
  })
})

Cypress.Commands.add('claudeGetValue', (selector, label = 'Value') => {
  cy.get(selector).first().invoke('val').then((value) => {
    cy.log(`📝 ${label}: ${value}`)
  })
})

Cypress.Commands.add('claudeCount', (selector, label = 'Count') => {
  cy.get(selector).its('length').then((count) => {
    cy.log(`🔢 ${label}: ${count}`)
  })
})

// Interaction Commands with Logging
Cypress.Commands.add('claudeType', (selector, text, fieldName = 'field') => {
  cy.log(`⌨️ Typing into ${fieldName}`)
  cy.get(selector).clear().type(text)
})

Cypress.Commands.add('claudeClick', (selector, elementName = 'element') => {
  cy.log(`🖱️ Clicking ${elementName}`)
  cy.get(selector).first().click()
})

Cypress.Commands.add('claudeSelect', (selector, value, fieldName = 'dropdown') => {
  cy.log(`📋 Selecting "${value}" in ${fieldName}`)
  cy.get(selector).select(value)
})

// Wait/Navigation Commands
Cypress.Commands.add('claudeWaitForUrl', (urlPattern) => {
  cy.log(`⏳ Waiting for URL: ${urlPattern}`)
  cy.url().should('include', urlPattern)
})

Cypress.Commands.add('claudeWaitFor', (selector, elementName = 'element') => {
  cy.log(`⏳ Waiting for ${elementName} to appear`)
  cy.get(selector, { timeout: 10000 }).should('be.visible')
})

// Scroll Commands (handle non-scrollable pages gracefully)
Cypress.Commands.add('claudeScrollTo', (selector, elementName = 'element') => {
  cy.log(`📜 Scrolling to ${elementName}`)
  cy.get(selector).scrollIntoView()
})

Cypress.Commands.add('claudeScroll', (position) => {
  cy.log(`📜 Scrolling to ${Array.isArray(position) ? `[${position}]` : position}`)
  cy.scrollTo(position, { ensureScrollable: false })
})

Cypress.Commands.add('claudeScrollX', (direction) => {
  const positions = { left: 'left', right: 'right', center: 'center' }
  cy.log(`📜 Scrolling horizontally: ${direction}`)
  cy.scrollTo(positions[direction] || direction, { ensureScrollable: false })
})

Cypress.Commands.add('claudeScrollY', (direction) => {
  const positions = { top: 'top', bottom: 'bottom', center: 'center' }
  cy.log(`📜 Scrolling vertically: ${direction}`)
  cy.scrollTo(positions[direction] || direction, { ensureScrollable: false })
})

// Task Completion Commands
Cypress.Commands.add('claudeTaskComplete', (taskName) => {
  cy.log(`✅ TASK COMPLETE: ${taskName}`)
  cy.claudeScreenshot(`task-complete-${taskName.toLowerCase().replace(/\\s+/g, '-')}`)
})

Cypress.Commands.add('claudeTaskFailed', (taskName, reason) => {
  cy.log(`❌ TASK FAILED: ${taskName}`)
  cy.log(`📝 Reason: ${reason}`)
  cy.claudeScreenshot(`task-failed-${taskName.toLowerCase().replace(/\\s+/g, '-')}`)
})
```

**5. Create cypress/support/e2e.js:**

```javascript
// Support file - loaded automatically before test files
import './commands'

// Hide fetch/XHR requests from command log (cleaner UI)
const app = window.top
if (!app.document.head.querySelector('[data-hide-command-log-request]')) {
  const style = app.document.createElement('style')
  style.setAttribute('data-hide-command-log-request', '')
  style.innerHTML = '.command-name-request, .command-name-xhr { display: none }'
  app.document.head.appendChild(style)
}
```

**6. Create cypress/e2e/_tasks/.gitkeep:**

```bash
mkdir -p cypress/e2e/_tasks
touch cypress/e2e/_tasks/.gitkeep
```

**7. Create cypress/CLAUDE-TIPS.md:**

Write the best practices documentation for agents:

```markdown
# Cypress Tips for Claude

Best practices when using Cypress to view and interact with web pages.

## Page Viewing Best Practices

### 1. Always scroll to see full page content
- After visiting a page, scroll to bottom: `cy.claudeScroll('bottom')`
- Take screenshots at different scroll positions if page is long
- Use Claude scroll commands which handle non-scrollable pages gracefully

### 2. Wait for page to fully load
- Use `cy.get('.selector').should('be.visible')` before screenshots
- Wait for dynamic content to render

### 3. Take multiple screenshots for long pages
- Top view: `cy.claudeScreenshot('page-top')`
- Scroll and capture: `cy.claudeScroll('bottom')` then `cy.claudeScreenshot('page-bottom')`

## Available Custom Commands

| Command | Purpose |
|---------|---------|
| `cy.claudeLog(msg)` | Log with robot emoji |
| `cy.claudeStep(n, desc)` | Numbered step logging |
| `cy.claudeVerify(msg)` | Verification logging |
| `cy.claudeScreenshot(name)` | Viewport screenshot |
| `cy.claudeGetText(sel, label)` | Extract & log text |
| `cy.claudeCount(sel, label)` | Count & log elements |
| `cy.claudeClick(sel, name)` | Click with logging |
| `cy.claudeType(sel, text, name)` | Type with logging |
| `cy.claudeScroll(pos)` | Scroll to position |
| `cy.claudeScrollX(dir)` | Horizontal scroll |
| `cy.claudeScrollY(dir)` | Vertical scroll |
| `cy.claudeScrollTo(sel, name)` | Scroll element into view |
| `cy.claudeTaskComplete(name)` | Mark task complete |
```

**8. Update .gitignore:**

Add these entries to `.gitignore` if not present:

```
# Cypress
cypress/screenshots/*
!cypress/screenshots/.gitkeep
cypress/downloads/*
cypress/videos/
cypress/e2e/_tasks/*.cy.js
```

**9. Add npm scripts to package.json:**

Read `package.json` and add these scripts (merge with existing):

```json
{
  "scripts": {
    "cy:open": "cypress open --e2e --browser chrome",
    "cy:task": "cypress run --e2e --headed --no-exit --browser chrome --spec",
    "cy:run": "cypress run --e2e",
    "clean:tasks": "rm -rf cypress/e2e/_tasks/*.cy.js cypress/screenshots/*"
  }
}
```

#### Report Cypress Setup Status

After setup, print:

```
Cypress Vision Setup:
  Status: INSTALLED
  Location: {PROJECT_ROOT}/cypress/
  Config: cypress.config.js
  Commands: npm run cy:task, npm run clean:tasks
  Tips: cypress/CLAUDE-TIPS.md

Agents now have visual verification capabilities!
```

---

### Step 1: Validate Prerequisites

First, check if we're in a git repository:

```bash
git rev-parse --is-inside-work-tree
```

If this fails, stop and inform the user:
```
ERROR: Not a git repository.
Please initialize git first: git init
```

Next, check if `docs/to-do.md` exists:

```bash
ls docs/to-do.md
```

If it does NOT exist, stop and provide this helpful message:
```
ERROR: docs/to-do.md not found.

The agentic-env framework requires a to-do.md file to define your project phases.

Please create docs/to-do.md with the following structure:

## Phase 0: Foundation
- [x] Setup project structure

## Phase 1: Core Features
- [ ] Implement feature A
- [ ] Implement feature B

## Phase 2: Integration
- [ ] Connect to external API

Each "## Phase N: Name" header defines a development phase.
Phases will get their own worktrees and branches.

After creating the file, run /start again.
```

Check for optional tools (warn but continue if missing):

```bash
# Check gh CLI
which gh && gh auth status

# Check VS Code
which code
```

Report status:
- If `gh` missing or not authenticated: "WARNING: gh CLI not available. Branches will be created locally only."
- If `code` missing: "WARNING: VS Code not found. Worktrees will be created but windows won't open automatically."

### Step 2: Parse Phases from to-do.md

Read the contents of `docs/to-do.md` and find all lines matching:
```
## Phase [number]: [name]
```

For each matching line:
1. Extract the phase number (integer)
2. Extract the phase name (text after colon, trimmed)
3. Generate a slug from the name:
   - Convert to lowercase
   - Replace spaces with hyphens
   - Remove special characters (keep only alphanumeric and hyphens)
   - Truncate to 50 characters if needed

Example parsing:
```
"## Phase 0: Foundation"
  → num=0, name="Foundation", slug="foundation"

"## Phase 1: Core Infrastructure"
  → num=1, name="Core Infrastructure", slug="core-infrastructure"

"## Phase 2: Guest Configuration (v1.0)"
  → num=2, name="Guest Configuration (v1.0)", slug="guest-configuration-v10"
```

Report what was found:
```
Detected Phases:
  - Phase 0: Foundation
  - Phase 1: Core Infrastructure
  - Phase 2: Guest Configuration (v1.0)
```

If NO phases were found, stop with error:
```
ERROR: No phases detected in docs/to-do.md

Phase headers must follow this exact format:
  ## Phase 0: Your Phase Name
  ## Phase 1: Another Phase

Please check your to-do.md and run /start again.
```

### Step 3: Determine Project Paths

Get project information:

```bash
# Get project root (git repository root)
PROJECT_ROOT="$(pwd)"

# Get project name from folder
PROJECT_NAME="$(basename "$PROJECT_ROOT")"

# Worktree base is adjacent to project
WORKTREE_BASE="$(dirname "$PROJECT_ROOT")/${PROJECT_NAME}-worktrees"
```

Report paths:
```
Project Configuration:
  Name: {PROJECT_NAME}
  Root: {PROJECT_ROOT}
  Worktrees: {WORKTREE_BASE}
```

### Step 4: Create Worktree Directory Structure

Create the worktree parent directories:

```bash
mkdir -p "$WORKTREE_BASE/feature"
mkdir -p "$WORKTREE_BASE/test"
```

### Step 5: Create Develop Branch and Worktree

Check if `develop` branch exists, create if not:

```bash
# Check if develop exists locally
if ! git show-ref --verify --quiet refs/heads/develop; then
    # Try to get from remote first
    if git ls-remote --heads origin develop 2>/dev/null | grep -q develop; then
        git fetch origin develop:develop
        echo "[FETCHED] develop branch from origin"
    else
        # Create from current branch (usually main)
        git branch develop
        echo "[CREATED] develop branch"
    fi
else
    echo "[EXISTS] develop branch"
fi
```

Create develop worktree (skip if exists):

```bash
if [ ! -d "$WORKTREE_BASE/develop" ]; then
    git worktree add "$WORKTREE_BASE/develop" develop
    echo "[CREATED] develop worktree"
else
    echo "[SKIPPED] develop worktree (already exists)"
fi
```

Push develop to remote (if gh available):

```bash
git push -u origin develop 2>/dev/null || echo "[WARN] Could not push develop to origin"
```

### Step 6: Create Phase Branches and Worktrees

For EACH detected phase, create:
1. Feature branch + worktree
2. Test branch + worktree (auto-paired)

For each phase with number N and slug SLUG:

**Feature branch:**
```bash
FEATURE_BRANCH="feature/phase-${N}-${SLUG}"
FEATURE_WORKTREE="$WORKTREE_BASE/feature/phase-${N}-${SLUG}"

# Create branch (skip if exists)
if ! git show-ref --verify --quiet "refs/heads/$FEATURE_BRANCH"; then
    git branch "$FEATURE_BRANCH" develop
    echo "[CREATED] $FEATURE_BRANCH"
else
    echo "[EXISTS] $FEATURE_BRANCH"
fi

# Create worktree (skip if exists)
if [ ! -d "$FEATURE_WORKTREE" ]; then
    git worktree add "$FEATURE_WORKTREE" "$FEATURE_BRANCH"
    echo "[CREATED] feature worktree: phase-${N}-${SLUG}"
else
    echo "[SKIPPED] feature worktree: phase-${N}-${SLUG} (already exists)"
fi

# Push to remote
git push -u origin "$FEATURE_BRANCH" 2>/dev/null || echo "[WARN] Could not push $FEATURE_BRANCH"
```

**Test branch (auto-paired):**
```bash
TEST_BRANCH="test/phase-${N}-tests"
TEST_WORKTREE="$WORKTREE_BASE/test/phase-${N}-tests"

# Create branch (skip if exists)
if ! git show-ref --verify --quiet "refs/heads/$TEST_BRANCH"; then
    git branch "$TEST_BRANCH" develop
    echo "[CREATED] $TEST_BRANCH"
else
    echo "[EXISTS] $TEST_BRANCH"
fi

# Create worktree (skip if exists)
if [ ! -d "$TEST_WORKTREE" ]; then
    git worktree add "$TEST_WORKTREE" "$TEST_BRANCH"
    echo "[CREATED] test worktree: phase-${N}-tests"
else
    echo "[SKIPPED] test worktree: phase-${N}-tests (already exists)"
fi

# Push to remote
git push -u origin "$TEST_BRANCH" 2>/dev/null || echo "[WARN] Could not push $TEST_BRANCH"
```

### Step 7: Open VS Code Windows

If `code` command is available, open VS Code windows with delays:

```bash
# Open main project (Architect/PM work)
code -n "$PROJECT_ROOT"
sleep 1

# Open develop (integration)
code -n "$WORKTREE_BASE/develop"
sleep 1

# Open feature worktrees
for each phase N with slug SLUG:
    code -n "$WORKTREE_BASE/feature/phase-${N}-${SLUG}"
    sleep 1.5

# Open test worktrees
for each phase N:
    code -n "$WORKTREE_BASE/test/phase-${N}-tests"
    sleep 1.5
```

If `code` is not available, print manual instructions:
```
VS Code not found. Open these directories manually:
  - {PROJECT_ROOT} (main - Architect/PM)
  - {WORKTREE_BASE}/develop (integration)
  - {WORKTREE_BASE}/feature/phase-0-foundation
  - {WORKTREE_BASE}/test/phase-0-tests
  ... (list all)
```

### Step 8: Print Final Instructions

```
==============================================================
  AGENTIC-ENV BOOTSTRAP COMPLETE
==============================================================

Project: {PROJECT_NAME}
Worktrees Location: {WORKTREE_BASE}

Created Structure:
  {PROJECT_ROOT}                              (main - Architect/PM)
  {WORKTREE_BASE}/
    develop/                                   (integration branch)
    feature/
      phase-0-{slug}/                          (→ feature/phase-0-{slug})
      phase-1-{slug}/                          (→ feature/phase-1-{slug})
      ...
    test/
      phase-0-tests/                           (→ test/phase-0-tests)
      phase-1-tests/                           (→ test/phase-1-tests)
      ...

Phase Summary:
  Phase 0: {name}
    Feature: feature/phase-0-{slug}
    Tests:   test/phase-0-tests

  Phase 1: {name}
    Feature: feature/phase-1-{slug}
    Tests:   test/phase-1-tests
  ...

==============================================================
  NEXT STEPS
==============================================================

1. In each FEATURE branch VS Code window, run:

   /deploy Phase N

   Where N is the phase number (0, 1, 2, etc.)

2. The workflow will automatically:
   - Developer implements tasks from docs/to-do.md
   - QA reviews code quality
   - DevOps verifies automation
   - Tester writes tests
   - PM reviews and approves PRs

3. Test branches (test/phase-N-tests) are used automatically
   by /deploy for the testing phase.

==============================================================
  AGENT ROLES
==============================================================

  main branch:       Architect + PM (planning, reviews)
  develop branch:    Integration (merges go here)
  feature/* branches: Developer + QA + DevOps
  test/* branches:    Tester

Happy coding!
```

---

## Idempotency

This command is safe to run multiple times:
- Existing branches are skipped (not overwritten)
- Existing worktrees are skipped
- Each operation reports [CREATED], [SKIPPED], or [EXISTS]

Use this to:
- Add new phases after updating to-do.md
- Verify setup is complete
- Recover after partial failures

---

## Error Reference

| Error | Cause | Solution |
|-------|-------|----------|
| "Not a git repository" | No .git folder | Run `git init` |
| "docs/to-do.md not found" | Missing file | Create the file with phase headers |
| "No phases detected" | Wrong header format | Use `## Phase N: Name` format |
| "Could not push" | No remote or auth | Set up remote or run `gh auth login` |

---

## Example

Given this `docs/to-do.md`:

```markdown
# My App To-Do

## Phase 0: Foundation
- [x] Initialize project
- [x] Setup dependencies

## Phase 1: API
- [ ] Create REST endpoints
- [ ] Add authentication

## Phase 2: Frontend
- [ ] Build UI components
- [ ] Add routing
```

Running `/start` creates:

```
my-app-worktrees/
├── develop/
├── feature/
│   ├── phase-0-foundation/
│   ├── phase-1-api/
│   └── phase-2-frontend/
└── test/
    ├── phase-0-tests/
    ├── phase-1-tests/
    └── phase-2-tests/
```

And opens 8 VS Code windows (main + develop + 3 feature + 3 test).
