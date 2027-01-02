---
repo: "yieldspace/kiri-runtime"
name: "kiri-runtime"
description: "the standalone, zero-allocation inference runtime for KIRI-family quantized models, running seamlessly across C/C++20, Rust, Python, and Web browsers (Core WebGPU & 526 KB zero-import WASM32+SIMD128)."
readmeQualityOk: true
url: "https://github.com/yieldspace/kiri-runtime"
language: "C++"
languages: ["C++", "Python"]
languagePcts: [35, 20]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 6
createdAt: "2026-12-31T05:28:32Z"
lastCommitAt: "2027-01-02T10:37:55Z"
lastReleaseAt: "2027-01-02T10:26:23Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 52
maintainers: ["sizumita", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/5103039d4c4f332d492cdbf0a881bab32d043374b68d596a0477273c8a2d3ba5/yieldspace/kiri-runtime"
---

# kiri-runtime

**English** | [日本語](https://github.com/yieldspace/kiri-runtime/blob/HEAD/README_JA.md)

**Zero-dependency, static-arena inference runtime for KIRI-compressed models — running LLMs, streaming ASR, and neural TTS across C/C++20, CUDA, Apple Metal, Rust, NumPy-only Python, and Web browsers (Core WebGPU + 0-import WASM32+SIMD128).**

> **Live Browser Playground (0 install, 100% local):**
> Try **Qwen3-0.6B** shrunk from **1.2 GB FP16 → 309 MB (3.9× smaller)** with Thinking Mode (`/think` ↔ `/no_think`), live telemetry HUD (`0` heap allocs), WebGPU ↔ WASM switching, and offline Cache API support at **[https://yieldspace.github.io/kiri-runtime/#demo](https://yieldspace.github.io/kiri-runtime/#demo)**.

---

## Verified Benchmarks

Measured on NVIDIA RTX 5090 (Native CUDA Graph, `sm_120`, CUDA 13.2) and Chrome on Apple Silicon M4 (Core WebGPU + 0-import WASM, zero server round-trips):
