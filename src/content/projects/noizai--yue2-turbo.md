---
repo: "NoizAI/YuE2-Turbo"
name: "YuE2-Turbo"
description: "Fast, concurrent inference for YuE2. Same model and recipe: 1.68× faster per song, 3.31× more songs per GPU."
readmeQualityOk: true
url: "https://github.com/NoizAI/YuE2-Turbo"
homepage: "https://noiz.ai/lp/yue2"
language: "Python"
languages: ["Python"]
languagePcts: [97]
topics: ["audio-generation", "cuda", "inference", "model-serving", "music-generation", "pytorch", "vllm"]
stars: 151
forks: 30
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-09-21T11:25:28Z"
lastCommitAt: "2026-12-28T13:35:17Z"
status: "thriving"
tags: []
healthScore: 55
undervaluedScore: 10
maintainers: ["Ksuriuri", "lintsinghua", "babysor"]
openGraphImageUrl: "https://opengraph.githubassets.com/ad3c6646e308ea0cbd2ac070dd6c1b7ea3f679a01ed7255180bc45051b9c9b54/NoizAI/YuE2-Turbo"
---

> **No GPU handy?** Try YuE2 free in your browser at **[NOIZ × YuE2 Studio](https://yue.noizai.net/)** (Text-to-Song, AI Song Cover & Instrumental), or use the commercially licensed studio at **[noiz.ai/lp/yue2](https://noiz.ai/lp/yue2)** and hosted **[Text-to-Music API](https://developers.noiz.ai/docs-text-to-music)**.

**YuE2-Turbo is an inference acceleration and serving layer for [YuE2](https://github.com/multimodal-art-projection/YuE).** It keeps the released `YuE2-3B` weights and the standard generation recipe (BF16, 32 flow-matching steps) and replaces how they are executed: the autoregressive stages run on **vLLM**, all weights stay **resident on the GPU**, acoustic synthesis is **batched across requests**, and an **HTTP job API + browser Studio** turn one GPU into a concurrent song-generation service.

| Scenario | Original YuE2 | YuE2-Turbo | Speedup |
|---|---:|---:|---:|
| Single request (RTF, lower is better) | 0.290 | 0.173 | **1.68×** |
| 4 concurrent requests (system RTF) | 0.317 | 0.096 | **3.31×** |
