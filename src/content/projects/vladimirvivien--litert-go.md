---
repo: "vladimirvivien/litert-go"
name: "litert-go"
description: "LiteRT bindings for Go"
readmeQualityOk: true
url: "https://github.com/vladimirvivien/litert-go"
homepage: "https://vladimirvivien.github.io/litert-go/"
language: "Go"
languages: ["Go"]
languagePcts: [100]
stars: 14
forks: 1
openIssues: 0
closedIssues: 6
watchers: 1
contributors: 1
recentReleases: 9
createdAt: "2026-06-06T21:15:08Z"
lastCommitAt: "2026-12-21T18:49:15Z"
lastReleaseAt: "2026-12-11T01:08:57Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 53
maintainers: ["vladimirvivien"]
openGraphImageUrl: "https://opengraph.githubassets.com/5e4f3622653aaa50c205e7d4375352612c3e46d014a724b7eade6801de372cd5/vladimirvivien/litert-go"
---

# litert-go

`litert-go` brings Google's **[LiteRT](https://ai.google.dev/edge/litert)** ([GitHub](https://github.com/google-ai-edge/LiteRT))—Google's on-device runtime for high-performance ML deployment on edge platforms and successor to TensorFlow Lite—natively into Go. Build self-contained, portable Go programs (`CGO_ENABLED=0`) with local `.tflite` inference for image classification, object detection, video analysis, audio tagging, vector embeddings, and custom ML graphs across CPU (XNNPACK), GPU (ML Drift), and unified NPU hardware.

Generative `.litertlm` LLM orchestration lives separately in [litertlm-go](https://github.com/vladimirvivien/litertlm-go).

**Documentation:** [vladimirvivien.github.io/litert-go](https://vladimirvivien.github.io/litert-go/)

## Installation

Requires Go `1.27+`. Add the module (or `.../pkg/litert`) and tidy after adding package imports:

```sh
go get github.com/vladimirvivien/litert-go@latest
```
