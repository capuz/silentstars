---
repo: "arxdeus/xcross"
name: "xcross"
description: "Run and debug cross-platform (Flutter/CMP) iOS apps from Windows or Linux - no Xcode, no macOS"
readmeQualityOk: true
url: "https://github.com/arxdeus/xcross"
homepage: "https://xcross.sh/"
language: "Dart"
languages: ["Dart"]
languagePcts: [98]
topics: ["flutter", "linux", "xcode", "xtool", "dart", "hot-reload", "ios", "wsl", "windows", "cmp"]
stars: 191
forks: 27
openIssues: 8
closedIssues: 44
watchers: 4
contributors: 13
recentReleases: 0
createdAt: "2026-07-02T07:03:21Z"
lastCommitAt: "2026-12-05T19:36:50Z"
lastReleaseAt: "2026-08-22T20:30:38Z"
status: "thriving"
tags: ["needs_contributors", "funded"]
healthScore: 96
undervaluedScore: 30
maintainers: ["arxdeus", "dependabot[bot]", "RezaT4795"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1286866564/8c318945-4fbe-481c-90a5-dd4c33647698"
fundingLinks: ["KO_FI:https://ko-fi.com/arxdeus"]
---

# xcross

**Build, run, and hot-reload Flutter iOS apps natively from Windows or Linux.**

No Mac. No Xcode. No WSL.

[Watch the demo](https://youtu.be/L8xhsSMJ8fU) • [Install](#installation) • [Quick start](#quick-start) • [Wi-Fi](#run-over-wi-fi) • [Commands](#command-reference) • [IDE](#ide-integration) • [FAQ](#faq) • [Under the hood](#under-the-hood)

---

xcross reimplements the Flutter iOS build pipeline and the iOS 17+ CoreDevice launch protocol in pure Dart. It compiles your Flutter app with the official Swift and LLVM toolchains, signs it with your Apple ID or an App Store Connect API key, installs it on a physical iPhone, launches it, and gives you full hot reload - all from a Windows or Linux machine.
