---
repo: "zhdmm35/obsidian-mobile-companion"
name: "obsidian-mobile-companion"
description: "Android companion for Markdown vaults stored on GitHub, with Obsidian rendering, offline reading, conflict-safe editing, and an optional desktop sync helper."
originalDescription: "Android companion for Markdown vaults stored on GitHub, with Obsidian rendering, offline reading, conflict-safe editing, and an optional desktop sync helper."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/zhdmm35/obsidian-mobile-companion"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [91]
topics: ["android", "jetpack-compose", "kotlin", "markdown", "obsidian", "offline-first"]
stars: 58
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 3
createdAt: "2026-09-16T02:36:43Z"
lastCommitAt: "2026-12-19T09:33:49Z"
lastReleaseAt: "2026-09-30T04:56:04Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 72
undervaluedScore: 23
maintainers: ["zhdmm35"]
openGraphImageUrl: "https://opengraph.githubassets.com/144c2fcdb9ca249078daae268bcd4d2b82bcbcafb495a5f6b38c5dd4da03553e/zhdmm35/obsidian-mobile-companion"
---

# Obsidian Mobile Companion

Sync Markdown notes between your computer and Android phone through your own GitHub repository. The desktop side syncs automatically; the phone side handles reading, caching, and editing.

### Source-build features (not yet released)

- On the home page, tap “Quick note” to start typing directly. If the title is left blank, the first line of the body is used. Tapping “Done” saves only on this device, and you can continue later from the Draft center. When offline, creating a note inside a folder keeps the directory and template; you need to upload it manually once you're online. Enabling “Use inbox” lets you confirm appending to `Inbox.md` in the target directory.
- Folder status is calculated in the background, body search shows matches in batches, and results are sorted by match count once the scan finishes. Search still only covers the cached current version.
- On Windows, after you check and save the configuration, preview the upload scope first. Before confirming, verify the remote branch, hidden directories, large files, and unpushed commits. If changes are needed, you can edit the ignore rules and check again.
