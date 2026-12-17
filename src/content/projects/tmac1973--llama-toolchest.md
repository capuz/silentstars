---
repo: "tmac1973/llama-toolchest"
name: "llama-toolchest"
description: "A lightweight WebUI for building, running, and managing llama.cpp and other GPU based workloads"
readmeQualityOk: true
url: "https://github.com/tmac1973/llama-toolchest"
homepage: "https://tmac1973.github.io/llama-toolchest/"
language: "Go"
languages: ["Go"]
languagePcts: [82]
stars: 16
forks: 1
openIssues: 16
closedIssues: 92
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-03-07T18:52:25Z"
lastCommitAt: "2026-12-17T22:56:00Z"
lastReleaseAt: "2026-05-04T20:32:54Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 58
maintainers: ["tmac1973", "github-actions[bot]", "myklup"]
openGraphImageUrl: "https://opengraph.githubassets.com/53f6e177f9d2db78b7e68cd866353320de5225f20dcd8b9a317dfc830f85e80e/tmac1973/llama-toolchest"
discussionCount: 0
---

# Llama Toolchest

Click this screenshot to watch the explainer video:

A self-hosted web app for running local AI models on your own GPUs. Llama Toolchest builds the inference engines from source, downloads their models, works out what fits in VRAM, and serves everything behind one OpenAI-compatible API.

It started as a front end for [llama.cpp](https://github.com/ggml-org/llama.cpp), and llama.cpp is still the default engine. Today it also runs:

- **Curated llama.cpp forks** that are much faster than upstream for the models they were tuned for.
- **[Radiance](https://codeberg.org/StillDeadcode/radiance)**, an inference server for AMD GPUs with its own model format (experimental).
- **[stable-diffusion.cpp](https://github.com/leejet/stable-diffusion.cpp)** for image and video generation, image editing and upscaling.
- **[acestep.cpp](https://github.com/ServeurpersoCom/acestep.cpp)** for music.
- **[ACE Music](https://acemusic.ai)** v1 Flash for music on AMD GPUs, run in a container and served through `/v1/music/jobs`.
- **External endpoints**: any OpenAI-compatible server you run yourself, routed through the same address and API key.
