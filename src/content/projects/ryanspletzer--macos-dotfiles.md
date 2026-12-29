---
repo: "ryanspletzer/macos-dotfiles"
name: "macos-dotfiles"
description: "macOS dotfiles"
readmeQualityOk: true
url: "https://github.com/ryanspletzer/macos-dotfiles"
language: "Python"
languages: ["Python"]
languagePcts: [46]
topics: ["ai-agents", "bash", "dotfiles", "fish", "macos", "neovim", "powershell", "tmux", "zsh"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2023-05-01T01:20:04Z"
lastCommitAt: "2026-12-29T17:36:32Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 80
maintainers: ["ryanspletzer"]
openGraphImageUrl: "https://opengraph.githubassets.com/74050528c8796197426981fd7ba9bb32cd4438658084f0adb744120e1b32447a/ryanspletzer/macos-dotfiles"
---

# macos-dotfiles

Source-controlled home folder (`~`) for macOS.
The repository root is the home directory itself, so there is no separate checkout location.

## Gitignore strategy

`.gitignore` ignores everything (`/*`) and then selectively un-ignores the files and directories to track,
re-ignoring machine-specific contents where needed:

```text
/*                    # Ignore everything by default
!/.bashrc             # Un-ignore a specific file
!/.config             # Un-ignore a directory
/.config/*            # Re-ignore its contents
!/.config/fish        # Un-ignore a subdirectory
```

To track a new file, add an un-ignore line to `.gitignore` in the matching position.

## What is tracked

- Shell configuration for bash, zsh, fish, and PowerShell, kept in sync by hand.
- Git, tmux, editor, and terminal configuration under `.config/` and the home folder root.
- Agent CLI wiring (Claude Code, Codex, Cursor, Copilot, Antigravity) in `.claude/`, `.codex/`, `.cursor/`,
  `.copilot/`, and `.gemini/`.
- Shared agent instructions, enforcement hooks, and skills in `.agents/`.
- Verification checks in `.checks/`, run through the `Makefile`.
