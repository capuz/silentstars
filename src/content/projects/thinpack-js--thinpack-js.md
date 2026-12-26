---
repo: "thinpack-js/thinpack.js"
name: "thinpack.js"
description: "Pack Node.js CLIs into tiny single executables: Hello 2.21 MiB, tsc 4.99 MiB vs Bun 109.6 MiB & Node SEA 149.7 MiB."
readmeQualityOk: true
url: "https://github.com/thinpack-js/thinpack.js"
homepage: "https://thinpack.dev"
language: "Rust"
languages: ["Rust", "JavaScript"]
languagePcts: [57, 41]
topics: ["bundler", "executable", "nodejs", "quickjs", "rust", "single-file", "cli", "vercel-pkg-alternative", "build-tool", "cross-compile"]
stars: 48
forks: 5
openIssues: 0
closedIssues: 292
watchers: 1
contributors: 3
recentReleases: 10
createdAt: "2026-11-17T07:28:20Z"
lastCommitAt: "2026-12-26T14:50:25Z"
lastReleaseAt: "2026-12-17T10:45:55Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 46
maintainers: ["0x5457", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1461063439/c3f0a714-4e4d-4fab-92f7-5e8370e93a4c"
discussionCount: 0
promoted: true
postedAt: "2026-11-27T16:38:49.629Z"
---

## Real-world npm CLIs packed with Thinpack

Instead of shipping a full 104–158 MiB runtime with every CLI, Thinpack statically traces your JavaScript dependency graph (`oxc`) and **links only the Node.js built-in modules your app actually uses** into a compact QuickJS-NG executable.

Measured on Linux x86_64 from the pinned fixtures in [`tests/apps/`](https://github.com/thinpack-js/thinpack.js/blob/HEAD/tests/apps/) using `thinpack pack --compression max` (solid Brotli, pack-time `--precompile` off; `Thinpack v0.8.13` Debian 12 Size CI baseline `933657d5`, recorded in [`tests/apps/baseline.toml`](https://github.com/thinpack-js/thinpack.js/blob/HEAD/tests/apps/baseline.toml)). Smaller is better.

| Packed CLI | Thinpack `v0.8.13` (`--compression max`) | gzip |
| --- | ---: | ---: |
| Hello World | **2.21 MiB** | 1.20 MiB |
| `js-yaml@5.5.0` | **2.59 MiB** | 1.46 MiB |
| `terser@5.51.3` | **2.90 MiB** | 1.71 MiB |
| `eslint@10.15.0` | **4.92 MiB** | 3.04 MiB |
| `tsc` (`typescript@5.9.3`) | **4.99 MiB** | 3.21 MiB |
| `prettier@3.10.1` | **5.67 MiB** | 3.74 MiB |
| `pi-coding-agent@1.8.0` | **11.18 MiB** | 7.56 MiB |
