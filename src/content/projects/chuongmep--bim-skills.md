---
repo: "chuongmep/bim-skills"
name: "bim-skills"
description: "Turned a whole BIM team's know-how into skills for AI agents. Free and open source."
readmeQualityOk: true
url: "https://github.com/chuongmep/bim-skills"
language: "Python"
languages: ["Python"]
languagePcts: [97]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 4
createdAt: "2026-12-16T13:36:31Z"
lastCommitAt: "2026-12-16T16:46:07Z"
lastReleaseAt: "2026-12-16T16:30:14Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 39
maintainers: ["chuongmep"]
openGraphImageUrl: "https://opengraph.githubassets.com/71a4e0cd308681afcac96699838fd95195e62980d623454c3632d0e107473f8a/chuongmep/bim-skills"
---

**Give your AI agent the know-how of a whole BIM team.**<br>
Query and fix IFC, write IDS, run QA/QC and clash detection, hand over BCF and COBie, plan to ISO 19650,
from modelling to facility management, in any agent that reads [Agent Skills](https://agentskills.io).

[Install](#install) · [Update](#update) · [Plugins](#plugins) · [Docs](https://github.com/chuongmep/bim-skills/blob/HEAD/docs/installation.md) · [Roadmap](https://github.com/chuongmep/bim-skills/blob/HEAD/docs/catalog.md)

## Install

```bash
# Any agent, with Node.js: pick skills and agents from a list
npx skills add chuongmep/bim-skills
```

The [`skills` CLI](https://github.com/vercel-labs/skills) works with Claude Code, Codex,
Cursor, Gemini CLI, Copilot, OpenCode and many more. Add `--skill ifc` for one skill,
`-a claude-code` for one agent, `-g` to install for your user instead of the project,
`--list` to see the skills first.

Without Node.js, use the installer:

```bash
# macOS / Linux
curl -fsSL https://github.com/chuongmep/bim-skills/releases/latest/download/install.sh | bash
```

```powershell
# Windows
irm https://github.com/chuongmep/bim-skills/releases/latest/download/install.ps1 | iex
```
