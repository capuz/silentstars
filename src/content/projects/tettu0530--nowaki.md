---
repo: "Tettu0530/nowaki"
name: "nowaki"
description: "A fast full-stack web framework with a Rust toolchain (oxc) and islands architecture"
readmeQualityOk: true
url: "https://github.com/Tettu0530/nowaki"
homepage: "https://nowaki.dev"
language: "JavaScript"
languages: ["JavaScript", "Rust"]
languagePcts: [56, 40]
topics: ["bundler", "frontend", "fullstack", "islands-architecture", "oxc", "preact", "rust", "ssr", "web-framework"]
stars: 6
forks: 1
openIssues: 2
closedIssues: 12
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-06-12T06:42:02Z"
lastCommitAt: "2026-12-14T09:39:06Z"
lastReleaseAt: "2026-11-07T14:16:10Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 95
undervaluedScore: 67
maintainers: ["Tettu0530", "dependabot[bot]", "tikipiya"]
openGraphImageUrl: "https://opengraph.githubassets.com/d9124b2d4b0fd5dbb32d4865e4b0a50d03f4c93c5300a3bc46d018fa5d98c54c/Tettu0530/nowaki"
discussionCount: 0
---

# Nowaki (野分)

A full-stack web framework built around a Rust toolchain

Zero client JS by default. The dev server is a Rust binary that starts instantly. Designed as an answer to the structural slowness of Next.js.

---

## What is Nowaki?

Nowaki (野分, an archaic Japanese word for a typhoon) is a full-stack framework designed from the ground up around the structural causes of Next.js's slowness. The bundler, transforms, and dev server are written in Rust on top of [oxc](https://oxc.rs), and rendering uses the Islands Architecture. A page's client JS is limited to its "islands".

| Next.js pain point | Nowaki's answer |
|---|---|
| `next dev` starts slowly | A Rust binary starts instantly and transforms on demand (about 90ms to start the example app) |
| HMR is heavy | oxc re-transforms a single file in milliseconds |
| Page JS bloats | With Islands, there is zero client JS outside the islands you mark explicitly |
| Builds are slow | oxc minifier plus a content-hash cache |
