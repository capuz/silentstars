---
repo: "sambow23/SourcePT"
name: "SourcePT"
description: "shaderapidx9 wrapper to add Path Tracing to Source Engine games with OpenRemix"
readmeQualityOk: true
url: "https://github.com/sambow23/SourcePT"
language: "C++"
languages: ["C++"]
languagePcts: [90]
stars: 8
forks: 6
openIssues: 94
closedIssues: 63
watchers: 1
contributors: 8
recentReleases: 2
createdAt: "2026-10-07T22:44:28Z"
lastCommitAt: "2026-12-09T17:14:12Z"
lastReleaseAt: "2026-11-02T06:10:06Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 83
undervaluedScore: 58
maintainers: ["sambow23", "Veitaserum4", "SheepyLord"]
openGraphImageUrl: "https://opengraph.githubassets.com/91e108c3be7e4ce517ceaaba1139f2e09dbebb9cde634e42d4fc3dbe913812aa/sambow23/SourcePT"
---

> This project uses AI-generated code

This is currently a proxy `shaderapidx9.dll` for a few Source Engine games that wraps the
Source shader API (and later D3D9) to submit the game's rendering to
[OpenRemix](https://github.com/OpenRenderCollective/OpenRemix) through the Remix C API. 

This removes the need to force the engine to run in the fixed function pipeline, so all shader-based systems are supported and are translated when applicable. OpenRemix has its own rasterization pass for sprites and other effects that would not work well in path-tracing and can be integrated seamlessly.

RTX Remix mods from the old version of the project will be supported, and also any lua stools like the Remix API lights, etc for Garry's Mod.

Multiplayer works out of the box since everything lives in the wrapper.

---
### Games the wrapper works with
CI builds one `shaderapidx9.dll` for all 64-bit games (`shaderapidx9-x64.zip`) and one for all 32-bit games, with the bridge (`shaderapidx9-x86.zip`).
