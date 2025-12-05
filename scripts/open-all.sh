#!/usr/bin/env bash
set -euo pipefail

# ==============================================================================
# open-all.sh - Open VS Code windows for ALL worktrees
# ==============================================================================
#
# Opens VS Code windows for ALL project worktrees:
#   - Main project (Architect/PM)
#   - Develop branch (integration)
#   - All feature branches (Developers)
#   - All test branches (Testers)
#
# Automatically detects project root and worktree locations.
#
# Warning: This may open many VS Code windows simultaneously.
#
# Prerequisites:
#   - VS Code (code command available in PATH)
#   - Git worktrees already created via /start command
#
# ==============================================================================

# Detect project root (git repository root)
PROJECT_ROOT="$(git rev-parse --show-toplevel 2>/dev/null)" || {
    echo "Error: Not in a git repository"
    exit 1
}

PROJECT_NAME="$(basename "$PROJECT_ROOT")"
WORKTREE_BASE="$(dirname "$PROJECT_ROOT")/${PROJECT_NAME}-worktrees"

# Check prerequisites
if ! command -v code &> /dev/null; then
    echo "Error: VS Code (code command) not found in PATH"
    exit 1
fi

echo "Opening VS Code windows for all worktrees..."
echo "Project: $PROJECT_NAME"
echo "Main: $PROJECT_ROOT"
echo "Worktrees: $WORKTREE_BASE"
echo ""
echo "Warning: This will open multiple VS Code windows."
echo ""

opened_count=0

# Open main project
echo "  → Opening: main (Architect/PM)"
code -n "$PROJECT_ROOT"
((opened_count++))
sleep 1

# Open develop if it exists
if [ -d "$WORKTREE_BASE/develop" ]; then
    echo "  → Opening: develop (integration)"
    code -n "$WORKTREE_BASE/develop"
    ((opened_count++))
    sleep 1
fi

# Open all feature branches
if [ -d "$WORKTREE_BASE/feature" ]; then
    for worktree_path in "$WORKTREE_BASE"/feature/phase-*; do
        if [ ! -d "$worktree_path" ]; then
            continue
        fi

        branch_name=$(basename "$worktree_path")
        echo "  → Opening: feature/$branch_name"
        code -n "$worktree_path"
        ((opened_count++))
        sleep 1.5
    done
fi

# Open all test branches
if [ -d "$WORKTREE_BASE/test" ]; then
    for worktree_path in "$WORKTREE_BASE"/test/phase-*; do
        if [ ! -d "$worktree_path" ]; then
            continue
        fi

        branch_name=$(basename "$worktree_path")
        echo "  → Opening: test/$branch_name"
        code -n "$worktree_path"
        ((opened_count++))
        sleep 1.5
    done
fi

echo ""
echo "✓ Done! Opened $opened_count VS Code windows."
