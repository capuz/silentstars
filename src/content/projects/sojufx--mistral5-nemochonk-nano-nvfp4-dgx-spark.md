---
repo: "sojufx/Mistral5-NemoChonk-Nano-NVFP4-DGX-Spark"
name: "Mistral5-NemoChonk-Nano-NVFP4-DGX-Spark"
description: "Mistral 5 Nano (NemoChonk 95B-A7B) NVFP4 on one DGX Spark: ~90 tok/s single, ~220 tok/s at 4 users, 1M context"
readmeQualityOk: true
url: "https://github.com/sojufx/Mistral5-NemoChonk-Nano-NVFP4-DGX-Spark"
language: "Python"
languages: ["Python"]
languagePcts: [66]
stars: 11
forks: 1
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2026-12-17T21:47:17Z"
lastCommitAt: "2026-12-22T08:52:03Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 16
maintainers: ["sojufx"]
openGraphImageUrl: "https://opengraph.githubassets.com/c640e56ac3a40984d77ebdb2eefeef047d1c609f7a2b2450b9a9918d109c546a/sojufx/Mistral5-NemoChonk-Nano-NVFP4-DGX-Spark"
---

# Mistral 5 Nano (NemoChonk 95B-A7B) NVFP4 on One DGX Spark: ~90 tok/s single, ~220 tok/s at 4, 1M context

This is my production setup for [Mistral 5 Nano Preview](https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview) on one NVIDIA DGX Spark (GB10, sm_121). It uses my NVFP4 checkpoint [sojufx/NemoChonk-Nano-95B-A7B-Preview-NVFP4](https://huggingface.co/sojufx/NemoChonk-Nano-95B-A7B-Preview-NVFP4) and Mistral's vLLM fork with my patches for sm_121:

- When writing (decode steps of 1–8 tokens), the routed experts run in 2.25-bit with [andginja's](https://github.com/andginja/spark.cu) weights and kernels. Prompts and the drafter use my 4-bit NVFP4 experts on FlashInfer's native FP4 kernels.
- The BF16 trunk is quantized to NVFP4 at load. Only the output head, the MTP layer and the sparse-attention indexer are FP8.
- The output head is 8-bit and still returns FP32 logits. When decoding, a 2-bit copy screens the vocabulary first and the 8-bit head rescores only the candidates exactly.
- The drafter's own experts run on FlashInfer's b12x kernel.
- The built-in MTP drafter runs at depth 1, scores only the 32K most used tokens and samples its guess.
