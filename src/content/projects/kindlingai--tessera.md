---
repo: "kindlingai/tessera"
name: "tessera"
description: "A multi-platform inference engine (Metal, ROCm, CUDA, CPU) in Rust"
readmeQualityOk: true
url: "https://github.com/kindlingai/tessera"
language: "Rust"
languages: ["Rust"]
languagePcts: [79]
stars: 173
forks: 32
openIssues: 28
closedIssues: 40
watchers: 2
contributors: 22
recentReleases: 10
createdAt: "2026-11-09T13:45:02Z"
lastCommitAt: "2026-12-28T14:29:46Z"
lastReleaseAt: "2026-11-29T20:19:30Z"
status: "newborn"
tags: ["release_machine"]
healthScore: 92
undervaluedScore: 31
maintainers: ["bertholomus", "mmastrac", "ArthurOstapenko"]
openGraphImageUrl: "https://opengraph.githubassets.com/3cbc1ffcfa6133389afc6876d967e91602d4ee7714529ad53764b5d72295a85e/kindlingai/tessera"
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
