---
repo: "Radohead/GaudiRun"
name: "GaudiRun"
description: "Multi-model C++20 Direct-SCAL inference engine for Intel Gaudi2 (1x-8x HL-225): DeepSeek-V4.1-Flash & Mistral 5, up to 35.8K tok/s cold prefill, 1M context, NVMe prefix cache, and vision/video."
readmeQualityOk: true
url: "https://github.com/Radohead/GaudiRun"
language: "C++"
languages: ["C++", "C"]
languagePcts: [70, 21]
topics: ["cpp20", "deepseek", "deepseek-v4", "gaudi2", "llm-inference", "moe", "multimodal", "openai-compatible", "intel-gaudi2", "mistral"]
stars: 9
forks: 2
openIssues: 1
closedIssues: 3
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-18T15:16:27Z"
lastCommitAt: "2026-12-21T11:23:35Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 82
undervaluedScore: 24
maintainers: ["Radohead"]
openGraphImageUrl: "https://opengraph.githubassets.com/3b06b2ad6159952534565e59405a2795de311bd429cbeebff663bce3cdcf36ee/Radohead/GaudiRun"
---

# GaudiRun

Standalone C++20 inference engine for **DeepSeek-V4.1-Flash** on 4x and 8x Intel Gaudi2 (HL-225)

**English** | [简体中文](https://github.com/Radohead/GaudiRun/blob/HEAD/README.zh-CN.md)

---

**GaudiRun** is a standalone, OpenAI-compatible C++20 inference engine built primarily for **DeepSeek-V4.1-Flash** (384-expert MoE, 40 layers, 1M context, native vision and video) on 4x and 8x Intel Gaudi2 (HL-225), with no PyTorch, vLLM, or runtime graph compilation. It submits pre-built static Direct-SCAL command buffers straight to Gaudi2 hardware queues, fits a full 1M-token context window even on 4 cards through compressed KV paging and host-RAM offload, and runs the DeepSeek-V4.1-Flash vision tower on the host CPU with zero accelerator HBM overhead. Underneath the flagship `DeepSeek-V4.1-Flash` backend, the runtime, KV paging, prefix caching, adaptive speculation, and serving layers remain strictly model-agnostic so additional MoE and dense architectures can plug in cleanly.

Measured on **DeepSeek-V4.1-Flash** across three operating modes from one server binary:
