---
repo: "SimonDanisch/Whisk.jl"
name: "Whisk.jl"
description: "The julia wasm compiler"
readmeQualityOk: true
url: "https://github.com/SimonDanisch/Whisk.jl"
language: "Julia"
languages: ["Julia", "C"]
languagePcts: [39, 33]
stars: 12
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-04-29T20:56:30Z"
lastCommitAt: "2026-11-30T12:39:09Z"
lastReleaseAt: "2026-11-29T18:50:37Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 77
undervaluedScore: 47
maintainers: ["SimonDanisch"]
openGraphImageUrl: "https://opengraph.githubassets.com/fe894f224fa8a91c5da05611c634332f46143581bbb722173768bb5d4dcd9b4a/SimonDanisch/Whisk.jl"
---

# Whisk

Whisk compiles Julia programs to WebAssembly modules that run Julia's own runtime:
the real garbage collector, type system, dispatch and exceptions, compiled from Julia's
C sources. A module is one `.wasm` file that boots in a few tens of milliseconds in a
browser, a worker or node.

```julia
using Whisk
Whisk.build("app.jl", "out"; exports = ["add"])      # -> out/app.wasm
```

```julia
# app.jl
Base.@ccallable add(a::Int64, b::Int64)::Int64 = a + b
```

```js
import { instantiate } from './whisk.mjs';           // out/whisk.mjs, written by the build
const julia = await instantiate(await (await fetch('app.wasm')).arrayBuffer());
julia.exports.add(3n, 4n);                           // 7n
```

## Installation

```julia
using Pkg
Pkg.add(url = "https://github.com/SimonDanisch/Whisk.jl")
```

Whisk needs Julia 1.12.7 or 1.13.4 on Linux x86-64 and nothing else: no C compiler, no
Emscripten, no node. The wasm build of Julia's runtime is downloaded the first time a
module is built (5 MB), and the linker is the `lld` that comes with Julia. A module runs
in browsers built on Chromium 137 or newer and in node 26.
