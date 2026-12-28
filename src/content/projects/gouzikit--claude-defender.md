---
repo: "gouzikit/claude-defender"
name: "claude-defender"
description: "Claude / Claude Code multi-account anti-ban & isolation Agent Skill + zero-dep CLI (Fail-Closed gate, static ISP ports, Clash DNS/IPv6 shield, Docker/VM/VPS installers & HTML audit dashboard). Claude multi-account anti-ban isolation tool"
originalDescription: "Claude / Claude Code multi-account anti-ban & isolation Agent Skill + zero-dep CLI (Fail-Closed gate, static ISP ports, Clash DNS/IPv6 shield, Docker/VM/VPS installers & HTML audit dashboard). Claude多账号防封隔离工具"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/gouzikit/claude-defender"
homepage: "https://gouzikit.github.io/claude-defender/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [93]
topics: ["agent-skills", "anti-ban", "clash-verge", "claude", "claude-code", "devtools", "docker", "multi-account", "proxy", "security"]
stars: 100
forks: 13
openIssues: 3
closedIssues: 0
watchers: 9
contributors: 2
recentReleases: 6
createdAt: "2026-12-20T06:39:53Z"
lastCommitAt: "2026-12-28T13:33:13Z"
lastReleaseAt: "2026-12-27T09:44:57Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "funded", "release_machine"]
healthScore: 70
undervaluedScore: 27
maintainers: ["gouzikit", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1504059929/d71b3483-bbca-400e-9efd-fb8f177f9282"
fundingLinks: ["CUSTOM:https://afdian.com/a/gouzikit"]
discussionCount: 1
---

# Claude Defender

**Network isolation, exit verification, and workspace sandbox tool for multiple Claude Code accounts (CLI + Agent Skill)**

Claude Defender gives each Claude Code account its own exit and directory isolation. It supports Windows, macOS, Linux, Docker, and overseas VPS. The core scripts use only the Node.js standard library and have no npm dependencies. You can run them directly in a terminal, or install them as an Agent Skill so an AI can walk you through checks and configuration step by step.

---

## Quick Start

### Option 1: Install as an Agent Skill (recommended)

Supports Claude Code, Antigravity, Codex, and Cursor:

```bash
npx skills add gouzikit/claude-defender
```

Once installed, just ask the AI to run the read-only check and configuration. By default it checks first and uses `--dry-run` first. It will not change your network or browser without confirmation.
