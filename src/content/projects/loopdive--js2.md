---
repo: "loopdive/js2"
name: "js2"
description: "JavaScript (ECMAScript) ahead-of-time compiler"
readmeQualityOk: true
url: "https://github.com/loopdive/js2"
homepage: "https://js2.loopdive.com"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [92]
topics: ["aot-compilation", "compiler", "garbage-collection", "javascript", "typescript", "wasm-gc", "webassembly", "ecmascript"]
stars: 70
forks: 5
openIssues: 4
closedIssues: 27
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-04-23T11:33:54Z"
lastCommitAt: "2026-12-05T19:00:32Z"
lastReleaseAt: "2026-07-19T00:40:52Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 97
undervaluedScore: 40
maintainers: ["ttraenkler", "js2-merge-queue-bot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/495c5d0b80bb3bca9b22e65c505d76d1f06d59e6dd6ce54f330088576692cfac/loopdive/js2"
fundingLinks: ["GITHUB:https://github.com/loopdive"]
discussionCount: 4
---

# js2wasm

Direct AOT compilation from JavaScript and TypeScript to machine code (current target WebAssembly GC).

> **Status: early-stage research prototype — a tech demo, not a production-ready compiler.**
> `js2wasm` is an experimental ahead-of-time JavaScript/TypeScript-to-WasmGC compiler under active development. It explores one specific point in the design space: full ECMAScript backwards compatibility via direct AOT compilation, with no JavaScript engine or interpreter bundled into the output. It does **not** claim production readiness, full language coverage, or stable APIs — expect rough edges, gaps, and breaking changes. Beyond the auto-updated conformance figure below, live numbers live in **[STATUS.md](https://github.com/loopdive/js2/blob/HEAD/STATUS.md)** (they change frequently and are not otherwise duplicated here).
