---
repo: "dkaraush/tinyasr"
name: "tinyasr"
description: "Rust library for running small Zipformer models, trained for speech recognition on device."
readmeQualityOk: true
url: "https://github.com/dkaraush/tinyasr"
homepage: "https://dkaraush.github.io/tinyasr/web/"
language: "Rust"
languages: ["Rust"]
languagePcts: [88]
topics: ["english", "farsi", "italian", "khmer", "model", "persian", "portuguese", "rust", "spanish", "speech"]
stars: 96
forks: 12
openIssues: 1
closedIssues: 1
watchers: 3
contributors: 2
recentReleases: 0
createdAt: "2026-11-09T11:36:19Z"
lastCommitAt: "2026-12-01T09:04:14Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 29
maintainers: ["dkaraush", "bigbruno"]
openGraphImageUrl: "https://opengraph.githubassets.com/2a69d17cf4e39afcbb2a1ef000181acb47cc731a5596df2fc330b65ae2491b60/dkaraush/tinyasr"
---

# tinyasr

**Tiny** **A**utomatic **S**peech **R**ecognition library for running new trained Zipformer2 models, aimed to bring accurate on device speech recognition with small to download models.

Demo at: https://dkaraush.github.io/tinyasr/web/

- Small multilingual [models](#models), benchmarked on FLEURS and Common Voice.
- RNN-T and TDT transducers, stateless or LSTM-hybrid decoders; greedy or beam search (width 4 by default).
- Punctuation, capitalization and word timestamps.
- Live streaming with re-decodes of the open sentence, or a full-context pass over a finished recording.
- Built-in Silero VAD and end-of-turn head.
- SIMD on ARM (`i8mm`, `dotprod`, plain NEON), x86_64 (AVX-512 VNNI, AVX-VNNI, AVX2 or AVX), and WASM (SIMD128; relaxed SIMD); int4 weights stay int4 in memory (~46 MB loaded for a 38 MB model).
- Multi-threading supported.
- Zero dependencies.

### Building (Native)

```bash
cargo build --release --features c-api
# library will be built at target/release/libtinyasr.a
# include headers are at include/tinyasr.h
```

### Models

WER %, second pass (beam 4) / streaming (greedy)
