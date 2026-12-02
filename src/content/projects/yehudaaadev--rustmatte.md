---
repo: "yehudaaadev/RustMatte"
name: "RustMatte"
description: "Offline, privacy-first AI background remover with a Rust core and ONNX Runtime. Runs locally without cloud dependencies."
readmeQualityOk: true
url: "https://github.com/yehudaaadev/RustMatte"
language: "Rust"
languages: ["Rust"]
languagePcts: [66]
topics: ["ai", "background-removal", "desktop", "image-processing", "onnx", "onnxruntime", "privacy", "rust"]
stars: 50
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-11-24T06:52:14Z"
lastCommitAt: "2026-12-02T09:04:45Z"
lastReleaseAt: "2026-11-26T04:46:27Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 72
undervaluedScore: 37
maintainers: ["yehudaaadev"]
openGraphImageUrl: "https://opengraph.githubassets.com/f0358897f2a804dff95e44ed1d788fb8aefd029ad8430dc611350e07c658ac82/yehudaaadev/RustMatte"
---

# RustMatte

Offline, privacy-first AI background remover for desktop and CLI, built with a Rust core and ONNX Runtime.

## Status

- ✅ **Released: `v1.0.0`** (published 2026-11-26). Desktop app (Windows, experimental macOS/Linux) and CLI, shipping the **Fast** (`U-2-Netp`) and **Balanced** (`BiRefNet Lite 512`) tiers only. Windows is tested locally; macOS and Linux builds are CI-verified and experimental.
- 🚧 **In development on `main`: `v1.1.0` — not released.** A `v1.1.0` git tag exists, but **no GitHub Release, installer, or binary has been published for it**, so `v1.1.0` is not downloadable and is not a supported release. Code on `main` adds Camera RAW/HEIC decoding, DirectML/CoreML execution providers, and a third **Maximum** tier that is **hidden in the model manifest** — it cannot be downloaded, imported, or selected until its download source is public and hash-verified (see [MODELS.md](https://github.com/yehudaaadev/RustMatte/blob/HEAD/MODELS.md) and [docs/V1.1_RELEASE_GATES.md](https://github.com/yehudaaadev/RustMatte/blob/HEAD/docs/V1.1_RELEASE_GATES.md)).

Everything below marked **v1.1.0 (unreleased)** describes `main`, not the `v1.0.0` release.
