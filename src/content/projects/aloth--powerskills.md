---
repo: "aloth/PowerSkills"
name: "PowerSkills"
description: "Windows PowerShell toolkit for AI agents: Microsoft 365 (mail, calendar, Teams, SharePoint, OneDrive) via Work IQ + Microsoft Graph, Outlook COM, Edge browser (CDP), desktop, and system control - all returning structured JSON."
readmeQualityOk: true
url: "https://github.com/aloth/PowerSkills"
homepage: "https://aloth.github.io/PowerSkills/"
language: "PowerShell"
languages: ["PowerShell"]
languagePcts: [100]
topics: ["agent-skills", "ai-agent", "ai-tools", "automation", "browser-automation", "cli", "com-automation", "desktop-automation", "devtools-protocol", "edge-browser"]
stars: 54
forks: 12
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-03-06T17:27:45Z"
lastCommitAt: "2026-12-01T11:58:28Z"
lastReleaseAt: "2026-12-01T11:35:15Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 63
undervaluedScore: 22
maintainers: ["aloth"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1174652190/71915dec-b482-47d5-a60a-9b4486902fac"
fundingLinks: ["GITHUB:https://github.com/aloth"]
discussionCount: 0
---

# <img src="https://raw.githubusercontent.com/aloth/PowerSkills/HEAD/docs/assets/logo.svg" alt="" width="34" align="absmiddle"> PowerSkills

Windows capabilities for AI agents - Outlook, Edge browser, desktop automation, and shell commands as structured JSON skills. **[Project website](https://aloth.github.io/PowerSkills/)**

> **If PowerSkills saves you time, please star the repository** so other people building agents on Windows find it. To reference it in a paper, see [Citation](#citation).

## Installation

```
git clone https://github.com/aloth/PowerSkills
```

Each skill has a `SKILL.md` for self-discovery. No dependencies required.

### For AI agents (via AgentSkills)

```bash
npx skills add aloth/PowerSkills
```

## Quick Start

```powershell
# List available skills
.\powerskills.ps1 list

# Get skill help
.\powerskills.ps1 outlook help

# Run actions
.\powerskills.ps1 outlook inbox --limit 10
.\powerskills.ps1 browser tabs
.\powerskills.ps1 desktop screenshot --out-file screen.png
.\powerskills.ps1 system exec --command "whoami"
.\powerskills.ps1 workiq check
.\powerskills.ps1 workiq ask --question "What's on my calendar tomorrow?"
```
