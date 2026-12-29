---
repo: "DeeStiz/quench"
name: "quench"
description: "Run AI models locally on Apple silicon. Native Metal inference for language, vision, image generation and speech, with OpenAI and Anthropic compatible APIs."
readmeQualityOk: true
url: "https://github.com/DeeStiz/quench"
language: "C"
languages: ["C", "Python"]
languagePcts: [56, 30]
topics: ["apple-silicon", "llm", "llm-inference", "metal"]
stars: 7
forks: 1
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-12-21T16:17:29Z"
lastCommitAt: "2026-12-29T17:47:04Z"
lastReleaseAt: "2026-12-26T02:59:45Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 47
maintainers: ["DeeStiz"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1505893763/afe61320-930d-4bc5-8910-796feba08aa9"
---

Quench runs open language models on your Mac: Qwen, Gemma, Nemotron, LFM and [others](#supported-models-and-lanes). Ask a question in the terminal, or start a server for the apps you already use, with the OpenAI or Anthropic API. Quench itself is about a 15 MB download and needs neither Python nor Xcode.

On an M5 Max with 48 GB, Qwen3.5 4B writes [175 tokens per second](https://github.com/DeeStiz/quench/blob/HEAD/docs/experiments.md#december-22-2026-qwen35-decode-kernels) and Gemma 4 26B writes [98](https://github.com/DeeStiz/quench/blob/HEAD/docs/experiments.md#december-22-2026-seven-models-on-one-4096-token-prompt), both after a 4,096-token prompt.

Qwen3.5 4B on the same Mac, shown at real speed and including the time to load the model.
[Quickstart](#quickstart) · [Models to try](#models-to-try) · [Speed](#measured-performance) · [Supported models](#supported-models-and-lanes) · [Connect an app](https://github.com/DeeStiz/quench/blob/HEAD/docs/server.md#pointing-a-client-at-it) · [Docs](https://github.com/DeeStiz/quench/blob/HEAD/docs/README.md) · [Contributing](https://github.com/DeeStiz/quench/blob/HEAD/CONTRIBUTING.md) · [@deestiz26 on X](https://x.com/deestiz26)

---
