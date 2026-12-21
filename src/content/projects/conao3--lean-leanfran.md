---
repo: "conao3/lean-leanfran"
name: "lean-leanfran"
description: "Embed Lean 4 proofs in Rust, Python, TypeScript, Go, C, Clojure, PHP, Java & Ruby. Turn boundary schemas into proof assumptions and verify host functions."
readmeQualityOk: true
url: "https://github.com/conao3/lean-leanfran"
language: "Lean"
languages: ["Lean", "Clojure"]
languagePcts: [21, 21]
topics: ["clojure", "code-generation", "compiler", "formal-verification", "lean", "lean4", "python", "rust", "theorem-proving", "typescript"]
stars: 73
forks: 5
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-08T03:13:36Z"
lastCommitAt: "2026-12-21T19:46:00Z"
lastReleaseAt: "2026-12-18T22:17:57Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 90
undervaluedScore: 35
maintainers: ["conao3", "github-actions[bot]", "devin-ai-integration[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/1d94ca355d4c96f5caa2ed70757a82a92304f5b56d62bbd279e25ac2b77e84d6/conao3/lean-leanfran"
fundingLinks: ["GITHUB:https://github.com/conao3"]
---

# leanfran

leanfran brings Lean 4 to Rust, Python, TypeScript, Clojure, PHP, Go, C, Java, Ruby, and Swift. Embed Lean definitions, proof-bearing boundary types, and theorems directly in host source files and compile them to your language. All ten backends can also verify host-language implementations against Lean specifications. Lean checks proofs at build time and erases them; the generated code runs in production without Lean installed.

The [WebAssembly target](https://github.com/conao3/lean-leanfran/blob/HEAD/docs/wasm-guide.md) builds pure Lean functions for Node, browsers, and module Workers. It generates an ES module and TypeScript declarations with exact integers, Unicode strings, and typed arrays. Run `nix run github:conao3/lean-leanfran#wasm -- build --help` for the options.

The name `leanfran` comes from *lingua franca* (a common language), shortened from *leanfranca* to reflect using Lean types and specifications as a common language across host languages.

## Quick look

Install the prebuilt compiler (Linux and macOS) and optional Agent Skills:
