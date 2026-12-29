---
repo: "DiamTek/Java-Version-Manager-Windows"
name: "Java-Version-Manager-Windows"
description: "A lightweight, native Java Version Manager and superior SDKMAN! alternative for Windows. Easily install, manage, and switch between multiple JDKs and the entire JVM Ecosystem (Maven, Gradle, Kotlin) directly from your CMD or PowerShell terminal."
readmeQualityOk: true
url: "https://github.com/DiamTek/Java-Version-Manager-Windows"
homepage: "https://diamtek.github.io/Java-Version-Manager-Windows/"
language: "Batchfile"
languages: ["Batchfile"]
languagePcts: [100]
topics: ["batch", "developer-tools", "java", "java-version-manager", "jdk", "jenv", "nvm", "powershell", "sdkman", "version-manager"]
stars: 11
forks: 0
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 1
createdAt: "2026-03-17T17:17:28Z"
lastCommitAt: "2026-12-29T17:38:35Z"
lastReleaseAt: "2026-11-16T11:52:45Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 64
maintainers: ["TheHawk09"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1184531281/4c2bd85b-b2f2-4507-b84f-da3c9772d01c"
discussionCount: 1
---

---

## Installation

Choose your update channel and run the one-liner in Windows PowerShell (no Administrator privileges required):

**Stable Channel (Official Releases — Recommended):**
```powershell
irm https://raw.githubusercontent.com/DiamTek/Java-Version-Manager-Windows/main/install.ps1 | iex
```

**Nightly Channel (Latest commits from main branch):**
```powershell
& ([scriptblock]::Create((irm https://raw.githubusercontent.com/DiamTek/Java-Version-Manager-Windows/main/install.ps1).TrimStart([char]0xFEFF))) -Channel Nightly
```

Or via explicit `Invoke-WebRequest`:
```powershell
Invoke-WebRequest -Uri "https://raw.githubusercontent.com/DiamTek/Java-Version-Manager-Windows/main/install.ps1" -OutFile "$env:TEMP\install.ps1"; & "$env:TEMP\install.ps1"
```
*This instantly downloads the core engine, provisions `%LOCALAPPDATA%\DiamTek\JVM`, registers the Windows uninstaller, and updates your PowerShell Profile so the `jvm` command is available everywhere. You can switch channels at any time using `jvm channel`.*
