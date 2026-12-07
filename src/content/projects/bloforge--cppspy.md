---
repo: "bloforge/CPPSpy"
name: "CPPSpy"
description: "The official CPPSpy. Reverse-engineering workbench for arm64-v8a Android libraries, with Unity IL2CPP support."
readmeQualityOk: true
url: "https://github.com/bloforge/CPPSpy"
homepage: "https://discord.gg/vrmodding"
language: "C#"
languages: ["C#"]
languagePcts: [100]
topics: ["android", "arm64", "csharp", "decompiler", "disassembler", "dotnet", "il2cpp", "modding", "reverse-engineering", "unity"]
stars: 12
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-29T12:37:22Z"
lastCommitAt: "2026-12-07T12:30:21Z"
lastReleaseAt: "2026-12-02T08:29:21Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 70
undervaluedScore: 45
maintainers: ["bloforge"]
openGraphImageUrl: "https://opengraph.githubassets.com/9a1de6a78525d3f3f04eaea295361939166c6b9fef7da82ab536e2b001377da7/bloforge/CPPSpy"
discussionCount: 1
---

# CPPSpy

**Reverse-engineering workbench for arm64-v8a Android libraries, with first-class Unity IL2CPP support.**

CPPSpy opens arm64-v8a Android shared objects (`.so`) and the `.apk` and `.aab` packages that contain them. It reads the Unity IL2CPP metadata next to the library and shows the game's functions, types and scripts as navigable source, with the disassembly, a best-effort C-like pseudocode lift and a recovered C# view one click away. It runs on Windows.

> **Status:** early. Pseudocode and recovered C# are best-effort readings of machine code, not the original source. Read the [limits](#limits) before you rely on them.

Everything stays on your machine. CPPSpy has no account and no telemetry. Its only network requests are an optional update check and an optional announcements check, which you can turn off under Help.
