---
repo: "magiccodingman/vllm-radiance"
name: "vllm-radiance"
description: "Codeberg fork of StillDeadcode / vllm-radiance which is a custom vllm tuned for R9700 GPU's"
readmeQualityOk: true
url: "https://github.com/magiccodingman/vllm-radiance"
language: "Python"
languages: ["Python"]
languagePcts: [81]
stars: 193
forks: 10
openIssues: 5
closedIssues: 1
watchers: 5
contributors: 11
recentReleases: 0
createdAt: "2026-08-22T17:05:50Z"
lastCommitAt: "2026-12-04T19:55:58Z"
status: "thriving"
tags: ["funded"]
healthScore: 82
undervaluedScore: 21
maintainers: ["sayouva", "EmilienIT", "magiccodingman"]
openGraphImageUrl: "https://opengraph.githubassets.com/53216e3356004f512b91b2b4bcd19ffdd65d2e6b542f3e0bb25164e5f1168d75/magiccodingman/vllm-radiance"
fundingLinks: ["GITHUB:https://github.com/magiccodingman", "CUSTOM:https://sayou.biz/support", "CUSTOM:https://paypal.me/lancewr"]
---

# vllm-radiance

A vLLM inference-server image for the **AMD Radeon AI PRO R9700 (gfx1201 / RDNA4)**.
This branch upgrades the source platform to **stable vLLM 0.33.0** and a pinned ROCm 10.0 /
AMD Torch 2.13 / Triton 3.8 / AITER 0.1.26 stack. It retains Radiance's MXFP4 W4A8,
GDN correction, FP8 GEMM, structured-output and opt-in speculative paths.

> **Upgrade candidate; not production-qualified.** CPU/image, native kernels and bounded
> GPU0 Quark V1/V2 checks pass; see [V033_UPGRADE.md](https://github.com/magiccodingman/vllm-radiance/blob/HEAD/docs/V033_UPGRADE.md).
> TP2, full performance, capacity and release qualification are deferred.
> Historical results below describe their original versions and do not qualify this stack.

The primary qualified production topology remains two R9700s (TP2), native FP8 or AMD Quark
MXFP4 weights, and FP8 KV. Source/MR updates do not publish or deploy an image. NVFP4→MXFP4
remains default-off load-time requantization, with unqualified NVFP4A16 conversion rejected.
Speculative modes remain opt-in; strict cross-mode output equivalence has not been established.
