---
repo: "kindlingai/tessera"
name: "tessera"
description: "A multi-platform inference engine (Metal, ROCm, CUDA, CPU) in Rust"
readmeQualityOk: true
url: "https://github.com/kindlingai/tessera"
language: "Rust"
languages: ["Rust"]
languagePcts: [79]
stars: 170
forks: 26
openIssues: 24
closedIssues: 40
watchers: 2
contributors: 21
recentReleases: 10
createdAt: "2026-11-09T13:45:02Z"
lastCommitAt: "2026-12-25T10:53:43Z"
lastReleaseAt: "2026-11-29T20:19:30Z"
status: "newborn"
tags: ["release_machine"]
healthScore: 92
undervaluedScore: 31
maintainers: ["bertholomus", "coffee-the-dev", "mmastrac"]
openGraphImageUrl: "https://opengraph.githubassets.com/56dd9a2191f41c0b267c05f9804b63246dc4466ea89d218d7064e676d99cf074/kindlingai/tessera"
discussionCount: 1
---

# Tessera: Ultra-Fast Inference for NVIDIA, AMD, Apple and More

Brought to you by [Kindling AI](https://kindlingai.dev).

Tessera is an incredibly fast engine that runs every kind of AI model on every kind of hardware.

Generate text, images, embeddings, video (* soon), read documents, transcribe audio, and much more.

Join us on discord to learn more: https://discord.gg/8EAvYPV2rE

## Getting Started

Tessera is easiest to run via npx.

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
