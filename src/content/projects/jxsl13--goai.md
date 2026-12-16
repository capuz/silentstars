---
repo: "jxsl13/goai"
name: "goai"
description: "Pure-Go AI library: tensors → autograd → CPU/Metal/Vulkan backends → transformers/LLMs → GGUF. Zero dependencies, cgo optional."
readmeQualityOk: true
url: "https://github.com/jxsl13/goai"
language: "Go"
languages: ["Go"]
languagePcts: [87]
stars: 6
forks: 0
openIssues: 4
closedIssues: 67
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-07-13T16:07:25Z"
lastCommitAt: "2026-12-16T00:58:12Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 99
undervaluedScore: 53
maintainers: ["jxsl13"]
openGraphImageUrl: "https://opengraph.githubassets.com/09d3094fa9b0e82eee2a23e8d29f17d653bd7cc834a57a374f3fa6c50c4c984b/jxsl13/goai"
---

# GoAI

A Go-native, full-spectrum AI library: tensors, autograd, training, transformer
inference, quantized GGUF (llama.cpp’s single-file model format) models, vision, classic ML and RL — **pure Go first,
zero dependencies, no C toolchain required**.

In plain terms: everything you need to load a language model, generate text,
or train a network — in ordinary Go, with `go get`, on any platform. GPU
acceleration (Metal, Vulkan, CUDA) is optional and switches on by itself when
compiled in; without it, everything still runs.

> **Performance compared honestly:** the canonical
> [`BENCHMARKS.md`](https://github.com/jxsl13/goai/blob/HEAD/BENCHMARKS.md) matrix names every required industry
> baseline, separates current same-machine evidence from planned coverage, and
> defines the measurement contract behind every ranking.

Every operation ships as a validated pure-Go reference first — cross-checked
against PyTorch, tiktoken and ggml goldens at fixed tolerances — and is only
then optimized against that reference. `CGO_ENABLED=0 go test ./...` is green
on Linux, macOS and Windows.
