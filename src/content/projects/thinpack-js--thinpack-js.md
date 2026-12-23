---
repo: "thinpack-js/thinpack.js"
name: "thinpack.js"
description: "Node.js apps as one executable. Hello World on Linux x64: 2.2 MiB (Thinpack/QuickJS), 104.1 MiB (Bun), 143.7 MiB (Node SEA)."
readmeQualityOk: true
url: "https://github.com/thinpack-js/thinpack.js"
homepage: "https://thinpack.dev"
language: "Rust"
languages: ["Rust", "JavaScript"]
languagePcts: [52, 46]
topics: ["bundler", "executable", "nodejs", "quickjs", "rust", "single-file", "cli", "typescript", "vercel-pkg-alternative"]
stars: 35
forks: 5
openIssues: 0
closedIssues: 263
watchers: 1
contributors: 3
recentReleases: 10
createdAt: "2026-11-17T07:28:20Z"
lastCommitAt: "2026-12-23T05:26:03Z"
lastReleaseAt: "2026-12-17T10:45:55Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 50
maintainers: ["0x5457", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/be50c00b1bc3fd90278df8402ed5a2d7038f45e7a7c2d687093c54924c4af85d/thinpack-js/thinpack.js"
discussionCount: 0
promoted: true
postedAt: "2026-11-27T16:38:49.629Z"
---

Powered by QuickJS-NG with link-time standard library tree-shaking and on-demand engines.
  Built for shipping pure-JS/TS CLIs and developer tools — <b>not</b> a drop-in Node.js replacement.

## Why Thinpack

- **On-demand Node.js stdlib linking:** Static analysis (`oxc`) traces your module graph and computes the exact capability set your app uses. Using the shipped [link kit](https://github.com/thinpack-js/thinpack.js/blob/HEAD/docs/link-kit.md) and bundled `lld`, `thinpack pack` links *only* those built-in modules (`fs`, `crypto`, `http`, `tls`, `zlib`, `sqlite`, `worker_threads`, …) into a tailored runtime — no Rust or Cargo toolchain needed.
- **Zero-cost heavy engines (`WebAssembly`, SWC, `fetch`):**
  - **WebAssembly (WAMR 2.4.6):** Never linked into the base runtime. The WAMR shared library is embedded in the payload and loaded dynamically *only* when your app references `WebAssembly` (or `--with wasm`), adding 0 bytes to apps that don't use Wasm *(unsupported on static musl)*.
  - **TypeScript stripping (SWC):** `.ts`/`.mts`/`.cts` types are stripped at pack time; runtime SWC stays out of the executable unless your code uses `module.stripTypeScriptTypes`.
