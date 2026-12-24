---
repo: "suho-han/one-click-ai-tools"
name: "one-click-ai-tools"
description: "One binary that organizes your AI coding CLIs — update them all, watch every quota plan, schedule the maintenance."
readmeQualityOk: true
url: "https://github.com/suho-han/one-click-ai-tools"
homepage: "https://suho-han.github.io/one-click-ai-tools/"
language: "Go"
languages: ["Go", "Swift"]
languagePcts: [78, 20]
topics: ["ai", "claude-code", "cli", "codex", "cross-platform", "cursor", "developer-tools", "gemini-cli", "github-copilot", "go"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 6
createdAt: "2026-04-20T09:51:09Z"
lastCommitAt: "2026-12-24T12:35:02Z"
lastReleaseAt: "2026-10-19T04:57:47Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 85
undervaluedScore: 68
maintainers: ["suho-han", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1215834820/b45ae300-2bc2-4939-b418-113149bb9385"
fundingLinks: ["GITHUB:https://github.com/suho-han"]
---

[한국어](https://github.com/suho-han/one-click-ai-tools/blob/HEAD/docs/README.ko.md)

Use oct on macOS, Linux, or Windows to update AI coding CLIs like Claude Code, Codex, and Copilot together. Check remaining quota by account, schedule updates, and set usage alerts.

## Install with a script

The script installs oct in `~/.local/bin` and updates your shell’s PATH if needed.

```bash
curl -fsSL https://raw.githubusercontent.com/suho-han/one-click-ai-tools/main/scripts/install.sh | sh
```

## Quick start

```bash
oct config                            # Choose tools and accounts
oct usage                             # Check usage by account
oct agent-update --dry-run --explain  # Preview the update plan
oct agent-update                      # Run updates
```

For a live view, run `oct monitor` in your terminal or `oct menubar` on macOS.
