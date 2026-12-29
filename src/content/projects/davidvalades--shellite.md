---
repo: "davidValades/shellite"
name: "shellite"
description: "Windows 11 without Explorer: desktop, bar, Start and folders in Rust. And Explorer is always one step away."
readmeQualityOk: true
url: "https://github.com/davidValades/shellite"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["explorer-replacement", "file-manager", "rust", "shell", "taskbar", "windows-11"]
stars: 11
forks: 1
openIssues: 14
closedIssues: 3
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-27T03:24:47Z"
lastCommitAt: "2026-12-29T13:35:45Z"
lastReleaseAt: "2026-12-29T10:04:40Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 83
undervaluedScore: 46
maintainers: ["davidValades", "claude"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1513284472/49c0b0d9-f298-479f-922d-59f1aea7ce3a"
---

> **State: 0.2, an experiment.** It is one person's daily computer so far. Expect rough edges.
> It starts next to Explorer. Doing without Explorer is a switch, and it is off.
> The programs are not signed yet ([code signing policy](https://github.com/davidValades/shellite/blob/HEAD/docs/CODE-SIGNING.md)). Windows Defender has stopped one while it took the place of Explorer.

## What it is

- **The desktop.** Wallpaper, icons, trash, `Win` shortcuts, notifications, startup programs and virtual desktops (`Win`+`Ctrl`+`D`, `←`, `→`, `F4`), without `explorer.exe`.
- **The bar.** Floating islands instead of the taskbar: apps with live previews, music, timers, clipboard, quick settings, search, memory cleanup (*Clean…*) and a *Show desktop* button that peeks on hover without hiding the bar.
- **Desktop widgets.** Optional icon-sized widgets on the desktop for Mail, GitHub and Calendar, working both alongside Explorer and in shell mode.
- **Task Manager.** Its own window for open applications, live process search and 60-second CPU, memory, disk and network graphs, while `Ctrl`+`Shift`+`Esc` keeps opening Windows Task Manager.
