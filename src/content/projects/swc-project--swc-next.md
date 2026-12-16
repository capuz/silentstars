---
repo: "swc-project/swc-next"
name: "swc-next"
description: "A new Rust-based platform for the Web"
readmeQualityOk: true
url: "https://github.com/swc-project/swc-next"
homepage: "https://next.swc.rs/"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 102
forks: 15
openIssues: 12
closedIssues: 122
watchers: 4
contributors: 20
recentReleases: 5
createdAt: "2025-10-24T09:58:28Z"
lastCommitAt: "2026-12-16T14:28:27Z"
lastReleaseAt: "2026-10-20T04:23:25Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 98
undervaluedScore: 54
maintainers: ["kdy1", "CPunisher", "magic-akari"]
openGraphImageUrl: "https://opengraph.githubassets.com/a20e2103ce507aa07c8c04b919dea492b9236abbcefbf22f1735fa79a3856b55/swc-project/swc-next"
discussionCount: 1
---

# SWC Next

SWC Next is a fast JavaScript and TypeScript toolchain written in Rust. It is a rewrite of [SWC](https://github.com/swc-project/swc) from the ground up, built around a flat, ESTree-based AST for performance and extensibility.

- **Performance:** **Up to 3× faster than SWC** in [native parser benchmarks](https://github.com/rstackjs/ecmascript-parser-benchmark-native) and **up to 15× faster** in [JavaScript API benchmarks](https://github.com/rstackjs/ecmascript-parser-benchmark-js).
- **JavaScript Extensibility:** Fast AST round trips between Rust and JavaScript enable writing plugins in JavaScript.
- **Correctness:** Tested against Test262, TypeScript, and Babel, supplemented by additional unit tests.

## Usage

The JavaScript API is available from [`@swc-next/core`](https://github.com/swc-project/swc-next/blob/HEAD/npm/core). Install it with `npm install @swc-next/core`:

```sh
npm install @swc-next/core
```

Then parse, transform, and print a program:
