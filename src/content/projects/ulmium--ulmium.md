---
repo: "Ulmium/ulmium"
name: "ulmium"
description: "Fast LLM inference engine for Apple silicon with hand-written Metal kernels"
readmeQualityOk: true
url: "https://github.com/Ulmium/ulmium"
homepage: "https://pypi.org/project/ulmium/"
language: "Python"
languages: ["Python", "Metal"]
languagePcts: [60, 23]
topics: ["apple-silicon", "inference-engine", "llm", "llm-inference", "macos", "metal"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 6
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-12-26T11:58:38Z"
lastCommitAt: "2026-12-30T11:11:11Z"
lastReleaseAt: "2026-12-29T19:26:17Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 95
undervaluedScore: 65
maintainers: ["Adityak8340"]
openGraphImageUrl: "https://opengraph.githubassets.com/176692e62348edec8ffa8c2a963e87cd31a76cae1ae15fdc4bfbb24720e02998/Ulmium/ulmium"
---

# Ulmium

**A fast inference engine for Apple silicon, with its own Metal kernels.**

Ulmium runs language models on your Mac and serves many requests at once, as vLLM and SGLang
do on servers. It has an OpenAI-compatible server with tool calls and
[answers that follow a JSON schema](#structured-output), and a Python API. It also makes images and
videos. Everything from the matrix kernels to the scheduler is written for Apple GPUs, without
MLX, PyTorch or llama.cpp.

This is Gemma 4 26B on a Mac with an M6 and 32 GB of memory, at the speed it ran. The model was
already downloaded and had run just before. The wait after the command is the model loading.

## Install

You need a Mac with Apple silicon, macOS 14 or later, and Python 3.11 or later.

```sh
python3 -m venv .venv && source .venv/bin/activate
pip install ulmium
```

Then ask a small model something. The first run downloads it, about 340 MB:

```sh
ulmium generate mlx-community/Qwen3-0.6B-4bit "Why is the sky blue?"
```

Or start a server for any OpenAI client:

```sh
ulmium serve mlx-community/Qwen3-0.6B-4bit --port 8000
```
