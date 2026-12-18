---
repo: "EternalSaga/RGL"
name: "RGL"
description: "A Graphical Learning Repository"
originalDescription: "A Graphical Learning Repository"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/EternalSaga/RGL"
language: "C++"
languages: ["C++"]
languagePcts: [80]
stars: 14
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2024-07-22T07:12:02Z"
lastCommitAt: "2026-12-18T05:52:56Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 63
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/11e31d89f5ca9ecb5d4dc2ed6508f3e239e9161eace7e6360605db9a8f623172/EternalSaga/RGL"
---

# RGL

A modern Vulkan rendering and game engine exploration project. The goal is **a minimal core runtime + pluggable subsystems** (the rendering kernel, physics, scripting, audio, and other subsystems are assembled on demand by the core runtime; a dedicated game editor drives a stateless kernel through an in-process typed protocol; RPC serves only as a QA/debugging surface). Core code lives in `rgl/`.

## Vision

**Everything we do is aimed at making it easy, on top of the "core runtime", to produce the first, second, and third game-type-specific editors based on each game's characteristics.**
