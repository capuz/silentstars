---
repo: "PlayLoader/PlayLoader"
name: "PlayLoader"
description: "Sideloading through a Swift Playgrounds app!"
readmeQualityOk: true
url: "https://github.com/PlayLoader/PlayLoader"
homepage: "https://playloader.app"
language: "Swift"
languages: ["Swift"]
languagePcts: [99]
topics: ["altstore", "community", "ios", "opensource", "oss", "sideinstaller", "sideload", "sideloading", "sidestore", "swift"]
stars: 347
forks: 22
openIssues: 1
closedIssues: 2
watchers: 1
contributors: 2
recentReleases: 2
createdAt: "2026-12-09T11:57:45Z"
lastCommitAt: "2026-12-19T09:27:42Z"
lastReleaseAt: "2026-12-17T07:13:31Z"
status: "newborn"
tags: ["needs_contributors"]
healthScore: 91
undervaluedScore: 28
maintainers: ["alolaxd", "IntelRyzenYT"]
openGraphImageUrl: "https://opengraph.githubassets.com/fe65ccc258f98ef8801acf729d4d9174947ad363edf5ff93a6e982e324bc7be3/PlayLoader/PlayLoader"
---

## What is this?

PlayLoader is a fully on device sideloader that can install any .ipa file or directly install [SideStore](https://sidestore.io) on your iPad. It takes advantage of Swift Playgrounds' ability to run code on-device to handle the installation process without needing a Mac or PC.

## Requirements

- iPad running iPadOS 27 or later (iPhone is unsupported until we come up with an iPhone install method) (you can use the app on older iOS versions however you won't be able to generate a pairing file)
- Swift Playgrounds 

## How did we do this?

Swift Playgrounds can build and run real apps right on an iPad, but only from Swift source code. It can't link prebuilt libraries, build Rust or C/C++ code (which is what EM Proxy + more is written in), or use C headers. Almost every tool that installs apps without a computer is built on exactly those, so we rewrote the parts we needed in Swift! (this was very hard :3) Our rewrites do still need refactoring, and we're working on them whenever we can.
