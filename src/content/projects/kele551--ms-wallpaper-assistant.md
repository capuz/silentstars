---
repo: "kele551/ms-wallpaper-assistant"
name: "ms-wallpaper-assistant"
description: "Automatic desktop wallpaper changer: Bing Daily Image + Windows Spotlight, 4K HD, runs quietly at startup, no installation required. Search terms: auto wallpaper change / desktop wallpaper / Bing wallpaper / daily image / wallpaper rotation / 4K wallpaper / desktop beautification. Desktop daily wallpaper changer & rotator for Windows 11: Bing wallpaper + Windows Spotlight, 4K wallpaper, desktop customization, portable, no install."
originalDescription: "桌面壁纸自动更换：必应每日一图 + Windows 聚焦，4K 高清、开机不打扰、免安装。中文检索：自动换壁纸 / 桌面壁纸 / 必应壁纸 / 每日一图 / 壁纸轮换 / 4K 壁纸 / 桌面美化。Desktop daily wallpaper changer & rotator for Windows 11: Bing wallpaper + Windows Spotlight, 4K wallpaper, desktop customization, portable, no install."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/kele551/ms-wallpaper-assistant"
homepage: "https://kele551.github.io/ms-wallpaper-assistant/"
language: "PowerShell"
languages: ["PowerShell", "Python"]
languagePcts: [61, 29]
topics: ["bing-wallpaper", "desktop-wallpaper", "wallpaper", "windows-spotlight", "powershell", "wallpaper-changer", "4k-wallpaper", "automatic", "no-install", "open-source"]
stars: 9
forks: 2
openIssues: 5
closedIssues: 7
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-09-18T01:40:57Z"
lastCommitAt: "2026-12-29T05:35:32Z"
lastReleaseAt: "2026-12-03T10:12:33Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 81
undervaluedScore: 60
maintainers: ["kele551"]
openGraphImageUrl: "https://opengraph.githubassets.com/1858d79103d8bba3d61473ddb280c963b9c1b44287491e37692cb7b7cd25450d/kele551/ms-wallpaper-assistant"
---

> **Important**
>
> **Urgent upgrade notice (users of v2.5.16 / v2.5.17 / v2.5.18, please act immediately)**: v2.5.16 / v2.5.17 mistakenly wrote the script executor as a local path on the developer's machine. This causes wallpaper switching to fail at the scheduled time and errors to repeat, and automatic upgrades and script hot-updates also fail to start. v2.5.18 fixed the wallpaper switching, but automatic upgrades still depend on the PowerShell 7 chain. Please upgrade directly to **v2.5.19** (upgrade checks, script hot-updates, and main program overwrites are all moved into the pure Python core and no longer depend on PowerShell 7). For the incident cause, checksums, and manual replacement steps, see the [urgent upgrade statement](https://github.com/kele551/ms-wallpaper-assistant/blob/HEAD/docs/URGENT-UPGRADE-2.5.18.md).

One-line self-service fix (paste and run in a regular terminal. If it shows "target program is not writable", just run it once more as administrator. No need to download the archive first):
