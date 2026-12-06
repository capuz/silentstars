---
repo: "AKJ7/cortex"
name: "cortex"
description: "A C and C++ package manager inspired by uv and Cargo."
readmeQualityOk: true
url: "https://github.com/AKJ7/cortex"
homepage: "https://akj7.github.io/cortex/"
language: "C++"
languages: ["C++"]
languagePcts: [92]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-11-27T07:32:34Z"
lastCommitAt: "2026-12-06T12:21:25Z"
lastReleaseAt: "2026-12-02T09:06:03Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 32
maintainers: ["AKJ7"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1474119552/33aa89b0-5c1e-46be-b4c8-47fc4d8cc15e"
---

(<code>scripts/record-demo.py</code>).</sub></p>

`cx` is a package manager and build tool for C and C++ projects, in the spirit of
Cargo and uv. You describe a package in `cx.toml`. `cx` fetches and pins its
dependencies, generates a CMake project and drives the build.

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
