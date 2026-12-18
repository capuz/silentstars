---
repo: "justinchuby/nxrt"
name: "nxrt"
description: "Any model, anywhere (on edge)"
readmeQualityOk: true
url: "https://github.com/justinchuby/nxrt"
homepage: "http://www.justinchuby.com/onnx-genai-wiki/"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
topics: ["gguf", "gguf-model-support", "large-language-models", "onnx", "onnxruntime", "safetensors"]
stars: 12
forks: 3
openIssues: 11
closedIssues: 499
watchers: 1
contributors: 13
recentReleases: 1
createdAt: "2026-07-12T15:14:32Z"
lastCommitAt: "2026-12-18T09:53:09Z"
lastReleaseAt: "2026-12-17T21:55:37Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 57
maintainers: ["justinchuby"]
openGraphImageUrl: "https://opengraph.githubassets.com/fd5f30bb019a120593a99aac6df6e77e65796d558d7dd636e9535497e0bd663b/justinchuby/nxrt"
---

# nxrt

NXRT is the neXt RunTime

**A Rust inference runtime for ONNX graphs and generative AI.**

nxrt brings graph execution, model loading, generation, and serving into one
stack. Its native runtime executes models through CPU, CUDA, and plugin
execution providers; inference metadata describes how model components,
tokenizers, state, and preprocessing fit together.

The `nxrt` package provides Python bindings; `nxrt-server` installs the `nxrt`
CLI and HTTP server. The badges show versions published on PyPI, not the
version on `main`. Rust runtime crates use `nxrt` and `nxrt-*`; standalone ONNX
tooling uses `onnx-*`.

> **Pre-release:** APIs and model contracts are evolving. Support depends on
> the model's operators, metadata, data types, and selected execution provider.
> See the capability and compatibility documents below for specific limits.
