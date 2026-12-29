---
repo: "medz/wasd"
name: "wasd"
description: "A pure Dart WebAssembly runtime for Dart and Flutter ecosystems."
readmeQualityOk: true
url: "https://github.com/medz/wasd"
homepage: "https://pub.dev/packages/wasd"
language: "Dart"
languages: ["Dart"]
languagePcts: [96]
topics: ["dart", "wasi", "wasm", "webassembly"]
stars: 19
forks: 1
openIssues: 1
closedIssues: 112
watchers: 1
contributors: 4
recentReleases: 5
createdAt: "2026-02-24T06:06:54Z"
lastCommitAt: "2026-12-29T13:53:32Z"
lastReleaseAt: "2026-10-17T00:49:39Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 93
undervaluedScore: 67
maintainers: ["medz", "aayush2622", "ishafiul"]
openGraphImageUrl: "https://opengraph.githubassets.com/fa079b5aa6d20f63147155bfa2ab9a94005bba7202fc6be1f754ca12534dcb6c/medz/wasd"
---

# WASD

**A pure Dart WebAssembly runtime for Dart and Flutter ecosystems.**

WASD provides Dart-native WebAssembly execution with a pure Dart core runtime layer, so you can embed and run Wasm modules directly from Dart code without relying on a native runtime dependency in the core library.

## Overview

WASD is a Dart package for:

- Decoding and validating WebAssembly binaries
- Compiling and instantiating modules from bytes or streams
- Instantiating modules with host imports
- Executing exported functions from Dart
- Running WASI Preview1 command modules
- Running stable WASI 0.2.12 command and HTTP proxy components on VM, Node and browser JS
- Running WASI 0.3.0–0.3.2 command and HTTP service components on VM, Node and browser JS
- Inspecting module imports/exports/custom sections

## Why WASD

- Pure Dart core runtime, aligned with Dart/Flutter embedding workflows
- Public API that mirrors WebAssembly-style operations (`compile`, `instantiate`, `validate`)
- Explicit host integration via import maps and typed wrappers
- Built-in WASI Preview1 host plus Preview2 and Preview3 runners through `WASI`
- Regression-oriented tests and conformance tooling in-repo
