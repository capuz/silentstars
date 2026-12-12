---
repo: "bpx03/QEngine"
name: "QEngine"
description: "Fast open-source (MIT) LLM engine in C++/CUDA for NVIDIA RTX 3000/4000/5000 cards, on Linux and Windows (simple installer with a local chat). Seven models, one OpenAI/Anthropic-compatible server: Qwen4-35B-A3B, Qwen3.8-Flash-Next, Qwen3.8-27B, DeepSeek-V4.1-Flash, GLM-5.3-Flash, gpt-oss-120B, Inkling-2-Mini. Up to 1M context."
readmeQualityOk: true
url: "https://github.com/bpx03/QEngine"
language: "Cuda"
languages: ["Cuda", "C++", "Python"]
languagePcts: [48, 29, 21]
topics: ["cuda", "inference", "llm", "openai-api", "qwen", "rtx-3090", "speculative-decoding", "anthropic-api", "deepseek", "glm"]
stars: 199
forks: 26
openIssues: 19
closedIssues: 73
watchers: 5
contributors: 1
recentReleases: 10
createdAt: "2026-10-22T07:07:21Z"
lastCommitAt: "2026-12-12T18:48:09Z"
lastReleaseAt: "2026-11-01T13:09:17Z"
status: "newborn"
tags: ["solo_builder", "funded", "release_machine", "under_pressure"]
healthScore: 75
undervaluedScore: 28
maintainers: ["bpx03"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1429373527/099ac3cb-352c-49cd-9345-40527263321e"
fundingLinks: ["GITHUB:https://github.com/bpx03", "BUY_ME_A_COFFEE:https://buymeacoffee.com/bpx03"]
discussionCount: 9
---

# QEngine

  Hazelhof, bolhaskutya, Predictor Andrzej (also known as Jensen Huang and Sam Altman), HenryK, paul, voidwalker, eddietheengineer, Jun, L2892, shaxs, florett</sub>

QEngine is an open-source (MIT) inference engine for seven models on NVIDIA RTX 3000, 4000 and 5000 series cards, with
nothing extra to install or set for any of them (tuned on the RTX 3090). It runs on **Linux and Windows**: on Windows a
simple installer sets up Qwen4-35B-A3B, Qwen3.8-Flash-Next and Qwen3.8-27B with a local chat and control panel, and
needs only the NVIDIA driver ([Windows](https://github.com/bpx03/QEngine/blob/HEAD/docs/windows.md)); the other models are Linux only for now. One server serves any of them through an
**OpenAI-compatible** and an **Anthropic-compatible** API (it works with agent clients such as Claude Code). The
C++/CUDA engines are built as shared libraries; the Python server loads them and handles the API, tool calls,
structured output, scheduling and caching.
