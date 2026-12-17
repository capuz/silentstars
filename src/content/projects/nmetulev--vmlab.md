---
repo: "nmetulev/vmlab"
name: "vmlab"
description: "Throwaway Windows VMs on your PC: create, script, and delete in seconds. CLI + MCP server."
readmeQualityOk: true
url: "https://github.com/nmetulev/vmlab"
language: "C#"
languages: ["C#"]
languagePcts: [85]
stars: 50
forks: 0
openIssues: 4
closedIssues: 38
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-04T17:51:32Z"
lastCommitAt: "2026-12-17T04:16:27Z"
lastReleaseAt: "2026-12-16T01:25:55Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 97
undervaluedScore: 41
maintainers: ["nmetulev"]
openGraphImageUrl: "https://opengraph.githubassets.com/60ed823669e818c4269a72c0307a169fbdc1de247bfd062573b13637dcf4c59b/nmetulev/vmlab"
---

# vmlab

Throwaway Windows VMs on Hyper-V, ready in seconds from standby or under a minute cold, for scripts, tests, and AI agents.
Think of it as Windows Sandbox, except you can run several VMs at once, script them, or hand them to an AI agent.

https://github.com/user-attachments/assets/1232d5a7-86bd-4c6d-87e5-c149ed710501

## Get started

Requires Windows 10 or 11 Pro, Enterprise, or Education (x64 or Arm64) with Hyper-V.

1. **Install vmlab** (~3 seconds, one UAC prompt):
   - **MSIX installer (instant `PATH`, signed releases):** Download [vmlab-x64.msix](https://github.com/nmetulev/vmlab/releases/latest/download/vmlab-x64.msix) (most PCs) or [vmlab-arm64.msix](https://github.com/nmetulev/vmlab/releases/latest/download/vmlab-arm64.msix) (Arm PCs), double-click to install (adds `vmlab` to `PATH` in open terminals), then run `vmlab setup` (or open **vmlab** from the Start Menu) to start the service.
