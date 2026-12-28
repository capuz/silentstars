---
repo: "ZackO2o/NaiZi"
name: "NaiZi"
description: "100% Native Zero-Loss Pure Rust + Blackwell sm_121a Inference Engine for 4x DGX Spark (GB10) @ 2200 MHz | 290.7 tok/s Structured Decode | 17,118 tok/s Cold Prefill | 12/12 Quality | 0.815956 Exact NLL | 1M Context | 1166/1166 0-Spill SASS"
readmeQualityOk: true
url: "https://github.com/ZackO2o/NaiZi"
language: "Rust"
languages: ["Rust", "Cuda"]
languagePcts: [49, 48]
topics: ["blackwell", "cuda", "deepseek", "dgx-spark", "llm-inference", "mxfp4", "mxfp8", "rdma", "roce", "rust"]
stars: 110
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 15
recentReleases: 9
createdAt: "2026-12-21T06:15:47Z"
lastCommitAt: "2026-12-28T12:12:17Z"
lastReleaseAt: "2026-12-28T12:12:38Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 90
undervaluedScore: 28
maintainers: ["ZackO2o"]
openGraphImageUrl: "https://opengraph.githubassets.com/9a6acbe60b9519f76c203f2773fcf6efc60ec933ae65f5536478096e2d377fab/ZackO2o/NaiZi"
---

---

## 1. At-a-Glance Scorecard (`4× NVIDIA DGX Spark GB10 · 2200 MHz Locked · 800GbE ConnectX-7`)

> **Why NaiZi?** Most engines sacrifice accuracy with lossy quantization or stall when someone uploads a giant codebase. **NaiZi** loads **official unmodified Hugging Face weights** with **zero Python** and delivers datacenter-grade speed on 4 compact desktop GB10 nodes locked at a cool, thermally sustainable **`2200 MHz`**.

| Capability | Verified Result | What This Means in Plain English | Technical Scope & Evidence |
| :--- | :---: | :--- | :--- |
| **Single-User Typing Speed (`C=1`, `v1.5.0`)** | **`290.7 tok/s`** | **`7×` faster than human reading speed** on structured JSON; **`103.9 tok/s`** code & **`71.8 tok/s`** prose | `v1.5.0` lossless (`KL = 0`, `5/5` all gates): Structured **`290.7`** · Code **`103.9`** · Prose **`71.8 tok/s`** · Staggered C4 **`15.31 s`** |
| **Cold Reading Speed (`cached = 0`, `v1.5.0`)** | **`17,118 tok/s`** | Reads an entire **25,000-word book in `1.95 s`** from scratch (zero cache) | `v1.5.0` pure BF16 `ldmatrix.x4` + PDL: `64K` **`16,956`** · `128K` **`17,058`** (peak **`17,118`**) · `256K` **`16,986 tok/s`** |
