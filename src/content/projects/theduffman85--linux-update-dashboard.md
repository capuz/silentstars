---
repo: "TheDuffman85/linux-update-dashboard"
name: "linux-update-dashboard"
description: "A self-hosted web app for managing Linux package updates across multiple servers. Connect via SSH, check for updates, and apply them from a single dashboard in your browser."
readmeQualityOk: true
url: "https://github.com/TheDuffman85/linux-update-dashboard"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
topics: ["apt", "dnf", "flatpak", "linux", "package", "package-manager", "pacman", "snap", "update", "update-checker"]
stars: 203
forks: 7
openIssues: 0
closedIssues: 97
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-02-24T01:10:11Z"
lastCommitAt: "2026-12-01T21:45:12Z"
lastReleaseAt: "2026-03-02T16:15:25Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 95
undervaluedScore: 24
maintainers: ["TheDuffman85"]
openGraphImageUrl: "https://opengraph.githubassets.com/475017706a4e2c56e220d8ac8621ab0b93ed2ce2ba3bf5dd580caa58c3ef1156/TheDuffman85/linux-update-dashboard"
fundingLinks: ["KO_FI:https://ko-fi.com/theduffman85"]
---

# Linux Update Dashboard

A self-hosted web app for managing Linux package updates across multiple servers. Connect over SSH, check for updates, and apply maintenance from one browser dashboard.

## Features

- **Multi-distribution updates:** APT, DNF, YUM, Pacman, APK, Flatpak, Snap, deb-get, and custom package managers.
- **SSH credential vault:** reusable password, key, and OpenSSH certificate credentials encrypted at rest with AES-256-GCM.
- **Automatic discovery:** package managers, OS metadata, installed package inventory, system info, reboot state, [services that need a restart](#service-restarts), and distribution lifecycle status.
- **Package details:** one-line package descriptions in the update and installed-package lists, and a details view per package (description, homepage, license, size) read live from the host without sudo. See [Package details](#package-details).
- **Repository sources:** view each system's APT, DNF/YUM, Pacman, APK, and Flatpak repository files with credentials masked, and optionally edit them through `sudoedit` with a diff review and activity history.
