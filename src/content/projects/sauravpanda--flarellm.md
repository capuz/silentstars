---
repo: "sauravpanda/flarellm"
name: "flarellm"
description: "WASM-first LLM inference engine in pure Rust. WebGPU-accelerated, GGUF-native — run LLMs in the browser with zero server costs."
readmeQualityOk: true
url: "https://github.com/sauravpanda/flarellm"
homepage: "https://www.npmjs.com/package/@sauravpanda/flare"
language: "Rust"
languages: ["Rust"]
languagePcts: [74]
stars: 14
forks: 4
openIssues: 12
closedIssues: 211
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-04-09T00:03:18Z"
lastCommitAt: "2026-12-22T08:56:18Z"
lastReleaseAt: "2026-04-12T06:17:23Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 92
undervaluedScore: 52
maintainers: ["sauravpanda"]
openGraphImageUrl: "https://opengraph.githubassets.com/889a816eb99320f3da04b894702010fcab19d52c59eb9ff7d194e087f5e56942/sauravpanda/flarellm"
---

# Flare LLM

A WASM-first LLM inference engine with WebGPU acceleration, built in pure Rust.

One codebase compiles to native binaries and to WebAssembly for the browser.
Both targets share the WGSL shaders, quantization kernels and inference pipeline.

**[→ Try the live browser demo](https://sauravpanda.github.io/flarellm/)** · **[npm: @sauravpanda/flare](https://www.npmjs.com/package/@sauravpanda/flare)**

> **Status.** The worker-based browser SDK described below is on `main` but is
> **not yet in a published npm release**. `@sauravpanda/flare@0.2.21` on npm
> exports only the low-level WASM bindings. Build the package from source (see
> [Quick start](#quick-start)) until the next release ([#447](https://github.com/sauravpanda/flarellm/blob/HEAD/../../issues/447)).
> See the [support matrix](#support-matrix) for what is tested, and
> [`docs/release-status.md`](https://github.com/sauravpanda/flarellm/blob/HEAD/docs/release-status.md) for release tracking.

## Support matrix

Every cell is based on tests or CI in this repository. Cell meanings:
