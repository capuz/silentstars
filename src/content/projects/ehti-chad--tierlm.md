---
repo: "EHTi-Chad/tierlm"
name: "tierlm"
description: "Fast local LLMs on any PC: puts every part of the model in the preferred memory location (VRAM, RAM, and SSD)."
readmeQualityOk: true
url: "https://github.com/EHTi-Chad/tierlm"
homepage: "https://tierlm.com"
language: "C++"
languages: ["C++"]
languagePcts: [68]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-27T16:48:16Z"
lastCommitAt: "2026-12-04T19:51:25Z"
lastReleaseAt: "2026-11-03T17:43:36Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 60
maintainers: ["EHTi-Chad", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/4e76cc3d396c0584347b4694b0b65e29736121b2c272abbf4fa5d3a2adba8ea5/EHTi-Chad/tierlm"
discussionCount: 0
---

# tierlm

**A performance-first local LLM engine: it puts every part of a model in the preferred memory location. Big
models run as fast as your PC allows, and your RAM, not your GPU, sets how big you can go.**

tierlm is written from scratch in C++ by **Claude** (Anthropic's AI), with **Chad Jameson (EHTi)** directing
the project, making the design calls, and testing and debugging it on real hardware. It uses
[ggml](https://github.com/ggml-org/ggml)'s math kernels, with a few small changes that are all listed and explained
in [docs/GGML_CHANGES.md](https://github.com/EHTi-Chad/tierlm/blob/HEAD/docs/GGML_CHANGES.md); the tokenizers, model graphs, KV cache, memory planner, vision
encoder, server and web page are all tierlm's own. It does not use llama.cpp.
