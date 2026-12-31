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
recentReleases: 8
createdAt: "2026-02-24T06:06:54Z"
lastCommitAt: "2026-12-30T11:06:50Z"
lastReleaseAt: "2026-11-13T14:59:05Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 96
undervaluedScore: 67
maintainers: ["medz", "aayush2622"]
openGraphImageUrl: "https://opengraph.githubassets.com/fa079b5aa6d20f63147155bfa2ab9a94005bba7202fc6be1f754ca12534dcb6c/medz/wasd"
---

# WASD

**Run WebAssembly modules and components from Dart and Flutter.**

WASD includes a pure Dart interpreter for the Dart VM, Node.js and browsers.
On JavaScript targets the default Core backend uses the platform WebAssembly
engine. Choose [the interpreter](#portable-dart-interpreter) for explicit
feature selection, instruction budgets or the same backend on every target.

- [Compile a module and call an export](#quick-start)
- [Provide Dart imports](#host-function-imports) and [inspect a module](#module-metadata)
- [Run a component](#component-model) with your own imports
- Embed a WASI [Preview1 command](#wasi-preview1), [0.2.12 command or proxy](#wasi-preview2), or [0.3.0–0.3.2 command or service](#wasi-preview3)
- [See how Core, components and WASI fit together](https://github.com/medz/wasd/blob/HEAD/doc/architecture.md)

## Installation

```bash
dart pub add wasd
```

Or add manually in `pubspec.yaml`:

```yaml
dependencies:
  wasd: ^0.6.2
```

This release is `0.6.2`.

To select this version explicitly:

```bash
dart pub add wasd:^0.6.2
```
