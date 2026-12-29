---
repo: "dawnlang-org/dawn-lang"
name: "dawn-lang"
description: "Self-hosted functional language with explicit effects. Compiles to JVM bytecode, C, and NVIDIA GPU kernels via cuTile."
readmeQualityOk: true
url: "https://github.com/dawnlang-org/dawn-lang"
homepage: "https://dawnlang.org"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [50, 20]
topics: ["bootstrapping", "bytecode", "compiler", "effect-system", "graalvm", "jvm", "language-design", "lsp", "native-image", "programming-language"]
stars: 154
forks: 2
openIssues: 5
closedIssues: 280
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-07-11T11:16:45Z"
lastCommitAt: "2026-12-29T11:08:54Z"
lastReleaseAt: "2026-07-23T03:19:44Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 100
undervaluedScore: 32
maintainers: ["dawnop"]
openGraphImageUrl: "https://opengraph.githubassets.com/099c1b2bf318fbc1da3bf5c926c56d0e0c29339afc723af4055ac0e9e98a55b8/dawnlang-org/dawn-lang"
---

# Dawn

  effects written into the type signature.</em>

    src="https://img.shields.io/github/actions/workflow/status/dawnlang-org/dawn-lang/ci.yml?branch=main&amp;label=CI"
    alt="CI"></a>
    src="https://img.shields.io/github/v/release/dawnlang-org/dawn-lang" alt="Latest release"></a>
    src="https://img.shields.io/github/license/dawnlang-org/dawn-lang" alt="License"></a>
    src="https://img.shields.io/badge/website-dawnlang.org-4F46E5" alt="Website"></a>
    src="https://img.shields.io/badge/playground-try%20it-7C3AED" alt="Playground"></a>
    src="https://img.shields.io/badge/VS%20Code-marketplace-007ACC"
    alt="VS Code extension"></a>
    alt="Backends: JVM, C and cuTile">

*[中文版](https://github.com/dawnlang-org/dawn-lang/blob/HEAD/README.zh-CN.md)*

Dawn is a small functional language: immutable data, algebraic data types with
exhaustive matching, and effects in the type signature. Its self-hosted compiler
emits JVM bytecode or C, held to one answer by differential tests. GPU kernels are
ordinary Dawn functions lowered to CUDA Tile IR.
