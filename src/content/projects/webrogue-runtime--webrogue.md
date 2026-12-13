---
repo: "webrogue-runtime/webrogue"
name: "webrogue"
description: "WASM-based runtime for GUI apps"
readmeQualityOk: true
url: "https://github.com/webrogue-runtime/webrogue"
homepage: "https://webrogue.dev"
language: "C"
languages: ["C", "Rust"]
languagePcts: [59, 33]
topics: ["android", "c", "ios", "linux", "macos", "rust", "wasm", "wasmtime", "windows", "cross-platform"]
stars: 5
forks: 0
openIssues: 13
closedIssues: 21
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2024-06-22T11:48:39Z"
lastCommitAt: "2026-12-13T18:00:22Z"
lastReleaseAt: "2026-12-02T20:53:25Z"
status: "thriving"
tags: ["hidden_gem", "under_pressure"]
healthScore: 86
undervaluedScore: 81
maintainers: ["Destructor17", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/e52171a0be2a12cd7ef1a1e19a50c585c5932fd618b5026be0a6662bcdc7a559/webrogue-runtime/webrogue"
---

Webrogue

Webrogue is a way to port applications to different OSes with minimal effort.
Webrogue utilizes WebAssembly to allow using different programming languages instead of pinning to a specific one.
See [guides](https://webrogue.dev/guides/) to learn how to setup and use Webrogue.

The key idea is compiling and packaging applications to OS-independent format called WRAPP (WebRogue APPlication).

Same WRAPP file can be compiled to multiple OS-native formats.
Read more about compiling WRAPPs to native formats [here](https://github.com/webrogue-runtime/webrogue/blob/HEAD/docs/aot).

Webrogue already supports [Windows](https://github.com/webrogue-runtime/webrogue/blob/HEAD/docs/platform_windows), [macOS](https://github.com/webrogue-runtime/webrogue/blob/HEAD/docs/platform_xcode), [Linux](https://github.com/webrogue-runtime/webrogue/blob/HEAD/docs/platform_linux), [Android](https://github.com/webrogue-runtime/webrogue/blob/HEAD/docs/platform_android) and [iOS](https://github.com/webrogue-runtime/webrogue/blob/HEAD/docs/platform_xcode).
There are plans to support more OSes as well as running in browser.
