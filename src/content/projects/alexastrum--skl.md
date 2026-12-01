---
repo: "alexastrum/skl"
name: "skl"
description: "A lightweight, single-binary Agent Skills CLI manager written in Go"
readmeQualityOk: true
url: "https://github.com/alexastrum/skl"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["agent-skills", "agents", "cli", "developer-tools", "go"]
stars: 11
forks: 2
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-05-28T19:37:57Z"
lastCommitAt: "2026-12-01T21:50:18Z"
lastReleaseAt: "2026-11-24T17:21:41Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 75
undervaluedScore: 35
maintainers: ["alexastrum"]
openGraphImageUrl: "https://opengraph.githubassets.com/25b62d2657618f22c9aec8dd023edcab5fc29d84183c638fdc378c779ec3c6a4/alexastrum/skl"
---

# skl: Agent Skills CLI Manager

`skl` is a fast, self-contained CLI tool for managing Agent Skills, written in Go.

This project is a Go port of the original [`skills`](https://www.npmjs.com/package/skills) TypeScript package (commonly run via `npx skills`). It tracks upstream [vercel-labs/skills](https://github.com/vercel-labs/skills) v1.9.1 command for command and flag for flag. The skl version mirrors the upstream release it tracks, with the major version set to 0: skills 1.9.1 is skl 0.9.1. It is a single static binary, so there is no `node_modules` to audit and no NPM supply chain to worry about.

## Why Go?

TypeScript is great in the browser, but Node.js is a drag for CLI tools. You get bloated dependencies, slow startup times, and supply-chain headaches.

I could have used Rust, but it felt like overkill. Rust is great for high-concurrency kernels or safety-critical engines, but fighting a borrow checker and managing lifetime annotations adds too much friction for a simple symlinking tool. Go strikes the perfect balance: it compiles in less than a second, has a rich standard library, and lets me write straightforward, synchronous code without importing half of crates.io.
