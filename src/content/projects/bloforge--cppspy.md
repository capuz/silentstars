---
repo: "bloforge/cppspy"
name: "cppspy"
description: "ONLY OFFICIAL CPPSPY! Reverse-engineering workbench for arm64-v8a Android libraries, with Unity IL2CPP support."
readmeQualityOk: true
url: "https://github.com/bloforge/cppspy"
homepage: "https://discord.gg/vrmodding"
language: "C#"
languages: ["C#"]
languagePcts: [100]
stars: 7
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-29T12:37:22Z"
lastCommitAt: "2026-12-02T09:27:11Z"
lastReleaseAt: "2026-12-02T08:29:21Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 51
maintainers: ["bloforge"]
openGraphImageUrl: "https://opengraph.githubassets.com/77ef03e7063e3cbb6a459aeeeea548c0a278888e5b6f35efed85c5f4a445866e/bloforge/cppspy"
---

# CPPSpy

**Reverse-engineering workbench for arm64-v8a Android libraries, with first-class Unity IL2CPP support.**

CPPSpy opens arm64-v8a Android shared objects (`.so`) and the `.apk` and `.aab` packages that contain them. It reads the Unity IL2CPP metadata next to the library and shows the game's functions, types and scripts as navigable source, with the disassembly, a best-effort C-like pseudocode lift and a recovered C# view one click away. It runs on Windows.

> **Status:** early. Pseudocode and recovered C# are best-effort readings of machine code, not the original source. Read the [limits](#limits) before you rely on them.

Everything stays on your machine. CPPSpy has no account and no telemetry. Its only network requests are an optional update check and an optional announcements check, which you can turn off under Help.
