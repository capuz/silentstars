---
repo: "bona-sh/bloodjs"
name: "bloodjs"
description: "Pure-Blood zero-JIT sandboxed JavaScript runtime, AOT SIMD compiler, and self-contained Wasm target for App Store, consoles, and Cloudflare Workers"
readmeQualityOk: true
url: "https://github.com/bona-sh/bloodjs"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [97]
stars: 18
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 5
createdAt: "2026-12-23T17:50:41Z"
lastCommitAt: "2026-12-27T18:23:51Z"
lastReleaseAt: "2026-12-25T19:28:52Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 46
maintainers: ["julionav"]
openGraphImageUrl: "https://opengraph.githubassets.com/5ff525a263a6084633ddbab17257852cfcfa102d12dffcd42e8adb1619d008f6/bona-sh/bloodjs"
---

# BloodJS

**A JavaScript runtime you can confine, pause, and resume, with automatic native compilation for hot JavaScript loops on ARM64 and x86-64, and an optional AOT compiler.**

> **Work in progress.** BloodJS is under active development and not yet feature-complete — expect breaking changes and [language gaps](#language-support). On [Test262](https://github.com/bona-sh/bloodjs/blob/HEAD/conformance/README.md#test262), the native CLI currently passes **70.5%** of all 50,572 executed files (35,633 / 50,572), **76.5%** of language and built-ins (34,728 / 45,418), and **95.1%** of language and built-ins after feature filtering (33,841 / 35,582).

BloodJS runs untrusted JavaScript with no ambient access: no filesystem, network, process, or timers. Scripts can only call the functions you hand them. A script waiting on one of those calls can be saved to a small file and resumed later, in another process or on another machine.

The core is written entirely in [Blood](https://github.com/anomalyco/blood), with no dependencies and no C. The native command links a small C shim for executable memory. Run it natively, on Cloudflare Workers, or from npm:
