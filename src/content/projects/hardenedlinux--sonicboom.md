---
repo: "hardenedlinux/SonicBoom"
name: "SonicBoom"
description: "SonicBoom is a compiler-first PyTorch alternative for language, vision, audio, and training. It builds on proven kernels and pushes performance further through compiler optimization, with native HTTP serving powered by GNU Artanis."
readmeQualityOk: true
url: "https://github.com/hardenedlinux/SonicBoom"
homepage: "https://hardenedvault.com/sonicboom/"
language: "C++"
languages: ["C++", "Cuda"]
languagePcts: [60, 23]
topics: ["scheme", "mlir", "gguf", "inference-engine", "llama-cpp", "pytorch-alternative", "deep-learning-compiler", "local-llm", "deepseek", "gemma"]
stars: 42
forks: 3
openIssues: 1
closedIssues: 5
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-09-28T01:19:15Z"
lastCommitAt: "2026-12-06T22:00:59Z"
lastReleaseAt: "2026-12-04T02:31:38Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 86
undervaluedScore: 42
maintainers: ["NalaGinrut"]
openGraphImageUrl: "https://opengraph.githubassets.com/e88fed8c688e6bdf0eccf5f92de64e14f9e1276b640e48892917e82e82483fb4/hardenedlinux/SonicBoom"
---

# SonicBoom

**A native tensor runtime. No Python. One `.so`.**

On a desktop RTX 3050, SonicBoom edits code at **657 tok/s with Gemma 4 E4B
and 519 tok/s with Qwen2.5-7B** — decode to decode, 1.39× and 1.38×
llama.cpp's fastest speculative mode. Its output is identical, bit for bit,
with speculation on or off; llama.cpp's differs from its own plain output on
2 of the 10 turns.

It also runs Qwen3.6-35B-A3B — 35B parameters, 3B active, 20.5 GB of weights —
on the same 8 GB card, streaming its experts from pinned host memory.

SonicBoom is written from the ground up in C++ and CUDA, exposed through a
stable C ABI, with GNU Guile as its first-class language. No Python
interpreter, pip or wheel tree is involved in inference.

## Numbers

**Code editing, speculative decoding** ¹ on an RTX 3050 8 GB: the same GGUF on
both engines, ten frozen turns, each a single chat-templated user message. The
rate is decode-only, the median of the ten turns over three runs
(llama-server's `predicted_n / predicted_ms` definition).
