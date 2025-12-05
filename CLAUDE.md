# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Agentic-Env Framework

This project uses the **agentic-env** multi-agent development framework. See `docs/agentic-env-setup.md` for complete setup instructions.

**Quick Start:**
1. Create `docs/to-do.md` with `## Phase N: Name` headers
2. Run `/start` to create worktrees and branches
3. Run `/deploy Phase N` in each feature window

## Development Commands

```bash
# Open VS Code windows for development
./scripts/open-developers.sh   # Feature branches
./scripts/open-testers.sh      # Test branches
./scripts/open-all.sh          # All worktrees
```

## Code Organization

```
scripts/           # Automation and helper scripts
src/               # Source code
tests/             # Test suite (mirrors src/ structure)
docs/              # Documentation
  to-do.md         # Project roadmap with phases
.claude/           # Claude Code configuration
  commands/        # Slash commands (/start, /deploy, etc.)
  agents/          # Agent persona files
```

## Development Constraints

### Shell Scripts
- Use POSIX/Bash with `set -euo pipefail` at the top
- Shebang: `#!/usr/bin/env bash`
- Naming: lowercase-kebab filenames (e.g., `setup.sh`)
- Document prerequisites at the top of each script

### Configuration
- Secrets → `.env` (git-ignored)
- Template → `.env.example` (committed with placeholders)
- Config format: YAML/JSON with lowercase-hyphen keys
- No hardcoded user paths; use environment variables

### Coding Style
- Use formatters and linters per language
- Run formatters before committing
- Follow `.editorconfig` settings

## Git Workflow

This project follows the **Gitflow workflow**.

### Branch Structure

- **`main`** - Production-ready code (protected)
- **`develop`** - Integration branch for features
- **`feature/*`** - Feature branches from develop
- **`test/*`** - Test branches from develop
- **`release/*`** - Release prep from develop
- **`hotfix/*`** - Emergency fixes from main

### Branch Naming

- **Features**: `feature/phase-N-description`
- **Tests**: `test/phase-N-tests`
- **Releases**: `release/vX.Y.Z`
- **Hotfixes**: `hotfix/description`

### Best Practices

- Never commit directly to `main` or `develop`
- Always use `--no-ff` for merges to preserve history
- Delete feature branches after merging
- Tag all releases on `main` with semantic versioning

**IMPORTANT - Branch Sync Policy:** Only auto-sync to `main` and `develop`. Feature branches should **never** be auto-merged.

## Commit & PR Guidelines

### Commits

Follow [Conventional Commits](https://www.conventionalcommits.org) with **mandatory scopes**:

```
feat(scope): description
fix(scope): description
docs(scope): description
```

**Available types**: feat, fix, docs, chore, test, refactor, perf, style, build, ci

**Define scopes for your project** (examples):
- `api` - API endpoints
- `ui` - User interface
- `core` - Core functionality
- `scripts` - Shell scripts
- `docs` - Documentation
- `tests` - Test suite
- `config` - Configuration files

**IMPORTANT**:
- **NEVER include Claude Code or AI tools as contributors**
- **NEVER add "Co-Authored-By: Claude" or similar tags**
- **NEVER include "Generated with Claude Code" in commit messages**

### Pull Requests

- Include a brief summary
- Link related issues
- Provide verification steps
- Keep changes focused

## Code Quality Requirements

### Shell Scripts
- Pass `shellcheck` with 0 warnings
- Follow bash strict mode: `set -euo pipefail`
- Include error handling and validation
- Document functions and complex logic

### Configuration Files
- Validate YAML/JSON syntax before committing
- Use `yamllint` for YAML files
- Use `jq` to validate JSON files

### Python Scripts
- Pass `pylint` with score ≥ 8.0
- Follow PEP 8 style guidelines
- Include type hints where appropriate

### Pre-commit Checklist
- [ ] All linters pass with 0 warnings
- [ ] Tests pass locally
- [ ] Code follows project conventions
- [ ] Documentation updated if needed
- [ ] Commit message follows Conventional Commits with scope

## Testing Strategy

### Test Categories

- **Unit tests**: Individual component behavior
- **Integration tests**: Component interactions
- **End-to-end tests**: Complete workflows

### Testing Guidelines

- **Test naming**: Use behavior-focused names
- **Test layout**: Mirror source structure under `tests/`
- **Cleanup**: Ensure tests clean up resources
- **CI compatibility**: Tests should work in CI

## CLI Tooling

- **Use `gh` CLI** for GitHub operations
  - Create issues: `gh issue create`
  - Open pull requests: `gh pr create`
  - Check PR status: `gh pr status`

## Worktree Strategy

This project uses **git worktrees** for parallel development. Run `/start` to create the worktree structure:

```
project/                                (main - Architect/PM)
project-worktrees/
├── develop/                            (integration)
├── feature/                            (feature subdirectory)
│   ├── phase-1-core/                   (Developer, QA, DevOps)
│   ├── phase-2-features/               (Developer, QA, DevOps)
│   └── phase-3-polish/                 (Developer, QA, DevOps)
└── test/                               (test subdirectory)
    ├── phase-1-tests/                  (Tester)
    ├── phase-2-tests/                  (Tester)
    └── phase-3-tests/                  (Tester)
```

**Benefits:**
- No branch switching - continuous work in dedicated worktree
- No stashing - each worktree maintains its own state
- No conflicts - parallel work isolated across worktrees
- True parallel development - agents work simultaneously

## Multi-Agent Development Workflow

This project uses specialized agent roles:

| Agent | Command | Role |
|-------|---------|------|
| Systems-Architect | `/agent-architect` | Architecture, roadmap, ADRs |
| Project-Manager | `/agent-pm` | PR reviews, quality control |
| Software-Developer | `/agent-dev` | Feature implementation |
| AX-Designer | `/agent-ax` | UI/UX design, frontend/API |
| Software-Tester | `/agent-tester` | Test writing, bug finding |
| QA-Agent | `/agent-qa` | Code quality, documentation |
| DevOps-Agent | `/agent-devops` | CI/CD, automation |

**Workflow:**
```
Architect → Developer → QA → DevOps → Feature PR → PM → Merge
                                          ↓
                                    Tester → Test PR → PM → Merge
```

**Example workflow:**
1. `/agent-architect` - Plan system architecture
2. `/agent-dev` - Implement features
3. `/agent-qa` - Review code quality
4. `/agent-tester` - Write tests
5. `/agent-devops` - Verify CI/CD
6. `/agent-pm` - Review and approve PR

**See `.claude/agents/*.md` for each agent's complete persona.**

## Security Considerations

- Never commit secrets to version control
- Use `.env` for all sensitive configuration
- Review `.gitignore` before adding new file types
- Validate all user input in scripts
- Follow principle of least privilege
