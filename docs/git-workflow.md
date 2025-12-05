# Git Workflow

This document details the Gitflow workflow used in this framework for branch management and releases.

## Branch Structure

- **`main`** - Production-ready code. Protected branch.
- **`develop`** - Integration branch for features. All features merge here first.
- **`feature/*`** - Feature branches created from `develop`
- **`test/*`** - Test branches created from `develop`
- **`release/*`** - Release preparation branches created from `develop`
- **`hotfix/*`** - Emergency fixes created from `main`

## Branch Naming Conventions

- **Features**: `feature/component-description`
  - Examples: `feature/api-endpoints`, `feature/user-authentication`
- **Tests**: `test/component-description`
  - Examples: `test/api-tests`, `test/integration-tests`
- **Releases**: `release/vX.Y.Z`
  - Examples: `release/v0.1.0`, `release/v1.0.0`
- **Hotfixes**: `hotfix/description`
  - Examples: `hotfix/connection-timeout`, `hotfix/critical-security-fix`

## Workflow Steps

### Feature Development

1. **Create feature branch from develop**:
   ```bash
   git checkout develop
   git pull origin develop
   git checkout -b feature/component-description
   ```

2. **Work on feature**:
   - Make commits following conventional commits format with scopes
   - Test changes locally
   - Keep commits clean and focused

3. **Push feature branch**:
   ```bash
   git push -u origin feature/component-description
   ```

4. **Merge into develop** when complete:
   ```bash
   git checkout develop
   git pull origin develop
   git merge --no-ff feature/component-description
   git push origin develop
   ```

### Release Process

1. **Create release branch from develop**:
   ```bash
   git checkout develop
   git pull origin develop
   git checkout -b release/vX.Y.Z
   ```

2. **Prepare release**:
   - Update version numbers
   - Update CHANGELOG
   - Final testing
   - Bug fixes only (no new features)

3. **Merge release into main and develop**:
   ```bash
   # Merge to main
   git checkout main
   git pull origin main
   git merge --no-ff release/vX.Y.Z
   git tag -a vX.Y.Z -m "Release version X.Y.Z"
   git push origin main --tags

   # Merge back to develop
   git checkout develop
   git pull origin develop
   git merge --no-ff release/vX.Y.Z
   git push origin develop

   # Delete release branch
   git branch -d release/vX.Y.Z
   ```

### Hotfix Process

1. **Create hotfix branch from main**:
   ```bash
   git checkout main
   git pull origin main
   git checkout -b hotfix/description
   ```

2. **Fix the issue**:
   - Make minimal changes
   - Test thoroughly
   - Update version number (bump patch version)

3. **Merge hotfix into both main and develop**:
   ```bash
   # Merge to main
   git checkout main
   git merge --no-ff hotfix/description
   git tag -a vX.Y.Z -m "Hotfix version X.Y.Z"
   git push origin main --tags

   # Merge to develop
   git checkout develop
   git merge --no-ff hotfix/description
   git push origin develop

   # Delete hotfix branch
   git branch -d hotfix/description
   ```

## Best Practices

- **Never commit directly to `main` or `develop`**
- **Always use `--no-ff`** for merges to preserve branch history
- **Delete feature branches** after merging to keep repository clean
- **Tag all releases** on `main` with semantic versioning
- **Keep feature branches short-lived** (merge within days, not weeks)
- **Run tests** before merging any branch

---

## Branch Sync Policy

### Auto-Sync Branches

Only these branches should be automatically synced:

- ✅ **`main`** - Source of truth, production-ready code
- ✅ **`develop`** - Integration branch for all features

### Manual Pull Branches

These branches should **NEVER** be auto-synced:

- ❌ **`feature/*`** - Developers/agents pull when ready
- ❌ **`test/*`** - Testers pull when ready
- ❌ **`release/*`** - Release manager pulls when ready
- ❌ **`hotfix/*`** - Hotfix owner pulls when ready

### Why This Policy?

Feature, test, release, and hotfix branches may have:

- 🔄 **Active development sessions** with running Claude Code agents
- 💾 **Uncommitted work** in progress
- 🤖 **Running automated workflows** (e.g., `/deploy`)
- 📝 **Ongoing tasks** that would be disrupted by forced merges

Auto-merging to these branches risks:
- Merge conflicts with uncommitted changes
- Disrupting active work sessions
- Confusing developers/agents about unexpected changes
- Potential data loss

### How to Sync Feature Branches

When it's safe to pull updates from `develop`:

```bash
# Check status first
git status

# If clean, pull from develop
git pull origin develop

# Or merge develop
git merge develop
```

### Documentation/Config Updates

When updating `CLAUDE.md`, `docs/*`, or `.claude/*` configuration:

1. ✅ Commit to `main`
2. ✅ Merge to `develop`
3. ⛔ **STOP** - Don't auto-merge to feature branches
4. 📢 Notify teams that new documentation is available
5. 🔄 Teams pull updates when ready

**Example notification:**
```
📢 New documentation available in develop:
- Updated CLAUDE.md with new workflow
- Run `git pull origin develop` when ready
```
