---
repo: "kryptic-sh/infr"
name: "infr"
description: "Pure-Rust, Vulkan-first LLM inference engine"
readmeQualityOk: true
url: "https://github.com/kryptic-sh/infr"
language: "Rust"
languages: ["Rust"]
languagePcts: [91]
stars: 40
forks: 9
openIssues: 0
closedIssues: 23
watchers: 1
contributors: 6
recentReleases: 5
createdAt: "2026-06-26T07:59:46Z"
lastCommitAt: "2026-12-09T16:27:05Z"
lastReleaseAt: "2026-12-07T03:50:00Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 100
undervaluedScore: 47
maintainers: ["mxaddict"]
openGraphImageUrl: "https://opengraph.githubassets.com/9d7d90b055b4bd7ad23e4508c7fdcf75cd46236abe115f47330deac0b5dea39e/kryptic-sh/infr"
fundingLinks: ["GITHUB:https://github.com/mxaddict", "KO_FI:https://ko-fi.com/mxaddict"]
discussionCount: 1
---

# infr

Pure-Rust LLM inference engine. Vulkan-first, built to run on any mainstream
GPU.

> Early WIP. The engine is Rust; GPU work goes through Vulkan (`ash`, SPIR-V
> shaders) or Metal (MSL shaders), with no CUDA and no llama.cpp underneath. A
> source build also compiles the C and C++ code some dependencies carry.

## Goal

A from-the-metal inference server that works across AMD / NVIDIA / Intel
(Vulkan) and Apple (native Metal), plus a CPU reference — three backends behind
one `Backend` trait.
