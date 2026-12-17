---
repo: "mrsealhh/awam"
name: "awam"
description: "Awam (Awa Task Manager) - modern Windows task manager built with pure C# AwAUI; independent replica validation of Argus"
originalDescription: "Awam (Awa Task Manager) - modern Windows task manager built with pure C# AwAUI; independent replica validation of Argus"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/mrsealhh/awam"
language: "C#"
languages: ["C#"]
languagePcts: [98]
stars: 11
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-15T13:55:06Z"
lastCommitAt: "2026-12-17T05:35:11Z"
lastReleaseAt: "2026-12-16T14:09:23Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 49
maintainers: ["mrsealhh", "239573049"]
openGraphImageUrl: "https://opengraph.githubassets.com/cef8a8dcb03248565025e7cd51d5f6aaba818fbfc05c5de1909e9a50c694b358/mrsealhh/awam"
---

**Simplified Chinese** | [English](https://github.com/mrsealhh/awam/blob/HEAD/README.en.md) | [Korean](https://github.com/mrsealhh/awam/blob/HEAD/README.ko.md)

> A desktop task manager based on AwAUI and [AwA.Arc](https://awaui.com/arc/llms.txt). The UI is written in C# and references [Argus](https://github.com/Ray-lea/Argus).

## macOS / Linux Quick Start

### macOS

Install the .NET 10 SDK and Xcode Command Line Tools (`xcode-select --install`). Run the following from the project root:

```sh
dotnet run --project src/Awam.App -c Release -- --no-history
# Or build an .app that includes the runtime and is signed locally with an ad hoc signature
./scripts/package-macos.sh
open bin/osx-arm64/Awam.app
```
