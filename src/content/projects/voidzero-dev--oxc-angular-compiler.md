---
repo: "voidzero-dev/oxc-angular-compiler"
name: "oxc-angular-compiler"
description: "Experimental Angular Compiler based Oxc"
readmeQualityOk: true
url: "https://github.com/voidzero-dev/oxc-angular-compiler"
language: "Rust"
languages: ["Rust"]
languagePcts: [82]
stars: 255
forks: 30
openIssues: 3
closedIssues: 131
watchers: 3
contributors: 35
recentReleases: 0
createdAt: "2025-12-25T12:31:46Z"
lastCommitAt: "2026-12-29T05:33:20Z"
lastReleaseAt: "2026-03-25T09:33:04Z"
status: "thriving"
tags: []
healthScore: 98
undervaluedScore: 38
maintainers: ["renovate[bot]", "Brooooooklyn", "eintim"]
openGraphImageUrl: "https://opengraph.githubassets.com/22779c0a2bb5496b3a360e6b41d323f25a2eac910955e2763b2181de7719b625/voidzero-dev/oxc-angular-compiler"
---

# OXC Angular Compiler

> **Warning**
>
> This project is in an experimental stage and is actively seeking maintainers.

A high-performance Angular template compiler written in Rust, leveraging the [Oxc](https://github.com/oxc-project/oxc) infrastructure for blazing-fast compilation.

## Features

- **Rust-Powered Performance** - Native compilation via NAPI-RS for maximum speed
- **Vite Integration** - First-class Vite plugin with full HMR support
- **Drop-in Compatible** - API compatible with `@angular/compiler-cli`
- **Full Angular Support** - Components, directives, pipes, injectables, and NgModules
- **Hot Module Replacement** - Fast refresh for templates and styles during development
- **Style Encapsulation** - ViewEncapsulation.Emulated, None, and ShadowDom support
- **i18n Ready** - `i18n` attributes and `$localize`, with the message IDs of the Angular CLI
- **Build Optimizations** - Constant folding, pure function extraction, unused code removal
- **Type Checking** - `oxc-ngc` reports what `ngc --noEmit` reports, templates included, and
  so does the Vite plugin with `typeCheck: true`…
