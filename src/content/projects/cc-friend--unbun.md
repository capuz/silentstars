---
repo: "cc-friend/unbun"
name: "unbun"
description: "Extract and inspect embedded modules from Bun compiled binaries"
readmeQualityOk: true
url: "https://github.com/cc-friend/unbun"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [86]
topics: ["binary", "bun", "cli", "decompile", "executable", "extract", "reverse-engineer", "viewer", "unpack", "unzip"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-07-02T18:57:42Z"
lastCommitAt: "2026-12-11T19:56:26Z"
lastReleaseAt: "2026-12-11T19:56:51Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 55
undervaluedScore: 13
maintainers: ["tomchen"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1287513595/0e722f8d-b90d-4e04-9e1f-32e5eadc16f6"
discussionCount: 0
---

# unbun

**English** | [中文](https://github.com/cc-friend/unbun/blob/HEAD/README.zh.md) | [Français](https://github.com/cc-friend/unbun/blob/HEAD/README.fr.md)

Inspect and extract embedded modules from [Bun compiled binaries](https://bun.sh/docs/bundler/executables) (`bun build --compile`).

When you compile a JavaScript/TypeScript project with `bun build --compile`, Bun bundles your source code, bytecode, WASM files, native addons, and other assets into a single standalone executable. **unbun** lets you look inside these binaries, list all embedded modules, preview their contents, and extract them to disk. It cannot recover the code of [ahead-of-time (AOT) builds](#ahead-of-time-aot-builds) (`bun build --compile --aot`), which hold machine code instead of JavaScript.

[cc2js](https://github.com/cc-friend/cc2js) is a CLI tool based on unbun, it can convert Bun-compiled Claude Code (up to 2.1.337, see [AOT builds](#ahead-of-time-aot-builds)) into a pure-Node build that runs on plain Node v18 or later.
