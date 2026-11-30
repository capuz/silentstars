---
repo: "Zxilly/cjv"
name: "cjv"
description: "The Cangjie SDK installer"
originalDescription: "The Cangjie SDK installer"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Zxilly/cjv"
homepage: "https://cjv.zxilly.com/"
language: "Go"
languages: ["Go"]
languagePcts: [85]
stars: 15
forks: 1
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-03-21T07:46:37Z"
lastCommitAt: "2026-11-30T15:20:56Z"
lastReleaseAt: "2026-05-07T09:31:42Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 58
maintainers: ["Zxilly"]
openGraphImageUrl: "https://opengraph.githubassets.com/2eaf3c3b2166bc89ce6d29c29793c041575ac27c967efcb21823eb734f75579e/Zxilly/cjv"
---

# cjv - Cangjie Version Manager

[English](https://github.com/Zxilly/cjv/blob/HEAD/README.EN.md) | Chinese

cjv is a version manager for the [Cangjie](https://cangjie-lang.cn/) SDK. It can install multiple toolchains, select an SDK version for a project, and invoke the matching tools through command entry points such as `cjc` and `cjpm`.

- Install and update LTS, STS, and nightly toolchains.
- Use `cangjie-sdk.toml` to declare the versions, components, and cross-compilation SDKs a project needs.
- Manage the stdx extension library, offline documentation, and local or custom SDKs.
- Use on Linux, macOS, Windows, and HarmonyOS. Which SDKs are available on each platform depends on the distribution source.

## Installation

Linux / macOS / HarmonyOS HiShell:

```bash
curl -sSf https://cjv.zxilly.com/install.sh | sh
```

Windows PowerShell:

```powershell
irm https://cjv.zxilly.com/install.ps1 | iex
```

The install script downloads and verifies cjv, runs the setup wizard, and configures the command path. The wizard selects the SDK channels available on the current platform. After installation, open a new terminal so that `PATH` takes effect.
