---
repo: "thinpack-js/thinpack.js"
name: "thinpack.js"
description: "Pack Node.js & TypeScript CLIs into tiny single executables: Hello 2.62 MiB, tsc 5.20 MiB vs Bun 109.6 MiB & Node SEA 149.7 MiB."
readmeQualityOk: true
url: "https://github.com/thinpack-js/thinpack.js"
homepage: "https://thinpack.dev"
language: "Rust"
languages: ["Rust", "JavaScript"]
languagePcts: [51, 47]
topics: ["bundler", "executable", "nodejs", "quickjs", "rust", "single-file", "cli", "typescript", "vercel-pkg-alternative", "build-tool"]
stars: 45
forks: 5
openIssues: 0
closedIssues: 263
watchers: 1
contributors: 3
recentReleases: 10
createdAt: "2026-11-17T07:28:20Z"
lastCommitAt: "2026-12-24T12:21:25Z"
lastReleaseAt: "2026-12-17T10:45:55Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 47
maintainers: ["0x5457", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1461063439/c3f0a714-4e4d-4fab-92f7-5e8370e93a4c"
discussionCount: 0
promoted: true
postedAt: "2026-11-27T16:38:49.629Z"
---

## Real-world npm CLIs packed with Thinpack

Instead of shipping a full 104–158 MiB runtime with every CLI, Thinpack statically traces your dependency graph (`oxc`) and **links only the Node.js built-in modules your app actually uses** into a compact QuickJS-NG executable.

Measured on Linux x86_64 from the pinned fixtures in [`tests/apps/`](https://github.com/thinpack-js/thinpack.js/blob/HEAD/tests/apps/) (Thinpack: `v0.8.7` Debian 12 Size CI baseline `aefe4cea`; Bun 1.4.4 `--compile` and Node.js 26.12.0 SEA: `v0.5.0` reference in [Benchmarks](https://github.com/thinpack-js/thinpack.js/blob/HEAD/docs/benchmarks.md)). Smaller is better.
