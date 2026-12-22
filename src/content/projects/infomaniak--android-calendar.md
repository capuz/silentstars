---
repo: "Infomaniak/android-calendar"
name: "android-calendar"
description: "Infomaniak Calendar application for Android"
readmeQualityOk: true
url: "https://github.com/Infomaniak/android-calendar"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [100]
stars: 16
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 16
recentReleases: 0
createdAt: "2026-05-07T14:28:21Z"
lastCommitAt: "2026-12-22T08:54:52Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 89
undervaluedScore: 44
maintainers: ["FabianDevel", "solrubado", "NicolasBourdin88"]
openGraphImageUrl: "https://opengraph.githubassets.com/280905e9c5b811d2e6b73349e444779f52e782600033426e5421a3c9a1825d4e/Infomaniak/android-calendar"
---

# android-calendar

## Table of Contents

- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
- [Build Modes](#build-modes)
- [Contributing](#contributing)
- [License](#license)

## Prerequisites

Before you begin, ensure you have met the following requirements:

- You are using a Linux, macOS, or Windows machine.
- You have installed Java Development Kit (JDK) 17 or later.
- You have Android Studio installed.
- You have an active internet connection to download project dependencies.

## Getting Started

Clone the repository with its submodules:

```bash
git clone --recurse-submodules <repo-url>
```

Or, after a plain clone:

```bash
git submodule update --init --recursive
```

Then open the project in Android Studio and let Gradle sync.

## Build Modes

The app depends on the `multiplatform-calendar` KMP library. Two modes are available:

### Default — Published AARs (Maven repositories)

No configuration needed. Gradle resolves `com.infomaniak.multiplatform_calendar:CalendarCore` (and `com.infomaniak.designsystem` artifacts) from our self-hosted Reposilite repositories (releases + snapshots).
