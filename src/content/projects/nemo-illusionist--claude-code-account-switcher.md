---
repo: "Nemo-Illusionist/claude-code-account-switcher"
name: "claude-code-account-switcher"
description: "Bind Claude Code accounts to directories — the right account activates on cd. Rust CLI + shell, macOS/Linux/Windows."
readmeQualityOk: true
url: "https://github.com/Nemo-Illusionist/claude-code-account-switcher"
language: "Rust"
languages: ["Rust", "Shell"]
languagePcts: [68, 23]
topics: ["account-switcher", "ai-tools", "anthropic", "claude", "claude-code", "cli", "developer-tools", "macos", "rust", "zsh"]
stars: 39
forks: 9
openIssues: 14
closedIssues: 17
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-02-13T10:59:56Z"
lastCommitAt: "2026-12-12T18:50:41Z"
lastReleaseAt: "2026-05-07T06:26:05Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 84
undervaluedScore: 46
maintainers: ["Nemo-Illusionist", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/07da3962eca4bbe387668b2b41d4726b02f8b436737fbf68ee2e4f488667cddd/Nemo-Illusionist/claude-code-account-switcher"
---

# Claude Code Account Switcher

[Русская версия](https://github.com/Nemo-Illusionist/claude-code-account-switcher/blob/HEAD/README.ru.md)

Bind different Claude Code accounts to different directories.
On `cd`, the correct account is activated automatically.

Two distributions:

- **Rust CLI** (`claude-acc`) — cross-platform: macOS, Linux, Windows; zsh, bash, PowerShell. **Recommended.**
- **Shell script** (`claude-switch.sh`) — zsh-only, macOS-focused. Single file, no binary, no compilation.

Both share the same on-disk format (`~/.claude-switch/`) so you can switch between them freely.

## Directory-bound accounts, not a global switch

You don't switch accounts — you `cd`. `CLAUDE_CONFIG_DIR` is resolved per shell from the current directory, so work dirs use the work account and personal dirs use yours, in parallel terminals at the same time. There is no global "currently active account" to forget to switch back to.

## Install

### Rust CLI (recommended)

Download from [GitHub Releases](https://github.com/Nemo-Illusionist/claude-code-account-switcher/releases), then run:

```bash
claude-acc install
```
