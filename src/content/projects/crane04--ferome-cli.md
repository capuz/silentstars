---
repo: "Crane04/ferome-cli"
name: "ferome-cli"
description: "Build and release pipeline for mobile apps. Works from any OS, runs on your own GitHub."
readmeQualityOk: true
url: "https://github.com/Crane04/ferome-cli"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
stars: 51
forks: 3
openIssues: 2
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-07-05T09:57:53Z"
lastCommitAt: "2026-12-21T11:01:28Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 64
undervaluedScore: 11
maintainers: ["Crane04"]
openGraphImageUrl: "https://opengraph.githubassets.com/2df9b060bca1a7e5240c9daa0dd283bdbd20859f508e3cbd83c61773f3116816/Crane04/ferome-cli"
---

# ferome

Build and release pipeline for mobile apps. Works from any OS, runs on your own GitHub account.

```sh
npm i -g @ferome/cli
```

Requires a free account at [ferome.dev](https://ferome.dev). Sign in with GitHub, then:

```sh
ferome login
```

## Quick start

```sh
ferome login          # authenticate once
ferome init            # write the GitHub Actions workflow for this project
ferome build           # zip, upload, build, and download the signed build
```

## Platforms

| Platform | Status |
| --- | --- |
| iOS | Available |
| Android | Available |
| OTA updates | Coming soon |

Works with Expo, React Native, Flutter, Swift (native Xcode), Kotlin/Java (native Android), .NET MAUI and Kotlin Multiplatform projects.
