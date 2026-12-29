---
repo: "anomalyco/blood-web"
name: "blood-web"
description: "Unified web framework for Blood (SSG, SSR, streaming, islands, live, SPA)"
readmeQualityOk: true
url: "https://github.com/anomalyco/blood-web"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [96]
stars: 195
forks: 16
openIssues: 15
closedIssues: 2
watchers: 3
contributors: 9
recentReleases: 0
createdAt: "2026-12-26T05:38:53Z"
lastCommitAt: "2026-12-29T22:52:34Z"
status: "newborn"
tags: []
healthScore: 65
undervaluedScore: 18
maintainers: ["thdxr", "kitlangton", "Hona"]
openGraphImageUrl: "https://opengraph.githubassets.com/aa3891358c95ab054e968a83c84ab5d66642d25f56ceeb349aa8c6cfe593af12/anomalyco/blood-web"
---

# blood-web

> **Warning**
>
> This is experimental and very early — do not rely on it. It may change entirely or be removed without notice.

A web framework for [Blood](https://github.com/anomalyco/blood) (`v4`, Blood `0.0.26`). Write pages, servers, and islands in one language; each page ships only the runtime it uses, from **0 B of JS and WASM** up to a full-stack app with state-preserving hot reload.

- **No user-written JS or TS.** Apps are Blood only. The framework ships its own dependency-free JS in `js/`: a tiny Tier 1 tap runtime, a single-request Tier 2 boot+core bundle with lazy motion/net chunks, and optional Canvas 2D, WebGL2, Web Audio, and Worker adapters.
- **Zero-import WASM.** Islands are freestanding `wasm32-unknown-unknown` modules exporting `bw_call` with no host imports, no `wasm-bindgen`, and no Node, npm, or Vite in the build.
- **Server HTML stays put.** Islands hydrate in place: the browser streams and compiles the WASM (`WebAssembly.compileStreaming`), runs `init`, builds the view, and adopts the server's DOM nodes by position and tag with **zero `` comment markers**. (Hydration is not resumability.)
