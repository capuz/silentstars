---
repo: "lu-cent/WorkshopDL-PS"
name: "WorkshopDL-PS"
description: "Batch downloader GUI for Steam Workshop mods (PowerShell + WinForms · SteamCMD · zero dependencies) / Batch downloader GUI for Steam Workshop Mods"
originalDescription: "Batch downloader GUI for Steam Workshop mods (PowerShell + WinForms · SteamCMD · zero dependencies) / 带图形界面的 Steam 创意工坊 Mod 批量下载器"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/lu-cent/WorkshopDL-PS"
homepage: "https://github.com/lu-cent/WorkshopDL-PS/releases"
language: "PowerShell"
languages: ["PowerShell"]
languagePcts: [100]
topics: ["steamcmd", "mod-downloader", "powershell", "rimworld", "steam", "steam-workshop-downloader-github", "workshop-downloader", "game-mods", "modding", "windows"]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-09-25T18:08:46Z"
lastCommitAt: "2026-12-22T10:39:14Z"
lastReleaseAt: "2026-12-22T10:40:02Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 64
undervaluedScore: 33
maintainers: ["lu-cent"]
openGraphImageUrl: "https://opengraph.githubassets.com/d0b95e049ce1baa1cece2c072bedd768078585b197d9fc48dd3e666eed9ad55b/lu-cent/WorkshopDL-PS"
discussionCount: 0
---

# WorkshopDL-PS

A batch downloader for Steam Workshop mods with a graphical interface, based on SteamCMD, with zero dependencies.

## Download

Go to the [Releases](https://github.com/lu-cent/WorkshopDL-PS/releases) page to download the latest `WorkshopDL-PS.exe`. Double-click it to run (no need to install PowerShell modules).

## Features

- Pure PowerShell + WinForms, included with Windows, with no runtime environment to install
- Graphical interface: paste Mod IDs to batch download them
- Automatically recognizes Workshop links, commas, spaces, line breaks, and other formats
- Supports batch importing Mod IDs from SteamCMD script files
- Automatic deduplication
- Supports switching between multiple games, with separately saved configurations
- Automatically copies downloaded mods to the game's Mods directory
- Stop on failure or skip failures and continue, selectable as two modes
- Stop button: interrupts the current SteamCMD at any time and cleans up child processes
- Retries by failure reason (Timeout resumes from cache for a fast retry; No subscription / rate limiting does not spin idly)
- Anti-hang: waits for password prompts, long periods without progress, or timeouts,…
