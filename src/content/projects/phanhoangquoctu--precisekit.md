---
repo: "PhanHoangQuocTu/precisekit"
name: "precisekit"
description: "PreciseKit — Zero-dependency TypeScript utilities for exact math, money, safe data, dates, locale parsing and async workflows."
readmeQualityOk: true
url: "https://github.com/PhanHoangQuocTu/precisekit"
homepage: "https://phanhoangquoctu.github.io/precisekit/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [81]
topics: ["bigint", "bun", "timezone", "tree-shakeable", "typescript", "zero-dependency", "business-days", "circuit-breaker", "cloudflare-workers", "csv-injection"]
stars: 11
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2025-08-29T04:07:59Z"
lastCommitAt: "2026-12-23T08:32:32Z"
lastReleaseAt: "2026-12-14T08:45:04Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 86
undervaluedScore: 77
maintainers: ["PhanHoangQuocTu", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/bae136abf67f0d6ef53facd876e40b62a7dc6a92df1b7dd1b2c6e7e002a020ba/PhanHoangQuocTu/precisekit"
discussionCount: 1
postedAt: "2026-12-22T10:49:28.014Z"
---

# PreciseKit

Exact, Safe &amp; Reliable TypeScript Utilities

Zero-dependency TypeScript utilities for exact math, financial calculations, safe data handling, locale parsing, dates, security and async workflows.

- **Exact by default**: decimal and BigInt arithmetic (~1.8× faster than `decimal.js` on multiply/sqrt benchmarks), minor-unit money, compound interest, loan amortization, basis points, and strict locale parsing.
- **Edge-native Web Crypto & boundary security**: RFC 9562 UUIDv7, CSPRNG tokens, strict Base64URL, constant-time webhook HMAC-SHA256, RFC 4180 CSV parse/escape, linear-time filename sanitization, Luhn checks, prototype-safe JSON/objects, and log redaction.
- **Small, verified & auditable**: zero runtime dependencies, 16 domain subpaths (`0.3–8.1 kB` Brotli for core modules; `/crypto` is `2.4 kB`), `sideEffects: false`, readable unminified ESM/CommonJS + bundled `.d.ts`/`.d.mts`, dual npm + JSR (`jsr:@fatdevcon/precisekit`), SLSA npm provenance, and tested on Node 20–26, Bun, Deno, Chromium, and WinterCG/Edge.
