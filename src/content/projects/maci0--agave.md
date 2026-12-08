---
repo: "maci0/agave"
name: "agave"
description: "A high-performance LLM inference engine written in Zig."
readmeQualityOk: true
url: "https://github.com/maci0/agave"
language: "Zig"
languages: ["Zig"]
languagePcts: [80]
topics: ["inference", "llm", "llm-inference", "machine-learning", "zig"]
stars: 5
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-07-04T01:49:10Z"
lastCommitAt: "2026-12-08T13:47:38Z"
lastReleaseAt: "2026-12-04T08:23:46Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 78
undervaluedScore: 47
maintainers: ["maci0"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1288803195/2198302a-e122-44b7-bbc1-75d593290037"
---

An LLM inference engine written in Zig.<br>
  Every kernel, quantizer, tokenizer and model lives in this repo, with no external ML library underneath.

---

## Why Agave

The usual way to run a model locally is a C++ engine with a large dependency
graph: BLAS, a vendor math library per GPU, a build system that has to find all
of them. Agave has none. Every kernel, quantizer, tokenizer and model is written
here, in Zig, and the only thing you need to build it is a Zig compiler.

That buys two things. Cross-compiling to another OS or CPU is one flag, because
there is no native toolchain to satisfy on the other side. And a quantization
format or a new architecture can be added without negotiating with an upstream
tensor library, which is why the backend and quant matrices below are as wide as
they are.

The cost is honest: this is a 0.x project, several backends still have
correctness gaps (see [Benchmarks](#benchmarks) and
[docs/TEST_MATRIX.md](https://github.com/maci0/agave/blob/HEAD/docs/TEST_MATRIX.md)), and llama.cpp supports far more
architectures. Use Agave if you want a readable, dependency-free engine to build
on. Use llama.cpp if you want maximum model coverage today.
