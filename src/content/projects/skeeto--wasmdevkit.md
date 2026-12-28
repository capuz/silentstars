---
repo: "skeeto/wasmdevkit"
name: "wasmdevkit"
description: "Like w64devkit but for WebAssembly"
readmeQualityOk: true
url: "https://github.com/skeeto/wasmdevkit"
language: "C++"
languages: ["C++"]
languagePcts: [92]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-12-19T14:10:53Z"
lastCommitAt: "2026-12-28T16:04:15Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 79
undervaluedScore: 35
maintainers: ["skeeto"]
openGraphImageUrl: "https://opengraph.githubassets.com/c9a1733b101d1d073670d96d800b17e3ff5b64a0903c23d03da565786fe9a8f0/skeeto/wasmdevkit"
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
