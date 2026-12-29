---
repo: "Apartman36/skydesk"
name: "skydesk"
description: "Control interactive Windows desktops from Linux/macOS over OpenSSH (Session 0 bypass) or locally with 1.25K-token MCP built for 4B-35B local VLMs and coding agents"
readmeQualityOk: true
url: "https://github.com/Apartman36/skydesk"
homepage: "https://apartman36.github.io/sarychev-web/en/work/skydesk/"
language: "Python"
languages: ["Python", "C#"]
languagePcts: [68, 32]
topics: ["claude-code", "computer-use", "csharp", "mcp", "mcp-server", "ssh", "ui-automation", "windows-automation", "ai-agent", "automation"]
stars: 5
forks: 4
openIssues: 0
closedIssues: 3
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-12-21T09:08:55Z"
lastCommitAt: "2026-12-29T11:31:52Z"
lastReleaseAt: "2026-12-23T15:40:07Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 82
maintainers: ["Apartman36", "wesup", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1505392753/d0bc9d25-8f72-4c69-ae45-5f7c2835ec34"
discussionCount: 0
---

Give any coding agent or local VLM fast Windows eyes and hands locally or over OpenSSH in <b>222 KB</b> with zero pip dependencies and a Fluent 2 tray kill-switch.

## Quick Start

Requires Python 3.11+ (`0` third-party pip dependencies). `--auto-init` builds and starts the `222 KB` native Windows listener and Fluent 2 Tray GUI on first call (pass `--no-tray` for headless mode). The unified `default` profile (`7` lean tools, `~1,249` tok) works out of the box for both cloud models and 4B-35B local VLMs.

**1. Let your agent set it up** (`npx skills add Apartman36/skydesk` or paste into Claude Code / Codex / Cursor / Antigravity):

```text
Read https://raw.githubusercontent.com/Apartman36/skydesk/main/SKILL.md and set up SkyDesk locally, then verify with a screenshot.
```

**2. One-line CLI setup (Claude Code & Codex CLI `0.180.0+`):**

```powershell
claude mcp add --scope user skydesk -- uvx --from skydesk skydesk-mcp --local --auto-init
codex mcp add skydesk -- uvx --from skydesk skydesk-mcp --local --auto-init
```

**Cursor** (`~/.cursor/mcp.json`), **Antigravity** (`~/.gemini/config/mcp_config.json`), & **LM Studio** (`~/.lmstudio/mcp.json`):
