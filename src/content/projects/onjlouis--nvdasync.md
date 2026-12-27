---
repo: "OnjLouis/NVDASync"
name: "NVDASync"
description: "Portable Windows utility for syncing selected NVDA configuration components between installed and portable copies."
readmeQualityOk: true
url: "https://github.com/OnjLouis/NVDASync"
language: "C#"
languages: ["C#"]
languagePcts: [91]
stars: 8
forks: 0
openIssues: 0
closedIssues: 8
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-06-18T16:08:02Z"
lastCommitAt: "2026-12-27T12:43:36Z"
lastReleaseAt: "2026-06-22T11:46:14Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 78
undervaluedScore: 19
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/ce569ae036be7bd1c59a77c2020b5ebe0a680773481f4a3c5c8a81208306cb6f/OnjLouis/NVDASync"
---

# NVDA Sync

A small portable Windows utility for mirroring selected NVDA components from one primary NVDA folder to up to five secondary NVDA folders.

The intended use is to keep a main installed NVDA profile and one or more portable NVDA copies aligned without manually copying add-ons, gestures, dictionaries, profiles, or other configuration files every time.

## Behaviour

- One primary folder pushes to up to five secondary folders, with optional per-folder overrides.
- Settings are stored beside the app in `Settings\settings.json`.
- Keep the complete NVDA Sync folder in a location your Windows account can write to, such as `%LOCALAPPDATA%\Programs\NVDASync`, Documents, or a portable drive. Do not place this portable build under `Program Files`; normal use and signed updates do not require administrator privileges.
- Folder pickers accept an NVDA folder, portable NVDA folder, NVDA configuration folder, or known component folder.
- The primary folder is shown read-only and can be chosen with Browse or found with Detect.
