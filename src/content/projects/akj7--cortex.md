---
repo: "AKJ7/cortex"
name: "cortex"
description: "A modern, unified toolchain for C and C++: package management, builds, testing, cross-compilation and distribution, inspired by Cargo and uv."
readmeQualityOk: true
url: "https://github.com/AKJ7/cortex"
homepage: "https://akj7.github.io/cortex/"
language: "C++"
languages: ["C++"]
languagePcts: [91]
topics: ["agent-skills", "build-system", "c", "cargo", "cxx", "cxx23", "cxxmodule", "mcp-server", "package-manager", "uv"]
stars: 13
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 7
createdAt: "2026-11-27T07:32:34Z"
lastCommitAt: "2027-01-01T11:41:22Z"
lastReleaseAt: "2026-12-31T21:24:07Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 47
maintainers: ["AKJ7"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1474119552/33aa89b0-5c1e-46be-b4c8-47fc4d8cc15e"
---

(<code>scripts/record-demo.py</code>).</sub></p>

`cx` is a package manager and build tool for C and C++ projects, in the spirit of
Cargo and uv. You describe a package in `cx.toml`. `cx` fetches and pins its
dependencies, and builds it: with a Ninja build it writes itself, or through a
generated CMake project where CMake is needed.

```console
$ cx new hello
     Created binary (application) `hello` package
$ cd hello
$ cx run
   Compiling hello v0.1.0 (/home/me/hello)
    Finished `debug` profile [unoptimized + debuginfo] in 1.08s
     Running `target/debug/hello`
Hello, world!
```

**Documentation:** [The cx Book](https://akj7.github.io/cortex/) (sources in
[docs/](https://github.com/AKJ7/cortex/blob/HEAD/docs/src/introduction.md), built with Doxygen: `cx doc --open`, or
`cmake --build build --target docs`).

## Feature overview

**Projects and builds**
