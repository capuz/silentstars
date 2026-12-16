---
repo: "azerozero/saragossa"
name: "saragossa"
description: "Local LLM and voice inference for Apple Silicon in pure Rust/Metal: one binary, OpenAI-compatible server (chat, STT, TTS)"
readmeQualityOk: true
url: "https://github.com/azerozero/saragossa"
homepage: "https://azerozero.github.io/saragossa/"
language: "Rust"
languages: ["Rust"]
languagePcts: [85]
topics: ["apple-silicon", "inference", "llm", "metal", "mlx", "openai-api", "rust", "speculative-decoding", "tts", "whisper"]
stars: 8
forks: 1
openIssues: 0
closedIssues: 22
watchers: 0
contributors: 2
recentReleases: 7
createdAt: "2026-06-11T20:03:38Z"
lastCommitAt: "2026-12-16T16:20:40Z"
lastReleaseAt: "2026-11-17T01:14:04Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 99
undervaluedScore: 67
maintainers: ["Destynova2", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/63781f76aefffe6988556cd187c165af5aa6a8f836372a0accadb55417b7547b/azerozero/saragossa"
discussionCount: 1
---

# saragossa

**Pure-Rust Metal inference engine for Apple Silicon.** Raw `metal-rs` kernels,
no Python, no MLX, no CoreML. LLM, speech-to-text and text-to-speech in a single
binary, usable as a library or behind the OpenAI-compatible HTTP server
`saragossa serve`.

Decode on an M5 Max, 35B-A3B 4-bit, 512-token prompt: **169.7 tok/s** with MTP
vs 153.9 for mlx-vlm 0.8.0 with MTP (median of 3). It also loses cells, such as
the 27B 4-bit at 4096 and 16384 tokens: see [Performance](#performance).

## Install

Not published on crates.io; install via Homebrew or from source.

### Homebrew (Apple Silicon)

```sh
brew install azerozero/tap/saragossa # prebuilt binary from the latest stable release
```

### From source

```sh
git clone https://github.com/azerozero/saragossa.git
cd saragossa
cargo install --path . --locked   # installs the `saragossa` binary
```

Requirements: **Apple Silicon** and the Metal Toolchain, which saragossa uses to
compile its GPU kernels on first launch:

```sh
xcodebuild -downloadComponent MetalToolchain
```
