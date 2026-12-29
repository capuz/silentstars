---
repo: "lw-xiong/blood-anything"
name: "blood-anything"
description: "Move any code into Blood, verified by freshness-checked recordings, exceptions, held-out fuzzing, mutation tests, drafts, coverage, benchmarks and MCP."
readmeQualityOk: true
url: "https://github.com/lw-xiong/blood-anything"
homepage: "https://lw-xiong.github.io/blood-anything/"
language: "Python"
languages: ["Python"]
languagePcts: [97]
topics: ["agent-skills", "anomalyco", "blood", "blood-lang", "cli", "code-migration", "porting", "python", "adapter", "ai-agents"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-28T16:26:06Z"
lastCommitAt: "2026-12-29T11:29:14Z"
lastReleaseAt: "2026-12-28T19:04:41Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 71
maintainers: ["lw-xiong"]
openGraphImageUrl: "https://opengraph.githubassets.com/5bb3e327a27dc74443662ee8926c48eb8c461752e81fff27e29abec2d59bb16a/lw-xiong/blood-anything"
discussionCount: 0
---

**Move any code into Blood, verified against the original.**

[Install](#install) · [Modes](#two-modes) · [How it works](#how-it-works) · [Demo](#demo) · [FAQ](#faq) · [Credits](#credits) · [Docs](https://lw-xiong.github.io/blood-anything/)

**Blood Anything is an open source CLI that moves code into [Blood](https://github.com/anomalyco/blood), the systems programming language from Anomaly, and verifies each port against the original.** Python, JavaScript and TypeScript work out of the box (TypeScript through Node's native type stripping, Node 22.18+). Any other language plugs in through a small JSON adapter, including Go, Rust, C, and Zig.

The gate is built for trust: it records source hashes so stale recordings fail, regenerates replay tests from its own state, replays raised exceptions, and adds fresh held-out inputs from the live original on every run. On top of that, it drafts simple Python, JavaScript, TypeScript, Go, Rust and C adapter functions to Blood, runs mutation testing and seeded fuzzing, benchmarks the port, reports coverage, builds a C ABI shared library plus Python wrapper so your app can call the port, and serves an MCP server for coding agents.
