# Agentic-Env Setup Guide

This guide explains how to use the **agentic-env** framework to bootstrap any project with a multi-agent development workflow.

## What is Agentic-Env?

Agentic-env is a portable multi-agent development framework that provides:

- **7 specialized AI agents** with distinct roles (Architect, PM, Developer, Tester, QA, DevOps, AX Designer)
- **Parallel development** using git worktrees
- **Automated workflows** for development, testing, and PR management
- **Quality gates** with strict standards enforcement

## Quick Start

### Step 1: Copy Framework to Your Project

Clone or copy the agentic-env files into your project:

```bash
# Option A: Copy .claude/ directory
cp -r /path/to/agentic-env/.claude /path/to/your-project/

# Option B: Copy specific files
cp -r /path/to/agentic-env/.claude/commands /path/to/your-project/.claude/
cp -r /path/to/agentic-env/.claude/agents /path/to/your-project/.claude/
cp -r /path/to/agentic-env/scripts/open-*.sh /path/to/your-project/scripts/
```

### Step 2: Create Your To-Do File

Create `docs/to-do.md` with your project phases:

```markdown
# My Project To-Do

## Phase 0: Foundation
- [x] Initialize git repository
- [x] Set up project structure

## Phase 1: Core Features
- [ ] Implement main functionality
- [ ] Add configuration system

## Phase 2: API Integration
- [ ] Connect to external APIs
- [ ] Add authentication

## Phase 3: User Interface
- [ ] Build dashboard
- [ ] Add settings page
```

**Important:** Phase headers must follow the format: `## Phase N: Name`

### Step 3: Run the /start Command

In Claude Code, run:

```
/start
```

This will:
1. Parse phases from your `docs/to-do.md`
2. Create git worktrees for each phase
3. Create corresponding GitHub branches
4. Open VS Code windows for each worktree
5. Print instructions for running workflows

### Step 4: Run the Workflow

In each VS Code feature branch window, run:

```
/deploy Phase N
```

Where N is the phase number (1, 2, 3, etc.).

## Directory Structure After /start

```
your-project/                        (main - Architect/PM)
your-project-worktrees/
├── develop/                         (integration branch)
├── feature/
│   ├── phase-0-foundation/
│   ├── phase-1-core-features/
│   ├── phase-2-api-integration/
│   └── phase-3-user-interface/
└── test/
    ├── phase-0-tests/
    ├── phase-1-tests/
    ├── phase-2-tests/
    └── phase-3-tests/
```

## Agent Roles

| Agent | Command | Role |
|-------|---------|------|
| Systems-Architect | `/agent-architect` | Architecture planning, roadmap, ADRs |
| Project-Manager | `/agent-pm` | PR reviews, quality control |
| Software-Developer | `/agent-dev` | Feature implementation |
| Software-Tester | `/agent-tester` | Test writing, bug finding |
| QA-Agent | `/agent-qa` | Code quality, documentation review |
| DevOps-Agent | `/agent-devops` | CI/CD, automation |
| AX-Designer | `/agent-ax` | UI/UX design, frontend/API |

## Workflow Overview

```
Architect → Developer → QA → DevOps → Feature PR → PM → Merge
                                          ↓
                                    Tester → Test PR → PM → Merge
```

1. **Architect** plans the system and creates the to-do list
2. **Developer** implements features in feature branches
3. **QA** reviews code quality and documentation
4. **DevOps** verifies CI/CD integration
5. **PM** reviews and approves/rejects the PR
6. **Tester** writes tests in test branches
7. **PM** reviews and merges test PR

## Helper Scripts

After running `/start`, use these scripts:

```bash
# Open all feature branch windows (for developers)
./scripts/open-developers.sh

# Open all test branch windows (for testers)
./scripts/open-testers.sh

# Open ALL worktrees (main + develop + all feature + all test)
./scripts/open-all.sh
```

## Customization

### Adding Project-Specific Scopes

Edit your `CLAUDE.md` to add commit scopes relevant to your project:

```markdown
**Available scopes:**
- `api` - API endpoints
- `ui` - User interface
- `db` - Database
- `auth` - Authentication
- `tests` - Test suite
```

### Adjusting Agent Personas

Agent personas are in `.claude/agents/`. You can customize them for project-specific guidance while keeping the universal workflow structure.

## Troubleshooting

### "docs/to-do.md not found"

Create the file with phase headers:
```markdown
## Phase 0: Foundation
- [x] Setup complete

## Phase 1: Core
- [ ] Tasks here
```

### "No phases detected"

Ensure your phase headers follow the exact format:
```
## Phase N: Name
```

### Worktrees already exist

The `/start` command is idempotent. It will skip existing worktrees and report `[SKIPPED]`.

### VS Code not opening

Install VS Code and ensure `code` is in your PATH:
```bash
which code
```

## Best Practices

1. **Keep phases focused** - Each phase should have a clear scope
2. **Update to-do.md regularly** - Mark tasks complete as you go
3. **Use the workflow** - Let the agents handle quality gates
4. **Commit often** - Small, focused commits are easier to review
5. **Follow Conventional Commits** - Use `feat(scope):`, `fix(scope):`, etc.

## Re-running /start

You can safely re-run `/start` at any time to:
- Add new phases (update to-do.md first)
- Verify setup is complete
- Recover from partial failures

Existing branches and worktrees are preserved.
