---
repo: "Nelaric/UnrealModFramework"
name: "UnrealModFramework"
description: "UMF — Add modding to your Unreal Engine game: expose C++ & Blueprint APIs, Hooks, and Events, and ship a standalone SDK so players can easily create mods."
readmeQualityOk: true
url: "https://github.com/Nelaric/UnrealModFramework"
language: "C++"
languages: ["C++"]
languagePcts: [83]
topics: ["mod", "ue", "unreal-engine"]
stars: 43
forks: 8
openIssues: 2
closedIssues: 7
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-11-07T05:08:29Z"
lastCommitAt: "2026-12-15T16:58:51Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 95
undervaluedScore: 37
maintainers: ["liu-kaizhi"]
openGraphImageUrl: "https://opengraph.githubassets.com/d97cc4498377ddbe587679c17b665fca3fa0f5ad5febe832d08a674613c7cc00/Nelaric/UnrealModFramework"
---

English | [简体中文](https://github.com/Nelaric/UnrealModFramework/blob/HEAD/README.zh-CN.md) <img src="https://raw.githubusercontent.com/Nelaric/UnrealModFramework/HEAD/Docs/Assets/Logo.png" alt="UnrealModFramework Logo" align="right" width="26%">

# UnrealModFramework

UnrealModFramework adds explicit mod support to Unreal Engine games. Game developers choose which C++ and Blueprint capabilities to expose. Mod authors use a game-specific SDK in an independent UE project. The game loads compatible `.mod` packages for its release.

- Export typed APIs, synchronous Hooks and Events from C++ and Blueprints.
- Load cooked content and apply World-scoped extensions, including content registration, World Patches and shared services.
- Build a game SDK that compiles C++ to portable WASM and packages Mods with UE assets separately for each target.
- Create Mod behavior Blueprints from game-exported UE parents and override published Hooks and Events.
- Write standalone C++20 Mods with generated behavior classes, lifecycle overrides and reflection for Mod-owned objects.
