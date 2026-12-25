---
repo: "franzmoca/hy4-gufo-extension"
name: "hy4-gufo-extension"
description: "Tencent Hy4.1 Flash and Hy4 Flash for Gufo on AMD Strix Halo: GGUF and EXL3, DFly2 and DFly2.1 drafting, vision, tool calls and reasoning"
readmeQualityOk: true
url: "https://github.com/franzmoca/hy4-gufo-extension"
language: "C++"
languages: ["C++"]
languagePcts: [95]
topics: ["amd", "gfx1151", "gguf", "gufo", "gufo-extension", "hunyuan", "hy4-flash", "llm-inference", "local-llm", "mixture-of-experts"]
stars: 7
forks: 2
openIssues: 1
closedIssues: 2
watchers: 0
contributors: 3
recentReleases: 8
createdAt: "2026-11-20T20:14:56Z"
lastCommitAt: "2026-12-25T03:55:10Z"
lastReleaseAt: "2026-12-25T03:39:04Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 92
undervaluedScore: 60
maintainers: ["franzmoca", "rustysec"]
openGraphImageUrl: "https://opengraph.githubassets.com/a776bf7f77bf51798983739a7fd1acb7b27a6a435a93faa8488bb25556f97fa8/franzmoca/hy4-gufo-extension"
---

# Hy4.1 Flash and Hy4 Flash for Gufo

An experimental Gufo source extension for Tencent's
[Hy4.1 Flash](https://huggingface.co/tencent/Hy4.1-flash) and
[Hy4 Flash](https://huggingface.co/tencent/Hy4-flash) (`hy_v4_flash`) on
Linux x86-64 / Strix Halo `gfx1151`.

**Status:** experimental. `gufo serve llm` serves chat, tool calls, reasoning,
image input and the prompt cache (RAM and disk), and drafts with DFly2 and
DFly2.1. Hy4.1 Flash decodes at 21 tok/s for one user, 21 to 40 with DFly2.1 on
prose and code and 37 to 67 on tool calls, with identical greedy replies.
Concurrent requests decode together.

Documentation: [benchmarks](https://github.com/franzmoca/hy4-gufo-extension/blob/HEAD/docs/BENCHMARKS.md), [quality](https://github.com/franzmoca/hy4-gufo-extension/blob/HEAD/docs/QUALITY.md),
[experiments](https://github.com/franzmoca/hy4-gufo-extension/blob/HEAD/docs/EXPERIMENTS.md), [design](https://github.com/franzmoca/hy4-gufo-extension/blob/HEAD/docs/PLAN.md) and the
[changelog](https://github.com/franzmoca/hy4-gufo-extension/blob/HEAD/CHANGELOG.md).

Maintainer: Francesco Moca ([@franzmoca](https://github.com/franzmoca)).
