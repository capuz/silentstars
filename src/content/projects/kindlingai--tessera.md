---
repo: "kindlingai/tessera"
name: "tessera"
description: "A multi-platform inference engine (Metal, ROCm, CUDA, CPU) in Rust"
readmeQualityOk: true
url: "https://github.com/kindlingai/tessera"
language: "Rust"
languages: ["Rust"]
languagePcts: [85]
stars: 81
forks: 11
openIssues: 13
closedIssues: 6
watchers: 1
contributors: 10
recentReleases: 10
createdAt: "2026-11-09T13:45:02Z"
lastCommitAt: "2026-12-03T02:50:01Z"
lastReleaseAt: "2026-11-29T20:19:30Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 86
undervaluedScore: 33
maintainers: ["adapt-ai-systems", "mmastrac", "bertholomus"]
openGraphImageUrl: "https://opengraph.githubassets.com/b1dc50c699819432fec35e2533ad9f1ce0a1338200249e1925764b9cce97c452/kindlingai/tessera"
discussionCount: 0
---

# tessera

tessera is an engine to build engines.

In tessera, you define the shape of your model in code, and the engine makes an optimized engine for your
hardware, automatically.

If the automatic optimizer isn't good enough, you can write GPU-native code that makes use of the platform
services to squeeze all of the performance out the hardware.

## Getting Started

tessera is easiest to run via npx.

It has a full CLI (run `--help` to see every option) but it also ships with a built-in model that understands
everything it can do:

```
npx @kindlingai/tessera "start a qwen 0.6b model for me"
```

or without node.js:

```
curl -LsSf https://tessera.kindlingai.dev/install | sh
tessera "start a qwen 0.6b model for me"
```

### Multi-node

Multi-node launches are slightly more work: add `rank` and `peers`, and `--moe tp|ep|tp2`. Use
`--sums p2p` for single-node, multi-gpu setups and `--sums arx` with `--verbs <dev>` or
`--ring <prev>,.../<next>,...`.

Example:
