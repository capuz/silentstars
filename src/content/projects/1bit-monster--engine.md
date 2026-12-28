---
repo: "1bit-MONSTER/engine"
name: "engine"
description: "One binary to rule them all: local LLMs on AMD Strix Halo (Ryzen AI MAX+ 395). Runs any model on the Radeon 8060S GPU and the XDNA 2 NPU, embedded in Lemonade Server. Boot a USB stick and go. Apache-2.0."
readmeQualityOk: true
url: "https://github.com/1bit-MONSTER/engine"
homepage: "https://1bit.gg/"
language: "C++"
languages: ["C++", "Python", "Shell"]
languagePcts: [37, 31, 24]
topics: ["amd", "gguf", "llm-inference", "local-llm", "npu", "openai-api", "quantization", "ryzen-ai", "strix-halo", "hrx"]
stars: 17
forks: 2
openIssues: 6
closedIssues: 883
watchers: 0
contributors: 5
recentReleases: 7
createdAt: "2026-09-22T18:48:20Z"
lastCommitAt: "2026-12-28T16:15:08Z"
lastReleaseAt: "2026-12-28T02:17:33Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 57
maintainers: ["bong-water-water-bong"]
openGraphImageUrl: "https://opengraph.githubassets.com/b2459bf0848185f87c317afb0203f035d4ba3297500b5a025d37ed81b2aee0b1/1bit-MONSTER/engine"
discussionCount: 8
---

# 1bit engine: local LLM inference on AMD Strix Halo (Ryzen AI MAX+ 395)

One binary to rule them all. The 1bit engine is a model-agnostic local LLM inference engine for the AMD Ryzen AI
MAX+ 395 (Strix Halo) on Linux. It serves models on the Radeon 8060S iGPU through AMD's HRX runtime and Loom model
programs, and on the XDNA 2 NPU through our own NPU runtime, as a backend of AMD's
[Lemonade Server](https://github.com/lemonade-sdk/lemonade) and its OpenAI-compatible API. Boot a USB stick, and the
machine serves local LLMs on its GPU and NPU.

## Get started

1. Download `1bit-os-<version>.img.zst` and `SHA256SUMS` from the
   [latest release](https://github.com/1bit-MONSTER/engine/releases/latest).
2. Verify it, unpack it, and write it to the whole USB disk (16 GB or more; `/dev/sdX` is the stick, not a partition):

   ```sh
   sha256sum -c SHA256SUMS --ignore-missing
   zstd -d 1bit-os-<version>.img.zst
   sudo dd if=1bit-os-<version>.img of=/dev/sdX bs=4M conv=fsync status=progress
   ```
