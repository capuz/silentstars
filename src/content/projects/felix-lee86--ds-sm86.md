---
repo: "Felix-lee86/DS_SM86"
name: "DS_SM86"
description: "Dolsoe Engine (DS_SM86): A direct Rust + CUDA inference engine that pushes weight scale, ultra-long context (128K~1M), and speed to physical limits on a single consumer GPU (sm_86, 12GB~24GB)"
originalDescription: "돌쇠엔진 (DS_SM86): 단일 소비자 GPU(sm_86, 12GB~24GB)에서 가중치 체급·초장문 컨텍스트(128K~1M)·속도를 물리 한계까지 끌어쓰는 직접(Direct) Rust + CUDA 추론 엔진"
descriptionLang: "ko"
readmeQualityOk: true
url: "https://github.com/Felix-lee86/DS_SM86"
language: "Rust"
languages: ["Rust", "Cuda"]
languagePcts: [67, 28]
stars: 7
forks: 1
openIssues: 3
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-12-20T14:26:01Z"
lastCommitAt: "2026-12-29T11:59:48Z"
lastReleaseAt: "2026-12-26T18:47:08Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 70
undervaluedScore: 46
maintainers: ["Felix-lee86"]
openGraphImageUrl: "https://opengraph.githubassets.com/435ad0f6a66e490e615ea2fdae298e6cce7bf0ff73ed6b482af4102ff7a0fe76/Felix-lee86/DS_SM86"
---

# Dolsoe Engine (DS_SM86) — Ultra-efficient direct Rust + CUDA inference engine for weights and context on a single GPU

## Goal and definition

- **Goal:** On **a single consumer NVIDIA GPU (`sm_86`, 12GB / 16GB / 24GB)** without multi-GPU or enterprise cards, simultaneously push **model scale (weights) × ultra-long context (128K~1M) × real-time speed** to physical limits.
- **Definition (Direct Engine):** Drives a Rust host directly with offline `sm_86` `.cubin` files (**19 cubins / 588 tests PASS · all `spill 0 B`**) without a Python runtime or general-purpose framework layer. Integrates into a single binary (`ds-server`): **FITQ 2.0 unified 16-type codec (`fq0p5`..`fq6`, `plain8`, `int8row`) + FITQ 1.0 backward compatibility** · Zero-VRAM vision (`+0 B`) · long-context O(1) sparse/INT8 KV · DFlash2/DFly2.1 speculative decoding.
- Provides OpenAI/Anthropic-compatible HTTP/SSE APIs (text, vision `image_url`, tool calls) and a built-in Korean UI, with automatic format and model branching by `fitq_manifest.json` / `model.fitq`.
