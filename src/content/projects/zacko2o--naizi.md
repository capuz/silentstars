---
repo: "ZackO2o/NaiZi"
name: "NaiZi"
description: "100% Native Pure Rust + Blackwell sm_121a Inference Engine for 4x DGX Spark (GB10) @ 2200 MHz | SparkIndex 90.8 Default / 87.4 --strict (Unchanged + Full Features, 12/12 Quality) | 17,512 tok/s Prefill | 1M Context | 487/487 0-Spill SASS"
readmeQualityOk: true
url: "https://github.com/ZackO2o/NaiZi"
language: "Cuda"
languages: ["Cuda", "Rust"]
languagePcts: [49, 48]
topics: ["blackwell", "cuda", "deepseek", "dgx-spark", "llm-inference", "mxfp4", "mxfp8", "rdma", "roce", "rust"]
stars: 74
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 15
recentReleases: 8
createdAt: "2026-12-21T06:15:47Z"
lastCommitAt: "2026-12-27T18:23:35Z"
lastReleaseAt: "2026-12-27T17:27:01Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 29
maintainers: ["ZackO2o"]
openGraphImageUrl: "https://opengraph.githubassets.com/04439dab78c43ca03dfb090cec31732318e9931cd4ddbd6aafbb13612725dc64/ZackO2o/NaiZi"
---

---

## 1. At-a-Glance Scorecard (`4× NVIDIA DGX Spark GB10 · 2200 MHz Locked · 800GbE ConnectX-7`)

> **Why NaiZi?** Most engines sacrifice accuracy with lossy quantization or stall when someone uploads a giant codebase. **NaiZi** loads **official unmodified Hugging Face weights** with **zero Python** and delivers datacenter-grade speed on 4 compact desktop GB10 nodes locked at a cool, thermally sustainable **`2200 MHz`**.

| Capability | Verified Result | What This Means in Plain English | Technical Scope & Evidence |
| :--- | :---: | :--- | :--- |
| **SparkModelBench Protocol 5 (`2200 MHz`)** | **`85.3` / `83.5` (`--strict`)** | **`12/12` Quality (`16.0/16.0`) · `0.87075` Strict NLL · `Unchanged` + `Full Features` (`--strict`)** | Default `v1.2.0` (`5cbd3dc`, `85.3`) · Strict BF16 **`v1.4.0`** (`2c05735`, **`83.5`**, **`15,429 tok/s` +30.5% cold prefill**, `6/6` + `8/8` reasoning supplement PASS) |
