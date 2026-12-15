---
repo: "Softhe/Store-LTSC"
name: "Store-LTSC"
description: "One-line installer for the Microsoft Store (+ winget) on Windows 10/11 LTSC / IoT, downloaded straight from Microsoft"
readmeQualityOk: true
url: "https://github.com/Softhe/Store-LTSC"
language: "PowerShell"
languages: ["PowerShell"]
languagePcts: [99]
topics: ["iot-enterprise", "microsoft-store", "powershell", "windows-10", "windows-11", "windows-ltsc", "winget", "ltsc-2021", "ltsc-2024"]
stars: 14
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 3
createdAt: "2026-10-17T17:38:49Z"
lastCommitAt: "2026-12-15T15:09:50Z"
lastReleaseAt: "2026-12-15T15:11:02Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 87
undervaluedScore: 40
maintainers: ["Softhe"]
openGraphImageUrl: "https://opengraph.githubassets.com/db587f3e255585c391c9082ecea8ca4fb1e9c4531b81ca3d679a0a8004fc3e43/Softhe/Store-LTSC"
---

# Store-LTSC

**Microsoft Store and winget for Windows 10 and 11 LTSC and IoT Enterprise, with one command.**

[Install](#install) · [Verified systems](#verified-systems) · [Options](#options) · [Offline installation](#offline-installation) · [Troubleshooting](#logs-and-troubleshooting) · [Changelog](https://github.com/Softhe/Store-LTSC/blob/HEAD/CHANGELOG.md)

LTSC and IoT Enterprise editions of Windows ship without Microsoft Store. Store-LTSC downloads the Store, its companion apps and winget straight from Microsoft, checks every file, and installs them for you and for every new user on the PC.

## Install

Open **Windows PowerShell** using **Run as administrator**, then run

```powershell
irm https://raw.githubusercontent.com/Softhe/Store-LTSC/main/install.ps1 | iex
```

When it finishes, open **Microsoft Store** from the Start menu. If the Store doesn't start, restart Windows and try again.

> **Note**
>
> Installation requires an administrator window. A normal launch stops with exit code 1 and instructions. Download-only and limited diagnostics work without administrator rights.
