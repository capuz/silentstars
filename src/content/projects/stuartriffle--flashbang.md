---
repo: "StuartRiffle/Flashbang"
name: "Flashbang"
description: "A local inference server for select language models, including Qwen 3.8 Flash Next, DeepSeek 4.1 Flash 1214, Inkling 2 Mini, and GLM 5.3 Flash"
readmeQualityOk: true
url: "https://github.com/StuartRiffle/Flashbang"
language: "C++"
languages: ["C++"]
languagePcts: [50]
stars: 24
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-20T23:46:44Z"
lastCommitAt: "2026-12-17T05:27:17Z"
lastReleaseAt: "2026-12-05T18:44:42Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 43
maintainers: ["StuartRiffle"]
openGraphImageUrl: "https://opengraph.githubassets.com/92a4508435dfa9d34a0c4763151cd9a6a8b9f8c4ab2613533dda5679dfac36d0/StuartRiffle/Flashbang"
---

# Flashbang

Flashbang is a local AI model server with built-in profiling tools. It's optimized for throughput with lots of concurrent agents.

On Windows, the server is an app that runs in the system tray. The dashboard and settings can be found at `http://127.0.0.1:11434` by default. The server is OpenAI-compatible and works with standard coding harnesses.

## Features

- Realtime scheduling dashboard
- Expert cache monitor/telemetry
- Paged KV cache
- Automatic prompt caching
- Splits layers across multiple GPUs
- Concurrency limited only by DRAM
- Speculative decoding, multiple steps
- Vision support
- Image generation, beside the language model or alone
- LoRAs for the image model, several at once, with a search of Civitai
- Long context (up to 1M) for supported models
- SIMD kernel variants for multiple intruction sets
- All common block compression formats
- N-gram streaming and caching
- Demand-loading of experts
- Can run models larger than memory

## Limitations

- Only specific packaged models are supported (list below)
- Only one language model and one image model can be loaded/served per instance of Flashbang
- Not widely tested, there are sure to be bugs
