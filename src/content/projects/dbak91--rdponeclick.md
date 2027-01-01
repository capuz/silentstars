---
repo: "dbak91/RdpOneClick"
name: "RdpOneClick"
description: "Opens trusted, unsigned .rdp files in one click by automating the Windows Remote Desktop security prompt. Install via WinGet: winget install dbak91.RdpOneClick"
readmeQualityOk: true
url: "https://github.com/dbak91/RdpOneClick"
homepage: "https://dbak91.co.uk/projects/rdponeclick.html"
language: "C#"
languages: ["C#"]
languagePcts: [100]
topics: ["csharp", "dotnet", "mstsc", "rdp", "remote-desktop", "ui-automation", "windows", "security-prompt", "winget"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-04-29T19:06:17Z"
lastCommitAt: "2027-01-01T11:42:01Z"
lastReleaseAt: "2027-01-01T11:38:36Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 86
undervaluedScore: 36
maintainers: ["dbak91"]
openGraphImageUrl: "https://opengraph.githubassets.com/289765f32b37c2db165601cc98f1f486d76f7f88e870cf22c344f867fc68089d/dbak91/RdpOneClick"
---

# RdpOneClick

Automates clicking through the Windows Remote Desktop (`.rdp`) security prompt for connections you trust, restoring the one-click / double-click-and-connect workflow introduced before Windows update KB5082063.

- **Project page:** [https://dbak91.co.uk/projects/rdponeclick.html](https://dbak91.co.uk/projects/rdponeclick.html)
- **WinGet milestone guide:** [https://dbak91.co.uk/blog/rdponeclick-on-microsoft-winget.html](https://dbak91.co.uk/blog/rdponeclick-on-microsoft-winget.html)

---

## Install via Windows Package Manager (WinGet)

`RdpOneClick` is available directly through Microsoft's Windows Package Manager community catalogue (`dbak91.RdpOneClick`):

```powershell
winget install dbak91.RdpOneClick
```

*(Or by moniker: `winget install rdponeclick`)*

### Launching RdpOneClick (v7.2.0+)

With the v7.2.0 per-user Windows Installer (`RdpOneClickSetup.msi`, no administrator prompt required), installing RdpOneClick automatically sets up:
