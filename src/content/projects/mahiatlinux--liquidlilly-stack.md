---
repo: "mahiatlinux/LiquidLilly-stack"
name: "LiquidLilly-stack"
description: "Stack for local full-duplex speech-to-speech model LiquidLilly"
readmeQualityOk: true
url: "https://github.com/mahiatlinux/LiquidLilly-stack"
language: "Python"
languages: ["Python"]
languagePcts: [81]
stars: 147
forks: 13
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2026-12-19T11:00:16Z"
lastCommitAt: "2026-12-21T19:47:17Z"
status: "newborn"
tags: ["solo_builder"]
healthScore: 100
undervaluedScore: 15
maintainers: ["mahiatlinux", "nglmercer"]
openGraphImageUrl: "https://opengraph.githubassets.com/31ae1a1ff0338498fb2fbff099dacf72c5ca416d664a103150f561baaab2f0ce/mahiatlinux/LiquidLilly-stack"
---

# LiquidLilly-stack

Local, full-duplex voice calls with [LiquidLilly1](https://huggingface.co/mahiatlinux/LiquidLilly1). You can interrupt mid-sentence, correct a detail, or keep talking while the model answers.

**v1 is experimental.** I built this for fun on a small budget. It can miss a short greeting, repeat a question, or clip the end of a word.

This release includes the browser client, inference and [INT8 quantization code](https://github.com/mahiatlinux/LiquidLilly-stack/blob/HEAD/liquidlilly/quantization.py), plus both checkpoints on Hugging Face. **The training code hasn’t been released yet.**

## Run a call

Install [uv](https://docs.astral.sh/uv/) and use Python 3.13. The same commands work on both platforms. `uv` installs the GPU backend for your machine.

| Platform | Requirements | Tested on |
| --- | --- | --- |
| macOS | Apple silicon, macOS 15 or later, native arm64 Python | M4 MacBook Air, 24 GB, macOS 27.2 |
| Linux x86-64 | NVIDIA GPU with compute capability 7.5 or later and a CUDA 13 compatible driver | RTX 5060 Ti (16 GB), Tesla T4 (16 GB) |
