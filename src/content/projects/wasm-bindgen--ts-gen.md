---
repo: "wasm-bindgen/ts-gen"
name: "ts-gen"
description: "Automated TypeScript Bindgen"
readmeQualityOk: true
url: "https://github.com/wasm-bindgen/ts-gen"
language: "Rust"
languages: ["Rust"]
languagePcts: [84]
stars: 22
forks: 8
openIssues: 50
closedIssues: 74
watchers: 2
contributors: 10
recentReleases: 0
createdAt: "2026-03-24T22:57:18Z"
lastCommitAt: "2026-12-17T04:31:02Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 50
maintainers: ["guybedford", "littledivy", "logan-gatlin"]
openGraphImageUrl: "https://opengraph.githubassets.com/8e03897ca2f0b64b745927b6c35add66af73438462ec6b6b3850afba339ef55c/wasm-bindgen/ts-gen"
---

# ts-gen

Generate bindings from TypeScript `.d.ts` declaration files: Rust for
[`wasm-bindgen`](https://github.com/wasm-bindgen/wasm-bindgen), and, through
the ts-gen IR and the `tw` bridge, Kotlin/Wasm and Zena.

## Overview

`ts-gen` reads TypeScript `.d.ts` files and lowers them to the **ts-gen
IR**, a language-neutral description of a JS API that any Wasm language can
bind against. By default it runs a language generator on that IR:
`ts-gen-wasm-bindgen`, which writes Rust source with `#[wasm_bindgen]`
extern blocks ([Rust](#rust-wasm-bindgen)). It also writes the IR itself,
and the later stages built on it.

```text
.d.ts -ts-gen-> IR -ts-gen-wasm-bindgen-> Rust (#[wasm_bindgen])
.d.ts -ts-gen --ir-----> app.tw
app.tw -ts-gen --json--> JSON -> Kotlin / Zena bindings -> app.wasm
app.tw + app.wasm -ts-gen --bridge-> bridge.js + bridge.wasm
```

## CLI

```text
ts-gen --input <x.d.ts...|dir|app.tw> [--output <out>] [emit] [options] [-- <generator flags>]
```

The input is `.d.ts` files and directories, or one IR file (`.tw`). One
flag picks what a run emits:
