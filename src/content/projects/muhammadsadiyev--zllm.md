---
repo: "MuhammadSadiyev/zllm"
name: "zllm"
description: "Fast local LLM inference & SSD document memory in C"
readmeQualityOk: true
url: "https://github.com/MuhammadSadiyev/zllm"
language: "Python"
languages: ["Python", "C"]
languagePcts: [60, 32]
topics: ["avx-512", "cpu", "inference", "kv-cache", "llm", "local-ai", "rag", "zstd", "gpu"]
stars: 28
forks: 3
openIssues: 1
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 5
createdAt: "2026-12-26T01:58:31Z"
lastCommitAt: "2026-12-27T15:27:19Z"
lastReleaseAt: "2026-12-27T13:27:24Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 70
undervaluedScore: 28
maintainers: ["MuhammadSadiyev"]
openGraphImageUrl: "https://opengraph.githubassets.com/861cc7645f6b90fe5ab7770049bed688b4c21aa3e559147c26487e2120f2049d/MuhammadSadiyev/zllm"
---

# zLLM

[Benchmarks](https://github.com/MuhammadSadiyev/zllm/blob/HEAD/docs/BENCHMARKS.md) / [Architecture & Roadmap](https://github.com/MuhammadSadiyev/zllm/blob/HEAD/docs/ARCHITECTURE.md) / [Technical Report](https://github.com/MuhammadSadiyev/zllm/blob/HEAD/paper/zllm_tech_report.tex) / [Community Benchmarks](https://github.com/MuhammadSadiyev/zllm/issues/1)

## Description

The goal of `zLLM` is to make local AI models fast on everyday laptops, servers, and GPUs with minimal setup.

It saves compressed document memory directly on your SSD (answering questions over long files **15x to 21x faster** without re-reading them), provides a drop-in OpenAI API server (`zllm serve`), and includes a standalone C engine (`zllm-run`) with its own `.zllm` single-file model format.

## Quick start

```bash
git clone https://github.com/MuhammadSadiyev/zllm.git
cd zllm
make build
pip install -e ".[rag]"
```

Index a folder of `.txt`, `.md`, or `.pdf` files once and start asking questions (automatically downloads `Qwen/Qwen2.5-1.5B-Instruct` on first run):
