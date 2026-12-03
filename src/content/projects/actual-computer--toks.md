---
repo: "actual-computer/toks"
name: "toks"
description: "exact tokenizers ids, as fast as the hardware allows"
readmeQualityOk: true
url: "https://github.com/actual-computer/toks"
homepage: "https://toks.actual.inc"
language: "C"
languages: ["C", "Python"]
languagePcts: [58, 34]
topics: ["assembly", "avx2", "bpe", "c", "huggingface", "neon", "sentencepiece", "simd", "tokenizer", "wordpiece"]
stars: 120
forks: 10
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-10-05T11:05:20Z"
lastCommitAt: "2026-12-03T02:54:34Z"
lastReleaseAt: "2026-10-27T01:28:25Z"
status: "newborn"
tags: ["solo_builder"]
healthScore: 96
undervaluedScore: 39
maintainers: ["Tom-A-Lynch"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1405607848/156b6b92-f9d9-4e64-8ffe-689b828460ad"
---

# toks

**The tokenizer that keeps up with your memory bus.** (ﾉ◕ヮ◕)ﾉ*:・ﾟ✧

toks is Actual Computer's tokenizer. Give it the `tokenizer.json` your model ships with and it returns exactly the
ids [Hugging Face tokenizers](https://github.com/huggingface/tokenizers) would, 13-151x faster. It's a small C
library with hand-written asm kernels for arm64 (NEON) and x86-64 (AVX2), no runtime and no dependencies, plus a
Python package with an hf-style `Tokenizer` API.

- **Exact.** Same ids as hf tokenizers 0.23.2, checked over hundreds of thousands of cases per model on every
  CPU tier. A tokenizer toks can't reproduce exactly gets refused at load, with the missing feature named. You
  never get quietly different ids.
- **Fast.** On one core with fresh text, toks is 13-151x faster than hf tokenizers in every cell of the speed
  table, 4-23x faster than tiktoken in every cell tiktoken can run, and ahead of gigatoken, the fastest tokenizer
  we know of, in 252 of 255 cold cells ([receipts below](#how-fast)).
- **Tiny and embeddable.** A plain C ABI ([`include/toks.h`](https://github.com/actual-computer/toks/blob/HEAD/include/toks.h)) with caller-owned buffers.
