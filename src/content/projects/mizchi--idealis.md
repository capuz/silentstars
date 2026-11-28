---
repo: "mizchi/idealis"
name: "idealis"
description: "Portable verification toolkit driven by formal models, with Rust/Wasm, TypeScript and Go."
originalDescription: "Portable verification toolkit driven by formal models, with Rust/Wasm, TypeScript and Go."
descriptionLang: "ja"
readmeQualityOk: true
url: "https://github.com/mizchi/idealis"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [49, 44]
stars: 16
forks: 2
openIssues: 6
closedIssues: 25
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-11-13T15:16:35Z"
lastCommitAt: "2026-11-28T12:08:59Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 96
undervaluedScore: 45
maintainers: ["mizchi", "ushironoko"]
openGraphImageUrl: "https://opengraph.githubassets.com/d5f6d53530bf079e4627fe532cad3bf1b1a7de9babab591d22c63143ad9cb637/mizchi/idealis"
---

# idealis

Japanese · [English](https://github.com/mizchi/idealis/blob/HEAD/README.en.md)

A portable, formal-model-driven toolkit that starts from a specification and checks the properties of models and the behavior of implementations.

[Read the Idealis spec](https://github.com/mizchi/idealis/blob/HEAD/spec/README.md) to follow the first `.ideal` model, how to run checks, and how the processing engine is structured.

**This repository is an unfinished toolkit under development.** It is currently an experimental `0.1.0-alpha.0` release, and the API, supported scope, and integration between backends are still being developed. It is not yet published to npm / crates.io.

The design centers on Z3/SMT, which handles values and constraints, and TLA+, which handles state transitions and concurrent execution. The goal is to provide these two as interoperable libraries, and to connect model checking, oracle generation, and implementation conformance to each testing tool. The first target languages are TypeScript, Rust, and Go. See [the intended structure and order of progress](https://github.com/mizchi/idealis/blob/HEAD/docs/vision.md).
