---
repo: "spk-c/ninfer-all-rtx4090"
name: "ninfer-all-rtx4090"
description: "Native Qwen4-35B-A3B inference on RTX 4090 (SM89): Heretic V2 IQ3_S/IQ4_XS, MTP, DFlash2, Vision, long context, CUDA 12.9/13.4, Windows/Linux, OpenAI API."
readmeQualityOk: true
url: "https://github.com/spk-c/ninfer-all-rtx4090"
homepage: "https://spk-c.github.io/ninfer-all-rtx4090/"
language: "C++"
languages: ["C++", "Cuda"]
languagePcts: [61, 24]
topics: ["cuda", "gguf", "llm-inference", "rtx4090", "speculative-decoding", "windows", "llm-serving", "local-llm", "nvidia", "openai-compatible"]
stars: 14
forks: 3
openIssues: 0
closedIssues: 4
watchers: 0
contributors: 72
recentReleases: 10
createdAt: "2026-10-20T18:26:27Z"
lastCommitAt: "2026-12-06T12:22:12Z"
lastReleaseAt: "2026-12-01T22:11:08Z"
status: "newborn"
tags: ["hidden_gem", "funded", "release_machine"]
healthScore: 100
undervaluedScore: 61
maintainers: ["iamwavecut", "spk-c", "vmlinuzx"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1427411982/4bff30ad-9ccb-4056-bc20-5745ececf7f7"
fundingLinks: ["GITHUB:https://github.com/iamwavecut"]
discussionCount: 4
---

# NInfer-all RTX 4090 — Qwen4 & local LLM inference

Native C++/CUDA inference for **Qwen4-35B-A3B on NVIDIA RTX 4090 (24 GB)**.
Windows and Linux, SM89 CUDA 12.9/13.4, DFlash2, MTP, vision, quantized KV cache,
long-context serving and an OpenAI-compatible local API. An independently maintained
fork of [NInfer-all](https://github.com/iamwavecut/ninfer-all), with reproducible
benchmarks and model-specific numerical validation.

**[Download latest stable](https://github.com/spk-c/ninfer-all-rtx4090/releases/latest)** ·
[Website](https://spk-c.github.io/ninfer-all-rtx4090/) ·
[Hugging Face collection](https://huggingface.co/collections/SPK1337/ninfer-rtx-4090-qwen4-and-local-llm-models-6b0aa2a573427605f5acb6f8) ·
[Install](#install-with-your-package-manager) · [Qwen4 setup](#quick-start) ·
[Benchmarks](#rtx-4090-benchmarks) · [Documentation](https://github.com/spk-c/ninfer-all-rtx4090/blob/HEAD/docs/README.md)
