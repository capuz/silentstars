---
repo: "Incept5-AI/inferd"
name: "inferd"
description: "Native Apple Silicon inference engine for many AI agents at once: C++/Metal, agent-contexts API, 8-bit paged KV, SSD tier (Qwen3.8)"
readmeQualityOk: true
url: "https://github.com/Incept5-AI/inferd"
homepage: "https://inferd.incept5.ai"
language: "C++"
languages: ["C++", "Metal"]
languagePcts: [30, 20]
topics: ["agents", "apple-silicon", "llm-inference", "metal", "mlx", "qwen"]
stars: 39
forks: 5
openIssues: 4
closedIssues: 5
watchers: 1
contributors: 17
recentReleases: 10
createdAt: "2026-11-03T21:55:25Z"
lastCommitAt: "2026-11-30T15:14:27Z"
lastReleaseAt: "2026-11-29T21:18:53Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 91
undervaluedScore: 43
maintainers: ["Linwei-Chen", "johntdavies"]
openGraphImageUrl: "https://opengraph.githubassets.com/fcd7a0f5dd5e150db76c411453bd7a4bebb86a38edb79b2fa69803f98454663e/Incept5-AI/inferd"
---

# inferd

**Private AI for teams of agents.**

## 160 agents. One Mac. 1,750 tok/s.

That is 1,750 tokens a second written by 160 agents at once, each on its own 16k-token conversation, on one 256 GB Mac
Studio (Qwen3.8-Flash-Next, inferd release 0.5.0, fast preset, every answer checked). From a $1,299 Mac mini (M6,
32 GB, 256 GB SSD) to a $22,299 Mac Studio (M5 Ultra, 512 GB, 1 TB SSD), Apple US list prices of the configurations we
measured, or an NVIDIA DGX Spark, inferd runs all your agents at once, on your own machine. Your data stays put, and
there is no bill per word.

inferd is a native inference engine for Apple Silicon and the NVIDIA DGX Spark: C++, Objective-C++ and Metal on the
Mac, C++ and CUDA on the Spark, with no MLX or PyTorch runtime in the token path. Continuous batching, speculative
decoding for every agent, a paged KV cache, a prefix cache that hands one agent's context to the next, an SSD tier for
contexts that do not fit in memory, and an API that lets the agent framework decide what the cache keeps. Apache 2.0.
