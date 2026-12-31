---
repo: "thinpack-js/thinpack.js"
name: "thinpack.js"
description: "Pack Node.js CLIs into tiny single executables: Hello 2.21 MiB, tsc 4.99 MiB vs Bun 109.6 MiB & Node SEA 149.7 MiB."
readmeQualityOk: true
url: "https://github.com/thinpack-js/thinpack.js"
homepage: "https://thinpack.dev"
language: "Rust"
languages: ["Rust", "JavaScript"]
languagePcts: [51, 48]
topics: ["bundler", "executable", "nodejs", "quickjs", "rust", "single-file", "cli", "vercel-pkg-alternative", "build-tool", "cross-compile"]
stars: 49
forks: 5
openIssues: 0
closedIssues: 294
watchers: 1
contributors: 3
recentReleases: 10
createdAt: "2026-11-17T07:28:20Z"
lastCommitAt: "2026-12-31T03:07:04Z"
lastReleaseAt: "2026-12-29T08:36:36Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 46
maintainers: ["0x5457", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1461063439/c3f0a714-4e4d-4fab-92f7-5e8370e93a4c"
discussionCount: 0
postedAt: "2026-11-27T16:38:49.629Z"
---

Thinpack traces your JavaScript dependency graph and links **only the Node.js built-ins your app uses** into a compact QuickJS-NG executable.

| Packed CLI (Linux x86_64, `--compression max`) | Thinpack `v0.8.17` | Node.js SEA | Bun `--compile` |
| --- | ---: | ---: | ---: |
| Hello World | **2.44 MiB** | 143.5 MiB | 104.1 MiB |
| `eslint@10.15.0` | **5.40 MiB** | — | — |
| `tsc` (`typescript@5.9.3`) | **5.45 MiB** | 149.7 MiB | 109.6 MiB |
| `prettier@3.10.1` | **6.15 MiB** | — | — |

Median peak RSS is **7.4 MiB** (Node.js: 52.3 MiB) and cold start is **8.1 ms** (Node.js: 15.1 ms). Node.js SEA and Bun sizes come from the `v0.5.0` reference run. See [Benchmarks](https://github.com/thinpack-js/thinpack.js/blob/HEAD/docs/benchmarks.md) for methodology and the full table.

## Quick start

```sh
printf '%s\n' 'console.log("Hello from Thinpack!")' > hello.js
npx thinpack pack hello.js -o hello
./hello
```

Install with `npm install -g thinpack`, `brew install thinpack-js/tap/thinpack`, or:

```sh
curl -fsSL https://raw.githubusercontent.com/thinpack-js/thinpack.js/main/scripts/install.sh | sh
```
