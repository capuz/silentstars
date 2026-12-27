---
repo: "SpecterShell/Dumplings"
name: "Dumplings"
description: "Dump remote resources and lint outdated packages"
readmeQualityOk: true
url: "https://github.com/SpecterShell/Dumplings"
homepage: "https://spectershell.github.io/Dumplings/"
language: "PowerShell"
languages: ["PowerShell"]
languagePcts: [97]
topics: ["automation", "package-manager", "powershell", "windows", "winget", "winget-pkgs"]
stars: 67
forks: 47
openIssues: 13
closedIssues: 94
watchers: 4
contributors: 40
recentReleases: 0
createdAt: "2022-05-06T16:27:10Z"
lastCommitAt: "2026-12-27T18:24:50Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 97
undervaluedScore: 58
maintainers: ["spectopo", "github-actions[bot]", "noahdressler"]
openGraphImageUrl: "https://opengraph.githubassets.com/cef9e26762ce5d510455e913076811a0519c4e366167839e2d71e5f5d5cd6dec/SpecterShell/Dumplings"
discussionCount: 5
---

# Dumplings

Dumplings checks Windows software releases and prepares updates for [winget-pkgs](https://github.com/microsoft/winget-pkgs). This repository contains the package tasks and application preset. [Core](https://github.com/SpecterShell/Dumplings.Core) runs the tasks, while [Dumplings.Plugins](https://github.com/SpecterShell/Dumplings.Plugins) supplies task providers, source readers, installer parsers, and WinGet services.

## Getting started

Use Windows, Git, and PowerShell 7.6 or later (PowerShell 7.6 LTS).

```powershell
git clone --recurse-submodules https://github.com/SpecterShell/Dumplings.git
Set-Location Dumplings
.\Core\Index.ps1 -Name Adobe.WorkfrontProof -Dry -PassThru -EnableWrite $false -EnableMessage $false -EnableSubmit $false
```

`.\Core\Host.ps1` is the primary Cordis plugin host entrypoint (supporting `-PatchPath` overlays, `-DumpConfig` composition audits, and cold `[ArgumentCompleter]` tab completion), and `.\Core\Index.ps1` boots it with the `Runner.TaskLoop` task-runner arguments. The root `Preset.yaml` also wires the five `Host.*` Cordis plugins (`Host.Environment`, `Host.Preferences`, `Host.Secrets`, `Host.Logging`, `Host.Telemetry`).
