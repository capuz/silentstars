---
repo: "defai-digital/ax-engine-sglang"
name: "ax-engine-sglang"
description: "Official AX Engine CUDA platform. Speculative decoding on SGLang for NVIDIA GPUs on Linux amd64 and arm64."
readmeQualityOk: true
url: "https://github.com/defai-digital/ax-engine-sglang"
language: "Python"
languages: ["Python"]
languagePcts: [97]
topics: ["cuda", "gpu", "inference", "linux", "llm", "model-serving", "nvidia", "openai-api", "python", "qwen"]
stars: 1
forks: 0
openIssues: 0
closedIssues: 3
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-20T10:11:48Z"
lastCommitAt: "2027-01-01T14:33:48Z"
lastReleaseAt: "2026-12-28T07:22:13Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 72
maintainers: ["automatosx"]
openGraphImageUrl: "https://opengraph.githubassets.com/23c77d7a9e0c7560ff3d70198843927f5f9010bfb663d4bed7f1c0d1e4b595ad/defai-digital/ax-engine-sglang"
promoted: true
postedAt: "2027-01-02T01:59:06.547Z"
---

# AX Engine for SGLang

**AX Engine's Linux CUDA edition for NVIDIA Hopper, NVIDIA Blackwell, and the NVIDIA Jetson series.**

`ax-engine-sglang` is a Python add-on for SGLang. SGLang runs the server,
schedules requests, and executes the model on CUDA. The add-on changes
speculative verification: a DFlash tree for one eligible request, chain
verification when requests are grouped, and a QSA pending-ring fix so
Flash Next multi-token prediction can verify a longer draft. The target
model still decides every emitted token.

The [Apple Silicon edition](https://github.com/defai-digital/ax-engine)
runs on MLX. The editions share acceptance rules and the benchmark record
schema. Serving paths and checkpoints stay specific to each runtime.

[Documentation](https://github.com/defai-digital/ax-engine-sglang/blob/HEAD/docs/README.md) · [How it works](https://github.com/defai-digital/ax-engine-sglang/blob/HEAD/docs/design.md) · [Benchmarks](https://github.com/defai-digital/ax-engine-sglang/blob/HEAD/docs/performance.md) · [Related projects](#related-projects)
