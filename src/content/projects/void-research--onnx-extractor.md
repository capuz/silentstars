---
repo: "void-research/onnx-extractor"
name: "onnx-extractor"
description: "Lightweight ONNX model parser for extracting tensor shapes, operations, and data"
readmeQualityOk: true
url: "https://github.com/void-research/onnx-extractor"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2025-08-17T16:33:09Z"
lastCommitAt: "2026-12-22T12:45:21Z"
lastReleaseAt: "2026-03-30T15:39:40Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 73
undervaluedScore: 38
maintainers: ["PieInOblivion"]
openGraphImageUrl: "https://opengraph.githubassets.com/cf0aaa7a1436495da00944e12940a2e9d622159d441bc9c12aed2d65de317e97/void-research/onnx-extractor"
---

# onnx-extractor

A minimal ONNX model loader for extracting weights, tensor data, operations, and graph structure. Uses file offset-based tensor streaming and lazy external data loading.

## Model Loading

```rust
use onnx_extractor::Model;

// Load from file
let model = Model::load_from_file("model.onnx")?;

// Load from bytes (e.g. &[u8], Vec<u8>, &'static [u8])
let bytes = std::fs::read("model.onnx")?;
let model = Model::load_from_bytes(&bytes)?;

// Load from bytes with a directory path for external data files
let bytes = std::fs::read("path/to/model.onnx")?;
let model = Model::load_from_bytes_with_path(&bytes, "path/to")?;
```

## Model and Graph Functions

Global metadata is accessed from the `Model` container, while graph structure and state is accessed via `model.graph()`.
