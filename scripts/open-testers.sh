#!/usr/bin/env bash
set -euo pipefail

# ==============================================================================
# open-testers.sh - Open VS Code windows for all test branches
# ==============================================================================
#
# Opens VS Code windows for all test phase branches (test/phase-*-tests).
# Automatically detects project root and worktree locations.
#
# Prerequisites:
#   - VS Code (code command available in PATH)
#   - Git worktrees already created via /start command
#
# Used by: Software-Tester-Agent
#
# ==============================================================================

# Detect project root (git repository root)
PROJECT_ROOT="$(git rev-parse --show-toplevel 2>/dev/null)" || {
    echo "Error: Not in a git repository"
    exit 1
}

PROJECT_NAME="$(basename "$PROJECT_ROOT")"
WORKTREE_BASE="$(dirname "$PROJECT_ROOT")/${PROJECT_NAME}-worktrees/test"

# Check prerequisites
if ! command -v code &> /dev/null; then
    echo "Error: VS Code (code command) not found in PATH"
    exit 1
fi

if [ ! -d "$WORKTREE_BASE" ]; then
    echo "Error: Test worktree directory not found at $WORKTREE_BASE"
    echo "Run /start first to create worktrees."
    exit 1
fi

echo "Opening VS Code windows for test branches..."
echo "Project: $PROJECT_NAME"
echo "Worktrees: $WORKTREE_BASE"
echo ""

opened_count=0

# Find all test phase directories dynamically
for worktree_path in "$WORKTREE_BASE"/phase-*; do
    if [ ! -d "$worktree_path" ]; then
        continue
    fi

    branch_name=$(basename "$worktree_path")
    echo "  → Opening: $branch_name"
    code -n "$worktree_path"

    ((opened_count++))

    # Small delay to avoid overwhelming the system
    sleep 1.5
done

if [ $opened_count -eq 0 ]; then
    echo "Warning: No test worktrees found in $WORKTREE_BASE"
    echo "Run /start to create worktrees from your docs/to-do.md phases."
else
    echo ""
    echo "✓ Done! Opened $opened_count VS Code windows for testing."
fi
