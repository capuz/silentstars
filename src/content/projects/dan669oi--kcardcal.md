---
repo: "dan669oi/kcardcal"
name: "kcardcal"
description: "Lightweight native KDE Plasma 6 client for iCloud, CardDAV and CalDAV without Akonadi"
readmeQualityOk: true
url: "https://github.com/dan669oi/kcardcal"
language: "Python"
languages: ["Python", "QML"]
languagePcts: [46, 40]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 4
createdAt: "2026-12-24T21:06:53Z"
lastCommitAt: "2026-12-29T17:48:18Z"
lastReleaseAt: "2026-12-29T17:42:05Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 28
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/69d2b4a9096eeefa4a2e0d1dcae952f6f3beaeb405aae0a67cd57f5ca468b6a9/dan669oi/kcardcal"
---

# KCardCal

A lightweight, native **KDE Plasma 6 (Kirigami / PySide6)** client for **Apple iCloud**, **Google (Contacts & Calendar via OAuth2)**, and standard **CardDAV / CalDAV** servers (Nextcloud, Radicale, Baïkal, etc.). Built from scratch to work directly on top of local `.vcf` and `.ics` files synchronized via `vdirsyncer` — **100% free of Akonadi and MariaDB**.

## Key Features
* **Minimal Memory Footprint:** ~180 MB RAM per window when active, and **0 MB** when closed (no background database daemons).
* **Multi-Language UI (English / Español / Čeština):** Automatic system locale detection plus an instant runtime language switcher in the Global Menu (`View -> Language`).
* **Two Independent Windows:** `kcardcal --mode contacts` and `kcardcal --mode calendar` designed to sit side-by-side.
* **Native KDE Plasma 6 Integration:** Wayland HiDPI scaling, full **Global Menu** support, and adaptive Kirigami theming.
* **Contacts:** Full support for Apple iCloud lists/groups (`X-ADDRESSBOOKSERVER-KIND:group`), fast search across 2,000+ contacts, inline vCard editing, and **one-click calling via `kdeconnect-cli`**.
