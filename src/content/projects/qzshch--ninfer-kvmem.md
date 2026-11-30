---
repo: "qzshch/ninfer-kvmem"
name: "ninfer-kvmem"
description: "Single-GPU NInfer + KVMem integration: multi-lane long contexts, DFlash2 + vision, native prefix reuse and reproducible measurements."
readmeQualityOk: true
url: "https://github.com/qzshch/ninfer-kvmem"
homepage: "https://github.com/qzshch/ninfer-kvmem/blob/main/docs/README.md"
language: "C++"
languages: ["C++", "Python"]
languagePcts: [54, 31]
topics: ["cuda", "kvmem", "llm-inference", "long-context", "ninfer", "nvfp4", "prefix-caching", "speculative-decoding"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 21
recentReleases: 1
createdAt: "2026-09-18T21:15:16Z"
lastCommitAt: "2026-11-30T19:22:57Z"
lastReleaseAt: "2026-11-30T18:51:06Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 77
undervaluedScore: 53
maintainers: ["wangleye", "qzshch"]
openGraphImageUrl: "https://opengraph.githubassets.com/8c16a98151389b1e5a687e10b911bf94cb69aae5a380b826615355fb86bda4e5/qzshch/ninfer-kvmem"
---

[简体中文](https://github.com/qzshch/ninfer-kvmem/blob/HEAD/README.zh-CN.md) | **English**

# NInfer + KVMem

This fork integrates KVMem with NInfer for long-context inference. KVMem keeps a
bounded GPU KV working set and recalls selected history from host RAM or disk.
The fork develops shared Prefill and Decode execution and qualifies new model
and hardware paths separately.

## Choose a release

| Release | What it contains |
| --- | --- |
| [Daily NInfer build](https://github.com/qzshch/ninfer-kvmem/releases/tag/ninfer-daily-20261201) | Linux x86-64 / WSL2 on NVIDIA Blackwell SM 120a. The Qwen 27B NVFP4 recipe uses three 256K lanes, INT8 KV, adaptive MTP4, GPU Vision and KVMem disk spill. See the [recipe and source pin](https://github.com/qzshch/ninfer-kvmem/blob/HEAD/docs/ninfer-daily.md). |
