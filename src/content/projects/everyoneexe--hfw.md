---
repo: "everyoneexe/HFW"
name: "HFW"
description: "LSPosed/Vector module to rename apps, change icons, and hide apps and notifications per profile"
readmeQualityOk: true
url: "https://github.com/everyoneexe/HFW"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [100]
topics: ["android", "hide-apps", "icon-changer", "jetpack-compose", "kernelsu", "lsposed", "magisk", "material-you", "root", "xposed"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-11-08T14:33:57Z"
lastCommitAt: "2026-12-04T20:30:37Z"
lastReleaseAt: "2026-12-02T13:41:54Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 88
undervaluedScore: 53
maintainers: ["everyoneexe", "MrRaita"]
openGraphImageUrl: "https://opengraph.githubassets.com/3ab4f66f48922afa3274e3c81fa735d325af128ac1dd208442a39cbfa43307f2/everyoneexe/HFW"
---

---

## Screenshots

## Features

HFW hooks `system_server` rather than modifying target APKs, so app data, signatures, and updates stay intact.

| Feature | Android | Scope |
|---|---|---|
| Rename apps | 8+ (8-10 untested) | Global and per-profile |
| Hide apps and Xposed modules | 11+ | Per-profile (8 configurable scopes) |
| Change app icons | 14+ (requires SELinux module) | Global and per-profile (including system apps) |
| Backup and restore | 8+ | Full `.zip` export and import of rules, labels, and icons |

- Supports Main, Work, Clone, and Private Space profiles.
- Detects Xposed modules automatically (classic and modern APIs), with per-app and bulk controls.
- No `INTERNET` permission; all state stays local on-device.

### Where Apps Can Be Hidden (Hide Scopes)

Each app can use the global defaults from Settings or its own custom hide mask:

- [x] **Launcher & App Drawer** — removes the app from launchers and `LauncherApps` queries.
- [x] **Suggestions** — hides the app from launcher/system app suggestions.
