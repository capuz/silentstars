---
repo: "jopidovba-a11y/kofetch.koplugin"
name: "kofetch.koplugin"
description: "Linux/system-monitor-style dashboard for KOReader"
readmeQualityOk: true
url: "https://github.com/jopidovba-a11y/kofetch.koplugin"
language: "Lua"
languages: ["Lua"]
languagePcts: [100]
topics: ["koreader-plugin"]
stars: 9
forks: 1
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-10-03T21:34:23Z"
lastCommitAt: "2026-12-13T18:18:28Z"
lastReleaseAt: "2026-10-12T00:20:28Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 55
undervaluedScore: 19
maintainers: ["jopidovba-a11y"]
openGraphImageUrl: "https://opengraph.githubassets.com/ef5ed4a5ae9e7412da425c674f0ba47ace5678c3531057f1b4199c18eb9be591/jopidovba-a11y/kofetch.koplugin"
fundingLinks: ["KO_FI:https://ko-fi.com/nirvana9999"]
---

# KOFETCH

A Linux/system-monitor-style dashboard for KOReader, inspired by tools such as neofetch and Linux terminal interfaces.

The plugin replaces the standard Koreader homepage with a system-monitor-style dashboard containing device information, a built-in file browser, and a CPU monitor.

## Installation

Copy the plugin directory into KOReader's plugins directory:

```text
koreader/
└── plugins/
    └── kofetch.koplugin/
```

Restart Koreader then go to menu -> file manager -> kofetch. 

## Features

### System information

The first card displays information about the device and Koreader, including:

* Device model
* KOReader version
* Screen resolution
* Kernel version
* System uptime
* Available RAM
* Available storage
* Device temperature

### File browser

The second card provides a lightweight file browser directly inside the dashboard.

It allows you to:

* Browse folders
* Navigate back to the parent directory
* Return to the home directory
* Open supported books directly
* Change pages when a directory contains many files
* Long-press files or folders to delete or set directory as home folder.
* Hidden files are shown according to your Koreader setting's.
