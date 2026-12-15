---
repo: "dawnop/dawn-lang"
name: "dawn-lang"
description: "Self-hosted functional language with explicit effects. Compiles to JVM bytecode, C, and NVIDIA GPU kernels via cuTile."
readmeQualityOk: true
url: "https://github.com/dawnop/dawn-lang"
homepage: "https://dawnlang.org"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [54, 21]
topics: ["bootstrapping", "bytecode", "compiler", "effect-system", "graalvm", "jvm", "language-design", "lsp", "native-image", "programming-language"]
stars: 153
forks: 2
openIssues: 7
closedIssues: 247
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-07-11T11:16:45Z"
lastCommitAt: "2026-12-15T17:00:16Z"
lastReleaseAt: "2026-07-23T03:19:44Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 99
undervaluedScore: 32
maintainers: ["dawnop"]
openGraphImageUrl: "https://opengraph.githubassets.com/646fdb494a7da0eaad28e071c5e6aec6c694bb38145f15072ea269efc0dfa352/dawnop/dawn-lang"
---

# Dawn

  effects written into the type signature.</em>

    src="https://img.shields.io/github/actions/workflow/status/dawnop/dawn-lang/ci.yml?branch=main&amp;label=CI"
    alt="CI"></a>
    src="https://img.shields.io/github/v/release/dawnop/dawn-lang" alt="Latest release"></a>
    src="https://img.shields.io/github/license/dawnop/dawn-lang" alt="License"></a>
    src="https://img.shields.io/badge/website-dawnlang.org-4F46E5" alt="Website"></a>
    src="https://img.shields.io/badge/playground-try%20it-7C3AED" alt="Playground"></a>
    src="https://img.shields.io/badge/VS%20Code-marketplace-007ACC"
    alt="VS Code extension"></a>
    alt="Backends: JVM, C and cuTile">

*[中文版](https://github.com/dawnop/dawn-lang/blob/HEAD/README.zh-CN.md)*

Dawn is a small functional language: immutable data, algebraic data types with
exhaustive matching, and effects in the type signature. Its self-hosted compiler
emits JVM bytecode or C, held to one answer by differential tests. GPU kernels are
ordinary Dawn functions lowered to CUDA Tile IR.
