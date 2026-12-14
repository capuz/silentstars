---
repo: "justinchuby/onnx-genai"
name: "onnx-genai"
description: "A prototype of a GenAI runtime for ONNX"
readmeQualityOk: true
url: "https://github.com/justinchuby/onnx-genai"
homepage: "http://www.justinchuby.com/onnx-genai-wiki/"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
stars: 12
forks: 2
openIssues: 229
closedIssues: 274
watchers: 1
contributors: 13
recentReleases: 0
createdAt: "2026-07-12T15:14:32Z"
lastCommitAt: "2026-12-14T19:49:51Z"
lastReleaseAt: "2026-09-10T07:10:30Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 91
undervaluedScore: 47
maintainers: ["justinchuby"]
openGraphImageUrl: "https://opengraph.githubassets.com/decdb6250313a17909cdd47ca04755cb5e67627574334cf2a0454f0ae1c0fe82/justinchuby/onnx-genai"
---

# nxrt

**A Rust inference runtime for ONNX graphs and generative AI.**

nxrt brings graph execution, model loading, generation, and serving into one
stack. Its native runtime executes models through CPU, CUDA, and plugin
execution providers; inference metadata describes how model components,
tokenizers, state, and preprocessing fit together.

This repository is named **onnx-genai**. The current CLI is `onnx-genai`, the
Python distribution is `onnx-genai-server`, and Rust crates use the
`onnx-runtime-*` and `onnx-genai-*` prefixes.

> **Pre-release:** APIs and model contracts are evolving. Support depends on
> the model's operators, metadata, data types, and selected execution provider.
> See the capability and compatibility documents below for specific limits.
