---
repo: "bona-sh/bloodjs"
name: "bloodjs"
description: "Pure-Blood zero-JIT sandboxed JavaScript runtime, AOT SIMD compiler, and self-contained Wasm target for App Store, consoles, and Cloudflare Workers"
readmeQualityOk: true
url: "https://github.com/bona-sh/bloodjs"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [94]
stars: 34
forks: 2
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 5
createdAt: "2026-12-23T17:50:41Z"
lastCommitAt: "2026-12-29T22:50:14Z"
lastReleaseAt: "2026-12-25T19:28:52Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 70
undervaluedScore: 34
maintainers: ["julionav"]
openGraphImageUrl: "https://opengraph.githubassets.com/c87cebc872999bb0f5e4f52ae4b3beff63a7c3305f95f076f92996bc968944ac/bona-sh/bloodjs"
---

# BloodJS

**An embeddable JavaScript engine with a resumable sandbox, a native JIT for ARM64 and x86-64, and an optional ahead-of-time compiler.**

> **Work in progress.** Expect breaking changes and [language gaps](#language-support). On Linux x86-64 at `0114675`, the native CLI passed **37,746 of 50,572** executed Test262 files (74.6%). The [comparison with QuickJS-NG](#vs-quickjs-ng) breaks down the results by test set.

The default sandbox gives scripts JavaScript built-ins and the functions you register. Your application controls access to files, the network, timers and other host services. When a script waits for a host call, you can save its state and resume it in another process or on another machine.

The core is written entirely in [Blood](https://github.com/anomalyco/blood), with no dependencies and no C. The native command links a small C shim for executable memory. Run it natively, on Cloudflare Workers, or from npm:

```sh
npm install bloodjs       # Confined VM + snapshots (universal Wasm)
npm install bloodjs-jit   # Optional JIT (the npm package is macOS arm64 only for now)
```
