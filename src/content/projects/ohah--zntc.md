---
repo: "ohah/zntc"
name: "zntc"
description: "A high-performance JavaScript/TypeScript transpiler written in Zig"
readmeQualityOk: true
url: "https://github.com/ohah/zntc"
homepage: "https://ohah.github.io/zntc/"
language: "Zig"
languages: ["Zig", "TypeScript"]
languagePcts: [71, 26]
stars: 5
forks: 0
openIssues: 39
closedIssues: 1071
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-03-18T09:30:40Z"
lastCommitAt: "2026-12-27T07:00:20Z"
lastReleaseAt: "2026-09-19T14:41:11Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 99
undervaluedScore: 71
maintainers: ["ohah"]
openGraphImageUrl: "https://opengraph.githubassets.com/58aa34bdda2c0d9f6016603d6d1323ca8a6f43a0b5b6b512c5adf341ced5bc46/ohah/zntc"
---

# ZNTC

English · **[한국어](https://github.com/ohah/zntc/blob/HEAD/README_KO.md)**

> **Zig Native Transpiler & Compiler** — a transpiler and bundler for JavaScript / TypeScript / Flow, written in Zig and shipped as a native NAPI addon.

ZNTC is a single-pass toolchain targeting the production quality of SWC / oxc / esbuild. Transpile and bundle share the same pipeline, and 1st-party transforms like styled-components / emotion / Reanimated worklets / Flow are built into the core — **no Babel required**.

- 📦 **Single dependency** — `@zntc/core` covers transpile + bundle + dev server (ships the `zntc` CLI)
- ⚡ **Native speed** — SIMD lexer, arena + mimalloc, index-based 24B fixed-size AST, producer-consumer pipeline
- 🔌 **Plugin compatible** — Rollup / Vite hooks (`resolveId` / `load` / `transform`) + esbuild-compatible CLI / options
- 📱 **React Native first-class** — Metro-compatible bundling, Flow, Reanimated worklets, Hermes target, dev server
- 🌐 **Runs anywhere** — Node 24+, Bun 1.3+, browser WASM (transpile-only and full bundler builds)

---

## Installation

```bash
# Node / Bun
bun add -D @zntc/core
# npm i -D @zntc/core
# pnpm add -D @zntc/core
```
