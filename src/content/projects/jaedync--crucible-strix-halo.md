---
repo: "jaedync/crucible-strix-halo"
name: "crucible-strix-halo"
description: "Native C++/HIP and Rust inference engine for AMD Strix Halo (gfx1151). Serves Mistral 5 Nano (NemoChonk), Qwen4, Qwen3.8 Flash-Next, GLM-5.3, and DeepSeek-V4.1 over OpenAI and Anthropic APIs with exact speculative decoding and a unified dynamic GPU KV pool."
readmeQualityOk: true
url: "https://github.com/jaedync/crucible-strix-halo"
language: "C++"
languages: ["C++", "Rust"]
languagePcts: [44, 24]
topics: ["amd", "amd-apu", "cpp20", "exl3", "gfx1151", "hip", "inference-engine", "llm-inference", "local-llm", "openai-compatible"]
stars: 237
forks: 36
openIssues: 13
closedIssues: 70
watchers: 2
contributors: 26
recentReleases: 10
createdAt: "2026-10-15T13:03:49Z"
lastCommitAt: "2026-12-29T15:42:46Z"
lastReleaseAt: "2026-11-03T23:38:55Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 97
undervaluedScore: 31
maintainers: ["jaedync", "Strix-Notes", "AGrunewald"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1420739467/aa8209e8-612b-4eec-94db-cb2158efa452"
discussionCount: 3
---

Crucible is a native C++/HIP and Rust inference engine for AMD Strix Halo (`gfx1151`).

| Model | Pack (bold = measured) | 16K prefill<br>(tok/s) | 1 stream<br>T=0 / sampled (tok/s) | Copy (T=0)<br>(tok/s) | Multi-stream<br>T=0 / sampled (tok/s) |
|---|---|---:|---:|---:|---:|
| **[NemoChonk Nano (Mistral 5 Nano)](https://github.com/jaedync/crucible-strix-halo/blob/HEAD/docs/models/nemochonk.md)**<br>MTP-5/3 | **`full-k54`** + 4-to-6-bit GDP native prefill (vision)<br>96 to 128 GB · 1M ctx | **3,472** | **91.6 / 84.9** | **135.8** | **205.9 / 191.1**<br>8 streams |
| **[Qwen 4 35B](https://github.com/jaedync/crucible-strix-halo/blob/HEAD/docs/models/qwen4.md)**<br>MTP-7 | EXL3 **`4.08 HQ`**, `4.5`, `5.05 bpw` (vision)<br>64 to 128 GB · 1M ctx | **4,673** | **126.2 / 117.9** | **365.4** | **513.4 / 467.7**<br>16 streams |
| **[Qwen 3.8 Flash Next](https://github.com/jaedync/crucible-strix-halo/blob/HEAD/docs/models/flash-next.md)**<br>MTP-7 | EXL3 `3.05`, **`4.05`**, `4.18 bpw` (vision)<br>96 to 128 GB · 262K native (`524K` YaRN, no `--state-dir`) | **2,367** | **81.2 / 77.7** | **196.6** | **177.3 / 170.7**<br>8 streams |
