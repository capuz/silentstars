---
repo: "voidzero-dev/oxc-angular-compiler"
name: "oxc-angular-compiler"
description: "Experimental Angular Compiler based Oxc"
readmeQualityOk: true
url: "https://github.com/voidzero-dev/oxc-angular-compiler"
language: "Rust"
languages: ["Rust"]
languagePcts: [83]
stars: 251
forks: 29
openIssues: 3
closedIssues: 130
watchers: 2
contributors: 34
recentReleases: 0
createdAt: "2025-12-25T12:31:46Z"
lastCommitAt: "2026-12-02T09:26:05Z"
lastReleaseAt: "2026-03-25T09:33:04Z"
status: "thriving"
tags: []
healthScore: 99
undervaluedScore: 37
maintainers: ["Brooooooklyn", "renovate[bot]", "GabeSilvaDev"]
openGraphImageUrl: "https://opengraph.githubassets.com/d3bd211fa102978ceb95a9288e07fa37b6818a94eb053372c4fee5e30315ec13/voidzero-dev/oxc-angular-compiler"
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
- **i18n Ready** - Message extraction with XLIFF 1.2/2.0, XMB, and XTB formats
- **Build Optimizations** - Constant folding, pure function extraction, unused code removal

## Installation

```bash
npm install @oxc-angular/vite
# or
pnpm add @oxc-angular/vite
# or
yarn add @oxc-angular/vite
```
