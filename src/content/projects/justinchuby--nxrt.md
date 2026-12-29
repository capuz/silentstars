---
repo: "justinchuby/nxrt"
name: "nxrt"
description: "Any model, anywhere"
readmeQualityOk: true
url: "https://github.com/justinchuby/nxrt"
homepage: "http://www.justinchuby.com/onnx-genai-wiki/"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
topics: ["gguf", "gguf-model-support", "large-language-models", "onnx", "onnxruntime", "safetensors"]
stars: 12
forks: 5
openIssues: 25
closedIssues: 514
watchers: 1
contributors: 14
recentReleases: 1
createdAt: "2026-07-12T15:14:32Z"
lastCommitAt: "2026-12-29T05:37:02Z"
lastReleaseAt: "2026-12-17T21:55:37Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 99
undervaluedScore: 59
maintainers: ["justinchuby-bot", "justinchuby"]
openGraphImageUrl: "https://opengraph.githubassets.com/acdc5281c50d804c677f89588001e026be7b8a3c0961d6a30fc1c12672b35b92/justinchuby/nxrt"
---

# nxrt

NXRT is the neXt RunTime

**An end-to-end inference stack in Rust, from model import to serving.**

nxrt brings model preparation, ONNX graph execution, workflow orchestration,
and deployment into one stack. Run a single ONNX graph directly or compose
multiple models with typed inputs, outputs, and state. The same runtime supports
workloads such as embeddings, speech recognition, and generative AI through
CPU, CUDA, and plugin execution providers.

The `nxrt` package provides Python bindings; `nxrt-server` installs the `nxrt`
CLI and HTTP server. The badges show versions published on PyPI, not the
version on `main`. Rust runtime crates use `nxrt` and `nxrt-*`; standalone ONNX
tooling uses `onnx-*`.

> **Pre-release:** APIs and model contracts are evolving. Support depends on
> the model's operators, metadata, data types, and selected execution provider.
> See the capability and compatibility documents below for specific limits.
