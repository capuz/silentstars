---
repo: "ersinkoc/vld"
name: "vld"
description: "Fast & Lightweight TypeScript Validation Library"
readmeQualityOk: true
url: "https://github.com/ersinkoc/vld"
homepage: "http://vld.oxog.dev/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [92]
topics: ["typescript", "validate", "validation"]
stars: 18
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 4
createdAt: "2025-08-11T07:40:05Z"
lastCommitAt: "2026-12-29T13:46:24Z"
lastReleaseAt: "2026-11-26T15:08:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 72
undervaluedScore: 62
maintainers: ["ersinkoc"]
openGraphImageUrl: "https://opengraph.githubassets.com/092a0fbb26585e10e25b92b7b11a53a4171fd93f7c5f5409f645f5b28727aa0a/ersinkoc/vld"
---

# VLD - Ultra-Fast TypeScript Validation Library

**Website & Live Playground**: [https://vld.oxog.dev](https://vld.oxog.dev)

---

## Highlights

- **Release-Gated Speed**: CI-enforced performance floors against Zod on every commit - ~5x average guarded ratio, `validate()` faster than Zod's in all 6 head-to-head scenarios (1.5x-31x, 2026-12-01), with 1.44x less retained heap in the memory guard.
- **Zero Dependencies**: Pure TypeScript/JavaScript with zero third-party runtime bloat.
- **Drop-in Zod Compatibility**: Swap imports directly or use subpaths (`@oxog/vld/v4`, `@oxog/vld/mini`, `@oxog/vld/v4/core`, `@oxog/vld/v4/locales`). Ecosystem duck-typing included: `@hookform/resolvers`' `zodResolver` works with vld schemas unchanged, verified in CI against the real npm packages.
- **CSP-Safe Everywhere**: `new Function` blocked (edge runtimes, MV3 extensions, strict CSP)? `.validate()` automatically falls back from AOT compilation to an interpreter walker that calls the runtime parser's own check closures - rejection allocates nothing (~12M ops/s vs ~0.05M for runtime `safeParse`).
