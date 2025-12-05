#!/usr/bin/env bash
set -euo pipefail

# ==============================================================================
# open-developers.sh - Open VS Code windows for all feature branches
# ==============================================================================
#
# Opens VS Code windows for all feature phase branches (feature/phase-*).
# Automatically detects project root and worktree locations.
#
# Prerequisites:
#   - VS Code (code command available in PATH)
#   - Git worktrees already created via /start command
#
# Used by: Software-Developer-Agent, QA-Agent, DevOps-Agent
#
# ==============================================================================

# Detect project root (git repository root)
PROJECT_ROOT="$(git rev-parse --show-toplevel 2>/dev/null)" || {
    echo "Error: Not in a git repository"
    exit 1
}

PROJECT_NAME="$(basename "$PROJECT_ROOT")"
WORKTREE_BASE="$(dirname "$PROJECT_ROOT")/${PROJECT_NAME}-worktrees/feature"

# Check prerequisites
if ! command -v code &> /dev/null; then
    echo "Error: VS Code (code command) not found in PATH"
    exit 1
fi

if [ ! -d "$WORKTREE_BASE" ]; then
    echo "Error: Feature worktree directory not found at $WORKTREE_BASE"
    echo "Run /start first to create worktrees."
    exit 1
fi

echo "Opening VS Code windows for feature branches..."
echo "Project: $PROJECT_NAME"
echo "Worktrees: $WORKTREE_BASE"
echo ""

opened_count=0

# Find all feature phase directories dynamically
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
    echo "Warning: No feature worktrees found in $WORKTREE_BASE"
    echo "Run /start to create worktrees from your docs/to-do.md phases."
else
    echo ""
    echo "✓ Done! Opened $opened_count VS Code windows for development."
fi
