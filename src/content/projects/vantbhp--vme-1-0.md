---
repo: "vantbhp/VME-1.0"
name: "VME-1.0"
description: "VME-1.0: Retrofitting Gemma-4-12B into a 12-24-12 Looped Multimodal Transformer for Vietnamese K-12 Education + Loop-Aware 16GB Quantization & TurboQuant KV Caching (DOI: 10.5281/zenodo.24903721)"
readmeQualityOk: true
url: "https://github.com/vantbhp/VME-1.0"
homepage: "https://vantbhp.github.io"
language: "Python"
languages: ["Python"]
languagePcts: [95]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-06T19:34:53Z"
lastCommitAt: "2026-12-07T12:31:13Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 16
maintainers: ["vantbhp"]
openGraphImageUrl: "https://opengraph.githubassets.com/91a9b248c71bc5ac98d7f1ae303dbfcd050de25892ba7ac47ffac3eef8864af7/vantbhp/VME-1.0"
---

> **"Retrofitting Google's Gemma 4 12B Unified into a System-1/System-2 Looped Transformer (12-24-12 Adaptive Depth) for Vietnamese Multimodal Education — trained on a single 96GB GPU."**

# VME-1.0 — Vietnamese Multimodal Education 1.0

**VME-1.0** (`vantbhp/VME-1.0`) is an open-source, non-commercial research project that upcycles **`google/gemma-4-12B`** (Base, never `-it`) into a **12-24-12 Adaptive-Depth Looped Multimodal Transformer** for Vietnamese K-12 education (**GDPT 2018**, updated per **Thông tư 17/2025/TT-BGDĐT**), trained end-to-end on a **single 96GB GPU** (**AWS EC2 `g7e.4xlarge` — 1× NVIDIA RTX PRO 6000 Blackwell 96GB**) and deployable locally on consumer GPUs in **Mixed-16GB-QAT (~10.2 GB VRAM + TurboQuant-3bit `5.175×` KV)** or **4-bit NF4 (~7.2 GB VRAM)**.

```text
Stage 0 (Init) ──► Stage 1 (SFT) ──► Stage 2 (DPO) ──► Stage 3 (RFT / GRPO) ──► Stage 4 (Adaptive Gate)
   Identity           24-Layer Core     Socratic & RAG    Verifiable Rewards       25–30% Pass-2 Router
 (abs Δ = 0.0)        Full FT (2-pass)  LoRA r=64 Merge   SymPy + Guardrail        BF16/FP8 + 4-bit (~9GB)
```

---
