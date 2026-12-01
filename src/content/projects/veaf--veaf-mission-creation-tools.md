---
repo: "VEAF/VEAF-Mission-Creation-Tools"
name: "VEAF-Mission-Creation-Tools"
description: "All scripts, libraries and documentation needed to build a dynamic mission in DCS using the VEAF scripts"
readmeQualityOk: true
url: "https://github.com/VEAF/VEAF-Mission-Creation-Tools"
language: "Python"
languages: ["Python", "Lua"]
languagePcts: [49, 48]
stars: 25
forks: 6
openIssues: 16
closedIssues: 232
watchers: 2
contributors: 9
recentReleases: 0
createdAt: "2019-11-22T16:10:29Z"
lastCommitAt: "2026-12-01T09:02:28Z"
lastReleaseAt: "2025-03-29T13:46:51Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 98
undervaluedScore: 63
maintainers: ["davidp57"]
openGraphImageUrl: "https://opengraph.githubassets.com/1214dba3749510b3f8e8a42c0a09ce500064b6ea0e5d73b0369a3ae38c34853c/VEAF/VEAF-Mission-Creation-Tools"
---

# <a id="en"></a>[![VEAF-logo]][VEAF website] Mission Creation Tools

> 🇫🇷 [Lire ce document en français](#fr)

![Badge-Wakatime]

Complete toolkit for creating dynamic [DCS World][DCS] missions using VEAF Lua scripts and automation tools.

**License:** [MIT](https://github.com/VEAF/VEAF-Mission-Creation-Tools/blob/HEAD/LICENSE.md) | **Version:** see [CHANGELOG.md](https://github.com/VEAF/VEAF-Mission-Creation-Tools/blob/HEAD/CHANGELOG.md)

---

## With an AI assistant

Claude Desktop, Claude Code, Codex, Antigravity, Gemini CLI, OpenCode or Cherry Studio can build and edit VEAF missions for you.
To install the tools and connect the assistant, run in PowerShell — or let Codex, OpenCode, Antigravity or Claude Code run it; Claude Desktop in chat mode cannot:

```powershell
New-Item -ItemType Directory -Force "$env:USERPROFILE\VEAF\tools" | Out-Null
Set-Location "$env:USERPROFILE\VEAF\tools"
Invoke-WebRequest https://github.com/VEAF/VEAF-Mission-Creation-Tools/releases/download/published-latest/veaf-tools-updater.exe -OutFile veaf-tools-updater.exe -UseBasicParsing
.\veaf-tools-updater.exe
.\veaf-tools.exe ai-setup
```
