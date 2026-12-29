---
repo: "john-rocky/CoreML-LLM"
name: "CoreML-LLM"
description: "Run LLMs on Apple devices with CoreML, optimized for Apple Neural Engine + GPU"
readmeQualityOk: true
url: "https://github.com/john-rocky/CoreML-LLM"
homepage: "https://john-rocky.github.io/"
language: "Python"
languages: ["Python", "Swift"]
languagePcts: [65, 32]
topics: ["coreml", "ios", "llm", "apple-neural-engine", "core-ml", "machine-learning", "mlx", "on-device", "swift"]
stars: 213
forks: 30
openIssues: 4
closedIssues: 2
watchers: 5
contributors: 4
recentReleases: 0
createdAt: "2026-04-08T09:55:00Z"
lastCommitAt: "2026-12-29T08:01:53Z"
lastReleaseAt: "2026-04-18T05:11:47Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 76
undervaluedScore: 22
maintainers: ["john-rocky", "dokterbob", "gen-0s"]
openGraphImageUrl: "https://opengraph.githubassets.com/9ca4a70c2782599b5e2be5299ce3423034095e3d112a2604082c695fed39d895/john-rocky/CoreML-LLM"
---

# CoreML-LLM

**On-device LLMs on the Apple Neural Engine.** Run Gemma 4, Qwen3.5, Qwen3-VL, FunctionGemma, EmbeddingGemma, and Liquid AI's LFM2.5 on iPhone with CoreML — ANE-first, battery-friendly, no server.

Where [MLX Swift](https://github.com/ml-explore/mlx-swift) is the right call when you want maximum GPU throughput, CoreML-LLM is what you use when the LLM should live on the **ANE** so the GPU stays free for the rest of the app.

## Also targeting Core AI on OS 27?

If you need a Core AI `.aimodel` or want a custom model behind Apple's `LanguageModelSession`, see the [Core AI start page](https://john-rocky.github.io/core-ai/) for [CoreAIKit](https://github.com/john-rocky/coreai-kit#quickstart), model downloads, and demo apps with their tested environments. The [agent task index](https://john-rocky.github.io/core-ai/llms.txt) links the package guidance and machine-readable catalogs.

CoreML-LLM remains the Core ML path documented below, with iOS 18+ / macOS 15+ support. Choose the runtime using your deployment target, model availability, and measurements on the target device.
