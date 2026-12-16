---
repo: "mrsealhh/awam"
name: "awam"
description: "Awam (Awa Task Manager) - modern Windows task manager built with pure C# AwAUI; independent replica validation of Argus"
originalDescription: "Awam (Awa Task Manager) - modern Windows task manager built with pure C# AwAUI; independent replica validation of Argus"
descriptionLang: "zh-Hans"
readmeQualityOk: true
url: "https://github.com/mrsealhh/awam"
language: "C#"
languages: ["C#"]
languagePcts: [99]
stars: 9
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-15T13:55:06Z"
lastCommitAt: "2026-12-16T14:44:34Z"
lastReleaseAt: "2026-12-16T14:09:23Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 49
maintainers: ["mrsealhh", "239573049"]
openGraphImageUrl: "https://opengraph.githubassets.com/b1f1dca9424fb01f3af6efee91c90f85d637f8942baf72cc1a141440e68de903/mrsealhh/awam"
---

# Awam · Awa Task Manager

**Simplified Chinese** | [English](https://github.com/mrsealhh/awam/blob/HEAD/README.en.md) | [Korean](https://github.com/mrsealhh/awam/blob/HEAD/README.ko.md)

> A desktop task manager based on AwAUI and [AwA.Arc](https://awaui.com/arc/llms.txt). The UI is written in C#, referencing [Argus](https://github.com/Ray-lea/Argus).

## Quick Start on macOS / Linux

### macOS

Install the .NET 10 SDK and Xcode Command Line Tools (`xcode-select --install`). Run the following in the project root:

```sh
dotnet run --project src/Awam.App -c Release -- --no-history
# Or build a .app bundle that includes the runtime and a local ad-hoc signature
./scripts/package-macos.sh
open bin/osx-arm64/Awam.app
```
