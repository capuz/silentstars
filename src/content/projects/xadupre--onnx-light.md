---
repo: "xadupre/onnx-light"
name: "onnx-light"
description: "onnx without protobuf"
readmeQualityOk: true
url: "https://github.com/xadupre/onnx-light"
language: "C++"
languages: ["C++"]
languagePcts: [85]
stars: 5
forks: 0
openIssues: 10
closedIssues: 2837
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-04-24T12:11:05Z"
lastCommitAt: "2026-12-13T18:24:34Z"
lastReleaseAt: "2026-07-30T09:00:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 62
maintainers: ["xadupre", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/ec2a6d1a66081663dbb1d083a74956afb94917b8984d4b1262b8863b453f54ca/xadupre/onnx-light"
---

# onnx-light

[Documentation](https://sdpython.github.io/doc/onnx-light/dev/index.html)

See also the [ONNX roadmap](https://github.com/onnx/onnx/blob/main/ROADMAP.md)
for the upstream project's direction and priorities.

> **Note:** `onnx-light` started from the upstream ONNX pull request
> [onnx/onnx#7208](https://github.com/onnx/onnx/pull/7208), which is the
> initial code base from which this project diverged.

## onnx without protobuf

- **ONNX Files larger than 2 GB** (protobuf is limited to 2Gb)
- **Parallel loading and saving**: significantly faster compared to the single-threaded path
- **Zero-copy parsing** – creates the ModelProto without any tensor copy
- **Aligned external tensor offsets** – external tensor data can be written
  with explicit offset alignment
- **No serialize/parse round-trip for C++ tools** – the Python `ModelProto`
  *is* the C++ `ModelProto`
- Supports protobuf (onnx) and flatbuffers (onnxruntime) format.

## Modular C++ libraries

The C++ code is split into several small libraries so a downstream project
can link only what it needs:
