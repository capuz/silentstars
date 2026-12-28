---
repo: "monkilabs/opencastle"
name: "opencastle"
description: "What your team's AI learns stays with the team: shared memory, instructions, skills and MCP policy for Claude Code, Copilot, Cursor, Codex and more, reviewed like code."
readmeQualityOk: true
url: "https://github.com/monkilabs/opencastle"
homepage: "https://www.opencastle.dev/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [78]
topics: ["ai-agents", "ai-coding-assistant", "agent-skills", "agents-md", "claude-code", "cli", "codex", "cursor", "developer-experience", "github-copilot"]
stars: 84
forks: 16
openIssues: 0
closedIssues: 3
watchers: 2
contributors: 4
recentReleases: 0
createdAt: "2026-02-26T06:28:10Z"
lastCommitAt: "2026-12-28T13:54:44Z"
lastReleaseAt: "2026-03-02T23:05:20Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 98
undervaluedScore: 46
maintainers: ["etylsarin", "dependabot[bot]", "claude"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1167299084/f9dd2b5b-394c-4e6b-98ec-563b687e1221"
fundingLinks: ["KO_FI:https://ko-fi.com/A0A61V4992"]
discussionCount: 1
---

# OpenCastle

**English** · [Español](https://github.com/monkilabs/opencastle/blob/HEAD/i18n/README.es.md) · [Português (Brasil)](https://github.com/monkilabs/opencastle/blob/HEAD/i18n/README.pt-BR.md) · [Français](https://github.com/monkilabs/opencastle/blob/HEAD/i18n/README.fr.md) · [Deutsch](https://github.com/monkilabs/opencastle/blob/HEAD/i18n/README.de.md) · [简体中文](https://github.com/monkilabs/opencastle/blob/HEAD/i18n/README.zh-CN.md)

Your AI assistant remembers the build that needs a flag and the staging API that rate-limits, but only on your machine. OpenCastle turns what it learned into files in your repository. You review them in a pull request like code, and every teammate's assistant reads them before its next task.

It works with **Claude Code, GitHub Copilot, Cursor, Windsurf, Codex, OpenCode and Antigravity**, also side by side in one team. There is no server and no account.

## Quick start

You need Node.js 22.5 or newer and a Git repository.

```bash
npx opencastle init --dry-run   # shows every place it writes to, and writes nothing
npx opencastle init             # shows the same, asks once, and writes them
```
