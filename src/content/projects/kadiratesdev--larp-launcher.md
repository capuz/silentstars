---
repo: "kadiratesdev/larp-launcher"
name: "larp-launcher"
description: "Windows launcher, live source builder and version archive for gamingwithhomie/larp"
readmeQualityOk: true
url: "https://github.com/kadiratesdev/larp-launcher"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["egui", "gta6", "launcher", "rust", "windows"]
stars: 11
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-06T21:05:41Z"
lastCommitAt: "2026-12-09T17:13:22Z"
lastReleaseAt: "2026-12-07T20:59:54Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 80
undervaluedScore: 32
maintainers: ["kadiratesdev"]
openGraphImageUrl: "https://opengraph.githubassets.com/294926633bcd08d32605ce5d815a8947ec7deca0e61bb85d1c0686845620d4b8/kadiratesdev/larp-launcher"
---

A live source builder, version archive, and game launcher for <strong>LarpCity</strong> and <strong>LarpCity Neo</strong>.

Larp Launcher builds and starts two projects. **LarpCity** is [larpcity/larp](https://github.com/larpcity/larp). **LarpCity Neo** is [larpcity/larpcity-neo](https://github.com/larpcity/larpcity-neo). You pick one when the launcher opens. Each has its own folder, source copy, and settings, so one never writes into the other's install. No `.cmd` or `.ps1` script is required.

This is not an official larp tool. It is an independent community launcher.

## Choose a project

| | LarpCity | LarpCity Neo |
| --- | --- | --- |
| What it is | The regular build | The newer C++ build |
| Source | [larpcity/larp](https://github.com/larpcity/larp) | [larpcity/larpcity-neo](https://github.com/larpcity/larpcity-neo) |
| Folder | Your existing Larp folder | `%LOCALAPPDATA%\LarpNeo` |
| Mods, Turkish patch, release packages | Yes | No. Those stay on LarpCity |

**Switch project** in the title bar goes back to this screen. It stays off while the game, a build, or an install is running. Set `LARP_EDITION` to `larp` or `neo` if you want to skip the screen.
