---
repo: "kjarni-ai/kjarni"
name: "kjarni"
description: "Native Rust inference engine for running AI models locally: embeddings, reranking, classification, translation, speech to text, text to speech and LLM chat, on the CPU or any GPU, from Python, C#, Go, C++, Rust and the browser. Same output as PyTorch."
readmeQualityOk: true
url: "https://github.com/kjarni-ai/kjarni"
homepage: "https://kjarni.ai"
language: "Rust"
languages: ["Rust"]
languagePcts: [80]
topics: ["rust", "classification", "csharp", "dotnet", "embeddings", "inference", "llama", "llm", "machine-learning", "nlp"]
stars: 51
forks: 12
openIssues: 120
closedIssues: 104
watchers: 1
contributors: 11
recentReleases: 0
createdAt: "2025-08-25T22:41:33Z"
lastCommitAt: "2026-12-19T09:30:41Z"
lastReleaseAt: "2026-09-05T16:00:58Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors"]
healthScore: 89
undervaluedScore: 52
maintainers: ["olafurjohannsson", "hedigrrr1", "2409324124"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1044575895/9aff4a8b-077f-45b8-8b37-bc3172c14de4"
discussionCount: 0
---

Kjarni is an inference engine written in Rust. It runs language, speech and vision models on your own machine (transcription, speakers, text to speech, embeddings, search, classification, translation, summarization and chat), from Python, C#, Go, C++, Rust, the command line or the browser.

It is one native library of about 28 MB. There's no Python runtime, no PyTorch, no ONNX export and no server to run. It is not a wrapper around llama.cpp, ONNX Runtime or LibTorch: the kernels, GPU shaders, tokenizers and model code are its own, and every model is tested against PyTorch.

## Quickstart

### 1. Install

```bash
curl -fsSL https://kjarni.ai/install.sh | sh     # Windows: irm https://kjarni.ai/install.ps1 | iex
```
