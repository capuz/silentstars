---
repo: "Ezeny1337/NextDumper"
name: "NextDumper"
description: "A Powerful Android Unreal Engine Dumper"
readmeQualityOk: true
url: "https://github.com/Ezeny1337/NextDumper"
language: "C++"
languages: ["C++"]
languagePcts: [98]
topics: ["dumper", "unreal-engine", "unreal-engine-4", "unreal-engine-5"]
stars: 52
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-09-25T05:53:37Z"
lastCommitAt: "2026-12-20T14:56:57Z"
lastReleaseAt: "2026-10-05T14:06:02Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 42
maintainers: ["Ezeny1337"]
openGraphImageUrl: "https://opengraph.githubassets.com/323b2f95157393cfd93a7416657d3096b2e26d6c476c356fff2fcff04ccd3cbb/Ezeny1337/NextDumper"
---

# NextDumper

**Runtime Unreal Engine SDK generation and external-memory access for Android.**

[中文文档](https://github.com/Ezeny1337/NextDumper/blob/HEAD/README_zh.md)

NextDumper attaches to a running Android game, locates Unreal Engine's object array, name store, and reflection layout in live memory, and exports a C++ SDK and JSON metadata that can be used from an external process.

NextDumper does not rely on a fixed offset table for one engine build. Root addresses, container shapes, `FName` layout, and reflection structures are established from runtime evidence; when the evidence is insufficient, results remain `Unknown`, `Observed`, `Ambiguous`, or `Partial` instead of being guessed into a successful-looking artifact. Generated declarations describe target memory, and the reader runs only in the consumer process; nothing is injected into or linked into the game.

See [Release Notes](https://github.com/Ezeny1337/NextDumper/blob/HEAD/RELEASE_NOTES.md) for the latest delivered changes and migration notes.

> **Match the target ABI.** Use the `arm64-v8a` build for 64-bit games and the `armeabi-v7a` build for 32-bit ARM games.
