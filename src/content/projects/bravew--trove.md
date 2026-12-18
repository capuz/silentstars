---
repo: "bravew/trove"
name: "trove"
description: "Open-source plugin marketplace for AI coding assistants — write skills once, ship to Claude Code, Cursor, OpenAI Codex, OpenCode, Gemini CLI, and AGENTS.md hosts."
readmeQualityOk: true
url: "https://github.com/bravew/trove"
homepage: "https://github.com/bravew/trove"
language: "Python"
languages: ["Python"]
languagePcts: [91]
stars: 11
forks: 2
openIssues: 1
closedIssues: 44
watchers: 0
contributors: 2
recentReleases: 8
createdAt: "2026-08-12T21:16:43Z"
lastCommitAt: "2026-12-18T05:42:36Z"
lastReleaseAt: "2026-12-01T23:39:01Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 94
undervaluedScore: 63
maintainers: ["bravew", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/1685ae40e1363893064c3446d14c6bb0bff1cf61893a48d3267b50b309b06222/bravew/trove"
---

# Trove

Open-source plugin marketplace for AI coding assistants. Author skills once in Markdown — ship them to **Claude Code**, **Cursor**, **OpenAI Codex**, **GitHub Copilot CLI**, **OpenCode**, **Google Antigravity**, **Gemini CLI**, and any tool that reads `AGENTS.md`.

**10 first-party plugins, 74 catalog skills, 8 projection surfaces.** Optional MCP connector metadata lives on the role plugins until a curated third-party entry projects as a real installable plugin.

## Install

```bash
# Claude Code
/plugin marketplace add bravew/trove
/plugin install trove-dev@trove
/plugin install trove-workflow@trove

# Cursor
cursor plugin marketplace add bravew/trove
cursor plugin install trove-dev@trove
cursor plugin install trove-workflow@trove

# GitHub Copilot CLI
copilot plugin marketplace add bravew/trove
copilot plugin install trove-dev@trove
copilot plugin install trove-workflow@trove

# Universal — clones, auto-detects supported local installers
git clone https://github.com/bravew/trove.git ~/.trove
cd ~/.trove && ./setup
```
