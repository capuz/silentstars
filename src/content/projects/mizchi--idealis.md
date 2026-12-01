---
repo: "mizchi/idealis"
name: "idealis"
description: "Portable verification toolkit driven by formal models, with Rust/Wasm, TypeScript and Go."
readmeQualityOk: true
url: "https://github.com/mizchi/idealis"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [48, 43]
stars: 16
forks: 1
openIssues: 15
closedIssues: 31
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-11-13T15:16:35Z"
lastCommitAt: "2026-12-01T08:58:20Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 93
undervaluedScore: 42
maintainers: ["mizchi", "ushironoko"]
openGraphImageUrl: "https://opengraph.githubassets.com/d5f6d53530bf079e4627fe532cad3bf1b1a7de9babab591d22c63143ad9cb637/mizchi/idealis"
---

# idealis

Idealis checks properties of formal models and tests whether implementations behave as the models allow.

[日本語](https://github.com/mizchi/idealis/blob/HEAD/README.ja.md) · [First .ideal model](https://github.com/mizchi/idealis/blob/HEAD/docs/ideal-tutorial.md) · [Crate support](https://github.com/mizchi/idealis/blob/HEAD/docs/crate-checklists.md) · [Contributing](https://github.com/mizchi/idealis/blob/HEAD/CONTRIBUTING.md)

The toolkit is preparing its first alpha. APIs, supported language fragments, and the `.ideal` grammar can change during alpha development.

## Installation

To try the Rust examples before the registry release, clone the repository and use the current stable Rust toolchain. See the [contribution guide](https://github.com/mizchi/idealis/blob/HEAD/CONTRIBUTING.md) for the full toolchain and [release guide](https://github.com/mizchi/idealis/blob/HEAD/docs/releasing.md) for package verification.

```sh
git clone https://github.com/mizchi/idealis.git
cd idealis
```

## Quick Start

Compare two Rust implementations of a sum against a formula, save the expected observations, and replay them.
