---
repo: "SergiioB/xe-serve"
name: "xe-serve"
description: "Standalone C++20 / Intel Level-Zero LLM inference engine with native EXL3 & XeBit support for Intel Arc Battlemage Xe2 GPUs (B570/B580/Pro B50/B60/B65/B65 Super/B70)."
readmeQualityOk: true
url: "https://github.com/SergiioB/xe-serve"
language: "C++"
languages: ["C++", "C"]
languagePcts: [66, 23]
topics: ["cpp20", "intel-arc", "intel-xpu", "level-zero", "llm-inference", "openai-api", "quantization", "speculative-decoding", "xebit", "battlemage"]
stars: 124
forks: 31
openIssues: 21
closedIssues: 65
watchers: 1
contributors: 18
recentReleases: 10
createdAt: "2026-12-03T23:11:36Z"
lastCommitAt: "2026-12-17T10:21:35Z"
lastReleaseAt: "2026-12-05T07:11:26Z"
status: "newborn"
tags: ["solo_builder", "funded", "release_machine"]
healthScore: 87
undervaluedScore: 35
maintainers: ["SergiioB"]
openGraphImageUrl: "https://opengraph.githubassets.com/ed6004ae0c40b9ef12d6f067fd5cdc96e92f4907e46bd583cb96abf92746f554/SergiioB/xe-serve"
fundingLinks: ["KO_FI:https://ko-fi.com/sergiiobs"]
---

**`xe-serve`** is a standalone C++20 LLM inference engine built directly on Intel **Level-Zero** with prebuilt, hard-gated **0-spill Xe2** kernels for **discrete Intel Arc Battlemage GPUs (`B570`, `B580`, `Pro B50`, `Pro B60`, `Pro B65`, `Pro B65 Super`, `Pro B70`) on Linux**.

- **Standard Hugging Face weights — zero proprietary baking:** Run public **EXL3 (`mul1`)** checkpoints straight off Hugging Face across **all 7 model families** with zero offline conversion or 100+ GB prep step (every XeBit tier and native DeepSeek FP8/MXFP4 also stay supported).
- **Zero Intel oneAPI, SYCL, Python, or PyTorch:** Ships as a small C++20 binary (`g++` + `libze1`) + SHA-256-verified 99-file AOT kernel pack (`bmg_g21` + `bmg_g31` + SPIR-V). Installs in seconds with no multi-GB compiler SDK.
- **Built for every Battlemage card & `16 GB` RAM PCs — not only 32 GB workstation rigs:** Dynamic 3-tier `VRAM -> RAM -> O_DIRECT NVMe` MoE streaming, `9.54 GiB` `LM4` PLE tables, and NVMe prefix-cache spillover bring `Qwen4-35B-A3B` to `10–16 GB` Arc cards and modest host RAM (and `748B` DeepSeek-V4.1-Flash to `2× Pro B70`).
