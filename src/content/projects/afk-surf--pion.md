---
repo: "AFK-surf/pion"
name: "pion"
description: "Pion — an agent-friendly, zero-LLVM, C-speed, natively multithreaded systems programming language with bit-for-bit self-hosting"
readmeQualityOk: true
url: "https://github.com/AFK-surf/pion"
language: "Shell"
languages: ["Shell", "C"]
languagePcts: [54, 21]
stars: 11
forks: 2
openIssues: 0
closedIssues: 20
watchers: 0
contributors: 9
recentReleases: 10
createdAt: "2026-11-20T09:31:45Z"
lastCommitAt: "2026-12-18T14:19:10Z"
lastReleaseAt: "2026-12-10T22:21:27Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 59
maintainers: ["zuozijian", "darkskygit"]
openGraphImageUrl: "https://opengraph.githubassets.com/8bb6556ef1a74757dcfaa1f3df5811f4a26bdc9b45d64f17a4d08c7237b75eda/AFK-surf/pion"
---

# `Pion`

**An agent-first, zero-LLVM, memory-safe, natively multithreaded systems programming language that builds in milliseconds, compiles to native code in C's class, and self-hosts bit for bit.**

[`SPEC.md`](https://github.com/AFK-surf/pion/blob/HEAD/SPEC.md) (language, ABI & JSON spec) · [`BEST_PRACTICES.md`](https://github.com/AFK-surf/pion/blob/HEAD/BEST_PRACTICES.md) (engineering & profiling guide) · [`benchmarks/README.md`](https://github.com/AFK-surf/pion/blob/HEAD/benchmarks/README.md) (full benchmarks) · [`AFK-surf/pion-packages`](https://github.com/AFK-surf/pion-packages) (package registry)

## For agents

1. Install: `git clone https://github.com/AFK-surf/pion && cd pion && sh scripts/install.sh`, then `export PATH="$HOME/.pion/bin:$PATH"`.
2. Before writing code, read [`BEST_PRACTICES.md`](https://github.com/AFK-surf/pion/blob/HEAD/BEST_PRACTICES.md).
3. Look up syntax and the standard library offline with `pionc docs`, check every edit with `pionc check --json`, and find and add packages with `pionc search` and `pionc add`.
