---
repo: "skeeto/wasmdevkit"
name: "wasmdevkit"
description: "Like w64devkit but for WebAssembly"
readmeQualityOk: true
url: "https://github.com/skeeto/wasmdevkit"
language: "Dockerfile"
languages: ["Dockerfile", "Shell"]
languagePcts: [38, 26]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-12-19T14:10:53Z"
lastCommitAt: "2026-12-28T13:00:15Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 79
undervaluedScore: 34
maintainers: ["skeeto"]
openGraphImageUrl: "https://opengraph.githubassets.com/f27482c6e5c079fe3016dd746e4b1a69110e0f8d0091689d9e00eb865145505a/skeeto/wasmdevkit"
---

# wasmdevkit

A portable C and C++ toolchain for WebAssembly for x64 Windows. It builds
freestanding `wasm32` and `wasm64` modules and WASI preview 1 (`wasip1`)
programs from one LLVM toolchain, and targets Wasm 3.0 by default. The
included `wasm-run.exe` is a full Wasm 3.0 interpreter that can run your
WASI programs, and `wasm-debug.exe` is a source-level debugger for them.
Unpack anywhere and put its `bin/` on `PATH`. It also works as an overlay:
unpack it over [w64devkit][] and both toolchains work side by side, because
every command in `bin/` has a Wasm-specific name.

## Targets

| Prefix          | Target                     | Libraries                      |
|-----------------|----------------------------|--------------------------------|
| `wasm32-`       | freestanding wasm32        | compiler-rt builtins           |
| `wasm64-`       | freestanding wasm64        | compiler-rt builtins           |
| `wasm32-wasip1-`| WASI preview 1 (`wasm-`)   | wasi-libc, libc++, libc++abi   |
