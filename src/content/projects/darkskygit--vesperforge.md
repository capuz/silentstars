---
repo: "darkskygit/Vesperforge"
name: "Vesperforge"
description: "Native long-context LLM, image generation, and upscaling engine for Apple silicon"
readmeQualityOk: true
url: "https://github.com/darkskygit/Vesperforge"
homepage: "https://vesperforge.dev"
language: "Rust"
languages: ["Rust", "C++"]
languagePcts: [50, 42]
topics: ["apple-silicon", "gguf", "llm-inference", "macos", "metal", "mlx", "openai-api", "rust"]
stars: 5
forks: 0
openIssues: 2
closedIssues: 3
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-05T13:42:00Z"
lastCommitAt: "2026-12-12T18:52:55Z"
lastReleaseAt: "2026-12-07T09:58:32Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 92
undervaluedScore: 61
maintainers: ["darkskygit"]
openGraphImageUrl: "https://opengraph.githubassets.com/8c8245dbf790411df02a19340e8356574f3b53452ef017508de8a71ac10250b8/darkskygit/Vesperforge"
---

# Vesperforge

Native long-context, multimodal and multi-stream inference for Apple silicon.

Vesperforge runs frontier MoE and dense language models, diffusion image
generation and super-resolution natively on Apple unified memory. One
`brew install` puts self-contained Rust and Metal binaries plus the
`vesperforge-serve` OpenAI-compatible daemon on your `PATH`, with no Python
interpreter or virtual environment.

On a single 256 GB Mac Studio, Vesperforge runs Qwen4-35B-A3B at 1M context.
It prefills at `6,859 tok/s` and decodes at `264.1 tok/s` in one session.
Four 1M-token sessions reach `357.2 tok/s`, `30.3×` the throughput of [oMLX Lightning](https://github.com/jundot/omlx).
Built on [Apple MLX](https://github.com/ml-explore/mlx) with select Metal kernels adapted
from [oMLX](https://github.com/jundot/omlx) (see [THIRD_PARTY.md](https://github.com/darkskygit/Vesperforge/blob/HEAD/THIRD_PARTY.md)),
Vesperforge runs bit-exact fused kernels by default (`--precision auto`), with
a small set of verified fast paths documented under
[Precision and fallback](#precision-and-fallback) and
[`docs/benchmarks.md`](https://github.com/darkskygit/Vesperforge/blob/HEAD/docs/benchmarks.md).
