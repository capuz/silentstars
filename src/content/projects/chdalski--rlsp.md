---
repo: "chdalski/rlsp"
name: "rlsp"
description: "The Rust Language Server Project"
readmeQualityOk: true
url: "https://github.com/chdalski/rlsp"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["lsp-server", "yaml", "yaml-parser"]
stars: 13
forks: 2
openIssues: 1
closedIssues: 3
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-03-26T12:00:34Z"
lastCommitAt: "2026-12-28T12:12:20Z"
lastReleaseAt: "2026-03-28T12:29:45Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 94
undervaluedScore: 56
maintainers: ["chdalski", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/efb1c6a4eeda3c8a0c2f0a20b03a49d6e4661d68a6d8f7a232a68bc840194be7/chdalski/rlsp"
---

# The Rust Language Server Project

Small, fast language server implementations written in Rust with minimal memory footprint.

 [](https://codecov.io/gh/chdalski/rlsp) [](https://crates.io/crates/rlsp-yaml) 

## Crates

| Crate | Description |
|-------|-------------|
| [rlsp-yaml](https://github.com/chdalski/rlsp/blob/HEAD/rlsp-yaml/README.md) | YAML language server |
| [rlsp-yaml-parser](https://github.com/chdalski/rlsp/blob/HEAD/rlsp-yaml-parser/README.md) | Spec-faithful streaming YAML 1.2 parser; types scalars by YAML 1.2 or YAML 1.1 |
| [rlsp-fmt](https://github.com/chdalski/rlsp/blob/HEAD/rlsp-fmt/README.md) | Generic Wadler-Lindig pretty-printing engine |

## Editor Extensions

**VS Code** — a dedicated extension is included at [`rlsp-yaml/integrations/vscode/`](https://github.com/chdalski/rlsp/blob/HEAD/rlsp-yaml/integrations/vscode/). It bundles the compiled server binary and provides full YAML language support — hover, completion, validation, formatting, and more — without any manual configuration. Platform-specific VSIX packages are built for Linux (x64, arm64), macOS (x64, arm64), and Windows (x64).
