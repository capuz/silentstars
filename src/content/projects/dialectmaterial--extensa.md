---
repo: "dialectmaterial/extensa"
name: "extensa"
description: "Local AI engine & coding stack for Qwen4-35B-A3B and NemoChonk Nano on 8–32 GB GPUs. Up to 1,542 tok/s on RTX 5090 and 432 tok/s on 8 GB laptops."
readmeQualityOk: true
url: "https://github.com/dialectmaterial/extensa"
homepage: "https://extensa.run"
language: "C++"
languages: ["C++", "Cuda"]
languagePcts: [68, 23]
topics: ["blackwell", "cuda", "dflash2", "inference-engine", "llm-inference", "moe", "nvfp4", "openai-api", "qwen4", "speculative-decoding"]
stars: 443
forks: 54
openIssues: 7
closedIssues: 15
watchers: 4
contributors: 11
recentReleases: 10
createdAt: "2026-12-04T14:53:03Z"
lastCommitAt: "2027-01-01T11:43:46Z"
lastReleaseAt: "2026-12-31T21:24:34Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "release_machine"]
healthScore: 92
undervaluedScore: 29
maintainers: ["dialectmaterial", "Saksham576", "ulrikadam"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1483635414/44cb02fd-781f-4918-bda3-d81d7fa05417"
discussionCount: 2
---

— René Descartes, <em>Principles of Philosophy</em>, Part II, §21 (1644)

**Extensa** is a local AI coding stack for **Qwen4-35B-A3B** and **Mistral 5 / NemoChonk-Nano-95B-A7B**: native C++/CUDA engine, coding LoRA, and speculative drafters built to run locally from raw Hugging Face safetensors. Up to **1,542 tok/s** on an RTX 5090 and **432 tok/s** on an 8 GB laptop GPU on Qwen4-35B-A3B at 131K context, plus **NemoChonk-Nano-95B-A7B** on 8–32 GB GPUs with zero repacking.

- **01 · [Extensa Engine](https://github.com/dialectmaterial/extensa):** Native C++/CUDA runtime that loads raw Hugging Face weights directly with no conversion. Scales from an 8 GB laptop GPU to a 32 GB workstation, serving OpenAI, Anthropic, and Gemini APIs.
- **02 · [Extensa Coding LoRA](https://huggingface.co/dialectmaterial/Qwen4-35B-A3B-Extensa-LoRA):** A 45 MiB coding adapter trained from scratch to keep long agent sessions on track, cutting 30-turn coding loops and finishing tasks 22% faster at zero extra VRAM.
