---
repo: "kryptic-sh/infr"
name: "infr"
description: "Pure-Rust, Vulkan-first LLM inference engine"
readmeQualityOk: true
url: "https://github.com/kryptic-sh/infr"
language: "Rust"
languages: ["Rust"]
languagePcts: [92]
stars: 41
forks: 10
openIssues: 0
closedIssues: 23
watchers: 1
contributors: 7
recentReleases: 7
createdAt: "2026-06-26T07:59:46Z"
lastCommitAt: "2026-12-12T18:44:11Z"
lastReleaseAt: "2026-12-12T10:11:24Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 100
undervaluedScore: 47
maintainers: ["mxaddict", "koukazuapp"]
openGraphImageUrl: "https://opengraph.githubassets.com/dc749e5eeefd3af86addcb4e847bdf8898be76f44c37900126f56189dc5fe23d/kryptic-sh/infr"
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
