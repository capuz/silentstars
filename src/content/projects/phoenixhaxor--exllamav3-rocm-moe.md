---
repo: "phoenixhaxor/exllamav3-rocm-moe"
name: "exllamav3-rocm-moe"
description: "ExLlamaV3 on ROCm/RDNA3 (RX 7900 XTX) tuned for large MoE models with CPU/RAM/SSD offload (Qwen3.8-Flash-Next)"
readmeQualityOk: true
url: "https://github.com/phoenixhaxor/exllamav3-rocm-moe"
language: "Python"
languages: ["Python", "Cuda"]
languagePcts: [68, 23]
stars: 7
forks: 4
openIssues: 0
closedIssues: 4
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-09-26T02:26:42Z"
lastCommitAt: "2026-11-30T12:39:20Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 62
maintainers: ["phoenixhaxor", "loxdude"]
openGraphImageUrl: "https://opengraph.githubassets.com/14b84667858510ea8b359564bb8067edcced410500907cc526ec321aae8c13be/phoenixhaxor/exllamav3-rocm-moe"
---

# exllamav3 on AMD RDNA3: large MoE models with CPU / RAM / SSD offload

This repository is the MoE branch of [exllamav3-rocm](https://github.com/phoenixhaxor/exllamav3-rocm) (a
ROCm/HIP port of [exllamav3](https://github.com/turboderp-org/exllamav3) for RDNA3). It adds what it takes to
run a model much larger than the GPU, **Qwen3.8-Flash-Next** (125B MoE, 512 experts, 6B active, plus a 51B
hashed n-gram embedding table), on one RX 7900 XTX (24 GB) with 60 GB of system RAM:

- the hottest experts of every layer stay in VRAM, the rest run on the CPU (AVX-512 VNNI/VBMI kernel reading
  EXL3 `mul1` weights straight from RAM), overlapped with the GPU's own experts;
- the n-gram embedding table (33 GB at 3.05 bpw) stays on disk and is gathered per token from the page cache;
- RDNA3 kernels for the MoE decode path, the gated-residual hyper-connections and the router.

Everything from the dense port (Qwen3.8-27B, DFlash2/MTP drafting, RDNA3 EXL3 matmul, decode attention) is
unchanged and documented further down.
