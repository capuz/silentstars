---
repo: "sgl-project/sgl-kernel-npu"
name: "sgl-kernel-npu"
description: "SGLang kernel library for NPU"
readmeQualityOk: true
url: "https://github.com/sgl-project/sgl-kernel-npu"
language: "C++"
languages: ["C++", "Python"]
languagePcts: [73, 26]
stars: 223
forks: 310
openIssues: 47
closedIssues: 76
watchers: 3
contributors: 138
recentReleases: 0
createdAt: "2025-07-22T08:57:26Z"
lastCommitAt: "2026-12-29T14:35:46Z"
lastReleaseAt: "2025-11-10T12:32:37Z"
status: "thriving"
tags: ["fork_magnet"]
healthScore: 86
undervaluedScore: 45
maintainers: ["EdwardXuy", "McZyWu", "zjp-shadow"]
openGraphImageUrl: "https://opengraph.githubassets.com/f8b6766f749e20f00be7d14f101da3c8b2b5c9de7a7685752b2245fa4eef2916/sgl-project/sgl-kernel-npu"
---

# SGLang-Kernel-NPU

[中文](https://github.com/sgl-project/sgl-kernel-npu/blob/HEAD/README_zh.md) · [Operator API](https://github.com/sgl-project/sgl-kernel-npu/blob/HEAD/docs/api/en/API_list.md) · [Build guide](https://github.com/sgl-project/sgl-kernel-npu/blob/HEAD/docs/build.md) · [Contributing](https://github.com/sgl-project/sgl-kernel-npu/blob/HEAD/docs/developer_guide/contribution_guide.md)

SGLang-Kernel-NPU provides NPU inference operators for [SGLang](https://github.com/sgl-project/sglang), including attention, mixture-of-experts routing, normalization and sampling. In Python, import a public operator from `sgl_kernel_npu.operators` by domain. Each operator documents its arguments, supported architectures and the implementation that `impl="auto"` selects.
