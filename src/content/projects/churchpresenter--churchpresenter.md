---
repo: "ChurchPresenter/ChurchPresenter"
name: "ChurchPresenter"
description: "Free, open-source worship presentation software for churches. Distraction-free platform with offline-first architecture, multi-display support, Bible verses, songs, media, and mobile control."
readmeQualityOk: true
url: "https://github.com/ChurchPresenter/ChurchPresenter"
homepage: "https://www.churchpresenter.org"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [99]
topics: ["church", "compose-multiplatform", "desktop", "kotlin", "kotlin-multiplatform", "presentation"]
stars: 30
forks: 19
openIssues: 0
closedIssues: 259
watchers: 2
contributors: 7
recentReleases: 0
createdAt: "2026-01-25T20:30:20Z"
lastCommitAt: "2026-12-12T20:51:22Z"
lastReleaseAt: "2026-06-28T21:03:57Z"
status: "thriving"
tags: ["fork_magnet"]
healthScore: 100
undervaluedScore: 63
maintainers: ["zitlem", "grunt2001c"]
openGraphImageUrl: "https://opengraph.githubassets.com/f4925226750c77a40c8c6d17b98a44e28ed6f1009ad70179b2356ffde8cc049e/ChurchPresenter/ChurchPresenter"
---

# ChurchPresenter

Everything a church needs to put words on the screen — songs, scripture, slides, video, captions and
broadcast graphics — in one free, open-source desktop app for Windows, macOS and Linux.
On Linux it installs from a `.deb` on Ubuntu 22.04, Debian 12, Linux Mint 21 or newer.

It is a Compose Multiplatform app on the JVM. [FEATURES.md](https://github.com/ChurchPresenter/ChurchPresenter/blob/HEAD/FEATURES.md) lists every feature and
where its source lives.

---

## Getting started

### Requirements

A JDK 17 or newer to run Gradle. The build itself compiles against JDK 21, which Gradle downloads on
its own if the machine does not have one.

### Clone

There are no submodules, so a plain clone is everything you need:

```shell
git clone https://github.com/ChurchPresenter/ChurchPresenter
```

### Build and run

Use the run configuration in your IDE's toolbar, or run it from the terminal:

```shell
./gradlew :composeApp:run        # macOS/Linux
```
```shell
.\gradlew.bat :composeApp:run    # Windows
```
