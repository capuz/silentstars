---
repo: "jasontitus/dsv41-loop-eval"
name: "dsv41-loop-eval"
description: "DeepSeek-V4.1 Looped Reasoning (R5-A) 1-command eval kit for M3 Ultra & DGX Sparks"
readmeQualityOk: true
url: "https://github.com/jasontitus/dsv41-loop-eval"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [69, 31]
stars: 181
forks: 19
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 4
recentReleases: 2
createdAt: "2026-12-01T12:16:27Z"
lastCommitAt: "2026-12-07T12:33:17Z"
lastReleaseAt: "2026-12-01T16:35:25Z"
status: "newborn"
tags: []
healthScore: 100
undervaluedScore: 32
maintainers: ["jasontitus", "claude", "JordiPosthumus"]
openGraphImageUrl: "https://opengraph.githubassets.com/78ccc36d53c2c5dfceb61f3711d0a7e0bcbb4f9cb695d5f940716359b439a193/jasontitus/dsv41-loop-eval"
---

# DeepSeek-V4.1 Looped Reasoning (`v41-000060` Open-Channel `v4.1`) — 1-Command Installer & 6-Arm Eval Kit

Drop-in recurrent depth (`~33M` params, `~126 MiB` FP32 / `~66 MB` BF16, `0.006%` of `552B`, looping 12 middle layers `L24–35` with `L36–37` coda and frozen `L38–39` readout — weights on Hugging Face at **[`sliderforthewin/Looped-DeepSeek-V4.1-Flash`](https://huggingface.co/sliderforthewin/Looped-DeepSeek-V4.1-Flash)**) for **`deepseek-ai/DeepSeek-V4.1-Flash-1017`** across three open-source engines:
- **NVIDIA CUDA (`4× >=94 GB` GPUs like `RTX PRO 6000 96GB` / `H100 NVL` / `H200`, `8× 80 GB H100`, or Merged `DGX Sparks`)** — powered by **[`vLLM`](https://github.com/vllm-project/vllm)** (`>= 0.34.1rc1` nightly, `MXFP4` MoE + `FP8` MLA KV cache + **`FULL_DECODE_ONLY` CUDA Graphs** + **fused BF16 Tensor-Core `addmm` LoRA hooks** (`52 -> 13` kernels/layer): `57.6+ tok/s` cold 1-seq / `685–1,136 tok/s` batch) via our zero-fork `dsv41_loop` plugin.
