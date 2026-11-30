---
repo: "rustnn/webnn-graph"
name: "webnn-graph"
description: "Rust implementation for a WebNN-oriented graph DSL"
readmeQualityOk: true
url: "https://github.com/rustnn/webnn-graph"
language: "Rust"
languages: ["Rust"]
languagePcts: [95]
stars: 9
forks: 10
openIssues: 7
closedIssues: 2
watchers: 0
contributors: 10
recentReleases: 1
createdAt: "2025-12-24T06:25:35Z"
lastCommitAt: "2026-11-30T14:12:45Z"
lastReleaseAt: "2026-10-16T08:09:27Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 74
undervaluedScore: 47
maintainers: ["matthargett", "padenot", "mklimenko-nv"]
openGraphImageUrl: "https://opengraph.githubassets.com/6012e6db8fff1513c1d8132b45d0f28e9ba4f0e423b9114f6aabd18805c160ab/rustnn/webnn-graph"
---

# webnn-graph

`webnn-graph` is a Rust library and command-line tool for a WebNN-oriented graph DSL. It parses and
serializes `.webnn` files, validates graph structure, manages external weights, emits JavaScript and
interactive HTML, and optionally converts ONNX models into the DSL.

The browser-based graph visualizer is published at
[rustnn.github.io/webnn-graph](https://rustnn.github.io/webnn-graph/).

## File model

A model consists of a graph and, when constants are external, a weight sidecar:

- `.webnn` is the compact, human-readable graph representation.
- `GraphJson` is the equivalent JSON AST used by the Rust API and tooling.
- `.safetensors` is a self-describing external-weight archive.
- `.weights` plus `.manifest.json` is the raw binary alternative used by the weight utilities and
  ONNX converter.

The canonical contracts are documented in:

- [WebNN graph format](https://github.com/rustnn/webnn-graph/blob/HEAD/docs/webnn-format.md)
- [External weight format](https://github.com/rustnn/webnn-graph/blob/HEAD/docs/external-weights.md)

## Install and build

```bash
cargo build
cargo test
```
