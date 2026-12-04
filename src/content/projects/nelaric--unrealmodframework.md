---
repo: "Nelaric/UnrealModFramework"
name: "UnrealModFramework"
description: "UMF — Add modding to your Unreal Engine game: expose C++ & Blueprint APIs, Hooks, and Events, and ship a standalone SDK so players can easily create mods."
readmeQualityOk: true
url: "https://github.com/Nelaric/UnrealModFramework"
language: "C++"
languages: ["C++", "Python"]
languagePcts: [74, 20]
stars: 40
forks: 7
openIssues: 2
closedIssues: 5
watchers: 1
contributors: 3
recentReleases: 1
createdAt: "2026-11-07T05:08:29Z"
lastCommitAt: "2026-12-04T19:51:38Z"
lastReleaseAt: "2026-12-01T13:42:28Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 94
undervaluedScore: 39
maintainers: ["liu-kaizhi", "NelaricBot", "huaxiangfeng"]
openGraphImageUrl: "https://opengraph.githubassets.com/f55c686ef1b56f02cfa163b9965721dea82eb3607392cdd55e40fcf26af3b19b/Nelaric/UnrealModFramework"
---

English | [简体中文](https://github.com/Nelaric/UnrealModFramework/blob/HEAD/README.zh-CN.md)

# UnrealModFramework

UnrealModFramework adds explicit mod support to Unreal Engine games. Game developers choose which C++ and Blueprint capabilities to expose. Mod authors use a game-specific SDK in an independent UE project. The game admits signed `.mod` packages for its release.

- Export typed APIs, synchronous Hooks and Events from C++ and Blueprints.
- Load cooked content and apply World-scoped extensions, including content registration, World Patches and shared services.
- Build a game SDK and submit content or approved native extensions to the game's packaging service.

## Requirements and status

UnrealModFramework targets UE 5.6.1 and later. Development and CI use UE 5.6.1. Use the author kit for your game's release and exact Editor build. The desktop release matrix covers Windows, Linux and macOS on x64 and ARM64. For a specific game, the publisher identifies the tested platform, configuration and content backend. ModRuntime is in pre-release development.
